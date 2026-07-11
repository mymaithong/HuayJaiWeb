# HuayJai Firestore Schema

เอกสารนี้สรุป schema ที่เห็นจากโค้ดปัจจุบันใน client, functions, และ rules

อัปเดตตาม repo เมื่อ `2026-07-06`

> คำที่ใช้ใน flow ปัจจุบัน:
> - “รายงานสุขภาพประจำวัน” = หน้า Home และ collection `checkins`
> - “Health/Medication Reminder” = reminder กลุ่มเตือนสุขภาพ/ยา
> - `sendReminderFcm` = server task ที่ส่ง email / schedule escalation / occurrence ถัดไป
> - Cost001_07: `sendReminderFcm` / `escalateToWatchers` are opt-in with
>   `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=ON`; default `OFF` keeps local alarms
>   as the visible reminder path and lets Functions clear server reminder meta.

## 1) Top-level Collections

### `publicRuntime/appUpdate`

Public runtime config for mandatory app updates. The app reads only this single
document at startup and keeps one realtime listener at the root gate so admins
can block outdated builds immediately after deploy without adding polling loops.

Fields:
- `enabled`
- `minSupportedVersionName`
- `minSupportedBuildNumber`
- `message`
- `messageTh`
- `messageEn`
- `title`
- `androidStoreUrl`
- `iosStoreUrl`
- `storeUrl`
- `updatedAt`

Notes:
- Client read path: `publicRuntime/appUpdate` only
- Rules must allow `get` on this doc without sign-in because the gate runs
  before auth/home flow
- Do not use collection list queries for this config; read the fixed doc id only
- Cost pattern: 1 document listener per app session at the root gate; this is a
  deliberate tradeoff to avoid repeated manual checks or broad config scans
- When shipping a breaking release, update this doc with the minimum required
  version/build and the appropriate store URLs before asking users to upgrade

### `users/{uid}`

ฟิลด์ที่โค้ดใช้งานจริงหรือเขียนได้บ่อย:
- profile
  - `email`
  - `contactEmail`
  - `phoneNumber`
  - `phoneHash`
  - `username`
  - `usernameLower`
  - `nickname`
  - `firstName`
  - `lastName`
  - `displayName`
  - `role`
  - `status`
  - `isAdmin`
  - `authProvider`
  - `loginEmail`
  - `profileCompleted`
  - `mode`
- reminder / settings
  - `settings.remindersEnabled` (legacy compatibility)
  - `settings.dailyHealthReportEnabled`
  - `settings.healthMedicationReminderEnabled`
  - `settings.cloudBackupRemindersEnabled`
- scheduler cost index (server-maintained)
  - `scheduler.nextCheckinReminderAt`
  - `scheduler.nextMissedCheckAt`
  - `scheduler.updatedAt`
- subscription / entitlement (read-only foundation in current app build)
  - `subscription.effectiveTier` (`free` | `plus` | `family`)
  - `subscription.source` (`default` | `ios` | `android` | `manual_admin`)
  - `subscription.status` (`active` | `grace` | `expired` | `unknown`; manual/admin notes may also reserve future values such as `canceled` or `pending`)
  - `subscription.productId`
  - `subscription.basePlanId`
  - `subscription.expiresAt`
  - `subscription.lastVerifiedAt`
  - `subscription.updatedAt`
  - `subscription.updatedBy`
- device binding
  - `boundDeviceIdHash`
  - `boundDevicePlatform`
  - `boundDeviceVersion`
  - `boundDeviceCreatedAt`
  - `boundDeviceLastSeenAt`
  - `boundDeviceReleasedAt`
- push token / diagnostics
  - `fcmToken`
  - `pushToken`
  - `fcmTokens[]`
  - `notificationMethods[]`
  - `notificationPermission`
  - `notificationPermissionUpdatedAt`
  - `notificationWebOrigin`
  - `lastTokenSyncState`
  - `lastTokenSyncError`
  - `lastTokenSyncDebug`
  - `lastTokenSyncDebugAt`
  - `lastTokenSyncAt`
- timestamps
  - `createdAt`
  - `updatedAt`

หมายเหตุ:
- runtime ปัจจุบันบังคับ `mode = CARE`
- field บางตัวอาจมีเฉพาะบาง flow หรือบางรอบ migration
- Case108_01 Nick Name: `nickname` คือชื่อที่ใช้แสดงในแอป, Cloud Functions, Scheduler notification, FCM body/title, และ email; แก้ไขได้และซ้ำกับผู้ใช้อื่นได้ ไม่มี uniqueness index
- `firstName` / `lastName` เป็นข้อมูลส่วนบุคคลสำหรับอ้างอิงเท่านั้น ไม่ควรใช้เป็น user-facing display copy
- `displayName` เป็น compatibility field สำหรับระบบเดิม โดย flow ใหม่เขียนให้ mirror จาก `nickname`; legacy records อาจยังเป็นชื่อ-นามสกุล จึงต้องอ่าน `nickname` ก่อนเสมอเมื่อแสดงผล
- `notificationWebOrigin` ใช้เฉพาะ web push flow; บน Android/iOS/macOS ควรถูกลบหรือไม่มี field นี้
- `notificationMethods` ใช้คุมช่องทางแจ้งเตือนของบัญชีนี้ (`fcm`, `email`); ถ้า field ไม่มีหรือเป็น array ว่าง ระบบ backend จะถือว่าเปิดทุก method ไว้เพื่อ compatibility กับ user เก่า
- `boundDeviceIdHash` เขียนผ่าน Cloud Functions `claimDeviceBinding`/`releaseDeviceBinding` เท่านั้น เพื่อป้องกันบัญชีเดียวถูกผูกหลายเครื่องพร้อมกัน
- client เขียน `users/{uid}` ได้เฉพาะ field allowlist ใน `firestore.rules`
- client ห้ามเปลี่ยน `isAdmin`, `roles`, `isPaidVolunteer`
- client ห้ามยกระดับ `role` เป็น `admin`; role admin ต้องแก้ผ่าน trusted backend/Admin SDK เท่านั้น
- `subscription` เป็น Map field ที่อยู่ใน document `users/{uid}` เดียวกัน ไม่ใช่ subcollection; entitlement foundation นี้ใช้สำหรับ Free/Plus/Family gating โดย build ปัจจุบันอ่านเพื่อแสดง plan และคำนวณ limit เท่านั้น ยังไม่เปิด purchase จริง
- ตัวอย่าง manual Plus สำหรับทดสอบ Settings: `subscription = { effectiveTier: "plus", status: "active", source: "manual_admin" }`; เมื่อรีโหลด Settings ต้องเห็น `HuayJai Plus`
- client ไม่ควรและไม่สามารถเขียน `subscription` โดยตรงผ่าน rules ปัจจุบัน เพราะ field นี้ไม่ได้อยู่ใน `safeUserCreateFields()` หรือ `safeUserUpdateFields()`; manual upgrade ต้องทำผ่าน Firebase Console, Admin SDK, หรือ Cloud Function/Admin SDK ที่ trusted เท่านั้น
- เมื่อทำ manual/admin update ให้ใช้ `update()` หรือ `set(..., merge: true)` เพื่อไม่ overwrite field อื่นใน `users/{uid}`; แนะนำเติม `subscription.updatedAt` และ `subscription.updatedBy` เพื่อ audit
- เมื่อเปิด payment production ต้องให้ trusted backend/Admin SDK เป็นผู้ยืนยันและเขียน entitlement จาก store receipt/subscription validation
- `settings.dailyHealthReportEnabled` default = `true`; เมื่อเป็น `false` app จะซ่อนรายงานสุขภาพ/status/schedule/daily monitor และ Cloud Functions จะไม่ run scheduler/reminder/missed flow ของ daily health
- `settings.healthMedicationReminderEnabled` default = `true`; เมื่อเป็น `false` Home จะซ่อน reminder countdown, ยกเลิก local alarm โดยไม่ลบ reminder data, patient watcher-sync จะไม่ schedule alarm, และ Functions reminder Cloud Tasks/FCM/escalation จะ skip; Settings ยังต้องแสดงเมนูตั้งค่า/ประวัติ reminder เพื่อให้เปิดกลับและจัดการ reminder ได้; เมื่อเป็น `true` แต่ไม่มี reminder ที่ enabled อยู่ Home ต้องแสดง empty state ว่ายังไม่ได้ตั้งเตือนสุขภาพ / ยา
- `settings.cloudBackupRemindersEnabled` default = `false`; Cost001_10 paid opt-in flag for server-side Health/Medication Reminder Cloud Tasks. Functions still require `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=ON` and paid tier (`Plus`/`Family`) before creating or continuing reminder Cloud Tasks. Free users remain local-alarm first even if stale data has this field set to `true`.
- `settings.remindersEnabled` เป็น legacy flag ของ local check-in reminder; toggle daily health report ยังเขียนค่าเดียวกันเพื่อให้ compatible กับข้อมูล/เครื่องรุ่นเก่า แต่ Home ปัจจุบันไม่อ่าน field นี้และไม่ schedule local daily check-in reminder แล้ว
- Case85_08 ถอด daily-health next-schedule card ออกจาก Home หลังรายงานแล้ว เพราะซ้ำ/สับสนกับ Health/Medication Reminder และลดงาน background refresh ของหน้าแรก
- Feature toggles เป็น per-user settings: Cloud Scheduler cron ยังรัน global ตามเวลาเดิม แต่ Functions/Cloud Tasks จะอ่าน `users/{uid}.settings` แล้ว skip เฉพาะ user ที่ปิดฟีเจอร์
- Cost001_07 adds a global backend feature gate:
  `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=OFF` by default. When OFF, Functions
  may delete `users/{uid}/reminderSchedule/{collection_id}` meta docs and will
  not enqueue new reminder Cloud Tasks. This is Admin SDK cleanup and does not
  require a Firestore Rules change.
- `scheduler.nextCheckinReminderAt` และ `scheduler.nextMissedCheckAt` เป็น field ที่ Cloud Functions ใช้ query เฉพาะผู้ใช้ที่ถึงเวลาตรวจ daily health จริง เพื่อลด Firestore read ops จากการกวาด `users/*` ทุก 10 นาที; client ไม่ควรเขียน field กลุ่มนี้เอง
- Case89_01: `Daily Monitor` ถูกปิดแบบ global release flag ใน version 1 เพิ่มเติมจาก per-user settings เดิม ดังนั้น app จะซ่อนเมนูและ runtime ปัจจุบันไม่ควรสร้าง event ใหม่ใน `users/{uid}/dailyMonitor/*` ถ้ายังไม่ได้เปิด feature กลับ
- Case90_01: `account phone auth / phone verification` ถูกปิดแบบ global release flag ใน version 1 เพิ่มเติมจาก flow เดิม ดังนั้น app/runtime ปัจจุบันไม่ควรสร้าง `phoneHashes/{phoneHash}` ใหม่จาก register/profile/login flow ใหม่ แต่ field/schema เดิมยังคงไว้เพื่อรองรับการเปิด feature กลับ
- Case91_01: `Emergency Contacts` ถูกปิดแบบ global release flag ใน version 1 ดังนั้น normal app flow จะไม่เปิดหน้า CRUD นี้ และ functions dispatch ปัจจุบันไม่ควรอ่าน recipient class `CONTACT` แม้ subcollection เดิมยังคง schema ไว้เพื่อรองรับการเปิด feature กลับ

Subcollections:
- `consents/{id}`
- `schedules/{id}`
- `checkins/{dateKey}`
- `dailyMonitor/{dateKey}`
- `deviceTokens/{tokenHash}`
- `emergencyContacts/{contactId}`
- `sharedReminders/{reminderId}`
- `reminderAcks/{ackId}`
- `reminderEscalations/{eventId}`
- `watcherReminders/{reminderId}`
- `watchers/{watcherId}` patient-owned mirror of accepted caregivers
- `checkinReminders/{dateKey}` server-only marker

### `users/{uid}/sharedReminders/{reminderId}`

Fields:
- `title`
- `note`
- `timeOfDay` (`HH:mm`)
- `daysOfWeek` (array of `1..7`; empty means every day unless `scheduledDates` is set)
- `scheduledDate` (optional `YYYY-MM-DD`; legacy first selected one-time date)
- `scheduledDates` (optional array of `YYYY-MM-DD`; one-time reminder dates)
- `enabled`
- `reminderType` (`normal`, `bloodPressure`)
- `notifyWatchers`
- `escalationWindowSeconds`
- `updatedAt`

หมายเหตุ:
- path นี้เก็บ reminder ที่ผู้ป่วยสร้างเองและ sync ให้ Watcher เห็น/แก้ไขได้ รวมถึงใช้ restore กลับเข้า local `health_reminders_v1` หลังผู้ใช้ล้างข้อมูลเครื่องแล้ว sign-in กลับมาใหม่
- ถ้า `scheduledDates` มีค่า ระบบจะใช้เป็นการแจ้งเตือนครั้งเดียวตามวันที่ที่เลือกหลายวันและเวลาเดียวกัน โดยไม่ใช้ repeat จาก `daysOfWeek`
- `scheduledDate` ยังเขียนเป็นค่าแรกเพื่อรองรับข้อมูล/แอปเวอร์ชันเก่าที่อ่านได้เพียงวันเดียว
- ถ้าไม่มี `scheduledDates`/`scheduledDate` ข้อมูลเดิมยังใช้ `daysOfWeek` เหมือนเดิม: array ว่าง = ทุกวัน, มีค่า = วันที่เลือกซ้ำรายสัปดาห์

### `users/{uid}/watcherReminders/{reminderId}`

Fields:
- `title`
- `note`
- `timeOfDay` (`HH:mm`)
- `daysOfWeek` (array of `1..7`; empty means every day unless `scheduledDates` is set)
- `scheduledDate` (optional `YYYY-MM-DD`; legacy first selected one-time date)
- `scheduledDates` (optional array of `YYYY-MM-DD`; one-time reminder dates)
- `enabled`
- `reminderType` (`normal`, `bloodPressure`)
- `notifyWatchers`
- `escalationWindowSeconds`
- `managedByWatcherId`
- `createdAt`
- `updatedAt`

หมายเหตุ:
- path นี้เก็บ reminder ที่ Watcher สร้าง/แก้ให้ผู้ป่วย และเครื่องผู้ป่วยจะ sync มาตั้ง local alarm
- `scheduledDates` เป็น optional เพื่อให้ reminder เก่าที่ยังไม่มี field นี้ยังทำงานด้วย repeat rule เดิม และ `scheduledDate` เดิมยังถูกอ่านเป็นหนึ่งรายการใน list
- เมื่อ patient หรือ watcher ถอนความเชื่อมต่อผ่านหน้า `เพิ่ม/ลบ ผู้ดูแล` แอปต้องลบ reminder ใน path นี้ที่ `managedByWatcherId == watcherId` ก่อนลบ `watchers/{watcherId}/subscriptions/{uid}` เพื่อให้ watcher ยังมีสิทธิ์ลบข้อมูลได้
- ถ้ามี reminder ค้างจากข้อมูลเก่า ให้ใช้ `scripts/delete_stale_watcher_reminders.cjs`; สคริปต์จะลบทั้ง `watcherReminders/{reminderId}` และ schedule meta `reminderSchedule/watcherReminders_{reminderId}`

### `users/{uid}/watchers/{watcherId}`

Fields:
- `watcherId`
- `inviteCode`
- `status` (`ACTIVE`)
- `acceptedAt`
- `displayName`
- `nickname`
- `photoUrl`
- `updatedAt`

หมายเหตุ:
- เป็น mirror ที่ patient-owned เพื่อให้ผู้รับการดูแลเห็นรายชื่อผู้ดูแลของตนเองได้โดยตรงใน Settings
- เขียนเมื่อ watcher กดยอมรับ invite สำเร็จ และลบได้เมื่อ patient หรือ watcher ถอนความเชื่อมต่อผ่านหน้า `เพิ่ม/ลบ ผู้ดูแล`
- ข้อมูล legacy backfill เขียนได้เมื่อ `watchers/{watcherId}/subscriptions/{uid}` มีอยู่จริง เพื่อรองรับผู้ใช้ที่เชื่อมต่อ watcher ก่อนเพิ่ม mirror path นี้
- ผู้ใช้แต่ละคนอ่านได้เฉพาะ watchers ของตัวเองเท่านั้น

### `usernames/{usernameLower}`

ใช้บังคับความ unique ของ username

Fields:
- `uid`
- `username`
- `usernameLower`
- `loginEmail`
- `createdAt`
- `updatedAt`

### `contactEmailHashes/{emailHash}`

ใช้บังคับความ unique ของ `contactEmail` โดยเก็บ hash ของ email ที่ normalize แล้ว
ถ้า `contactEmail` ว่าง จะไม่สร้าง document ใน collection นี้
เมื่อ Admin ลบผู้ใช้ผ่าน `deleteAdminUser` ต้องลบ doc นี้ถ้า `uid` ยังเป็นผู้ใช้ที่ถูกลบ เพื่อคืน email ให้สมัครใหม่ได้
`completeUsernamePasswordRegistration` จะถือว่า doc นี้เป็น stale และเขียนทับได้ถ้า `uid` เดิมไม่มี `users/{uid}` แล้ว

Fields:
- `uid`
- `updatedAt`

### `phoneHashes/{phoneHash}`

reverse mapping และ uniqueness index ของเบอร์โทรแบบ hash
เมื่อ Admin ลบผู้ใช้ผ่าน `deleteAdminUser` ต้องลบ doc นี้ถ้า `uid` ยังเป็นผู้ใช้ที่ถูกลบ เพื่อคืนเบอร์ให้ใช้ใหม่ได้
`completeUsernamePasswordRegistration` จะถือว่า doc นี้เป็น stale และเขียนทับได้ถ้า `uid` เดิมไม่มี `users/{uid}` แล้ว

Fields:
- `uid`
- `createdAt`
- `updatedAt`

### `auditLogs/{logId}`

ใช้เก็บ audit trail จากทั้ง client และ backend

Fields ที่พบบ่อย:
- `userId`
- `event` หรือ `eventName`
- `incidentId`
- `dateKey`
- `channel`
- `status`
- `recipientClass`
- `recipientCount`
- `createdAt`
- `source`

### `watcherInvites/{code}`

Fields:
- `code`
- `userId`
- `status` (`PENDING`, `ACCEPTED`)
- `acceptedBy`
- `acceptedAt`
- `createdAt`

### `watchers/{watcherId}`

root document ของ watcher account

Fields:
- `updatedAt`

Subcollection `subscriptions/{userId}`:
- `userId`
- `inviteCode`
- `readOnly`
- `status`
- `acceptedAt`

Security:
- create/update subscription ต้องมี accepted invite ที่ตรงกับ `inviteCode`
- ห้าม watcher สร้าง subscription ไปยัง patient เองโดยไม่มี invite
- delete ทำได้โดย watcher เจ้าของ doc หรือ patient ที่ต้องการถอนผู้ดูแลของตนเอง; rules ตรวจได้ทั้ง path wildcard `userId` และ `resource.data.userId` เพื่อรองรับข้อมูล/เอกสารเดิมที่อาจมี doc id ไม่ตรงกับ field; client ต้องลบคู่กับ `users/{userId}/watchers/{watcherId}` เพื่อไม่ให้ mirror ค้าง

### `incidents/{incidentId}`

Fields ที่ functions ใช้งาน:
- `userId`
- `dateKey`
- `reason`
- `status` (`OPEN`, `ACKED`)
- `createdAt`
- `ackedAt`
- `ackedBy`
- `assignedVolunteerId`
- `authorityRefId`
- `notificationDispatch`
  - `push.dispatched` (`boolean`)
  - `push.status` (`SENT`, `MOCKED`)
  - `push.recipientCount`
  - `push.dispatchedAt`
  - `line.dispatched` (`boolean`)
  - `line.status` (`SENT`, `MOCKED`)
  - `line.recipientCount`
  - `line.dispatchedAt`
  - `email.dispatched` (`boolean`)
  - `email.status` (`SENT`, `MOCKED`)
  - `email.recipientCount`
  - `email.dispatchedAt`
  - `lastSweepAt`

Cost001_05 note: `notificationDispatch` is the idempotency source for
`dispatchIncidentNotifications`. Functions should check this field before
collecting recipients so an `OPEN` missed-check-in incident does not re-read
recipient fan-out or query `auditLogs` every scheduler sweep.

Subcollection `logs/{logId}`:
- `event`
- `eventName`
- `status`
- `channel`
- `createdAt`
- `createdBy`
- `actionNote`

### `monitoringTasks/{taskId}`

Fields:
- `userId`
- `dateKey`
- `status` (`PENDING`, `CONFIRMED`, `ESCALATED`)
- `createdAt`
- `confirmedAt`
- `confirmedBy`
- `actionNote`

Subcollection `logs/{logId}`:
- `type`
- `createdAt`
- `createdBy`
- `actionNote`

หมายเหตุ:
- หลัง Case74_03 scheduler `generateDailyMonitoringTasks` จะข้าม user ที่เป็น admin เพื่อไม่ให้ระบบสร้าง task กลับมาทันทีหลัง reset ข้อมูลทดสอบ

### `compensationRecords/{recordId}`

Fields:
- `taskId`
- `userId`
- `dateKey`
- `taskStatus`
- `createdAt`

### `authorityNotifications/{refId}`

Fields:
- `incidentId`
- `userId`
- `dateKey`
- `channel`
- `status`
- `createdAt`

### `functionUsageGuards/{guardId}`

ใช้โดย Cloud Functions สำหรับ rate limiting / guard

### `functionExecutionLocks/{lockId}`

ใช้กัน function run ซ้ำซ้อนใน backend

หมายเหตุ:
- หลัง Case74_03 lock document นี้ควรเป็นข้อมูลชั่วคราวเท่านั้น
- เมื่อ function ที่ใช้ lock ทำงานสำเร็จ ระบบจะลบ lock doc ทิ้ง ไม่ค้างสถานะ `done` ไว้เหมือนรุ่นก่อน

## 2) User Subcollections

### `users/{uid}/consents/pdpa`

Fields ที่ใช้ใน consent screen:
- `accepted`
- `acceptedAt`
- `updatedAt`
- `communityEnabled` — reserved for future community feature; v1 writes `false`
- `locationShareOnMissedSos` — reserved for future SOS/MISSED location sharing; v1 writes `false`

หมายเหตุ v1: หน้าจอ PDPA ไม่แสดง toggle ของ community/location sharing เพราะฟีเจอร์เหล่านี้ยังไม่เปิดใช้งานจริง หากเปิดในอนาคตต้องอัปเดต UI/consent wording และขอความยินยอมเพิ่มเติมก่อนใช้งาน

### `users/{uid}/schedules/default`

Cost001_08:
- Free tier users may still have this document for legacy data, but the app and
  daily-health backend treat Free users as default-schedule users and do not use
  this document for customization.
- Plus/Family users keep the existing custom schedule behavior.
- No Firestore rules change is required for this package gate.

Access:
- Patient owner reads/writes.
- Admin reads/writes.
- Watcher with `watchers/{watcherUid}/subscriptions/{uid}` reads/writes from Case87_01 so they can configure the patient's daily health report schedule.

Fields:
- `timezone`
- `times[]` (`HH:mm`)
- `windowMinutes`
- `dayStartTime`
- `dailyHealthPrompt.questionText`
- `dailyHealthPrompt.reminderMessageText`
- `dailyHealthPrompt.textMode` (`default` | `custom`) — when `default`, app derives question/reminder text from current app language; when `custom`, stored text is used across devices.
- `dailyHealthPrompt.optionsMode` (`default` | `custom`) — when `default`, app derives option labels from current app language; when `custom`, stored option labels are used across devices.
- `dailyHealthPrompt.options[]`
  - `id`
  - `emoji`
  - `label`
  - `severity`
- `tripEnabled`
- `tripStartDate`
- `tripEndDate`
- `updatedAt`

### `users/{uid}/checkins/{dateKey}`

Fields:
- `status` (`PENDING`, `SAFE`, `MISSED`)
- `createdAt`
- `statusUpdatedAt`
- `missedAt`
- `checkedAt`
- `reportedAt`
- `reportMode` (`daily_health`)
- `healthStatusId`
- `healthStatusEmoji`
- `healthStatusLabel`
- `healthStatusSeverity`

หมายเหตุ:
- หลัง Case68_01 path นี้ยังคงชื่อ `checkins` เดิมเพื่อรักษา compatibility
- แต่ข้อมูลที่เก็บจากหน้า Home ของ Patient คือรายงานสุขภาพประจำวัน
- หลัง Case68_03 doc นี้ถูกใช้เป็นสถานะประจำวันจริงของ Patient:
  - `PENDING` = ยังไม่รายงานสุขภาพของ logical day นั้น
  - `SAFE` = รายงานสุขภาพแล้ว
  - `MISSED` = เลย window ของวันนั้นแล้วแต่ยังไม่รายงาน
- หลัง Case108_01 `HealthCheckReportScreen` ใช้ path เดิมนี้แบบ read-only เพื่อคำนวณรายงานสุขภาพรายสัปดาห์/รายเดือน/รายปีบนแอป โดยนับวันที่ไม่มีเอกสารเป็น `ไม่มีข้อมูล` แยกจาก `MISSED`; ไม่มี collection/schema เพิ่ม และไม่ต้องเพิ่ม scheduler หรือ Cloud Functions

### `users/{uid}/dailyMonitor/{dateKey}`

Fields:
- `dateKey`
- `lastEventType`
- `lastStatusCode`
- `lastOccurredAt`
- `createdAt`
- `updatedAt`

Subcollection `events/{eventId}`:
- `eventType`
  - `DAY_STARTED_PENDING`
  - `PATIENT_REMINDER_SENT`
  - `MISSED_STATUS_RECORDED`
  - `INCIDENT_NOTIFICATIONS_DISPATCHED`
  - `DAILY_HEALTH_REPORTED`
- `sourceSystem`
- `occurredAt`
- `statusCode`
- `healthStatusEmoji`
- `healthStatusLabel`
- `channels[]`
- `note`
- `createdAt`

หมายเหตุ:
- เพิ่มใน Case69_01 เพื่อแสดง timeline เหตุการณ์รายวันในเมนู `Daily Monitor`
- ทั้ง Flutter app และ Cloud Functions เขียน event ลง collection เดียวกัน
- ใช้ `eventId` คงที่ต่อวันเพื่อกัน duplicate จาก app/scheduler
- Case89_01: schema นี้ยังถูกเก็บไว้ แต่ version 1 ปิดการใช้งาน runtime โดย default เพื่อให้เปิดกลับได้ในอนาคตโดยไม่ต้องย้ายข้อมูล

### `users/{uid}/reminderAcks/{ackId}`

Fields:
- `reminderId`
- `reminderTitle`
- `scheduledTime` (`HH:mm`)
- `dateKey`
- `reminderType` (`normal`, `bloodPressure`)
- `bloodPressureSystolic` (optional number)
- `bloodPressureDiastolic` (optional number)
- `pulse` (optional number)
- `weight` (optional number)
- `status` (`รอดำเนินการ`, `ดำเนินการแล้ว`)
- `ackedAt`
- `createdAt`

หมายเหตุ:
- path นี้เก็บ occurrence ของ Health/Medication Reminder ที่ถึงเวลาแล้ว และสถานะว่าผู้ใช้กดยืนยันแล้วหรือยัง
- `ackId` ใช้รูปแบบ `{reminderId}_{dateKey}_{HHMM}` เพื่อแยก reminder หลายเวลาในวันเดียวกัน
- หลัง Case109_01 `MedicationAdherenceReportScreen` ใช้ path เดิมนี้แบบ read-only เพื่อคำนวณรายงานกินยา/ยังไม่ยืนยันรายสัปดาห์/รายเดือน/รายปีบนแอป
- `bloodPressureSystolic` / `bloodPressureDiastolic` / `pulse` / `weight` เป็น optional fields สำหรับ blood-pressure/weight entry ในอนาคต; reminder ปกติที่ไม่มี field เหล่านี้ยังทำงานเหมือนเดิม
- วันที่ไม่มี `reminderAcks` doc ไม่ถูกนับว่าไม่ได้กินยา เพราะอาจไม่มี reminder occurrence ในวันนั้น; ไม่มี collection/schema เพิ่ม และไม่ต้องเพิ่ม scheduler หรือ Cloud Functions

### `users/{uid}/reminderEscalations/{eventId}`

Fields ที่ใช้จริง:
- `patientId`
- `dateKey`
- `escalatedAt`
- `reminderId`
- `reminderTitle`
- `scheduledTime`

Fields เพิ่มเติมที่อาจมี:
- `eventType` (`DAILY_HEALTH_REPORT`)
- `notificationTitle`
- `notificationBody`
- `healthStatusEmoji`
- `healthStatusLabel`

หมายเหตุ:
- collection นี้เดิมใช้สำหรับ reminder escalation ที่แจ้ง Watcher
- หลัง Case68_04 มีการ reuse collection เดิมเพื่อแจ้ง Watcher ว่า Patient รายงานสุขภาพประจำวันแล้ว
- client สร้าง doc แบบ create-once เพื่อกัน duplicate notification
- Case99_01 อนุญาตให้ owner ลบเฉพาะ reminder escalation doc ของตัวเองที่มี `scheduledTime` เพื่อ cleanup slot เวลาเดิมเมื่อผู้ใช้แก้เวลา reminder และอนุญาต no-op delete เมื่อ doc ไม่มีอยู่จริงเพื่อรองรับ app build เก่าที่เรียก cleanup แม้ไม่ได้เปิด watcher escalation; watcher อ่านได้แต่ยังห้ามแก้/ลบ และ daily-health event ยัง immutable

### `users/{uid}/deviceTokens/{tokenHash}`

Fields:
- `token`
- `tokenHash`
- `platform`
- `isWeb`
- `updatedAt`

Security:
- อ่าน/เขียนได้เฉพาะเจ้าของ user document
- ใช้สำหรับผูก FCM token กับ user ปัจจุบัน ต้องล้างตอน sign out / clear device

### `users/{uid}/checkinReminders/{dateKey}`

Fields:
- `sentAt`
- `dateKey`

Security:
- client อ่านของตัวเองได้
- client ห้าม create/update/delete
- เขียนโดย Cloud Functions เท่านั้น เพื่อป้องกัน user ดัดแปลง client แล้วสร้าง marker หลอกว่า reminder ถูกส่งแล้ว

### `users/{uid}/emergencyContacts/{contactId}`

Fields เป็น contact data สำหรับ emergency escalation ฝั่ง client

### `users/{uid}/travelInvites/{inviteId}`

Fields:
- `inviterId`
- `inviteeUid`
- `inviteePhoneHash`
- `status`
- `createdAt`

### `users/{uid}/travelCompanions/{companionUid}`

Fields:
- `companionUid`
- metadata ของความสัมพันธ์ผู้ร่วมทาง

### `users/{uid}/travelPresence/{dateKey}`

Fields:
- `uid`
- `dateKey`
- `province`
- `routeKey`
- `updatedAt`

## 3) Access Rules Highlights

จาก `firestore.rules`:
- `users/{uid}` และ subcollections ส่วนใหญ่เขียน/อ่านได้เฉพาะ owner
- `monitoringTasks` และ `monitoringTasks/{taskId}/logs/*` อ่านได้เฉพาะเจ้าของ task
- watcher flow เปิดสิทธิ์เฉพาะ `watcherInvites` และ `watchers/{watcherId}/subscriptions/{userId}`
- `auditLogs` ฝั่ง client create ได้ แต่ read ถูกปิด

## 4) Indexes ที่ต้องมี

จาก `firestore.indexes.json`:
- `monitoringTasks`
  - `userId ASC`
  - `dateKey DESC`
- collection-group field override สำหรับ `subscriptions.userId`
  - `ASC`
  - `DESC`

Deploy:

```bash
firebase deploy --only firestore:indexes --project <project-id>
```
