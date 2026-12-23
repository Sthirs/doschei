import axios from 'axios';

import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from '@/lib/authToken';
import type { AuthUser } from '@/types/auth';

/**
 * Silent access-token renewal against the ADR-0023 refresh cookie.
 *
 * This module deliberately imports NEITHER `lib/api` NOR `stores/auth`:
 * `stores/auth` already imports `lib/api`, so putting refresh logic in the
 * interceptor and reaching for the store from there would be a cycle. Instead
 * the store and router register callbacks at boot (see `main.ts`), which keeps
 * the graph acyclic:
 *
 *   lib/api ──► lib/sessionRefresh ──► lib/authToken
 *      │                 ▲
 *      ▼                 │ registered at boot, never imported
 *   stores/auth ─────────┘
 */

const REFRESH_URL = '/api/auth/session/refresh';
const REFRESH_LOCK = 'doschei.auth.refresh';

/**
 * `user` is `null` only on the cross-tab short-circuit below, where a sibling
 * tab already refreshed and there is no response body to read a user from. The
 * caller then fetches the user itself.
 */
export type RefreshedSession = { token: string; user: AuthUser | null };

/**
 * `denied` means the server rejected the credential, so the session is over.
 * `unavailable` means renewal could not be completed right now (offline, 429,
 * 5xx, a lost rotation race): the session must be kept and retried later.
 */
export type RefreshResult =
  | ({ kind: 'renewed' } & RefreshedSession)
  | { kind: 'denied' }
  | { kind: 'unavailable' };

type RenewalListener = (token: string, user: AuthUser | null) => void;
type ExpiredListener = () => void;

let accessTokenListener: RenewalListener | null = null;
let sessionExpiredListener: ExpiredListener | null = null;

/** Called with the new access token and its user after every renewal. */
export const onAccessTokenChange = (listener: RenewalListener): void => {
  accessTokenListener = listener;
};

/** Called when the session is genuinely dead and the user must sign in again. */
export const onSessionExpired = (listener: ExpiredListener): void => {
  sessionExpiredListener = listener;
};

/**
 * In-tab de-duplication: several requests failing with 401 at once must
 * produce exactly one refresh, not one each.
 */
let inFlight: Promise<RefreshResult> | null = null;

/** Tail of the in-tab lock queue, used only where Web Locks is missing. */
let localLockTail: Promise<unknown> = Promise.resolve();

/** Cold-boot restore runs at most once per page load. */
let bootRestoreAttempted = false;

/** Test seam — lets a spec re-exercise the once-per-load boot restore. */
export const resetSessionRefreshState = (): void => {
  inFlight = null;
  localLockTail = Promise.resolve();
  bootRestoreAttempted = false;
};

/**
 * Called by an explicit sign-out. Without this the router guard would fire a
 * speculative restore on the very next navigation — a pointless request against
 * a cookie the server just revoked, whose 401 then looked like an expiry and
 * redirected to `/login?error=expired` after a deliberate sign-out.
 */
export const suppressSessionRestore = (): void => {
  bootRestoreAttempted = true;
};

/**
 * Cross-tab de-duplication. Without this, two tabs whose access tokens expire
 * together both present the same cookie and one of them loses the rotation
 * race. The server's grace window is the correctness backstop; this just stops
 * the race arising in the first place.
 *
 * Web Locks is unavailable in some browsers and in the unit-test environment,
 * so a missing API degrades to in-tab-only serialization.
 */
const withRefreshLock = async <T>(run: () => Promise<T>): Promise<T> => {
  const locks = globalThis.navigator?.locks;
  if (locks?.request) return locks.request(REFRESH_LOCK, run) as Promise<T>;

  const result = localLockTail.then(run);
  localLockTail = result.catch(() => undefined);
  return result;
};

/** Longest a page reload waits for a renewal before going ahead anyway. */
export const RELOAD_MAX_WAIT_MS = 10_000;
/** How long renewals stay blocked after `reload()`, which returns at once. */
export const RELOAD_HOLD_MS = 10_000;

/**
 * Run a page reload while no renewal is in flight.
 *
 * A reload that aborts a renewal loses the rotated cookie: the server has
 * already consumed the old one, so the reloaded page presents a spent token and
 * the user is signed out. Holding the refresh lock makes the reload wait for a
 * renewal in progress and stops a new one from starting underneath it.
 *
 * The wait is capped so a hung request cannot block an update. The lock is kept
 * for a moment after `run`, because `location.reload()` returns before the page
 * is torn down; the browser releases it on unload, and the timeout releases it
 * if the reload never happens.
 */
export const runReloadBetweenRefreshes = async (
  run: () => Promise<void>,
): Promise<void> => {
  let running: Promise<void> | null = null;
  const runOnce = (): Promise<void> => (running ??= run());

  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      runOnce().then(resolve, reject);
    }, RELOAD_MAX_WAIT_MS);

    withRefreshLock(async () => {
      clearTimeout(timer);
      await runOnce();
      resolve();
      await new Promise((release) => setTimeout(release, RELOAD_HOLD_MS));
    }).catch(reject);
  });
};

const postRefresh = async (): Promise<RefreshedSession | null> => {
  // A bare axios call, NOT the shared `api` instance: `api`'s own response
  // interceptor reacts to 401 by refreshing, which would recurse.
  const { data } = await axios.post<{ token: string; user: AuthUser }>(
    REFRESH_URL,
    null,
    {
      withCredentials: true,
    },
  );
  return data;
};

/** The server's `code` for a denial, when there is one. */
const failureCode = (error: unknown): string | undefined => {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data as { code?: unknown } | undefined;
  return typeof data?.code === 'string' ? data.code : undefined;
};

/**
 * @param notifyOnExpiry whether a dead session should be reported to
 * `onSessionExpired`. False for the speculative cold-boot restore: a visitor who
 * was never signed in has nothing to expire, and reporting it would redirect
 * them with a misleading "your session expired".
 */
const attemptRefresh = async (
  notifyOnExpiry: boolean,
): Promise<RefreshResult> => {
  const tokenBefore = getAccessToken();

  return withRefreshLock(async () => {
    // Another tab may have refreshed while we waited for the lock.
    const tokenNow = getAccessToken();
    if (tokenNow && tokenNow !== tokenBefore) {
      return { kind: 'renewed', token: tokenNow, user: null };
    }

    try {
      const session = await postRefresh();
      if (!session?.token) return { kind: 'unavailable' };
      setAccessToken(session.token);
      accessTokenListener?.(session.token, session.user ?? null);
      return { kind: 'renewed', token: session.token, user: session.user };
    } catch (error: unknown) {
      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;

      // `refresh_race` is a 401 that explicitly does NOT mean the session died:
      // a sibling tab rotated the cookie first and holds the live successor. The
      // server keeps the family intact for exactly this case, so treating it as
      // an expiry here would produce the multi-tab sign-out the grace window
      // exists to prevent. The next request picks up the sibling's token,
      // because the request interceptor reads storage per request.
      if (failureCode(error) === 'refresh_race') return { kind: 'unavailable' };

      // ONLY an authentication failure means the session is dead. A 429 from
      // the ADR-0016 global limiter, a 5xx, or an offline device must leave the
      // session intact — signing the user out because a shared NAT exhausted
      // its per-IP budget would be a self-inflicted outage.
      if (status === 401 || status === 403) {
        clearAccessToken();
        if (notifyOnExpiry) sessionExpiredListener?.();
        return { kind: 'denied' };
      }
      return { kind: 'unavailable' };
    }
  });
};

/**
 * Renew the access token, sharing one request across concurrent callers.
 * Callers must tell `denied` from `unavailable`: only the former ends a session.
 */
export const refreshAccessToken = async (): Promise<RefreshResult> => {
  // Reactive: a real request just 401'd, so a dead session here genuinely means
  // the user's session ended and they should be told.
  inFlight ??= attemptRefresh(true);

  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
};

/**
 * Cold-boot restore for the case the interceptor cannot reach: localStorage has
 * no access token at all, so no request is ever made and nothing can 401. That
 * happens after iOS Safari's 7-day storage eviction for non-installed sites,
 * after a storage-quota eviction, and after a "clear site data" that leaves
 * cookies — i.e. exactly the cases where an httpOnly refresh cookie is the only
 * surviving credential.
 *
 * Deliberately not gated on a "had a session" marker in localStorage: the whole
 * scenario is localStorage having been cleared.
 */
export const tryRestoreSession = async (): Promise<RefreshedSession | null> => {
  if (bootRestoreAttempted) return null;
  bootRestoreAttempted = true;

  // Speculative, so failures stay silent. Shares `inFlight` with a reactive
  // refresh on purpose: two concurrent refreshes would present the same cookie
  // and one would lose the rotation race.
  inFlight ??= attemptRefresh(false);
  try {
    const result = await inFlight;
    return result.kind === 'renewed'
      ? { token: result.token, user: result.user }
      : null;
  } finally {
    inFlight = null;
  }
};
