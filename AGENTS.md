# AGENTS.md — HuayJai Web Admin

อ่านไฟล์นี้ก่อนทำงานทุก case แล้วอ่าน `CLAUDE.md`, `Docs/CHECKLIST.md`, `Docs/CHANGE_CONTROL.md` และ spec ที่เกี่ยวข้อง

## Mandatory workflow

1. เริ่มทุก case ด้วยการระบุ process id `WEB-*` จาก `Docs/CHECKLIST.md`
2. ห้ามทำงานรายการที่เป็น dependency/blocker โดยไม่ตรวจ prerequisite
3. เมื่อทำเสร็จให้ติ๊ก checklist พร้อมวันที่ หลักฐาน test และ deploy impact
4. การเปลี่ยน contract ที่ App และ Web Admin ใช้ร่วมกัน ต้องทำตาม `Docs/CHANGE_CONTROL.md`
5. ห้ามใส่ service account, private key, production export, user backup หรือ `.env` จริงใน repo
6. งานสิทธิ์สูงต้องผ่าน Functions/Admin SDK ห้ามใช้ Firebase Admin SDK ใน browser
7. ทุก query ต้อง bounded/paginated ห้าม listener หรือ scan ทั้ง `users`, `auditLogs`, incidents หรือ collection ใหญ่
8. ก่อน mutation เสี่ยงต้องมี authorization test, audit log, confirmation และ rollback/backup plan
9. รัน `npm run check` และ test เฉพาะส่วนที่แตะ ถ้ารันไม่ได้ให้บอกเหตุผล
10. คำตอบสุดท้ายต้องระบุ Web deploy, Functions deploy, Firestore rules/index deploy, App deploy และ cost impact

## Source of truth

1. คำสั่งล่าสุดของผู้ใช้
2. `Docs/CHECKLIST.md`
3. `Docs/contracts/` และ `Docs/CHANGE_CONTROL.md`
4. HuayJai app repo `/Users/touch/Projects/HuayJai` สำหรับ runtime source จริง
5. `Docs/Source/*snapshot*` เป็น snapshot อ้างอิง อาจล้าสมัย ต้องรัน `npm run sync:check`

## Git

ห้าม commit, push, reset, amend หรือสร้าง PR ถ้าผู้ใช้ไม่ได้สั่ง และห้าม revert งานผู้อื่น

