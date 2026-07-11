# CHANGE-2026-07-11 — Admin permission matrix

## Summary

- Change level: `MINOR` (adds a versioned target authorization policy; deployed legacy behavior is unchanged)
- Contract: `0.1.0` -> `0.2.0`
- Policy: `adminAuthorization.policyVersion = 1.0.0`
- Effective date: not active until `WEB-01-03` implementation and staging approval
- Owners: HuayJai Functions/Admin security owner
- Consumers: HuayJai Functions, HuayJai Web Admin, HuayJai Flutter admin UI

## Affected processes

- Web: `WEB-01-03`, `WEB-01-04`, `WEB-01-07`, `WEB-02-05`, `WEB-03-*`, `WEB-04-*`, `WEB-05-*`, `WEB-06-*`, `WEB-07-*`
- App/backend: `ADMIN-01`, `ADMIN-06`, `CF-ADMIN-USERS`

## Contract and compatibility

The target roles are `support`, `operator`, and `superAdmin`, with fail-closed named permissions documented in `Docs/PERMISSIONS.md`. Existing `users/{uid}.isAdmin` / `role == admin` authorization remains the runtime baseline and does not imply any target role. No callable request/response, Firestore schema, rule, or index changes are made in this case.

Workspace verification also pins TypeScript `5.9.3`, records the dependency lockfile, includes Vite client types, and makes the Node TypeScript config no-emit. These changes repair the existing quality gate only; they do not change application behavior or Firebase access.

This is backward compatible as documentation because no producer enforces it yet. Enforcing the target policy requires a separate `WEB-01-03` proposal/implementation and coordinated migration for existing App admins.

## Migration and rollout

1. Inventory existing admins and assign target roles outside browser code.
2. Implement versioned claims/trusted role state and named permissions in Functions, denying disagreement or unknown versions.
3. Add emulator authorization tests and deploy backward-compatible Functions to staging.
4. Refresh tokens/re-authenticate migrated admins, then enable read-only Web behavior.
5. Enable each mutation separately only after its checklist gates pass; production defaults remain OFF.

## Rollback

Disable all production mutation feature flags and roll back the target authorization producer/consumers together. Read-only legacy access may remain only under the previously deployed server policy; never compensate with browser-only role checks.

## Deploy and cost impact

- App deploy: none for this documentation-only change.
- Web deploy: none.
- Functions deploy: none.
- Firestore rules/indexes deploy: none.
- Firebase/GCP cost: none now. Future enforcement can add a bounded authorization read and audit write per privileged attempt; exact impact must be reviewed in `WEB-01-03`/`WEB-05`.

## Verification

- `npm run sync:check`
- JSON parse of `Docs/contracts/huayjai-admin-contract.json`
- `npm run check`

Verified with Node `24.14.0`: lint and production build pass. Vite reports a non-blocking main-chunk size warning (approximately 747 kB minified / 225 kB gzip) for later quality/code-splitting work.
