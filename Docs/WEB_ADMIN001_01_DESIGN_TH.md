# WebAdmin001_01 — แนวทางสร้าง Web Admin สำหรับ HuayJai

อัปเดต: 2026-07-11  
สถานะ: เอกสารออกแบบ ยังไม่ได้สร้างหรือ deploy Web Admin

## สรุปคำแนะนำ

ทำได้ และควรแยก Web Admin เป็นโฟลเดอร์ใหม่ แต่ให้อยู่ใน repository เดียวกับ HuayJai ช่วงแรก เพื่อใช้ schema, Functions, rules และเอกสารชุดเดียวกัน

- Frontend: **React + TypeScript + Vite**
- UI: Material UI หรือ Tailwind CSS เลือกอย่างใดอย่างหนึ่ง
- Login: Firebase Authentication เดิม
- งานสิทธิ์สูง: Firebase Callable Functions + Firebase Admin SDK ฝั่ง server เท่านั้น
- Hosting: **Firebase Hosting** เพราะใช้ Firebase project เดิม ตั้งค่าง่าย และ static hosting มี no-cost quota
- โครงสร้าง: เพิ่ม `web_admin/` ใน repo นี้ ไม่ควรคัดลอก source app ทั้งก้อนไปอีก repo

คำว่า “ฟรี” หมายถึงไม่มีค่า hosting เพิ่มเมื่อใช้อยู่ใน no-cost quota ไม่ได้แปลว่าระบบทั้งหมดไม่มีต้นทุน เพราะ Firestore, Functions, Logs และบริการ Firebase/GCP เดิมยังนับตามการใช้งาน

## ความสามารถที่ทำได้

| ความต้องการ | ทำได้หรือไม่ | แนวทางที่ปลอดภัย |
| --- | --- | --- |
| ดู/ค้นหารายชื่อผู้ใช้ | ได้ | callable แบบแบ่งหน้าและจำกัดจำนวน ไม่เปิด listener ทั้ง collection |
| เพิ่มผู้ใช้ | ได้ | Callable Function เรียก Admin SDK และสร้าง Auth/Firestore/index ให้สอดคล้อง |
| แก้ข้อมูลผู้ใช้ | ได้ | แก้เฉพาะ field ที่อนุญาตผ่าน callable พร้อม validation |
| Enable/Disable บัญชี | ได้ | `FirebaseAuth.updateUser({disabled})`; revoke session ตามนโยบาย |
| ลบผู้ใช้ | ได้ | backup ก่อน, ยืนยันซ้ำ, ลบ Auth + Firestore paths/index/relationship ให้ครบ |
| ดูประวัติการเข้าใช้ | ได้บางส่วน | Auth มี creation/last sign-in; ประวัติละเอียดต้องออกแบบ audit/activity events เพิ่ม |
| ดูค่าใช้จ่ายรายผู้ใช้ | ประมาณการได้ | เก็บ usage counters จาก server และระบุว่าไม่ใช่ใบแจ้งหนี้จริง |
| เปิด/ปิดแอปช่วงปรับปรุง | ได้ | global maintenance config + client enforcement + admin bypass |
| Monitor ระบบ | ได้ | health endpoint, error counters, scheduler status และ bounded summaries |

## ภาษาและโฮสต์

### ตัวเลือกที่แนะนำ: React + TypeScript บน Firebase Hosting

1. TypeScript ใช้ภาษาเดียวกับ `functions/src/index.ts` จึงแชร์ type/validation และให้ ChatGPT ช่วยพัฒนาได้ตรงบริบท
2. React เหมาะกับตาราง, filter, form, role guard และ dashboard
3. Vite สร้าง static files ซึ่ง deploy บน Firebase Hosting ได้ง่าย
4. Firebase Hosting อยู่ในระบบ Firebase เดิม ลด config และบัญชีที่ต้องดูแล

Firebase Hosting ให้ no-cost quota สำหรับ storage และ data transfer แต่ถ้าเกิน quota บน Spark เว็บอาจถูกระงับจนรอบถัดไปหรือจำเป็นต้องใช้ Blaze จึงต้องตั้ง budget alert และดู Usage dashboard:

- [Firebase Hosting usage, quotas and pricing](https://firebase.google.com/docs/hosting/usage-quotas-pricing)
- [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)

ตัวเลือกสำรองคือ Cloudflare Pages ซึ่งเหมาะกับ static frontend แต่ backend สิทธิ์สูงยังควรอยู่ใน Firebase Functions ทำให้ต้องดูแลสองระบบ ส่วน Flutter Web ใช้ความรู้ Dart เดิมได้ แต่ ecosystem ของ admin table/dashboard มักไม่คล่องเท่า React สำหรับงานนี้

## สถาปัตยกรรมความปลอดภัย

```mermaid
flowchart LR
    A["Admin browser"] -->|"Firebase Auth ID token"| B["React Web Admin"]
    B -->|"Callable HTTPS"]| C["Cloud Functions"]
    C --> D["ตรวจ custom claim + App Check + validation"]
    D --> E["Firebase Admin SDK"]
    E --> F["Firebase Auth"]
    E --> G["Firestore"]
    E --> H["Audit log"]
```

- ห้ามใส่ service-account JSON หรือ Admin SDK credential ใน browser/repository
- ห้ามให้ frontend เขียน `users`, `usernames`, indexes หรือ audit logs ด้วยสิทธิ์กว้าง
- ทุกคำสั่งต้องตรวจ admin role ฝั่ง Functions แม้ UI ซ่อนปุ่มแล้ว
- แยก role เช่น `support`, `operator`, `superAdmin` ตาม least privilege
- งาน delete, maintenance และ reset ต้อง re-authenticate, พิมพ์คำยืนยัน และบันทึก before/after audit
- ป้องกัน admin ปิด/ลบตัวเองและป้องกันการลบ super admin คนสุดท้าย
- ไม่แสดง contact, token, health data หรือ secrets เกินหน้าที่ของ role

Admin SDK รองรับ create/list/update/disable/delete user จาก secure server environment: [Firebase Admin — Manage Users](https://firebase.google.com/docs/auth/admin/manage-users)

## แผนพัฒนา

### ระยะ 1 — ใช้งานขั้นต่ำและปลอดภัย

1. Admin login + role guard
2. User list แบบ server pagination และ search ด้วย index ที่กำหนด
3. User detail แยกข้อมูล Auth และ profile
4. Enable/Disable พร้อม revoke session ตามนโยบาย
5. Edit เฉพาะ field ที่อนุญาต
6. Audit log ของ admin ทุก mutation

### ระยะ 2 — งานเสี่ยง

1. Create user ที่รักษา `users`, `usernames`, email/phone indexes ให้ตรงกัน
2. Backup user ก่อนลบ
3. Delete/clear user แบบ preview path ก่อนทำจริง
4. Restore workflow และ incident recovery

### ระยะ 3 — Operations

1. Maintenance mode / minimum supported version
2. Health status ของ Functions/Scheduler/Firestore
3. Notification delivery summary
4. Usage/cost estimate รายผู้ใช้
5. Export report แบบจำกัดช่วงเวลาและจำนวน row

## การเปิด/ปิดแอปช่วงปรับปรุง

ควรเพิ่ม config ส่วนกลางในอนาคต เช่น `maintenance.enabled`, ข้อความไทย/อังกฤษ, เวลาเริ่ม/จบ, minimum app version และผู้แก้ไข Mobile app ต้องอ่านแบบประหยัดและแสดงหน้า maintenance ที่ยังคงช่องทางฉุกเฉินหรือข้อมูล local ตาม product decision

ไม่ควรปิด Firebase project หรือ disable services ทั้งหมด เพราะอาจกระทบ Auth, notification และการกู้ระบบ ฟีเจอร์นี้จะเป็น app-flow/schema/rules/functions change ในอนาคต ต้องออกแบบและทดสอบแยก; เอกสารฉบับนี้ยังไม่เพิ่ม behavior ดังกล่าว

## ประวัติการใช้งานและค่าใช้จ่ายรายคน

Auth metadata ให้วันที่สร้างและ last sign-in ได้ ส่วน login history/check-in/reminder/admin mutation แบบละเอียดต้องกำหนด event schema และ retention ตาม PDPA ไม่ควรเก็บทุก screen view เพราะเพิ่มข้อมูลส่วนบุคคลและต้นทุน

Firebase billing ไม่ได้แจกแจง Firestore/Functions เป็นใบเสร็จต่อ UID โดยอัตโนมัติ จึงทำได้เพียงค่าประมาณจากจำนวน check-ins, reminder acknowledgements, notifications, emails, tasks, reports และ admin operations ที่วัดจาก server ได้

อย่าเพิ่ม write counter ทุก action โดยไม่จำเป็น เพราะ counter เองมีต้นทุน แนะนำ aggregate รายวัน/เดือนจาก event เดิม หรือเก็บเฉพาะ operation ต้นทุนสูง และต้องติดป้ายว่าเป็น estimate ไม่ใช่ยอดเรียกเก็บจริง

## ผลกระทบด้านต้นทุนเมื่อสร้างจริง

- Hosting static มีโอกาสอยู่ใน no-cost quota สำหรับทีม admin ขนาดเล็ก
- list users ต้อง pagination เช่น 25–50 รายการต่อหน้า ห้าม `.snapshots()` ผู้ใช้ทั้งหมด
- dashboard โหลดเมื่อเปิด/refresh หรือ cache เป็นช่วง ห้าม polling ถี่
- audit log เพิ่มอย่างน้อย 1 write ต่อ mutation ซึ่งสมเหตุผลด้านความปลอดภัย
- cost aggregation อาจเพิ่ม reads/writes/Functions จึงต้อง review budget ก่อน implement
- Callable Functions ไม่รับประกันว่าใช้ฟรีทั้งหมดแม้ hosting ฟรี

## เปิดโปรเจกต์ใหม่และใช้ ChatGPT พัฒนา

ทำได้ โดยแนะนำโครงสร้าง:

```text
HuayJai/
  lib/                 # Flutter app เดิม
  functions/           # backend เดิม
  web_admin/           # React + TypeScript ใหม่
  shared/              # schema/type ที่แชร์ได้ในอนาคต
  docs/
  firestore.rules
  firebase.json
  ProcessMapping.md
```

repo เดียวช่วยให้ ChatGPT อ่าน `AGENTS.md`, `CLAUDE.md`, `ProcessMapping.md`, schema, rules และ Functions เดิมได้โดยไม่คัดลอกความลับ เปิด Codex/ChatGPT ที่ root `HuayJai` แล้วระบุ case `WebAdmin001_xx` และขอบเขต `web_admin/` กับ backend ที่จำเป็น

ถ้าต้องแยก repository ให้ย้ายเฉพาะ API contract/shared types/เอกสารที่ไม่ลับ ห้ามคัดลอก `.env`, service-account JSON, private keys, backup user data หรือ production exports และต้องมีวิธี sync schema/rules/version

## Checklist ก่อนเริ่ม

- [ ] ยืนยันสิทธิ์ `support`, `operator`, `superAdmin`
- [ ] กำหนด field ที่แต่ละ role ดู/แก้ได้
- [ ] กำหนด backup/delete/restore policy
- [ ] กำหนด activity events และ retention ตาม PDPA
- [ ] กำหนดความหมายของ cost estimate
- [ ] ออกแบบ maintenance UX ของ Android/iOS
- [ ] ทำ threat model และทดสอบ Emulator ก่อน production
- [ ] ตั้ง budget alert และตรวจ Hosting/Firestore/Functions usage
- [ ] ทดสอบ authorization, self-lockout, last-admin guard และ audit log

## Deploy impact ของ WebAdmin001_01

- App deploy: ไม่ต้อง deploy
- Functions deploy: ไม่ต้อง deploy
- `firestore.rules` deploy: ไม่ต้อง deploy
- Firebase Hosting deploy: ไม่ต้อง deploy
- Firebase/GCP cost: ไม่เปลี่ยน เพราะเป็นเอกสารออกแบบเท่านั้น

