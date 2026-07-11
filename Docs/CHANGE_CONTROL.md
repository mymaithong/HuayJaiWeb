# Shared Change Control — App / Functions / Web Admin

## หลักการ

Runtime source อยู่ที่ `/Users/touch/Projects/HuayJai`; snapshot ใน repo นี้มีไว้ช่วยอ่านและตรวจ drift ไม่ใช่ source of truth

ทุก shared contract ต้องมี:

- `contractVersion` แบบ `MAJOR.MINOR.PATCH`
- owner และ consumers
- schema/request/response/error codes
- compatibility และ migration/rollback plan
- App/Web/Functions/Rules/Indexes deploy matrix
- effective date และ cost impact

## ระดับการเปลี่ยน

- PATCH: เอกสาร/คำอธิบาย หรือ optional behavior ที่ backward compatible
- MINOR: เพิ่ม optional field/endpoint/enum โดย consumer เก่ายังทำงาน
- MAJOR: rename/remove/เปลี่ยน required field/permission/semantics ต้อง coordinated release

## Workflow

1. สร้าง change proposal ใน `Docs/changes/CHANGE-<date>-<name>.md`
2. ระบุ affected process ids ของทั้ง App (`ADMIN/CF/FP/...`) และ Web (`WEB-*`)
3. อัปเดต `Docs/contracts/huayjai-admin-contract.json` ก่อนหรือพร้อม backend implementation
4. อัปเดต source repo schema/rules/Functions/ProcessMapping ตาม AGENTS ของ App
5. รัน tests และ deploy producer แบบ backward compatible ก่อน consumer เมื่อทำได้
6. รัน `npm run sync:source` เพื่อ refresh snapshot/hash แล้วตรวจ diff
7. อัปเดต Web code/checklist และทดสอบ staging
8. ระบุ rollback และค่อยลบ legacy contract ใน release ถัดไป

ห้ามแก้ snapshot ด้วยมือ ให้ sync จาก source repo และ review diff ทุกครั้ง

