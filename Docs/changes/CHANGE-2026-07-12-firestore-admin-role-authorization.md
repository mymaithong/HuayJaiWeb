# CHANGE-2026-07-12 — Firestore admin role authorization

## Summary

- Case: `DevWeb001_03`
- Processes: `WEB-01-03`, `ADMIN-01`, `ADMIN-06`, `CF-ADMIN-USERS`
- Change level: `MAJOR` (`0.2.0` -> `1.0.0`) because authorization semantics become enforceable
- Producer: HuayJai Functions
- Consumers: Web Admin and existing Flutter Admin UI
- Effective date: after affected Functions deploy and staging verification

## Behavior

Functions resolve `users/{callerUid}.adminRole` with `adminRoleVersion=1.0.0` and check a named permission. A partial, unknown, or version-mismatched role denies without falling back. Existing `isAdmin=true` or `role=admin` remains compatible only when both versioned fields are absent.

The authoritative role is read from Firestore on every protected callable. Role changes therefore need no ID-token claim refresh and cost one bounded caller-profile read per call. Browser route guards are only UX; Functions remain authoritative.

The target matrix is activated only as downstream gates pass. At this stage `support` and `operator` are denied because masked list/detail (`WEB-02-05`) and mutation allowlists (`WEB-03`) are incomplete. Versioned `superAdmin` may list only; create/update/delete and system clear-all remain denied. Legacy behavior is retained temporarily for the existing Flutter Admin migration.

## Deployment and rollback

- Functions deploy: required for `listAdminUsers`, `createAdminUser`, `updateAdminUser`, `deleteAdminUser`, plus deployed clear-system-data exports that use the shared helper.
- Web deploy: required only when releasing the updated route guard; no privileged mutation UI is enabled.
- App deploy: not required for backward-compatible legacy operation; required later when Flutter adopts versioned roles.
- Firestore rules/indexes deploy: none; server Admin SDK reads existing user documents.
- Rollback: disable Web mutations, roll back Functions, and never leave only one versioned field. A trusted migration tool may remove both fields to restore legacy behavior temporarily.

## Cost

Each protected callable performs one bounded `users/{callerUid}` read, matching the previous `ensureAdmin` read count. No new listener, scan, write, scheduler, task, or index is added, so expected Firebase/GCP cost is unchanged.

## Verification

- Functions build and `npm run test:admin-auth`: 6/6 passing on Node 24.14.0.
- Functions lint after adding ESLint flat config.
- Web `npm run check`.
- `npm run sync:check` after source snapshot review.
- Emulator role integration remains tracked by `WEB-01-07` and is not claimed complete here.
