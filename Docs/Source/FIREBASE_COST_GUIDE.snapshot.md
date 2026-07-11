# Firebase Cost Guide

## Cost001_11: activity reminder email package gate

Change made on 2026-07-09:
- Activity reminder email is now a paid capability (`Plus` / `Family`).
- Free users keep activity reminders through FCM/local app paths, but backend
  activity reminder email is skipped even when `notificationMethods` contains
  `email`.
- Daily health check-in/report reminders are intentionally unchanged: every
  package can still use FCM or email according to the user's notification
  settings.

Cost expectation:
- This should decrease email work and related watcher/patient notification
  fan-out for activity reminders when Free users have email enabled.
- It does not add Firestore reads, listeners, schedulers, or Cloud Tasks.
- Existing Cost001_10 Free cloud-backup reminder gates remain in place, so this
  change does not re-enable server reminder task chains for Free.

## Cost001_11: manual watcher reminder sync

Change made on 2026-07-09:
- Settings adds a patient-facing "Sync Caregiver Reminders" action for
  watcher-managed activity reminders.
- The action performs a one-shot read of
  `users/{patientId}/watcherReminders` with `limit(64)`, then reuses the
  existing local scheduling path for enabled reminders.
- It does not add a new listener, scheduled function, Cloud Task, or polling
  loop.

Cost expectation:
- Firestore reads can increase only when the patient manually taps the sync
  action. Each tap is bounded to at most `64` watcher reminder docs plus the
  existing user settings read.
- This is intended as a low-cost recovery path for local-first reminders after
  server reminder tasks were gated off by default.

## Cost001_10: package behavior test coverage

Change made on 2026-07-08:
- Added Cost001_10 tests for Free active reminder limits, Free cloud
  backup/watcher escalation gates, Plus/Family paid capabilities, Free history
  boundary, and active-only watcher shared reminder streaming.

Cost expectation:
- Tests do not change runtime cost.
- They reduce regression risk for package gates that protect Firestore reads,
  Cloud Tasks, watcher fan-out, and long history queries.

## Cost001_10: watcher stream fan-out bounds

Change made on 2026-07-08:
- Watcher reminder management (`WD-05`) still streams only the selected patient
  and now caps selected-patient reminder streams at `80` docs each.
- Patient-side watcher reminder sync (`WD-11`) keeps only the user feature doc
  listener alive when Health/Medication Reminder is disabled; it opens
  `users/{patientId}/watcherReminders` only while the feature is enabled and
  caps the stream at `64` docs.
- Watcher session listener (`WD-12`/`WD-13`) now listens only to active
  `sharedReminders` (`enabled == true`, `limit(64)`) and keeps escalation
  events bounded to the latest `50`.

Cost expectation:
- This should decrease Firestore reads for watcher-heavy sessions by avoiding
  inactive shared reminder docs and by not keeping the patient-side
  `watcherReminders` stream open while the reminder feature is disabled.
- It does not add scheduled work, Cloud Tasks, or Functions invocations.

## Cost001_10: bounded Home ack stream

Change made on 2026-07-08:
- `ReminderAckService.streamAckedIdsForDate()` now streams only today's acked
  reminder docs with `dateKey == today`, `status == statusAcked`, and a default
  `limit(64)`.
- `firestore.indexes.json` includes the matching
  `reminderAcks(dateKey ASC, status ASC)` collection index.

Cost expectation:
- This should decrease Home Firestore reads when a user has pending reminder
  ack docs for today, because pending docs are no longer delivered to the app
  only to be filtered in memory.
- The stream remains one cached listener per mounted `ReminderCountdownCard`
  date and reconnects only when the date changes or the widget remounts.

## Cost001_10: package copy in Settings

Change made on 2026-07-08:
- Settings now shows clear Free / Plus / Family benefit copy before real
  purchases are enabled.
- This is an app-copy/UI change only. It does not add Firestore reads,
  listeners, Cloud Functions, Cloud Tasks, or Firestore Rules behavior.

Cost expectation:
- No direct Firebase/GCP cost change from this item.
- The copy supports the package strategy by explaining Free as daily
  essentials, Plus as more schedule/care-team/history capacity, and Family as
  multi-profile coordination without telling users that limits exist for cost
  control.

คู่มือนี้ตั้งใจให้ใช้ได้ยาวโดยไม่ผูกกับตัวเลขราคาที่เปลี่ยนได้ง่าย

## 1) หลักคิด

ค่าใช้จ่ายของ Firebase / Google Cloud มักมาจาก:
- Firestore reads / writes / deletes
- Cloud Functions / Cloud Run execution
- network egress
- storage

ดังนั้นค่าใช้จ่ายไม่ได้ขึ้นกับ “จำนวนผู้ใช้” อย่างเดียว แต่ขึ้นกับ “รูปแบบการอ่าน/เขียนข้อมูล” ด้วย

## 2) สิ่งที่ควรคุมในโปรเจกต์นี้

- Firestore query ที่อ่านกว้างเกินจำเป็น
- scheduler หรือ function ที่รันถี่เกินไป
- การเขียนซ้ำ ๆ ลง document เดิมโดยไม่จำเป็น
- การส่ง payload/log มากเกิน need ใน production
- realtime listener ที่ไม่มี `limit` หรือเปิดซ้อนต่อผู้ใช้หลายคน
- root-level runtime config listeners ที่อ่านมากกว่า 1 document หรือผูกซ้ำหลายชั้นโดยไม่จำเป็น
- in-app polling ที่ refresh Firestore ถี่กว่าจังหวะที่ข้อมูลควรเปลี่ยนจริง

## 3) แนวทางลดต้นทุน

1. query ให้แคบและมี filter ชัดเจน
2. ใช้ indexes ให้ถูกต้อง เพื่อลดการแก้ปัญหาด้วย query workaround ที่อ่านเยอะ
3. ตรวจ scheduler ว่าถี่เท่าที่จำเป็นจริง
4. เก็บ log เท่าที่ช่วย audit/debug ได้จริง
5. ตั้ง budget alert ใน Google Cloud Billing

## 4) Cost guardrail สำหรับ ChatGPT/Codex

ก่อนแก้โค้ดที่แตะ Firebase หรือ Google Cloud ให้ตอบคำถามนี้ในใจและบันทึกใน `ProcessMapping.md` ถ้ามีผล:

- โค้ดนี้อ่าน Firestore กี่ document ต่อ user / ต่อหน้าจอ / ต่อ scheduler run?
- query มี `where`, `limit`, pagination หรือขอบเขตเวลาชัดเจนหรือไม่?
- listener นี้จำเป็นต้อง realtime หรือใช้ one-shot `get()`/refresh button ได้?
- timer นี้จำเป็นต้อง fixed interval หรือคำนวณเวลาถัดไปที่ข้อมูลจะเปลี่ยนได้?
- scheduled function นี้อ่านเฉพาะ candidate ที่ถึงเวลาแล้ว หรือกวาด `users` ทั้งหมด?
- function นี้ bind Secret Manager เฉพาะเมื่อมีโอกาสใช้ secret จริงหรือไม่?

กติกาห้ามทำโดยไม่เขียนเหตุผล:

- ห้ามเพิ่ม `.snapshots()` บน collection ที่โตได้เรื่อย ๆ โดยไม่มี `limit`
- ถ้าจำเป็นต้องมี forced-update gate ให้ฟังเฉพาะ `publicRuntime/appUpdate` document เดียวที่ root gate เท่านั้น และห้ามกระจาย listener แบบเดียวกันไปหลายหน้า
- ห้ามเพิ่ม scheduler ที่อ่าน `users/*` ทุก 10 นาทีแบบ full scan
- ห้ามเพิ่ม polling Firestore ทุก 1 นาทีหรือน้อยกว่าในหน้า app ปกติ
- ห้ามแก้ปัญหาด้วยการ query กว้างแล้ว filter ใน memory ถ้า query แคบได้

## 5) June 2026 Cost Audit Checklist

Billing signal: เดือน มิ.ย. 2026 ค่าใช้จ่ายหลักเพิ่มจาก `Cloud Firestore Read Ops Singapore` ที่แสดงใต้ App Engine ใน billing report

Checklist การแก้ไข:

- [x] เพิ่ม `AGENTS.md` Cost Guardrails เพื่อให้ ChatGPT/Codex ระวัง Firestore reads, listeners, polling, scheduler scans, Secret Manager และ Cloud Tasks ก่อนแก้โค้ด
- [x] จำกัด `ReminderAckService.watchHistory()` ให้ history stream อ่านรายการล่าสุดแบบมี `limit` แทนการอ่าน `users/{uid}/reminderAcks` ทั้งหมด
- [x] Marketing 8: จำกัด Reminder History สำหรับ Free ด้วย `dateKey >= earliestVisibleDateKey` และ gate report/export ด้วย one-shot entitlement read แทนการ query ช่วงยาวแล้ว filter ใน memory
- [x] ลด Home status refresh จาก fixed 1-minute polling เป็น one-shot timer ที่ reschedule ตาม check-in window boundary และมี fallback 5-15 นาที
- [x] ปรับ `CF-REMIND` / `CF-MISSED` ไม่ให้กวาด `users` ทั้งหมดทุก 10 นาที โดยใช้ `users/{uid}.scheduler.nextCheckinReminderAt` / `nextMissedCheckAt` เป็น candidate field และมี legacy bootstrap scan แบบจำกัดจำนวนต่อรอบ
- [x] Cost001_06: ยุบ scheduler หลักของ daily-health pipeline จาก 3 jobs (`remindPatientToCheckin`, `detectMissedCheckins`, `dispatchIncidentNotifications`) เป็น `dailyHealthSchedulerPipeline` job เดียว และลดความถี่จากทุก 10 นาทีเป็นทุก 15 นาที
- [x] Cost001_06 deploy runbook: เพิ่มคำสั่ง deploy `dailyHealthSchedulerPipeline`, deploy functions ทั้งหมด, pause/delete scheduler jobs เก่า, และ verify production scheduler state
- [x] Cost001_06 deploy auth note: เพิ่ม preflight สำหรับ macOS path, `firebase login`, `gcloud auth login`, และ active gcloud account หลังพบว่า Firestore deploy ผ่านแต่ functions script ล้มตอน sync Secret Manager
- [x] ตรวจ build ฝั่ง Functions หลังแก้ scheduler backend
- [ ] Deploy functions ที่เกี่ยวข้อง แล้วเทียบ billing/read ops หลังใช้งานจริง 24-48 ชั่วโมง
- [ ] พิจารณาลด Secret Manager binding ใน task/scheduler ที่ไม่ได้ส่ง email เป็น default path หรือแยก email path ออกจาก task ที่ทำแค่ scheduling/escalation
- [ ] ตรวจ Watcher Dashboard ต่อรอบว่าจำนวน patient cards เปิด stream พร้อมกันเท่าไร และเพิ่ม pagination/summary doc หาก watcher หนึ่งคนมี patient จำนวนมาก

## 6) เอกสารที่ควรเช็กเสมอ

- `docs/operations/FIREBASE_AND_GCP_COST_EXPLAINED_TH.md`: เอกสารภาษาไทย
  สำหรับอธิบายวิธีคิดค่าใช้จ่าย Firebase, Firestore, Functions, FCM,
  Cloud Scheduler, Cloud Tasks, Email, Secret Manager, Logging, Storage,
  Auth, Google Play และ Apple Developer โดยอ้างอิง official pricing และ
  มีตัวอย่างจาก flow ของ HuayJai
- `docs/operations/HUAYJAI_ACTUAL_FIREBASE_COST_POINTS_TH.md`: inventory
  ภาษาไทยของจุดที่เกิดค่าใช้จ่ายจริงในแอปนี้ โดยระบุชื่อ function,
  service, screen, Firestore path และประเภท cost ที่เกี่ยวข้อง

## Cost001_08: Free default daily health schedule gate

Change made on 2026-07-08:
- Free tier users use a backend default daily health schedule once per day:
  `09:00`, 29-minute window, `00:00` day start.
- Plus and Family users keep the existing customizable
  `users/{uid}/schedules/default` behavior.
- `loadUserSchedule(userId, userData)` returns the default Free schedule from
  the already-loaded user document path and skips the schedule subdocument read
  for Free users.
- `ScheduleConfigurationScreen` loads entitlement first. Free users do not read
  `users/{uid}/schedules/default` when opening the screen, and edit/save actions
  show the Plus gate.

Cost expectation:
- This should decrease Firestore reads in `CF-REMIND` and `CF-MISSED` because
  Free candidates no longer need one additional
  `users/{uid}/schedules/default` read per reminder/missed processing pass.
- It does not remove the scheduler candidate query read, check-in status read,
  reminder dedupe read, or incident reads. The reduction is strongest when most
  scheduler candidates are Free users.
- Plus/Family cost behavior is unchanged.

Deploy impact:
- Deploy changed functions: `dailyHealthSchedulerPipeline`,
  `remindPatientToCheckinNow`, `detectMissedCheckinsNow`, and
  `onUserScheduleWrite`.
- Deploy the app to apply the Free schedule customization gate.
- No `firestore.rules` deploy is required.

## Cost001_10: package-based reminder cost checklist

Change made on 2026-07-08:
- Added `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` as the
  working checklist for package-based reminder cost control.
- Added user-facing package guides:
  `docs/guides/PACKAGE_FEATURES_TH.md` and
  `docs/guides/PACKAGE_FEATURES_EN.md`.
- The checklist marks already-completed work from Cost001_07, Cost001_08, and
  existing entitlement limits, then leaves future implementation tasks
  unchecked so later sessions can continue safely.
- Follow-up implementation: added the explicit cloud backup reminder entitlement
  gate. Reminder Cloud Tasks now require global
  `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=ON`, paid tier, and
  `settings.cloudBackupRemindersEnabled=true`; queued tasks skip if entitlement
  or opt-in is no longer valid.
- Follow-up implementation: added the explicit watcher escalation entitlement
  gate. Free routine reminders stay local/in-app only; Home skips local
  escalation writes for Free, and `onReminderEscalationCreated` skips watcher
  fan-out for Free routine reminder escalation docs before reading watcher
  subscriptions/tokens.

Principle:
- Keep Free useful through local alarms, a small reminder count, short history,
  one watcher, and a default daily check-in.
- Reserve expensive cloud/server/watcher fan-out behavior for Plus/Family.
- Do not describe package limits to users as cost-saving. Explain them as
  capacity and family-care upgrades.

Deploy impact:
- Deploy changed functions `onWatcherReminderWrite`, `onSharedReminderWrite`,
  `sendReminderFcm`, `escalateToWatchers`, and
  `onReminderEscalationCreated` for the reminder entitlement gates.
- Deploy app if the app build should expose the new entitlement helper to UI.
- No `firestore.rules` deploy is required.

## Cost001_07: unused LINE removal and server reminder task gate

Change made on 2026-07-08:
- Removed unused LINE runtime code from app/functions source: no `flutter_line_sdk`
  dependency, no LINE SDK bootstrap, no LINE sign-in handler/text, no
  `signInWithLine` export, and no incident LINE dispatch fan-out.
- `runNotificationDispatch()` now dispatches only PUSH and EMAIL. This removes
  the unused LINE recipient reads against `users/{uid}` and
  `users/{uid}/emergencyContacts/*`, plus the LINE external API path.
- Added `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE`, default `OFF`. When OFF,
  reminder write triggers clear `users/{uid}/reminderSchedule/{collection_id}`
  and do not enqueue `sendReminderFcm`. Already queued `sendReminderFcm` and
  `escalateToWatchers` tasks skip immediately after deploy.

Cost expectation:
- Firestore reads and Cloud Tasks invocations should decrease for
  Health/Medication Reminder occurrences because local alarms remain the default
  visible reminder path and the server chain no longer perpetually reads
  schedule meta, reminder docs, patient docs, ack docs, and watcher docs.
- Incident dispatch reads should decrease by removing the unused LINE channel.
- If product later needs server email/escalation for reminders, set
  `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=ON` intentionally and re-estimate
  per-occurrence reads before deploy.

Deploy impact:
- Deploy functions that changed: `onWatcherReminderWrite`,
  `onSharedReminderWrite`, `sendReminderFcm`, `escalateToWatchers`,
  `dailyHealthSchedulerPipeline`, and `dispatchIncidentNotificationsNow`.
- Delete the old deployed callable `signInWithLine` if it exists in Firebase.
- Deploy app to remove the LINE SDK dependency from mobile builds.
- No `firestore.rules` deploy is required.

## Cost001_06: merged daily-health scheduler pipeline

Change made on 2026-07-07:
- The scheduled exports `remindPatientToCheckin`, `detectMissedCheckins`, and
  `dispatchIncidentNotifications` were removed from source.
- A single scheduled export `dailyHealthSchedulerPipeline` now runs every
  15 minutes in `asia-southeast1`.
- The pipeline runs the same existing phases in order:
  `runCheckinReminder()` → `runMissedCheckDetection()` →
  `runNotificationDispatch()`.
- Manual HTTP runners remain available:
  `remindPatientToCheckinNow`, `detectMissedCheckinsNow`, and
  `dispatchIncidentNotificationsNow`.

Can these scheduler jobs be merged?
- Yes. The three jobs are sequential parts of the same daily health safety
  flow. The existing dedupe documents and incident dispatch state keep each
  phase idempotent, so running them from one wrapper does not create duplicate
  reminders, missed incidents, or watcher notifications.
- The combined wrapper keeps one dependency guard and one whole-pipeline
  execution lock. Each phase also keeps its legacy lock name to avoid overlap
  with manual HTTP phase runners.
- The wrapper catches/logs each phase failure, continues with later phases,
  then fails the overall job if any phase failed. This preserves more of the
  old independent-job resilience than a simple single `await` chain.

Cost expectation:
- Cloud Scheduler / Functions invocations decrease from 18 scheduled
  invocations per hour (3 jobs × every 10 minutes) to 4 invocations per hour
  (1 job × every 15 minutes).
- Baseline scheduled Firestore query sweeps decrease from 18 phase runs per
  hour to 12 phase runs per hour because each combined run still performs the
  three candidate/incident queries, but only four times per hour.
- Firestore reads should decrease. Existing candidate limits and idempotency
  guards still control per-run fan-out.
- Secret Manager access may decrease because the three email-capable scheduled
  paths are now one scheduled function binding.

Operational trade-off:
- Patient reminder / missed detection / incident dispatch latency can increase
  from roughly 0-10 minutes to roughly 0-15 minutes.
- This is acceptable only if the product owner accepts the extra maximum delay
  for daily health safety notifications.
- To complete the cleanup in production, deploy the new function and delete or
  disable the three old Cloud Scheduler-backed functions/jobs.

## Cost001_05: incident notification dispatch guardrail

Billing/log signal reviewed on 2026-07-06:
- many repeated `NotificationDispatched` logs for the same
  `MISSED_CHECKIN` incident
- adjacent Cloud Scheduler execution for
  `firebase-schedule-remindPatientToCheckin-asia-southeast1`
- steady 24-hour Firestore read shape

Conclusion:
- `remindPatientToCheckin` is part of the missed-check-in pipeline, but the
  repeated `NotificationDispatched` log is produced by
  `dispatchIncidentNotifications` / `runNotificationDispatch()`.
- The cost pattern can happen without a literal infinite loop: every
  10-minute scheduler run can sweep the same `OPEN` incidents, then re-read
  patient, contacts, watchers, and old dispatch logs.

Runtime guardrail:
- Use `incidents/{incidentId}.notificationDispatch.{push,line,email}` as the
  idempotency source.
- Do not query `auditLogs` to decide whether a channel was already sent.
- If all channels for an incident are already dispatched, skip recipient
  collection, skip stdout `NotificationDispatched`, and skip daily monitor
  writes.

Read/write expectation:
- Before Cost001_05, each open missed-check-in incident could trigger one
  incident read plus recipient fan-out reads and up to three `auditLogs`
  dedupe queries on every 10-minute run.
- After Cost001_05, an already-dispatched incident should require only the
  bounded open-incident query result for the sweep; recipient fan-out reads
  and audit-log dedupe reads are avoided.
- The fix adds one small incident state write per channel the first time a
  notification is dispatched. This is expected to reduce Firestore read ops
  and log volume overall.

- Google Cloud Billing Reports
- Firebase / Google Cloud pricing pages ล่าสุด
- usage reports ของโปรเจกต์จริง
- `docs/operations/FIRESTORE_QUERY_AUDIT_2026_07.md` สำหรับ inventory จุด query/read ที่ตรวจจาก `Cost001_01`
- `docs/operations/FLUTTER_FIRESTORE_LOOP_DEBUG_2026_07.md` สำหรับแยก listener/timer/resubscribe churn ฝั่ง Flutter ใน `Cost001_02`
- `docs/operations/SCHEDULER_FIRESTORE_READ_AUDIT_2026_07.md` สำหรับ audit ฟังก์ชันที่ถูกเรียกจาก Google Cloud Scheduler ใน `Cost001_03`

## 7) หมายเหตุสำคัญ

ราคาและ free tier เปลี่ยนได้ตามเวลาและภูมิภาค

ดังนั้น:
- อย่าใช้ตัวเลขเก่าเป็นฐานตัดสินใจระยะยาว
- ก่อนประเมินต้นทุน production ให้ตรวจข้อมูลล่าสุดจาก console และเอกสารทางการเสมอ
