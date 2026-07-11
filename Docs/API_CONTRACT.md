# Admin API Contract

Machine-readable contract: `Docs/contracts/huayjai-admin-contract.json`

Contract version: `0.2.0` (target permission policy added; runtime callable behavior unchanged)

## Existing callable baseline

Region: `asia-southeast1`

| Callable | Request | Response | สถานะ Web |
| --- | --- | --- | --- |
| `listAdminUsers` | `{search?: string, limit?: 1..500}` | `{users: AdminUser[]}` | ใช้ foundation ได้; ต้องเพิ่ม pagination ก่อน production scale |
| `createAdminUser` | username, nickname, firstName, lastName, password, role, status, optional contact | `{ok, uid}` | ยังไม่เปิด UI |
| `updateAdminUser` | uid, nickname, firstName, lastName, role, status, optional contact | `{ok, uid}` | ยังไม่เปิด UI |
| `deleteAdminUser` | `{uid}` | `{ok, uid}` | ห้ามเปิดจน WEB-04 ผ่าน |

Authorization ปัจจุบันตรวจ Firestore admin record ฝั่ง Function ทุกครั้ง มี callable usage guard แต่ยังต้องเพิ่ม role matrix, App Check policy และ pagination contract

Target authorization และ field policy กำหนดใน `Docs/PERMISSIONS.md`: `support` อ่านข้อมูลที่ mask แล้ว, `operator` ทำเฉพาะ reversible mutation ที่ผ่าน gate, และ `superAdmin` จัดการ role/maintenance ที่ผ่าน gate งาน delete/bulk destructive ยัง deny ทุก role จน `WEB-04` ผ่าน Unknown/stale role หรือ claim/profile ไม่ตรงกันต้อง fail closed ทั้งนี้ backend ปัจจุบันยังไม่ enforce policy นี้จนกว่า `WEB-01-03` จะเสร็จ
