# Web Admin Permission Matrix

Process: `WEB-01-04`  
Policy version: `1.0.0`  
Status: implemented in Functions; awaiting deploy/staging verification
Owner: HuayJai Functions/Admin security owner  
Consumers: HuayJai Functions, Web Admin, Flutter admin UI

## Roles and precedence

- `support`: read-only support work with PII masked by the server.
- `operator`: `support` permissions plus allowlisted, reversible account operations.
- `superAdmin`: `operator` permissions plus role administration and high-risk operations after their extra controls pass.
- Versioned roles use `users/{uid}.adminRole` and `adminRoleVersion=1.0.0`. Legacy `admin`/`isAdmin` remains a temporary compatibility path only when both versioned fields are absent; once migration begins, invalid/partial values fail closed.
- Unknown, missing, stale, or malformed roles deny access. UI visibility is not authorization.

## Permission matrix

| Capability | support | operator | superAdmin | Required server controls |
| --- | --- | --- | --- | --- |
| Sign in and read own admin session/profile | Allow | Allow | Allow | Auth token; server resolves effective role |
| List/search users | Allow, masked fields | Allow, masked fields | Allow, masked by default | Bounded page size/page token; field allowlist; no collection scan |
| View user detail | Allow, masked support allowlist | Allow, operational allowlist | Allow, explicit purpose-based unmask only | Server-side field projection; audit unmask; no health data by default |
| View bounded audit/activity | Deny until `WEB-05` | Deny until `WEB-05` | Deny until `WEB-05` | Append-only source, pagination, retention and role masking |
| Create user | Deny | Allow after `WEB-03-01` | Allow after `WEB-03-01` | Callable/Admin SDK, validation, confirmation, audit, idempotency, feature flag OFF by default |
| Edit non-role profile allowlist | Deny | Allow after `WEB-03-02` | Allow after `WEB-03-02` | Before/after audit; field allowlist; concurrency handling |
| Enable/disable account | Deny | Allow after `WEB-03-03`; cannot target self or any `superAdmin` | Allow after `WEB-03-03`; cannot target self or last `superAdmin` | Re-auth, reason/ticket, token revocation, audit, rollback, feature flag |
| Assign/change admin role | Deny | Deny | Allow after `WEB-01-03` and `WEB-03-04` | Re-auth, audit, custom-claim/profile consistency, no self-promotion/demotion, last-admin guard |
| Delete account or bulk/destructive operation | Deny | Deny | Deny until every `WEB-04` gate passes | Typed confirmation, re-auth, reason/ticket, preview, backup/restore drill, audit, rollback, feature flag |
| View cost estimate | Deny until `WEB-06` | Allow after `WEB-06`, bounded | Allow after `WEB-06`, bounded | Label as estimate; model version/effective date; no unbounded reads |
| Preview maintenance change | Deny until `WEB-07` | Allow after `WEB-07` | Allow after `WEB-07` | Versioned config, bounded reads, no mutation |
| Publish/rollback maintenance config | Deny | Deny | Allow after `WEB-07` | Re-auth, confirmation, audit, schedule validation, break-glass rollback |

An “after” condition is a hard deny until the referenced checklist item is proven and deployed in the relevant environment.

## Field handling

- Default list projection: `uid`, username or safe display identifier, nickname/display name, account status, auth provider, role label, and coarse timestamps required by the screen.
- Contact email and phone are masked by default. Full values require a future named permission, an operational purpose, and an audit event; `superAdmin` is not automatically entitled to unmask data.
- Passwords, tokens, secrets, private keys, health/reminder records, and full callable payloads are never exposed through admin list/detail responses.
- Backend responses must perform projection/masking. The browser must not receive hidden fields and mask them only in UI.

## Authorization decision contract

The Function must verify, in order:

1. authenticated Firebase ID token and approved environment/audience;
2. App Check when `WEB-01-05` is enabled;
3. versioned effective role and named permission from the authoritative `users/{uid}` server read;
4. target constraints such as self-action and last-`superAdmin` protection;
5. feature flag and environment gate;
6. input allowlist, re-auth freshness, reason/ticket, and idempotency requirements for the action;
7. append-only audit outcome with correlation id for every attempted privileged mutation.

Missing prerequisites fail closed. The role is not cached in custom claims: Functions read one caller profile per protected callable, so role changes apply on the next call without forced ID-token refresh. Web refreshes the profile when entering an authenticated session; re-auth remains separately required for destructive actions.

## Break-glass and last-admin policy

- Maintain at least two active `superAdmin` accounts before role mutation is enabled.
- No actor may disable, demote, or delete their own active admin identity through normal Web flows.
- No operation may leave zero active `superAdmin` accounts; this must be checked transactionally or with equivalent server-side concurrency control.
- Break-glass credentials are not stored in this repo or browser. Their custody, rotation, invocation approval, and post-use review must be documented outside source control before production mutation is enabled.

## Verification and rollout gates

- `WEB-01-03`: implemented as a Firestore-authoritative role model; deploy affected Functions before treating it as active.
- `WEB-01-07`: emulator tests must cover unauthenticated, legacy admin, each role, unknown/stale role, cross-role target, self-action, and last-admin cases.
- `WEB-03` and `WEB-04`: keep production mutation feature flags OFF until their authorization, audit, rollback/backup, and emulator gates pass.
- Producer rollout order: backward-compatible Functions authorization, emulator/staging verification, Web consumer, then Flutter admin consumer if it adopts the role model. Roll back by disabling mutation flags; do not fall back to client-side authorization.

## Query and cost constraints

This policy adds no runtime reads or writes by itself. Implementations must use bounded pagination and server projections. Authorization may add a bounded role/profile read per callable unless trusted versioned claims remove that need; audit writes add at least one write per privileged attempt and must be cost-reviewed with retention/index settings.
