# HuayJai Web Admin — Project Specification

## Product scope

ระบบภายในสำหรับเจ้าหน้าที่ที่ได้รับอนุญาต ใช้จัดการบัญชีผู้ใช้ ดูข้อมูลสนับสนุนที่จำเป็น ตรวจ audit/activity และสถานะระบบ รวมถึงควบคุม maintenance mode ในอนาคต ไม่ใช่หน้าสำหรับผู้ใช้ทั่วไป

## Non-goals ระยะแรก

- ไม่แก้ health/reminder records โดยตรง
- ไม่ใช้ browser Admin SDK หรือ service account
- ไม่ทำ billing invoice ต่อ UID
- ไม่ทำ realtime dashboard หรือ polling ถี่
- ไม่เปิด bulk delete/reset production

## Users and roles (target policy v1.0.0)

- `support`: ค้นหา/ดูข้อมูลที่ mask แล้ว ไม่มี mutation เสี่ยง
- `operator`: support + enable/disable และ operations ที่กำหนด
- `superAdmin`: จัดการ role/destructive actions ภายใต้ re-auth/audit/backup

Permission ราย action, field masking, last-admin และ break-glass policy อยู่ใน `Docs/PERMISSIONS.md` Backend มี versioned role resolver แล้ว แต่เปิดสิทธิ์ตาม dependency gate: `support/operator` ยัง deny, `superAdmin` list ได้เท่านั้น และ mutation production ยังปิดเป็นค่าเริ่มต้นจน emulator/security gates ผ่าน

## Functional requirements

1. Authentication และ server-enforced authorization
2. Paginated user search/detail
3. Validated create/update/enable/disable
4. Safe delete with preview/backup/restore
5. Immutable admin audit and bounded activity history
6. Clearly labelled per-user usage/cost estimate
7. Versioned maintenance configuration understood by Flutter and Web
8. Bounded health/monitor summaries and manual refresh

## Quality requirements

- Responsive และ keyboard accessible
- ภาษาไทยเป็นหลัก รองรับอังกฤษ
- No secrets/PII in source, fixtures or logs
- All privileged actions auditable and idempotent where practical
- Emulator/staging before production
- Query/read/write budget documented per feature
- Rollback path and deploy matrix for every shared change

## Environments

| Environment | Data | Purpose |
| --- | --- | --- |
| Local Emulator | synthetic only | development/security tests |
| Staging | non-production | integration/E2E/release candidate |
| Production | real | approved release only |

Firebase project สำหรับ staging ยังไม่ได้กำหนด เป็น prerequisite ก่อนเปิด mutation

## Acceptance for first safe release

- Role matrix and App Check active
- True pagination/search and field masking
- Create/update/disable tests pass; delete remains disabled unless Phase 4 passes
- CSP/headers/audit/budget alert/rollback documented
- Staging sign-off and production smoke test checklist complete
