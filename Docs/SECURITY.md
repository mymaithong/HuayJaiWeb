# Security Baseline

- Browser ใช้ Firebase client SDK เท่านั้น ไม่มี Admin SDK/service account
- Privileged mutation ผ่าน callable ที่ตรวจ token/role/input ฝั่ง server
- Production mutation ปิดโดย default จน emulator/security tests ผ่าน
- แสดง field ตาม allowlist และ mask PII ตาม role
- ห้าม log password, token, contact data, health data หรือ callable payload เต็ม
- Destructive action ต้อง re-auth, typed confirmation, reason, audit และ rollback/backup
- ตั้ง CSP, secure headers, App Check, dependency audit และ secret scanning ก่อน deploy
- ใช้ least privilege และมี break-glass account ที่เก็บ/ตรวจสอบตาม policy
- ใช้ target permission matrix และ fail-closed rules ใน `Docs/PERMISSIONS.md`; unknown/stale role หรือ claim/profile mismatch ห้าม mutation
- Versioned roles ใช้ Firestore profile เป็น authoritative source; ตอนนี้ `support/operator` และ mutation ของทุก role ยัง deny จน field masking/authorization/emulator gates ผ่าน
- Hosting security headers/CSP และคำสั่ง dependency/secret checks กำหนดใน `firebase.json` และ `Docs/SECURITY_TESTING.md`; ต้อง verify อีกครั้งบน staging preview ก่อน production

Threats ที่ต้องทดสอบ: privilege escalation, IDOR, self/last-admin lockout, replay/double submit, stale token, XSS, leaked config, unbounded export, audit tampering และ production misconfiguration
