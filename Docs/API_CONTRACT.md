# Admin API Contract

Machine-readable contract: `Docs/contracts/huayjai-admin-contract.json`

Contract version: `1.0.0` (versioned Firestore-authoritative role model implemented; requires Functions deploy)

## Existing callable baseline

Region: `asia-southeast1`

| Callable | Request | Response | สถานะ Web |
| --- | --- | --- | --- |
| `listAdminUsers` | `{search?: string, limit?: 1..500}` | `{users: AdminUser[]}` | ใช้ foundation ได้; ต้องเพิ่ม pagination ก่อน production scale |
| `createAdminUser` | username, nickname, firstName, lastName, password, role, status, optional contact | `{ok, uid}` | ยังไม่เปิด UI |
| `updateAdminUser` | uid, nickname, firstName, lastName, role, status, optional contact | `{ok, uid}` | ยังไม่เปิด UI |
| `deleteAdminUser` | `{uid}` | `{ok, uid}` | ห้ามเปิดจน WEB-04 ผ่าน |

Authorization implementation อ่าน `users/{callerUid}` ฝั่ง Function แบบ bounded 1 document ต่อ callable แล้วตรวจ `adminRole` + `adminRoleVersion=1.0.0` และ named permission Legacy `isAdmin=true`/`role=admin` ยังทำงานเฉพาะเมื่อไม่มี versioned fields ทั้งคู่ เพื่อ rollout แบบ backward compatible หากมี field เพียงบางส่วน, version ผิด หรือ role ไม่รู้จัก จะ fail closed โดยไม่ fallback

Permission และ field policy กำหนดใน `Docs/PERMISSIONS.md` แต่เปิดตาม checklist gate เท่านั้น ปัจจุบัน versioned `support/operator` ถูก deny จน field masking และ mutation gates ผ่าน และ `superAdmin` ใช้ได้เฉพาะ list; mutation/destructive ยัง deny ระบบไม่เก็บ role ใน ID-token claim จึงไม่มี stale role claim การเปลี่ยน roleมีผลในการเรียก callable ถัดไป และ Web อ่าน profile ใหม่เมื่อเข้า session
