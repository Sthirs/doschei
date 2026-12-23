# ADR-0031: Reissue a refresh token replayed within the grace window when its successor is unused

- **Status:** 🟡 proposed
- **Date:** 2026-12-23
- **Deciders:** Sthirs

## Context

The owner reported being signed out frequently, although
[`ADR-0023`](0023-refresh-token-rotation.md) promises that "an active user never
re-authenticates".

Rotation is single-use, so the server consumes the presented token before the browser has the
successor. If the response is lost (the page reloads, a phone suspends the app, the connection
drops), the browser still holds the consumed token and nobody holds the successor. ADR-0023
§"Rotation and reuse detection" handles a replay in two ways:

- Within `REFRESH_TOKEN_REUSE_GRACE_SECONDS` (30 s) it is denied as `refresh_race`, on the
  assumption that "a sibling tab holds the live successor". After a lost response no tab does.
- After the window it is treated as theft and the whole family is revoked.

Either way the user has to sign in again. The grace window only delays it.

This was observed, not only inferred:

- Production, 2026-12-19: a token rotated at 10:18:23 UTC, about an hour after a deploy. Its
  successor was never used, and a new sign-in followed at 10:18:36.
- Reproduced in a browser against the local cluster: the reload that
  [`ADR-0020`](0020-client-cache-lifecycle-on-deploy.md) performs after a deploy aborted a renewal.
  The retry got `refresh_race`, the app went to `/login`, and a later attempt got `refresh_reuse`.

Making that reload wait for the renewal is a frontend fix within the existing ADRs and removes the
most common trigger. It cannot help when the network or the operating system drops the response.

## Decision

We will issue a new token when a consumed refresh token is replayed within
`REFRESH_TOKEN_REUSE_GRACE_SECONDS` of its rotation **and** the successor that replaced it has been
neither consumed nor revoked.

1. The new token joins the same family, with a fresh sliding expiry, and is returned as an ordinary
   `200 { token, user }` with a new cookie. The client needs no special case.
2. `replaced_by_id` of the replayed row moves to the new token, so a further replay is judged
   against the most recent successor.
3. The earlier unused successor stays valid. If the replay was a real two-tab race, either cookie
   may be the last one the browser stored, and both must work.
4. If the successor was already used, its response evidently arrived. The replay is still denied as
   `refresh_race`, with the cookie and the family left alone.
5. After the window nothing changes: a replay is theft and revokes the whole family.
6. The checks run under the existing row lock on the presented token.

This supersedes ADR-0023 **only** in the sentence "The grace branch still issues no token; it
suppresses the revocation, not the denial." Everything else in ADR-0023 stays in force, including
the three environment variables and their defaults. There is no schema change.

## Alternatives considered

- **Keep denying within the window** — not chosen: it protects only the case where a sibling tab has
  the successor, which the client's Web Lock already prevents in most browsers.
- **Return the same successor again** — not chosen: only its SHA-256 digest is stored, and keeping
  the raw secret, even for 30 s, would undo that protection.
- **Revoke the earlier unused successor when reissuing** — not chosen: in a real two-tab race the
  browser may end up storing that one, and would then be signed out.
- **Reissue whenever the successor is unused, with no time limit** — not chosen: it would recover
  from longer interruptions, but a token stolen at any time could be replayed until the victim's
  next renewal, which guts reuse detection.
- **A longer grace window** — not chosen now: there is no evidence that it is needed, and it widens
  the exposure below. It remains an operator setting.
- **Only the frontend fix** — not chosen as the whole answer: it covers reloads the app triggers
  itself, not lost connections or a suspended app.
- **Fully supersede ADR-0023 with a restated copy** — not chosen: it would duplicate the whole
  session design to change one rule (same reasoning as
  [`ADR-0028`](0028-stats-label-for-category-recap-action.md)).

## Sources / Prior art

- Owner report (2026-12-23), and the owner's acceptance of the 30-second trade-off when reviewing
  the implementation plan.
- [`ADR-0023`](0023-refresh-token-rotation.md) §"Rotation and reuse detection" — the rule changed.
- [`ADR-0020`](0020-client-cache-lifecycle-on-deploy.md) — the deploy reload, which must keep the
  user signed in.
- Timestamps in the production `refresh_tokens` table and the local reproduction, both above.
- `apps/backend/src/services/refreshToken/refreshTokenRotation.ts` — the current grace branch, whose
  comment already names "a retried request whose response was lost".
- RFC 9700, Best Current Practice for OAuth 2.0 Security, §4.14 (refresh token protection):
  <https://www.rfc-editor.org/rfc/rfc9700>

## Consequences

- Positive: a renewal whose response is lost recovers by itself if the app retries within 30 s.
- Negative / trade-offs: a token stolen and replayed within 30 s of its rotation, before the
  successor is used, now yields a working session. The two branches of the family then rotate
  independently, so this theft may never be detected. Signing out still revokes both.
- Negative / trade-offs: an unused successor can remain valid until it expires (90 days). If its
  response was lost, nobody holds the secret.
- Negative / trade-offs: an interruption longer than the window still ends the session.
- Negative / trade-offs: ADR-0023 stays `accepted` but is partly overridden, so its readers must
  also consult this ADR for the grace branch.
- Follow-ups: whether the window should be longer, if sign-outs continue after both fixes; a "sign
  out of all devices" action, already listed in ADR-0023.
