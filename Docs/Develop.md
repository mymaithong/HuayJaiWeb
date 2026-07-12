# Develop — คู่มือและ Prompt สำหรับ Project HuayJai Web Admin

## เป้าหมาย

สร้าง Web Admin สำหรับจัดการผู้ใช้ สถานะบัญชี audit/activity, cost estimate, maintenance mode และ monitoring โดยใช้ Firebase backend เดียวกับ HuayJai อย่างปลอดภัยและประหยัด

## วิธีเริ่ม Project ใหม่

1. เปิด Project ที่ `/Users/touch/Projects/HuayJaiWeb`
2. ให้ ChatGPT อ่าน `AGENTS.md`, `CLAUDE.md`, `Docs/CHECKLIST.md`, `Docs/CHANGE_CONTROL.md`, `Docs/API_CONTRACT.md`, `Docs/SECURITY.md`
3. รัน `npm run sync:check` ก่อนทุก case ที่เกี่ยวกับ App/backend contract
4. เลือก checklist เพียงหนึ่งกลุ่มที่ dependency พร้อม
5. หลังแก้ให้รัน `npm run check`, tests เฉพาะส่วน และติ๊ก checklist พร้อม deploy/cost impact

## Prompt สำหรับนำไปใช้ใน Project ใหม่

```text
คุณกำลังพัฒนา HuayJai Web Admin ที่ /Users/touch/Projects/HuayJaiWeb

ก่อนทำงานให้อ่าน AGENTS.md, CLAUDE.md, Docs/Develop.md, Docs/CHECKLIST.md,
Docs/CHANGE_CONTROL.md, Docs/API_CONTRACT.md และ Docs/SECURITY.md ให้ครบ
จากนั้นรัน npm run sync:check เพื่อตรวจว่า contract snapshot จาก
/Users/touch/Projects/HuayJai ยังตรงกันหรือไม่

ให้ทำงานต่อจาก checklist ที่ dependency พร้อมที่สุด โดยระบุ process id WEB-* ก่อนเริ่ม
ห้ามใส่ service account/private key ใน browser หรือ repo
ห้ามให้ client ทำ privileged Firestore/Auth mutation โดยตรง
ห้าม query/listener แบบไม่จำกัด และห้ามเปิด destructive mutation ใน production
จนกว่า authorization, audit, backup/rollback และ emulator tests จะผ่าน

เมื่อทำเสร็จ:
1. ติ๊ก Docs/CHECKLIST.md เฉพาะรายการที่พิสูจน์แล้ว
2. อัปเดต spec/contract/change log ที่เกี่ยวข้อง
3. รัน npm run check และ tests เฉพาะส่วน
4. สรุป App deploy, Web deploy, Functions deploy, firestore.rules/indexes deploy
   และ Firebase/GCP cost impact ทุกครั้ง

งานที่ต้องทำใน case นี้: <ใส่งานที่ต้องการ>
```

## สิ่งที่ต้องทำเพิ่มจากคำขอเดิม

- แยก environment dev/staging/production และห้ามใช้ production เป็นสนามทดสอบ
- permission matrix และ last-admin/break-glass policy
- App Check, CSP, dependency/security scanning และ secret scanning
- audit log แบบ append-only, reason/ticket/correlation id และ retention ตาม PDPA
- backup/delete/restore drill ก่อนเปิดปุ่มลบ
- pagination/search contract จริงแทนการโหลด Auth users batch แรก
- feature flag ค่าเริ่มต้น OFF สำหรับ mutation production
- Emulator seed/test data ที่ไม่มีข้อมูลบุคคลจริง
- accessibility, responsive layout และข้อความไทย/อังกฤษ
- monitoring/budget alert/log retention พร้อมห้าม polling ถี่
- CI quality gates, preview deploy, smoke test และ rollback runbook
- ownership/version/change-control ระหว่าง App, Functions และ Web Admin

## ข้อค้นพบจาก backend ปัจจุบัน

1. `listAdminUsers` รับ `limit` แต่ยังใช้ `auth.listUsers(limit)` หน้าแรกและค้นใน memory จึงยังไม่ใช่ pagination/search production ที่สมบูรณ์
2. `ensureAdmin(callerUid, permission)` รองรับ `adminRole/adminRoleVersion=1.0.0` แล้วและอ่าน caller profile 1 document ต่อ callable; legacy fallback ใช้เฉพาะก่อนเริ่ม migration
3. `deleteAdminUser` ป้องกันลบตัวเอง แต่ต้อง audit ว่าลบ subcollections และ cross-root relationships ครบหรือไม่ก่อนเปิดใช้
4. update status ทำให้ Auth disabled แต่ต้องกำหนด refresh-token revocation/session behavior ให้ชัด
5. Web Firebase app config ยังต้องสร้าง/นำค่าจาก Firebase Console มาใส่ `.env.local`; config ฝั่ง client ไม่ใช่ secret แต่ห้ามใส่ server credential

## Definition of Done ต่อหนึ่ง case

- checklist และ docs ตรงกับ code
- authorization ฝั่ง server ไม่อาศัยการซ่อนปุ่ม
- query bounded และบอก read/write pattern
- test ผ่านจริง ไม่มี production data ใน fixture/log
- deploy/rollback/cost impact ระบุชัด

## Authorization สำหรับโปรแกรมเมอร์ (`WEB-01-03`)

- Source จริงอยู่ที่ `/Users/touch/Projects/HuayJai/functions/src/adminAuthorization.ts`; Browser ไม่มี Admin SDK และไม่มีสิทธิ์ตัดสิน authorization สุดท้าย
- Profile ใหม่ใช้ `adminRole: support | operator | superAdmin` คู่กับ `adminRoleVersion: "1.0.0"` เสมอ ห้ามเขียนเพียง field เดียว
- Function เรียก `ensureAdmin(callerUid, permission)` และอ่าน `users/{callerUid}` 1 ครั้งต่อ request ไม่มี listener, scan หรือ polling
- Target matrix อนุญาต `support/operator` หลัง field/mutation gates แต่ implementation ปัจจุบัน deny ทั้งสอง role ไว้ก่อน เพราะ list ยังไม่ mask (`WEB-02-05`) และ mutation allowlist ยังไม่ผ่าน (`WEB-03`); versioned `superAdmin` ใช้ list ได้เท่านั้น ส่วน create/update/delete/clear-all ยัง deny
- บัญชี legacy ที่มี `isAdmin=true` หรือ `role=admin` ยังทำงานเมื่อไม่มี versioned fields เท่านั้น เพื่อไม่ทำให้ Flutter Admin เดิมหยุดทันที
- ไม่มี custom role claim จึงไม่ต้อง force `getIdToken(true)` หลังเปลี่ยน role; callable ถัดไปเห็นค่าใหม่ทันที ส่วน Web อ่าน profile ใหม่ตอน auth session เริ่ม หากเปลี่ยน role ระหว่างเปิดหน้าให้ sign out/in หรือ reload profile

### วิธีทดสอบ authorization

ใช้ Node 22+ ตาม `functions/package.json`:

```bash
cd /Users/touch/Projects/HuayJai/functions
npm install
npm run lint
npm run test:admin-auth
```

Test suite ต้องผ่าน 6 cases: non-admin/unknown role, support pre-mask deny, operator pre-gate deny, superAdmin mutation/destructive deny, version mismatch fail-closed และ legacy fallback จากนั้นทดสอบ emulator ใน `WEB-01-07` ก่อน production deploy; ห้ามใช้ production user data เป็น fixture

Web quality gate:

```bash
cd /Users/touch/Projects/HuayJaiWeb
npm run sync:check
npm run check
```

ก่อน deploy ให้ตั้ง versioned role ใน staging/emulator พร้อมกันทั้งสอง fields ทดสอบ list/create/update ตาม matrix และยืนยันว่า delete/clear-all ถูกปฏิเสธ Rollback โดยปิด Web mutation และ rollback Functions; หากจำเป็นต้องกลับ legacy ต้องลบทั้ง `adminRole` และ `adminRoleVersion` ผ่าน trusted Admin tooling เท่านั้น

## Security headers และ dependency audit (`WEB-01-06`)

รายละเอียด header, CSP allowlist, local checks และ preview test อยู่ใน `Docs/SECURITY_TESTING.md` คำสั่งมาตรฐานคือ `npm run check:security` และต้องรันคู่กับ `npm run check` ก่อน deploy ห้ามเพิ่ม wildcard/`unsafe-inline`/`unsafe-eval` เพื่อแก้ CSP แบบชั่วคราว
