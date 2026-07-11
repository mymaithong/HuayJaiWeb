# HuayJai Web Admin

Foundation สำหรับ Web Admin ของแอป HuayJai ตาม case `WebAdmin001_02`

```bash
cp .env.example .env.local
npm install
npm run dev
```

ก่อนเชื่อม production ให้อ่าน [Docs/Develop.md](Docs/Develop.md), [Docs/CHECKLIST.md](Docs/CHECKLIST.md) และ [Docs/SECURITY.md](Docs/SECURITY.md)

คำสั่งสำคัญ:

```bash
npm run check
npm run sync:check
npm run sync:source
```

สถานะปัจจุบัน: login/role guard/user list foundation พร้อม build แต่ mutation และ deploy production ยังปิดไว้

