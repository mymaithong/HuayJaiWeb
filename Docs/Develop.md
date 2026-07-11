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
2. `ensureAdmin` ตรวจ `users/{uid}.isAdmin` หรือ `role=admin`; ยังไม่มี role ย่อยตาม design
3. `deleteAdminUser` ป้องกันลบตัวเอง แต่ต้อง audit ว่าลบ subcollections และ cross-root relationships ครบหรือไม่ก่อนเปิดใช้
4. update status ทำให้ Auth disabled แต่ต้องกำหนด refresh-token revocation/session behavior ให้ชัด
5. Web Firebase app config ยังต้องสร้าง/นำค่าจาก Firebase Console มาใส่ `.env.local`; config ฝั่ง client ไม่ใช่ secret แต่ห้ามใส่ server credential

## Definition of Done ต่อหนึ่ง case

- checklist และ docs ตรงกับ code
- authorization ฝั่ง server ไม่อาศัยการซ่อนปุ่ม
- query bounded และบอก read/write pattern
- test ผ่านจริง ไม่มี production data ใน fixture/log
- deploy/rollback/cost impact ระบุชัด

