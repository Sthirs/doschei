/**
 * What a failed renewal does to the session (ADR-0023), through the REAL
 * interceptor, refresh module and store together. Each was correct on its own
 * while the combination signed users out: the interceptor rethrew the original
 * 401 after a temporary failure, and the store read it as a dead session.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import axios, { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios';
import { createPinia, setActivePinia } from 'pinia';

import { api } from '@/lib/api';
import { onAccessTokenChange, resetSessionRefreshState } from '@/lib/sessionRefresh';
import { useAuthStore } from '@/stores/auth';

const TOKEN_KEY = 'doschei.auth.token';
const memStore: Record<string, string> = {};
let originalAdapter: typeof api.defaults.adapter;
let postSpy: ReturnType<typeof vi.spyOn>;

const httpError = (status?: number, data: unknown = {}, config = {}) => {
  const requestConfig = config as InternalAxiosRequestConfig;
  return new AxiosError(
    status ? `HTTP ${status}` : 'Network Error',
    undefined,
    requestConfig,
    {},
    status
      ? { status, data, statusText: '', headers: {}, config: requestConfig }
      : undefined,
  );
};

const alwaysUnauthorized: AxiosAdapter = async (config) => {
  throw httpError(401, {}, config);
};

beforeEach(() => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memStore[k] ?? null,
    setItem: (k: string, v: string) => {
      memStore[k] = v;
    },
    removeItem: (k: string) => {
      delete memStore[k];
    },
  });
  memStore[TOKEN_KEY] = 'expired-token';
  setActivePinia(createPinia());
  resetSessionRefreshState();
  originalAdapter = api.defaults.adapter;
  api.defaults.adapter = alwaysUnauthorized;
  postSpy = vi.spyOn(axios, 'post');
});

afterEach(() => {
  onAccessTokenChange(() => undefined);
  api.defaults.adapter = originalAdapter;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('fetchCurrentUser with an expired access token', () => {
  it.each([
    ['the device is offline', undefined, undefined],
    ['the rate limit is hit (429)', 429, undefined],
    ['the backend is restarting (503)', 503, undefined],
    ['another tab won the rotation', 401, 'refresh_race'],
  ])('keeps the session when %s', async (_label, status, code) => {
    postSpy.mockRejectedValue(httpError(status, { code }));
    const store = useAuthStore();

    await store.fetchCurrentUser();

    expect(store.isAuthenticated).toBe(true);
    expect(memStore[TOKEN_KEY]).toBe('expired-token');
  });

  it.each([
    [401, 'expired_refresh_token'],
    [401, 'refresh_reuse'],
    [403, undefined],
  ])('ends the session on a real denial (%s %s)', async (status, code) => {
    postSpy.mockRejectedValue(httpError(status, { code }));
    const store = useAuthStore();

    await store.fetchCurrentUser();

    expect(store.isAuthenticated).toBe(false);
    expect(memStore[TOKEN_KEY]).toBeUndefined();
  });

  it('recovers the missing profile once a later request renews the session', async () => {
    const user = { id: 'u1', email: 'u@doschei.local', displayName: 'Demo', language: 'en', imageUrl: null };
    const store = useAuthStore();
    onAccessTokenChange((token, renewedUser) => store.adoptRenewedSession(token, renewedUser));
    postSpy.mockRejectedValueOnce(httpError(503));
    await store.fetchCurrentUser();
    expect(store.user).toBeNull();

    postSpy.mockResolvedValueOnce({ data: { token: 'rotated', user } });
    api.defaults.adapter = async (config) => {
      if (config.headers.Authorization !== 'Bearer rotated') throw httpError(401, {}, config);
      return { data: [], status: 200, statusText: '', headers: {}, config };
    };
    await api.get('/groups/g1');

    expect(store.token).toBe('rotated');
    expect(store.user).toEqual(user);
  });

  it('a renewal does not overwrite a profile that is already loaded', () => {
    const store = useAuthStore();
    const loaded = { id: 'u1', email: 'u@doschei.local', displayName: 'New name', language: 'en' as const, imageUrl: null };
    store.user = loaded;

    store.adoptRenewedSession('rotated', { ...loaded, displayName: 'Old name' });

    expect(store.user.displayName).toBe('New name');
    expect(store.token).toBe('rotated');
  });

  it('ends the session when even a freshly renewed token is refused', async () => {
    postSpy.mockResolvedValue({ data: { token: 'rotated', user: null } });
    const store = useAuthStore();

    await store.fetchCurrentUser();

    expect(store.isAuthenticated).toBe(false);
    expect(memStore[TOKEN_KEY]).toBeUndefined();
  });
});
