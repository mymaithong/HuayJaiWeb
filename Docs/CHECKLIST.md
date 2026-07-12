# Web Admin Master Checklist

กติกา: ติ๊ก `[x]` เฉพาะเมื่อมีหลักฐาน verification และเพิ่มบันทึกในหัวข้อ Change log ด้านล่าง

## Phase 0 — Workspace (`WEB-00`)

- [x] `WEB-00-01` สร้าง workspace แยก `/Users/touch/Projects/HuayJaiWeb` (2026-07-11)
- [x] `WEB-00-02` เพิ่ม AGENTS/CLAUDE/README และเอกสารเริ่มต้น (2026-07-11)
- [x] `WEB-00-03` copy WebAdmin001_01 และ snapshot เอกสารที่จำเป็นโดยไม่ copy secrets (2026-07-11)
- [x] `WEB-00-04` เพิ่ม source sync/check script และ contract version (2026-07-11)
- [x] `WEB-00-05` scaffold React + TypeScript + Vite (2026-07-11)
- [x] `WEB-00-06` เพิ่ม Firebase env template โดยไม่มี credential จริง (2026-07-11)
- [x] `WEB-00-07` initialize Git, เพิ่ม GitHub origin และ ignore local/build/secret artifacts (2026-07-11; verified staged-file review; no deploy/cost)

## Phase 1 — Security baseline (`WEB-01`)

- [x] `WEB-01-01` Firebase Auth login/logout foundation
- [x] `WEB-01-02` ตรวจ admin จาก self profile ก่อนเข้า dashboard
- [x] `WEB-01-03` เปลี่ยน backend authorization เป็น Firestore-authoritative role model พร้อม profile refresh strategy (2026-07-12; Functions commits `7df901a`, `27850d2`; lint/build + 6/6 policy tests; Functions deploy required)
- [x] `WEB-01-04` กำหนด permission matrix `support/operator/superAdmin` (2026-07-11; `Docs/PERMISSIONS.md`, contract `0.2.0`; verified contract assertions + `npm run sync:check` + `npm run check`; no deploy/runtime cost)
- [ ] `WEB-01-05` เปิดและทดสอบ App Check สำหรับ Web
- [x] `WEB-01-06` CSP/security headers และ dependency audit (2026-07-12; header/secret assertions + npm audit 0 vulnerabilities + lint/build; Web deploy required for headers)
- [ ] `WEB-01-07` Emulator authorization tests: unauthenticated/non-admin/admin
- [ ] `WEB-01-08` re-authentication สำหรับ destructive action

## Phase 2 — User read (`WEB-02`)

- [x] `WEB-02-01` type และ service สำหรับ `listAdminUsers`
- [x] `WEB-02-02` user table foundation แบบกดโหลด ไม่มี polling/listener
- [ ] `WEB-02-03` แก้ Functions ให้ pagination ด้วย page token จริง; ห้าม scan/search เฉพาะ batch แรก
- [ ] `WEB-02-04` exact/prefix search contract และ index/cost review
- [ ] `WEB-02-05` user detail แบบ field allowlist/masking ตาม role
- [ ] `WEB-02-06` loading/error/empty/accessibility และ bilingual copy

## Phase 3 — User mutation (`WEB-03`)

- [ ] `WEB-03-01` create user form + validation + emulator tests
- [ ] `WEB-03-02` update allowlist และ before/after audit
- [ ] `WEB-03-03` enable/disable + revoke refresh tokens + session behavior test
- [ ] `WEB-03-04` ป้องกัน self-disable/self-demotion/last-super-admin
- [ ] `WEB-03-05` idempotency/concurrency/error recovery
- [ ] `WEB-03-06` production mutation feature flag ค่าเริ่มต้น OFF

## Phase 4 — Delete/backup/restore (`WEB-04`)

- [ ] `WEB-04-01` inventory path ของ user ให้ครบทุก root/subcollection/relationship
- [ ] `WEB-04-02` preview delete plan และ backup ก่อนลบ
- [ ] `WEB-04-03` แก้ `deleteAdminUser` ให้จัดการ subcollections/relations/index/Auth ตาม policy
- [ ] `WEB-04-04` typed confirmation + re-auth + reason/ticket
- [ ] `WEB-04-05` restore runbook และ staging/emulator drill
- [ ] `WEB-04-06` retention/PDPA approval

## Phase 5 — Activity/audit (`WEB-05`)

- [ ] `WEB-05-01` event taxonomy และ retention
- [ ] `WEB-05-02` append-only admin audit schema
- [ ] `WEB-05-03` bounded audit query/export พร้อม role masking
- [ ] `WEB-05-04` clock/timezone และ correlation/request id

## Phase 6 — Cost estimate (`WEB-06`)

- [ ] `WEB-06-01` นิยามว่าเป็น estimate ไม่ใช่ invoice
- [ ] `WEB-06-02` usage events/counters ที่ไม่สร้าง write amplification
- [ ] `WEB-06-03` daily/monthly aggregation และ retention
- [ ] `WEB-06-04` cost model version/rate effective date
- [ ] `WEB-06-05` bounded report และ cost regression test

## Phase 7 — Maintenance/monitor (`WEB-07`)

- [ ] `WEB-07-01` maintenance config schema + versioned contract
- [ ] `WEB-07-02` Flutter UX: cached fallback/emergency behavior/minimum version
- [ ] `WEB-07-03` Web UI preview/schedule/confirm/audit
- [ ] `WEB-07-04` health/scheduler/notification summary APIs แบบ bounded
- [ ] `WEB-07-05` no-short-polling cache/refresh policy
- [ ] `WEB-07-06` outage rollback and break-glass runbook

## Phase 8 — Quality/release (`WEB-08`)

- [ ] Unit/component/integration/E2E tests
- [ ] Emulator test suite และ seeded non-production data
- [ ] Threat model/security review/accessibility review
- [ ] Firebase Hosting config/preview channel/custom domain
- [ ] Budget alert/usage monitoring/log retention
- [ ] Staging sign-off ก่อน production
- [ ] Production deploy + smoke test + rollback drill

## Change log

- 2026-07-11 — `WebAdmin001_02`: สร้าง workspace, docs/spec/change-control/sync tooling และ frontend foundation; ยังไม่ deploy หรือเปิด destructive mutation
- 2026-07-11 — `DevWeb001_01` / `WEB-01-04`: กำหนด target permission policy v1.0.0 และ fail-closed matrix สำหรับ `support/operator/superAdmin`; contract `0.2.0`; pin TypeScript `5.9.3`, เพิ่ม lockfile และแก้ Vite/TypeScript config เพื่อให้ quality gate รันได้; verification: source sync current, permission contract assertions, dependency audit 0 vulnerabilities, `npm run check` ผ่านบน Node 24.14.0 (มี non-blocking chunk-size warning); ไม่มี App/Web/Functions/rules/index deploy และไม่มี runtime cost
- 2026-07-11 — Git workspace / `WEB-00-07`: initialize repository บน branch `main`, เพิ่ม origin `mymaithong/HuayJaiWeb.git`, และขยาย `.gitignore` ให้ครอบคลุม env จริง, dependencies, build/test/TypeScript/Firebase/editor artifacts; ไม่มี App/Web/Functions/rules/index deploy และไม่มี Firebase/GCP cost
- 2026-07-12 — `DevWeb001_03` / `WEB-01-03`: implement versioned Firestore-authoritative `support/operator/superAdmin` authorization ใน Functions พร้อม legacy migration fallback และ fail-closed version checks; Web route guard รองรับ policy v1.0.0; tests 6/6; contract `1.0.0`; ต้อง deploy affected Functions และ Web เมื่อ release, ไม่ต้อง deploy App/rules/indexes, read count ต่อ callableไม่เพิ่มจาก baseline
- 2026-07-12 — `DevWeb001_04` / `WEB-01-06`: เพิ่ม Firebase Hosting CSP/security headers, SPA/cache policy, automated header assertions, secret marker scan และ dependency audit; local verification ผ่านและยังไม่ deploy; ต้อง Web deploy/preview เพื่อให้ headers มีผล, ไม่ต้อง deploy App/Functions/rules/indexes, ไม่มี Firestore read/write หรือ runtime cost ก่อน deploy
