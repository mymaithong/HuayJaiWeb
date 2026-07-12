Case230_02 specific-date reminder chip UX 2026-07-12: Updated the activity reminder specific-date option in both patient and watcher forms. Related process ids: `HM-01`, `HM-03`, `FP-08`, `FP-10`, `FP-12`, `RP-03`, `RP-04`, `RP-13`, `RP-14`, `WD-06`, `WD-07`, `WD-08`, `WD-11`. Code change: `_ReminderFormDialog` and `_WatcherReminderFormDialog` now seed today only when specific-date mode is enabled with no dates, keep every date chip removable including the initial today chip, start Add Date from the next unselected date, and continue blocking save with the existing date-required error when specific-date mode has no selected dates. Firestore paths/schema/rules and Cloud Functions behavior are unchanged; saved `scheduledDate`/`scheduledDates` semantics are unchanged. Docs updated: `doc/ReminderPage/ReminderPageFlow.md`, `doc/HealthReminder_Flow.md`, `doc/WatcherDashboardPage/WatcherDashboardFlow.md`, `doc/FirstPage/FirstPageFlow.md`, and this process map. Cost expectation: no Firebase/GCP cost change because this is app-only form state/validation; no new Firestore reads/listeners/writes, Functions, Scheduler, Cloud Tasks, FCM, or Email work. Deploy impact: deploy app; no functions deploy required; no `firestore.rules` deploy required.
WebAdmin001_02 workspace handoff 2026-07-11: Created the separate Web Admin workspace at `/Users/touch/Projects/HuayJaiWeb` with React/TypeScript/Vite foundation, master checklist, project/API/security/change-control specs, copied allowlisted source snapshots, read-only drift detection, and a reusable new-project prompt in `Docs/Develop.md`. Related process ids: `ADMIN-01`, `ADMIN-05`, `ADMIN-06`, `ADMIN-07`, `ADMIN-08`, `CF-ADMIN-USERS`, `OPS-04`. Existing backend review found `listAdminUsers` still lists/searches only the first Auth batch without a true page token, and destructive mutations remain disabled in the Web UI pending authorization, backup/delete coverage, audit, and emulator tests. No App/Functions/rules/runtime behavior changed. Cost expectation: no Firebase/GCP runtime cost change until the Web is configured and used. Deploy impact: no app, Functions, Hosting, or `firestore.rules` deploy required.
WebAdmin001_01 design 2026-07-11: Added Thai design guide `docs/operations/WEB_ADMIN001_01_DESIGN_TH.md` for a future HuayJai Web Admin. Related process ids: `ADMIN-01`, `ADMIN-02`, `ADMIN-05`, `ADMIN-06`, `ADMIN-07`, `ADMIN-08`, `OPS-04`, `CF-ADMIN-USERS`. Recommended React + TypeScript + Vite on Firebase Hosting, with privileged mutations routed through callable Functions/Admin SDK, bounded pagination, role separation, audit logs, safe maintenance-mode design, and explicit limits for per-user cost estimation. Docs-only change; no runtime, Firestore path/schema/rules, Functions, app flow, or push permission behavior changed. Cost expectation: no runtime cost change; future implementation must be cost-reviewed per phase. Deploy impact: no app deploy, no functions deploy, no Firebase Hosting deploy, and no `firestore.rules` deploy required.
Cost001_13 actual Firebase/GCP cost points inventory 2026-07-10: Added `docs/operations/HUAYJAI_ACTUAL_FIREBASE_COST_POINTS_TH.md` to explain actual cost-generating points in the HuayJai app, referencing categories from `docs/operations/FIREBASE_AND_GCP_COST_EXPLAINED_TH.md`. Related process ids: `OPS-04`, `CF-*`, `PUSH-01`, `PUSH-02`, `PUSH-03`, `PUSH-04`, `FP-03`, `FP-05`, `FP-07`, `FP-08`, `FP-09`, `FP-10`, `FP-11`, `FP-12`, `WD-05`, `WD-11`, `WD-12`, `WD-13`, `SET-05`, `ADMIN-*`, `BP-*`, `HM-*`. Docs updated: `docs/operations/HUAYJAI_ACTUAL_FIREBASE_COST_POINTS_TH.md`, `docs/operations/FIREBASE_AND_GCP_COST_EXPLAINED_TH.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, and this process map. Cost expectation: docs-only, no runtime cost change; the inventory should improve future cost reviews by mapping real app/function entry points to billing categories. Deploy impact: no app deploy, no functions deploy, and no `firestore.rules` deploy required.
Cost001_12 Thai Firebase/GCP cost explainer 2026-07-10: Added `docs/operations/FIREBASE_AND_GCP_COST_EXPLAINED_TH.md` as an easy Thai reference for Firebase/GCP cost categories, free quotas, paid billing units, Firestore read/write formulas, Firebase Functions/Cloud Run Functions cost components, FCM no-cost behavior, Cloud Scheduler job pricing, Cloud Tasks operation pricing, Email/SMTP provider costs, Secret Manager, Cloud Logging, Storage, Authentication, Google Play, Apple Developer, and HuayJai-specific reminder/sync examples. Related process ids: `OPS-04`, `CF-DAILY-HEALTH-SCHEDULER`, `CF-CLOUD-TASKS`, `CF-REMINDER-TRIGGER`, `PUSH-01`, `PUSH-02`, `PUSH-03`, `PUSH-04`, `SET-05`, `WD-11`. Docs updated: `docs/operations/FIREBASE_AND_GCP_COST_EXPLAINED_TH.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, and this process map. Cost expectation: docs-only, no runtime cost change; the guide should reduce future cost regression by making billing units and guardrails explicit. Deploy impact: no app deploy, no functions deploy, and no `firestore.rules` deploy required.
Cost001_11 PUSH-* check 2026-07-09: Android/iOS push permission and FCM token sync flows are unchanged by the activity reminder Email package gate. Related process ids: `PUSH-01`, `PUSH-02`, `PUSH-03`, `PUSH-04`, `N-01`, `N-02`, `N-03`, `CF-CLOUD-TASKS`. The change only gates Email delivery for activity reminders by package; FCM permission prompts, APNs/FCM token registration, token refresh, and sign-out token cleanup are unchanged. Deploy impact: no platform permission/config change; deploy functions for Email gate behavior; no `firestore.rules` deploy required.
Cost001_11 activity reminder email package gate 2026-07-09: Gated Email delivery for activity reminders by package while keeping daily health check-in/report notification behavior unchanged. Related process ids: `CF-CLOUD-TASKS`, `N-01`, `N-02`, `N-03`, `FP-07`, `FP-10`, `FP-12`, `WD-12`, `WD-13`, `SET-05`, `OPS-04`. Code change: added `canUseActivityReminderEmail` entitlement in Flutter and Functions; `sendReminderFcm` skips patient activity reminder Email for Free even if `notificationMethods` includes `email`; `onReminderEscalationCreated` keeps FCM collection unchanged but only collects watcher Email for daily health report events or paid activity reminder patients. Daily health check-in/report reminder Email (`CheckinReminder`) remains available for every package. Docs updated: package feature guides and Firebase cost guide. Cost expectation: decrease Email work and notification fan-out for Free activity reminders without adding Firestore reads/listeners/schedulers/Cloud Tasks; Cost001_10 Free cloud-backup gates remain in place. Deploy impact: deploy changed functions `sendReminderFcm` and `onReminderEscalationCreated`; deploy app if the entitlement helper is used in UI/copy; no `firestore.rules` deploy required.
Cost001_11 manual watcher reminder sync update 2026-07-09: Added a patient-facing Settings action `ซิงค์เตือนจากผู้ดูแล` for local-first watcher-managed activity reminders after server reminder tasks were gated off by default. Related process ids: `WD-11`, `HM-04`, `SET-05`, `FP-10`, `FP-12`, `CF-CLOUD-TASKS`, `OPS-04`. Code change: `WatcherManagedReminderSyncService.syncNowForPatient()` performs a one-shot bounded `users/{patientId}/watcherReminders.limit(64).get()` after checking the patient feature setting, then reuses the existing local alarm/escalation scheduling path and returns a clear result for Settings UI; Settings shows a simple elderly-friendly sync entry with success/empty/feature-off/error feedback. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `doc/WatcherDashboardPage/WatcherDashboardFlow.md`, and this process map. Cost expectation: possible Firestore read increase only when the patient taps sync manually, bounded to one user settings read plus at most 64 watcher reminder docs per tap; no new listener, polling, Cloud Tasks, scheduler, or Functions invocation added. Deploy impact: deploy app; no functions deploy required; no `firestore.rules` deploy required.
Cost001_10 package behavior tests complete 2026-07-08: Implemented the final unchecked Cost001_10 checklist item: tests for package behavior. Related process ids: `FP-07`, `FP-08`, `FP-09`, `FP-10`, `FP-11`, `FP-12`, `WD-05`, `WD-11`, `WD-12`, `WD-13`, `CF-CLOUD-TASKS`, `SET-05`, `OPS-04`. Test change: added Cost001_10 entitlement tests covering Free active routine reminder limit, Free cloud backup/watcher escalation gates, Plus/Family paid capabilities, and Free history boundary; added watcher sync test that verifies watcher shared reminder streaming includes enabled docs only and records listener limit constants. Checklist updated: tests item marked done and Cost001_10 checklist marked complete in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md`. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md` and this process map. Cost expectation: no runtime cost change from tests, but regression risk is reduced for package gates that protect Firestore reads, Cloud Tasks, watcher fan-out, and history range queries. Deploy impact: no deploy required for tests/docs alone; retain previous Cost001_10 deploy needs for app, changed functions, and `firestore:indexes`; no `firestore.rules` deploy required.
Cost001_10 watcher stream fan-out bound update 2026-07-08: Implemented the next unchecked Cost001_10 checklist item: review watcher-heavy screens for stream fan-out. Related process ids: `WD-05`, `WD-11`, `WD-12`, `WD-13`, `FP-07`, `FP-10`, `FP-12`, `OPS-04`. Code change: `WatcherReminderManagementScreen` still opens reminder streams only for the selected patient and now caps selected-patient `sharedReminders` and `watcherReminders` streams at 80 docs; `WatcherManagedReminderSyncService` keeps only the patient user feature doc listener alive when Health/Medication Reminder is disabled and opens the `watcherReminders` stream only while enabled with `limit(64)`; `WatcherReminderSyncService.watch()` now listens only to active `sharedReminders` with `enabled == true` and `limit(64)`, while `watchEscalations()` remains capped to recent events with a named `limit(50)`. Checklist updated: watcher-heavy stream fan-out item in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` marked done. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `doc/WatcherDashboardPage/WatcherDashboardFlow.md`, and this process map. Cost expectation: decrease Firestore reads in watcher-heavy sessions by avoiding inactive shared reminder docs and not keeping patient-side watcher reminder sync open while the feature is disabled; no scheduler, Cloud Tasks, or Functions invocations added. Deploy impact: deploy app; no functions deploy required; no `firestore.rules` deploy required.
Cost001_10 FP-09 ack stream bound update 2026-07-08: Implemented the next unchecked Cost001_10 checklist item: review and tighten `FP-09` Reminder Ack Stream. Related process ids: `FP-09`, `FP-07`, `FP-08`, `FP-10`, `FP-11`, `FP-12`, `OPS-04`. Code change: `ReminderAckService.streamAckedIdsForDate()` now applies Firestore filters `dateKey == today` and `status == statusAcked` plus default `limit(64)` before mapping Home acked ids; pending docs are no longer delivered to Home only to be filtered in memory. Added the matching `reminderAcks(dateKey ASC, status ASC)` index to `firestore.indexes.json`. Checklist updated: FP-09 ack stream review item in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` marked done. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `doc/FirstPage/FirstPageFlow.md`, and this process map. Cost expectation: decrease Home Firestore reads when today has pending reminder ack docs; the stream remains one cached listener per mounted ReminderCountdownCard date. Deploy impact: deploy app and deploy `firestore:indexes`; no functions deploy required; no `firestore.rules` deploy required.
Cost001_10 package copy update 2026-07-08: Implemented the next unchecked Cost001_10 checklist item: clear user-facing package copy before purchase is enabled. Related process ids: `SET-05`, `FP-07`, `FP-08`, `FP-09`, `FP-10`, `FP-11`, `FP-12`, `OPS-04`. Code change: Settings plan card now shows compact benefit bullets for Free, Plus, and Family; Free is described as daily essentials/local-first care, Plus as customizable schedule plus more care-team/history capacity, and Family as multi-profile/dashboard coordination. Checklist updated: package copy item in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` marked done. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/guides/PACKAGE_FEATURES_EN.md`, `doc/FirstPage/FirstPageFlow.md`, and this process map. Cost expectation: no direct Firebase/GCP cost change because this is app copy/UI only and adds no Firestore reads/listeners, Cloud Functions, Cloud Tasks, or rules behavior. Deploy impact: deploy app to show the copy; no functions deploy required; no `firestore.rules` deploy required.
Cost001_10 watcher escalation entitlement update 2026-07-08: Implemented the next unchecked Cost001_10 checklist item: explicit watcher escalation entitlement for routine reminders. Related process ids: `FP-07`, `FP-10`, `FP-12`, `WD-12`, `WD-13`, `CF-CLOUD-TASKS`, `N-02`, `N-03`, `SET-05`, `OPS-04`. Code change: added `EntitlementLimits.canUseWatcherEscalation` with Free=false and Plus/Family=true; `ReminderCountdownCard` loads user entitlement and skips local routine escalation alarm/write paths for Free; `onReminderEscalationCreated` skips watcher fan-out for Free routine reminder escalation docs before reading watcher ids/tokens. Daily health report escalation remains governed by `dailyHealthReportEnabled`, not this routine-reminder package gate. Checklist updated: watcher escalation item in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` marked done. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `doc/HealthReminder_Flow.md`, `docs/guides/PACKAGE_FEATURES_TH.md`, `docs/guides/PACKAGE_FEATURES_EN.md`, and this process map. Cost expectation: decrease/guard Firestore reads and FCM/email fan-out by preventing Free routine reminder escalations from reading watcher subscriptions, watcher user docs, and token/email data; Free keeps local reminder and in-app ack behavior. Deploy impact: deploy changed function `onReminderEscalationCreated`; deploy app for the Home reminder entitlement gate; no `firestore.rules` deploy required.
Cost001_10 cloud backup entitlement update 2026-07-08: Implemented the first unchecked Cost001_10 checklist item: explicit Cloud backup reminder entitlement gate. Related process ids: `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`, `N-01`, `N-02`, `N-03`, `FP-07`, `FP-10`, `FP-12`, `SET-05`, `OPS-04`. Code change: added `EntitlementLimits.canUseCloudBackupReminders` with Free=false and Plus/Family=true; added Functions gate so reminder Cloud Tasks require `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=ON`, paid tier, and `users/{patientId}.settings.cloudBackupRemindersEnabled=true`; `onWatcherReminderWrite`/`onSharedReminderWrite` clear reminderSchedule meta and do not enqueue tasks when entitlement/opt-in is missing; queued `sendReminderFcm` and `escalateToWatchers` also skip when entitlement/opt-in is no longer valid. Checklist updated: first unchecked item in `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` marked done. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/reference/FIRESTORE_SCHEMA.md`, `doc/HealthReminder_Flow.md`, `docs/guides/PACKAGE_FEATURES_TH.md`, `docs/guides/PACKAGE_FEATURES_EN.md`, and this process map. Cost expectation: decrease/guard Firebase/GCP cost when server reminder tasks are later enabled because Free users cannot create or continue reminder Cloud Tasks and paid users must opt in explicitly; current production remains local-alarm first if global flag stays OFF. Deploy impact: deploy changed functions `onWatcherReminderWrite`, `onSharedReminderWrite`, `sendReminderFcm`, `escalateToWatchers`; deploy app if exposing the new entitlement helper in UI; no `firestore.rules` deploy required.
Cost001_10 update 2026-07-08: Converted Cost001_09 package-based reminder cost guidance into a development checklist and user-facing package documentation. Related process ids: `FP-07`, `FP-08`, `FP-09`, `FP-10`, `FP-11`, `FP-12`, `WD-05`, `WD-06`, `WD-11`, `WD-12`, `WD-13`, `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`, `N-01`, `N-02`, `N-03`, `SET-05`, `OPS-04`. Docs/checklist change only: added `docs/operations/COST001_10_PACKAGE_REMINDER_COST_CHECKLIST.md` with checked items for completed Cost001_07/Cost001_08/existing entitlement limits and unchecked follow-up items for cloud backup reminders, watcher escalation entitlement, bounded ack streams, watcher stream fan-out review, and tests; added `docs/guides/PACKAGE_FEATURES_TH.md` and `docs/guides/PACKAGE_FEATURES_EN.md` to explain Free/Plus/Family in user-facing language; linked the package guides from user guides; updated `docs/operations/FIREBASE_COST_GUIDE.md`. Cost expectation: unchanged by this docs-only checklist, but future checked implementations should decrease Firestore reads by keeping Free local-first and reserving expensive cloud/watcher fan-out for paid tiers. Deploy impact: no app deploy, no functions deploy, and no `firestore.rules` deploy required for Cost001_10 until a future unchecked implementation item changes runtime behavior.
Cost001_08 update 2026-07-08: Reduced App Engine / Cloud Firestore Read Ops risk by gating daily health schedule customization by package. Related process ids: `CF-DAILY-HEALTH-SCHEDULER`, `CF-REMIND`, `CF-REMIND-NOW`, `CF-MISSED`, `CF-MISSED-NOW`, `CF-DAILY-SCHEDULER-INDEX`, `FP-03`, `FP-05`, `WD-14`, `SET-05`, `OPS-04`. Code change: Free tier users now use the backend/app default daily health schedule once per day (`09:00`, 29-minute window, `00:00` day start) and cannot customize `users/{uid}/schedules/default`; Plus/Family users keep custom schedule behavior. `loadUserSchedule(userId, userData)` skips the schedule subdocument read for Free users when the scheduler/trigger path already has the user document; `ScheduleConfigurationScreen` loads entitlement before schedule data and does not read the schedule document for Free users. Cost expectation: decrease Firestore reads for `CF-REMIND` and `CF-MISSED` by removing one `users/{uid}/schedules/default` read per Free candidate per reminder/missed processing pass; candidate query/checkin/reminder/incident reads remain; Plus/Family cost behavior unchanged. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/reference/FIRESTORE_SCHEMA.md`, `doc/CheckinReminder_Flow.md`, `doc/FirstPage/FirstPageFlow.md`, and this process map. Deploy impact: deploy changed functions `dailyHealthSchedulerPipeline`, `remindPatientToCheckinNow`, `detectMissedCheckinsNow`, `onUserScheduleWrite`; deploy app; no `firestore.rules` deploy required.
Cost001_07 update 2026-07-08: Reduced App Engine / Cloud Firestore Read Ops risk after reviewing attached Cloud Tasks logs for `sendReminderFcm` and `escalateToWatchers`. Related process ids: `CF-CLOUD-TASKS`, `N-01`, `N-02`, `CF-DISPATCH`, `CF-DISPATCH-NOW`, `N-03`, `N-04`, `N-05`, `SP-15`, `CF-LINE-SIGNIN`, `PUSH-*`, `SET-05`. Code change: added `HUAYJAI_SERVER_REMINDER_TASKS_FEATURE=OFF` default so Health/Medication Reminder server task scheduling is opt-in; `onWatcherReminderWrite`/`onSharedReminderWrite` clear `reminderSchedule` meta and do not enqueue `sendReminderFcm` while OFF; already queued `sendReminderFcm` and `escalateToWatchers` skip immediately after deploy. Removed unused LINE runtime from app/functions source: removed `flutter_line_sdk`, LINE SDK bootstrap/commented handler/text, `signInWithLine` export, LINE incident dispatch helpers, and LINE channel fan-out from `runNotificationDispatch()`. Cost expectation: decrease Firebase/GCP cost by stopping the recurring server reminder task chain reads/invocations by default and removing unused LINE recipient reads/API paths; local alarms remain the default visible reminder path. Push permission flow checked: Android/iOS FCM permission/token sync code is unchanged; N-01 patient reminder FCM remains intentionally absent; N-02/N-03/N-05 FCM/email behavior remains except server reminder tasks are opt-in. No Firestore path/schema/rules permission behavior changed; existing `reminderSchedule` docs may be deleted by Admin SDK cleanup. Docs updated: `docs/operations/FIREBASE_COST_GUIDE.md`, `doc/NotificationSystem.md`, `doc/HealthReminder_Flow.md`, `doc/CheckinReminder_Flow.md`, `doc/FirstPage/FirstPageFlow.md`, `doc/SigninPage/SigninPageFlow.md`, `doc/SigninPage/SigninPageFirebase.md`, `docs/reference/FIRESTORE_SCHEMA.md`, and this process map. Deploy impact: deploy changed functions `onWatcherReminderWrite`, `onSharedReminderWrite`, `sendReminderFcm`, `escalateToWatchers`, `dailyHealthSchedulerPipeline`, `dispatchIncidentNotificationsNow`; delete old deployed callable `signInWithLine` if present; deploy app; no `firestore.rules` deploy required.
Cost001_06 deploy auth/path note 2026-07-07: Documented the real deploy attempt where `firebase deploy --only firestore:rules,firestore:indexes --project huayjai-95408` succeeded, but `scripts/deploy_functions_with_env.sh` failed at `gcloud.secrets.create` because no active gcloud account was selected. Related process ids: `CF-DAILY-HEALTH-SCHEDULER`, `CF-REMIND`, `CF-MISSED`, `CF-DISPATCH`, `SET-05`. Docs/script update only: clarified that macOS must use `/Users/touch/Projects/HuayJai` instead of Windows `C:\Github\HuayJai`; Firebase CLI auth and gcloud CLI auth are separate; functions deploy requires `gcloud auth login`, `gcloud config set project huayjai-95408`, and an active gcloud account before syncing `INTERNAL_TRIGGER_TOKEN`. Updated `scripts/deploy_functions_with_env.sh` to fail early with an actionable gcloud auth message. Runtime behavior unchanged; Firebase/GCP cost unchanged by this docs/script guardrail. Deploy impact remains: deploy functions to activate `dailyHealthSchedulerPipeline`; no `firestore.rules` deploy required for Cost001_06 because rules were already deployed successfully and this note does not change rules; no Flutter app deploy required.
Cost001_06 deploy runbook update 2026-07-07: Added command-ready deployment and cleanup instructions for the merged daily-health scheduler. Related process ids: `CF-DAILY-HEALTH-SCHEDULER`, `CF-REMIND`, `CF-MISSED`, `CF-DISPATCH`, `CF-REMIND-NOW`, `CF-MISSED-NOW`, `CF-DISPATCH-NOW`, `SET-05`. Docs/script update only: expanded `docs/operations/COST001_06_DAILY_HEALTH_SCHEDULER_MERGE_2026_07.md` with preflight, narrow deploy, deploy-all-functions, old function delete, old scheduler pause/delete, full Firebase config deploy, and production verification commands; updated `docs/operations/APP_PRODUCTION_DEPLOY_GUIDE.md`; updated `docs/operations/FIREBASE_COST_GUIDE.md`; updated `scripts/deploy_functions_with_env.sh` post-deploy verification text to point at `dailyHealthSchedulerPipeline` and remind operators to clean up old scheduler jobs. Runtime behavior is unchanged from the previous Cost001_06 code commit; Firebase/GCP cost expectation remains decreased only after production deploy and old scheduler cleanup. Deploy impact: to activate the runtime change, deploy `functions:dailyHealthSchedulerPipeline` or all functions, keep manual HTTP runners, and delete/disable old scheduled functions/jobs `detectMissedCheckins`, `remindPatientToCheckin`, `dispatchIncidentNotifications`; no `firestore.rules` deploy required for Cost001_06; no Flutter app deploy required.
Cost001_06 update 2026-07-07: Merged the daily-health scheduled backend pipeline to reduce App Engine / Cloud Firestore Read Ops baseline from Cloud Scheduler. Related process ids: `CF-DAILY-HEALTH-SCHEDULER`, `CF-REMIND`, `CF-MISSED`, `CF-DISPATCH`, `CF-REMIND-NOW`, `CF-MISSED-NOW`, `CF-DISPATCH-NOW`, `N-02`, `N-03`, `N-04`, `N-05`, `PUSH-*`, `SET-05`. Code change: removed the three scheduled exports `remindPatientToCheckin`, `detectMissedCheckins`, and `dispatchIncidentNotifications`; added `dailyHealthSchedulerPipeline` scheduled every 15 minutes; the wrapper runs existing phases in order `runCheckinReminder()` -> `runMissedCheckDetection()` -> `runNotificationDispatch()`, logs each phase, takes legacy phase execution locks to avoid manual-run overlap, continues later phases after a phase failure, and fails the overall scheduled run if any phase failed. Manual HTTP runners remain available for phase-level testing. Cost expectation: decrease Firebase/GCP cost by reducing scheduled invocations from 432/day to 96/day and baseline phase sweeps from 432/day to 288/day; per-candidate/per-incident reads are unchanged when real work is due. Safety trade-off: maximum automatic reminder/missed/dispatch latency increases from about 10 minutes to about 15 minutes. Docs updated: `docs/operations/COST001_06_DAILY_HEALTH_SCHEDULER_MERGE_2026_07.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/operations/SCHEDULER_FIRESTORE_READ_AUDIT_2026_07.md`, `doc/Doc_002_GoogleCloudScheduler.md`, and this process map. No app flow, push permission flow, Firestore path/schema, or Firestore Rules behavior changed. Deploy impact: deploy `functions:dailyHealthSchedulerPipeline`, keep/deploy manual HTTP functions if needed (`detectMissedCheckinsNow`, `remindPatientToCheckinNow`, `dispatchIncidentNotificationsNow`), and delete/disable old scheduled functions/jobs `detectMissedCheckins`, `remindPatientToCheckin`, `dispatchIncidentNotifications`; no `firestore.rules` deploy required; no Flutter app deploy required.
Cost001_05 update 2026-07-06: Confirmed duplicate `NotificationDispatched` cost signal from incident dispatch pipeline. Related process ids: `CF-REMIND`, `CF-MISSED`, `CF-DISPATCH`, `CF-DISPATCH-NOW`, `N-03`, `N-04`, `N-05`, `PUSH-*`, `SET-05`. The attached log has Scheduler job `firebase-schedule-remindPatientToCheckin-asia-southeast1`, but the repeated stdout message `NotificationDispatched` is emitted by `dispatchIncidentNotifications` / `runNotificationDispatch()`, not by `remindPatientToCheckin` directly. Code fix: use `incidents/{incidentId}.notificationDispatch.{push,line,email}` as per-channel idempotency state before recipient fan-out; keep `auditLogs` as audit output only, not as a scheduler-loop dedupe query; skip summary `NotificationDispatched` and daily-monitor event writes when no channel dispatched in the current sweep; manual `dispatchIncidentNotificationsNow` now shares the same execution lock key as the scheduled runner. Firestore schema doc updated for `incidents.notificationDispatch`; no Firestore Rules behavior changed because Cloud Functions writes this via Admin SDK. Push permission flow checked: no Android/iOS permission, APNS, FCM token registration, or client notification UI change. Cost expectation: decrease Firestore reads/log volume by avoiding repeated per-open-incident recipient fan-out and up to 3 audit-log dedupe queries on every 10-minute scheduler sweep; adds only one small incident state write per channel on first send/mock. Docs updated: `docs/operations/COST001_05_INCIDENT_DISPATCH_LOOP_FIX_2026_07.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/operations/SCHEDULER_FIRESTORE_READ_AUDIT_2026_07.md`, `docs/operations/FIRESTORE_QUERY_AUDIT_2026_07.md`, `docs/reference/FIRESTORE_SCHEMA.md`. Deploy impact: deploy `functions:detectMissedCheckins`, `functions:dispatchIncidentNotifications`, `functions:dispatchIncidentNotificationsNow`; no `firestore.rules` deploy required; no Flutter app deploy required.
�ѹ�֡���� 2026-07-06 (Cost001_04 mandatory app update gate): ���� forced-update gate ��� root app �� `HuayJaiApp` ���� `AuthGate` ���� `AppUpdateGate` ������ҹ Firestore doc ����� `publicRuntime/appUpdate` ���Ǻ��͡��������� build ��ӡ��� `minSupportedVersionName` + `minSupportedBuildNumber` ����������Դ Store; �����Է�����ҹ public config � `firestore.rules`, �ѹ�֡ schema/config � `docs/reference/FIRESTORE_SCHEMA.md`, �ѻവ `doc/FirstPage/FirstPageFlow.md`, `docs/guides/USER_GUIDE_TH.md`, `docs/guides/USER_GUIDE_EN.md`, `lib/utilities/user_manual_screen.dart`, ��� `docs/operations/FIREBASE_COST_GUIDE.md`; Process �������Ǣ�ͧ `FP-01`, `FP-02`, `SET-05`, `OPS-04`; Firebase/GCP cost ������硹���Ẻ������ 1 fixed-doc listener ��� app session ������ա����§ polling/manual version checks ������¨ش; ��ͧ deploy app ��е�ͧ deploy `firestore.rules`; ����ͧ deploy functions
�ѹ�֡���� 2026-07-06 (Cost001_03 scheduler Firestore read audit): ��Ǩ੾�пѧ��ѹ���١���¡�ҡ Google Cloud Scheduler ��ͨҡ Cost001_02 ������͡���繵鹵� `Cloud Firestore Read Ops` Ẻ��������ѹ�������; �����͡��� `docs/operations/SCHEDULER_FIRESTORE_READ_AUDIT_2026_07.md` �����ػ������͡���٧��ԧ�������� infinite loop ���� scheduler �ѹ�ء 10 �ҷ��������� �µ�Ƿ����ʧ����ش��� `CF-REMIND` (`remindPatientToCheckin`), `CF-MISSED` (`detectMissedCheckins`), ��� `CF-DISPATCH` (`dispatchIncidentNotifications`) ��觷ء���駷���ѹ�з� candidate query / incident query ��� follow-up reads Ẻ bounded ��� 144 �ͺ����ѹ; �к�������� `generateDailyMonitoringTasks` ��� `generateCompensationEligibility` �ѧ�� `onSchedule(...)` ����㹫��������� export � revision �Ѩ�غѹ �֧����ö١���ҧ����ҡ���ͺ��� ��ж���ѧ��� read pattern �ҡ�ҹ���������ͧ��Ǩ job/deploy ��Ҥ�ҧ� GCP ����; �ѻവ `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/operations/FIRESTORE_QUERY_AUDIT_2026_07.md`, ��� `ProcessMapping.md`; Process �������Ǣ�ͧ `CF-REMIND`, `CF-MISSED`, `CF-DISPATCH`, `CF-MONITORING`, `SET-05`, `ADMIN-04`; �� docs-only audit �������¹ app runtime, Firestore path/schema/rules, callable, scheduler, trigger, ���� Cloud Functions behavior; Firebase/GCP cost �������¹�ҡ�ͺ��� ��� audit �����Ҥ�õ�Ǩ active Cloud Scheduler jobs ��� function invocation counts � production ��͹�Ѵ�Թ��� Flutter �繵�ǡ����ѡ; ����ͧ deploy functions �������ͧ deploy `firestore.rules`

�ѹ�֡���� 2026-07-06 (Cost001_02 Flutter listener/timer loop audit): ���Ը� debug �� Flutter-side infinite loop ��� 4 �Ƿҧ��� scan `.snapshots()` / `Timer.periodic` / `while (true)` / �ش��� query �١���ҧ� `build()`, ��Ǩ��� hotspot ��ԧ, �����ػ�Ը��¡ client traffic �͡�ҡ service-account traffic; �����͡��� `docs/operations/FLUTTER_FIRESTORE_LOOP_DEBUG_2026_07.md` ������������� repo ����ѧ��辺 classic Firestore polling loop Ẻ `build()` ���¡ `.get()` ������� `Timer.periodic` ��� query Firestore �����١ cancel �辺��������§�Ӥѭ�� `StreamBuilder` ������ҧ `.snapshots()` inline � `build()` ���¨ش �� `watcher_dashboard_screen`, `reminder_history_screen`, `app_settings_screen`, ��� `daily_monitor_screen` ����Ҩ������Դ resubscribe churn ��� initial snapshot reads �������� widget rebuild; �׹�ѹ��� `AuthGate`/watcher session services �� `stop()` ��� timer ����Ǩ�� (`FP-05`, `ReminderCountdownCard`, push token retry) �շҧ cancel/stop �Ѵਹ ��ǹ `while (true)` ��辺�� bounded batch-delete loops ����� idle infinite listener; �ѻവ `docs/operations/FIREBASE_COST_GUIDE.md`, `docs/operations/FIRESTORE_QUERY_AUDIT_2026_07.md`, ��� `ProcessMapping.md`; Process �������Ǣ�ͧ `WD-04`, `HM-02`, `HM-05`, `FP-05`, `SET-05`, `ADMIN-04`; �� docs-only audit �������¹ app runtime, Firestore path/schema/rules, callable, scheduler, trigger, ���� Cloud Functions behavior; Firebase/GCP cost �������¹�ҡ�ͺ��� ��� audit ������ Flutter-side fix ����ҷӡ�͹��� cache stream instances � State ����Ѻ watcher-heavy screens; ����ͧ deploy functions �������ͧ deploy `firestore.rules`

�ѹ�֡���� 2026-07-06 (Cost001_01 Firestore read query inventory from billing alert): ��Ǩ billing alert ��ǧ 2026-07-01 �֧ 2026-07-05 ����� `App Engine` + `Cloud Firestore Read Ops Singapore` (+�3.09, +31%) ���Ƿ� inventory �ش query/read ��� app ��� `functions/src/index.ts` ��������� root cause ���; �����͡��� `docs/operations/FIRESTORE_QUERY_AUDIT_2026_07.md` ��ػ `file:line`, �ٻẺ query, ��ШѴ hotspot �������§�٧�ش������ `CF-REMIND` / `CF-MISSED` candidate + legacy bootstrap reads, monitoring/compensation/admin full-scan functions, ��� watcher flows ����Դ���� realtime streams ��� patient; �ѻവ `docs/operations/FIREBASE_COST_GUIDE.md` ����ԧ�� audit ���; Process �������Ǣ�ͧ `CF-REMIND`, `CF-MISSED`, `WD-04`, `HM-02`, `HM-05`, `FP-05`, `SET-05`, `ADMIN-04`; �� docs-only audit �������¹ app runtime, Firestore path/schema/rules, callable, scheduler, trigger, ���� Cloud Functions behavior; Firebase/GCP cost �������¹�ҡ�ͺ��� ��� audit �����Ҷ�Ҩ�Ŵ cost �������������ҡ scheduler/backend full-scan leftovers ��͹ one-shot app reads; ����ͧ deploy functions �������ͧ deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-04 (Case240_01 Store subscription setup guide for first-time owner): เพิ่มคู่มือ `docs/operations/STORE_SUBSCRIPTION_SETUP_GUIDE.md` อธิบายแบบผู้ทำครั้งแรกสำหรับสิ่งที่ owner ต้องทำก่อนให้ ChatGPT implement purchase flow จริง ได้แก่ App Store Connect Paid Apps Agreement/banking/tax, สร้าง iOS subscriptions `huayjai_plus_monthly` และ `huayjai_plus_annual`, ตั้ง Sandbox Tester, Google Play Console subscription `huayjai_plus` พร้อม base plans `monthly-89` และ `annual-890`, ตั้ง license testers/internal testing, และช่วยตัดสินใจเลือก `in_app_purchase` โดยตรงเทียบกับ RevenueCat/wrapper; อัปเดตลิงก์ใน `doc/Marketing.md`, `docs/operations/STORE_METADATA.md`, `doc/ReleaseToGooglePlayStore.md`, และ `ProcessMapping.md`; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`; เป็น docs-only owner handoff ไม่เปลี่ยน app runtime, Firestore path/schema/rules, callable, scheduler, trigger, Cloud Functions behavior, Android/iOS push permission/token flow, purchase SDK dependency, หรือ product config runtime; Firebase/GCP cost ไม่เปลี่ยน; ไม่ต้อง deploy app/functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-04 (Case239_01 Marketing 9 store product config handoff): ตรวจ checklist หลัง Marketing 5/6/7/8 แล้วพบว่า Phase 1-2 ปิดครบ ส่วน Phase 3-5 ยังเหลืองาน store/payment/backend/family ที่ต้องมี owner action ก่อน; รอบนี้ทำส่วนที่ ChatGPT ทำได้แบบปลอดภัยโดยเพิ่ม config กลาง `lib/subscription/subscription_product_config.dart` สำหรับ iOS product ids `huayjai_plus_monthly`, `huayjai_plus_annual` และ Google Play subscription/base plan ids `huayjai_plus`, `monthly-89`, `annual-890` พร้อม reserve Family ids ตามเอกสาร; เพิ่ม release flag `kEnableStorePurchaseFlow=false` ใน `lib/config/release_feature_flags.dart` เพื่อกันไม่ให้เปิด purchase จริงก่อน TestFlight/Play testing; เพิ่ม unit test `test/subscription_product_config_test.dart`; อัปเดต `doc/Marketing.md` ติ๊ก Phase 3 เฉพาะข้อ product ids config กลาง และแยกสิ่งที่ผู้ใช้ต้องทำใน App Store Connect/Google Play Console ก่อนให้ ChatGPT implement purchase flow จริง; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`; app config/docs/test-only change ไม่เปลี่ยน app flow ที่เปิดใช้งานจริง, Firestore path/schema/rules, callable, scheduler, trigger, Cloud Functions behavior, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยน; ต้อง deploy app เฉพาะเมื่อต้องการให้ binary มี config ids กลาง; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-04 (Case238_01 Marketing 8 complete Phase 2 gate UI): ต่อจาก Marketing 5/6/7 โดยปิด checklist Phase 2 ที่เหลือแบบ app-only และยังไม่แตะ store payment จริง: เพิ่ม `lib/subscription/entitlement_gate_ui.dart` สำหรับ one-shot entitlement read และ Plus placeholder; `HM-02` Reminder History อ่าน `users/{uid}.subscription` แล้วจำกัด stream `users/{uid}/reminderAcks` ด้วย `dateKey >= earliestVisibleDateKey` + limit; `HEALTH-05` และ `HM-05` บล็อก period ที่เกิน history limit ก่อน query report; `BP-03` บล็อก blood-pressure report range/custom ที่เกิน history limit; `BP-04`/`BP-05` gate export text/PDF/email ด้วย `canExportSummary` โดย Free ไม่สร้างไฟล์และไม่เรียก callable `sendBloodPressureReportEmail`; Settings เพิ่ม Family dashboard placeholder/disabled state; เพิ่ม bilingual paywall copy และ unit tests สำหรับ Marketing 8 history/export/family gates; อัปเดต `doc/Marketing.md`, `doc/FirstPage/FirstPageFlow.md`, `doc/ReminderPage/ReminderPageFlow.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, และ `ProcessMapping.md`; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`, `HEALTH-05`, `HM-02`, `HM-05`, `BP-03`, `BP-04`, `BP-05`; app-only change ไม่เปลี่ยน Firestore path/schema/rules, callable, scheduler, trigger, Cloud Functions behavior, หรือ Android/iOS push permission/token flow; Firebase/GCP cost เพิ่ม one-shot user doc reads เฉพาะตอนเปิด/ใช้ report gate แต่ลด/จำกัด Reminder History reads สำหรับ Free; ต้อง deploy app; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-03 (Case237_01 Marketing 7 Phase 2 gate UI partial): ต่อจาก Marketing 5/6 โดย implement gate UI ที่ยังไม่แตะ store payment จริง 2 จุด: `WD-01` หน้า `WatcherInviteScreen` ก่อนสร้าง invite code จะอ่าน `users/{uid}.subscription` แบบ one-shot และอ่าน `users/{uid}/watchers` แบบจำกัด `limit + 1` เพื่อบล็อก Free ที่มีผู้ดูแลครบ 1 คนแล้ว พร้อมแสดง HuayJai Plus placeholder; `HM-01` หน้า `SelfHealthMedicationReminderScreen` ก่อนเปิด form เพิ่ม reminder จะอ่าน entitlement แบบ one-shot และนับ active reminders จาก local `_reminders` เพื่อบล็อก Free ที่มี active reminder ครบ 3 รายการแล้ว พร้อมแสดง Plus placeholder; เพิ่ม bilingual paywall copy และ unit tests สำหรับ watcher/reminder gate trigger; อัปเดต `doc/Marketing.md`, `doc/ReminderPage/ReminderPageFlow.md`, `doc/WatcherDashboardPage/WatcherDashboardFlow.md`, และ `ProcessMapping.md`; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`, `WD-01`, `HM-01`; app-only change ไม่เปลี่ยน Firestore path/schema/rules, callable, scheduler, trigger, Cloud Functions behavior, หรือ Android/iOS push permission/token flow; Firebase/GCP cost เพิ่มเฉพาะ one-shot reads ตอนกดปุ่มตาม limit ที่ระบุ ไม่เพิ่ม listener/scheduled scan; ต้อง deploy app เพื่อให้ gate UI ทำงาน; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-03 (Case236_02 Marketing 6 manual subscription setup docs): อัปเดต `doc/Marketing.md` และ `docs/reference/FIRESTORE_SCHEMA.md` ต่อจาก Case236_01 เพื่ออธิบายวิธีตั้ง `users/{uid}.subscription` เป็น Map field สำหรับ manual/admin Plus test เช่น `{effectiveTier: "plus", status: "active", source: "manual_admin"}` แล้ว reload Settings ต้องเห็น HuayJai Plus; เพิ่มวิธีผ่าน Firebase Console, Admin SDK/backend automation, และ Cloud Function production admin path พร้อมเตือนให้ใช้ `update()` หรือ `set(..., merge: true)` เพื่อไม่ overwrite user doc; ระบุ security ว่า mobile client ห้ามเขียน `subscription` เอง และ rules ปัจจุบันกันไว้แล้วเพราะไม่ allowlist field นี้ใน safe user create/update; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`; เป็น docs-only change ไม่เปลี่ยน app flow runtime, Firestore path/subcollection, permission rules, callable, scheduler, trigger, Cloud Functions behavior, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยน; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-03 (Case236_01 Marketing 6 entitlement foundation and Settings plan card): ทำ coding จาก Marketing 5 Phase 1 สำหรับ iOS/Android โดยเพิ่ม `lib/subscription/entitlement_service.dart` พร้อม enum/model `SubscriptionTier.free|plus|family`, `EntitlementLimits`, `EntitlementService` gate helpers และ debug/test override; เพิ่ม Settings plan card ใต้ profile card เพื่อแสดง plan/limits และปุ่ม Plus/Restore/Manage แบบ placeholder โดยยังไม่เปิด purchase button production; เพิ่ม unit test `test/entitlement_service_test.dart`; อัปเดต `doc/Marketing.md` ติ๊ก checklist Phase 1 และเพิ่ม Marketing 6 test notes, อัปเดต `doc/FirstPage/FirstPageFlow.md`, `docs/reference/FIRESTORE_SCHEMA.md`, และ `ProcessMapping.md`; Process ที่เกี่ยวข้อง `OPS-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; app-only + docs change ไม่เปลี่ยน callable, scheduler, trigger, Cloud Functions behavior, Firestore rules permission, หรือ Android/iOS push permission/token flow; entitlement อ่านจาก user doc stream เดิมจึงไม่เพิ่ม Firestore listener/scheduler และ Firebase/GCP cost ไม่ควรเพิ่มอย่างมีนัยสำคัญ; ต้อง deploy app เพื่อให้ผู้ใช้เห็น plan card; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-02 (001_01 SMTP account switch guide): สร้างคู่มือ `docs/operations/SMTP_GMAIL_ACCOUNT_SWITCH_GUIDE.md` สำหรับสลับบัญชี SMTP ไปเป็น `huayjaisupport@gmail.com` โดยอธิบายทีละขั้นตอน: เปิด 2-Step Verification, สร้าง Gmail App Password, ตั้ง `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` ใน Firebase Secret Manager, ตรวจค่าด้วย `firebase functions:secrets:access`, และทดสอบว่า mail flow เดิมยังทำงาน; อัปเดต `doc/Firebase_Operations.md` ให้ลิงก์ไปยังคู่มือใหม่; เป็น docs/config-only change ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยนจากเอกสารนี้; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-02 (Case235_01 Marketing Free Plus Family feature gating spec): อัปเดต `doc/Marketing.md` เพิ่ม Marketing 5 หัวข้อ 6.15 เพื่อกำหนด feature gating 3 แผน Free/Plus/Family เป็น source of truth สำหรับ checklist coding รอบถัดไป: plan/product ids, recommended limits, feature matrix, paywall trigger copy, downgrade/expired behavior, data model เบื้องต้น `users/{uid}.subscription` และ future `familyGroups/{familyId}`, cost guardrails, coding checklist Phase 1 entitlement foundation -> Phase 2 gate UI -> Phase 3 Plus purchase integration -> Phase 4 backend validation -> Phase 5 Family plan, และ definition of done ก่อนเริ่ม coding payment จริง; Process ที่เกี่ยวข้อง `OPS-04`, `SET-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; เป็น docs-only change ไม่เปลี่ยน app flow runtime, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยนจากเอกสารนี้ แต่ระบุว่า future implementation ต้องคุม entitlement reads, history pagination, family dashboard read limit, summary cache, และอาจต้อง deploy app/functions/firestore.rules ตาม phase ที่ implement; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-02 (Case234_01 Marketing paid production release gate): อัปเดต `doc/Marketing.md` เพิ่ม Marketing 4 หัวข้อ 6.14 เพื่อตอบว่าถ้ายังไม่ทดสอบระบบชำระเงินไม่ควรเปิด production paid launch ให้ผู้ใช้จริงจ่าย โดยแยกกรณี deploy app ฟรี, deploy binary ที่มี payment code แต่ปิดด้วย feature flag, และ deploy/enable paid production จริง; เพิ่ม minimum gate ก่อนเปิด Plus จริงบน iOS TestFlight และ Android internal/closed testing, checklist restore/purchase/renewal/pending/acknowledge/downgrade/support/backend validation, และเพิ่ม action checklist ว่าเปิด paid production เฉพาะหลัง TestFlight/Play testing ผ่านแล้วเท่านั้น; Process ที่เกี่ยวข้อง `OPS-04`, `SET-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; เป็น docs-only change ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยนจากเอกสารนี้; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-02 (Case233_01 Marketing payment testing TestFlight and Play testing guide): อัปเดต `doc/Marketing.md` เพิ่ม Marketing 3 หัวข้อ 6.13 เพื่ออธิบายการทดสอบระบบชำระเงินหลังปรับ coding รองรับ package ชำระเงิน โดยระบุว่าต้องทดสอบ iOS ผ่าน sandbox/TestFlight และ Android ผ่าน internal/closed testing + license testers ก่อนเปิดขายจริง; เพิ่มลำดับ local/dev -> iOS sandbox/TestFlight -> Android internal/license testing -> external/closed beta -> production dry run, ขั้นตอนเตรียม App Store Connect/TestFlight, Google Play Console/license testing, test matrix purchase/restore/renewal/expiration/cancel/pending/backend validation/refund/reinstall/account switch, checklist สำหรับ tester และผลกระทบ backend/Firestore; อ้างอิง official Apple/Google docs; Process ที่เกี่ยวข้อง `OPS-04`, `SET-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; เป็น docs-only change ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยนจากเอกสารนี้ แต่ future payment coding/backend validation/webhook จะเพิ่ม app binary testing และอาจเพิ่ม Functions invocations/Firestore reads แบบ event-driven; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-02 (Case232_01 Marketing solo individual and Play Store paid launch detail): อัปเดต `doc/Marketing.md` เพิ่ม Marketing 2 สำหรับคำแนะนำผู้ทำแอพคนเดียวแบบ Individual และงาน Play Store paid launch: ระบุข้อจำกัด/ความเสี่ยงของบัญชี Individual โดยเฉพาะ Google Play Health Apps declaration Path A Organization vs Path B Individual de-scoped, แนะนำ solo launch scope เป็น Free + Plus ก่อน, support/accounting/monthly operating log, เพิ่มขั้นตอน Google Play payments profile/merchant, subscription product/base plan/offer ids, internal billing testing, Play Billing implementation notes, backend verification ด้วย Google Play Developer API, Real-time Developer Notifications, และ checklist ให้ Play Store listing/Data safety/Privacy Policy/Health declaration ตรงกับ binary; Process ที่เกี่ยวข้อง `OPS-04`, `SET-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; เป็น docs-only change ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยนจากเอกสารนี้ แต่ future paid implementation อาจเพิ่ม Functions invocations/Firestore reads จาก verification/webhook/summary/dashboard จึงต้องใช้ event-driven validation, cache, limit, และไม่ทำ scheduled full scan; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-05 (Case231_02 Activity Dashboard realtime refresh): เปลี่ยน `HM-05` ให้ `MedicationAdherenceReportScreen` ฟัง `users/{uid}/reminderAcks` แบบ `snapshots()` ผ่าน `MedicationAdherenceReportRepository.watchPeriod()` แทน one-shot `get()` เพื่อให้รายงานกิจกรรมอัปเดตสดเมื่อ Firestore มี ack/doc ใหม่หรือเปลี่ยนสถานะ; ยังคงคำนวณจากช่วง `dateKey` เดิมตาม weekly/monthly/yearly และยังไม่สร้าง scheduler หรือ Cloud Functions เพิ่ม; เพิ่ม manual refresh เป็น fallback และคง entitlement gate เดิมไว้; อัปเดต `lib/health_reminders/medication_adherence_report_repository.dart`, `lib/health_reminders/medication_adherence_report_screen.dart`, `doc/ReminderPage/ReminderPageFlow.md`, และ `ProcessMapping.md`; Process ที่เกี่ยวข้อง `HM-05`, `WD-04`, `SET-05`; app-only change ไม่เปลี่ยน Firestore path/schema/rules, callable, scheduler, trigger, Cloud Functions behavior, หรือ Android/iOS push permission/token flow; Firebase/GCP cost อาจเพิ่ม Firestore listener สำหรับหน้ารายงานที่เปิดค้าง แต่ไม่เพิ่ม scheduled scan; ต้อง deploy app; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

Added 2026-07-02 (Case230_01 Daily Health Report success SnackBar removal): Update FP-06/HEALTH-03 so selecting a daily report answer no longer shows the black success SnackBar at the bottom; the refreshed SAFE/reported status card is the success confirmation instead. Updated doc/FirstPage/FirstPageFlow.md and ProcessMapping.md. App-only UX change; no Firestore read/write pattern, path/schema/rules, Cloud Functions, scheduler, trigger, or push permission/token flow change; Firebase/GCP cost unchanged; no functions deploy and no firestore.rules deploy required.

บันทึกเพิ่ม 2026-07-01 (Case228_01 iOS real-device release build appears stuck): ตรวจ `OPS-01` หลัง `scripts/run_real_nodebug.sh ios 00008030-001D09542192802E --no-clean` ดูเหมือนค้างที่ `Running Xcode build...`; สาเหตุจาก Flutter เรียก `xcodebuild -quiet` ระหว่าง Xcode 26.5 rebuild native Pods cache ชุดใหญ่ (`LineSDKSwift`, `abseil`, `BoringSSL-GRPC`, `gRPC-Core`, `gRPC-C++`, `FirebaseAuth`, `FirebaseFirestoreInternal`) ทำให้ไม่มี progress บน terminal นาน แต่ process ยัง compile ต่อเนื่อง; build สำเร็จและติดตั้ง/launch บน iPhone แล้ว โดย Xcode build ใช้เวลา 1266.2s และ install/launch 9.8s; เป็น build/install smoke ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยน; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-07-01 (Case227_01 Marketing and pricing plan refresh): อัปเดต `doc/Marketing.md` ให้เป็นแผนการตลาดและแนวทางคิดค่าใช้งานตาม feature ปัจจุบันของแอพ โดยใช้ positioning แบบ daily check-in / routine reminder / family caregiver support ให้สอดคล้องกับ `docs/operations/STORE_METADATA.md`; เพิ่ม target personas, go-to-market phases, acquisition channels, pricing packages Free/Plus/Family/Organization, unit economics, conversion/retention strategy, compliance checklist, และ roadmap สำหรับเริ่มเก็บเงิน; Process ที่เกี่ยวข้อง `OPS-04`, `SET-04`, `SET-05`, `FP-05`, `FP-06`, `HM-01`..`HM-05`, `WD-03`..`WD-14`; เป็น docs-only change ไม่เปลี่ยน app flow, Firestore path/schema/rules, Cloud Functions behavior, scheduler, trigger, หรือ Android/iOS push permission/token flow; Firebase/GCP cost ไม่เปลี่ยน; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case224_01 Register required fields + clearer submit errors): ปรับ SP-06 หน้า UsernamePasswordRegisterScreen ให้บังคับกรอก username, nickname, และ password แบบชัดเจน; ถ้าเว้นว่างหรือกรอกไม่ครบจะไม่บันทึกและจะโชว์ error banner พร้อม snackbar ทันทีผ่าน _AuthErrorBanner/helper กลาง เพื่อไม่ให้ผู้ใช้กดแล้วเงียบ; อัปเดต lib/l10n/app_texts_bilingual.dart เพิ่ม key authRegisterUsernameRequired, authRegisterPasswordRequired, authRegisterSubmitError; เป็น app-only validation/UX change ไม่แตะ Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy firestore.rules

บันทึกเพิ่ม 2026-06-30 (Case226_01 Play Store listing copy refresh): ปรับ `OPS-04` Google Play store listing copy ไทย/อังกฤษใน `docs/operations/STORE_METADATA.md` และ `doc/ReleaseToGooglePlayStore.md` ให้สอดคล้องกับ wording ล่าสุดของ screenshot kit/แอปหลังลดความเป็น medical-category สำหรับบัญชี Developer แบบ Individual โดยเปลี่ยนจากคำตรงเช่น สุขภาพ/ยา/ความดัน ไปเป็น daily check-in, routine reminders, family/caregiver updates, summaries และเพิ่ม disclaimer ว่าไม่ใช่อุปกรณ์ทางการแพทย์ บริการทางการแพทย์ telehealth หรือบริการฉุกเฉิน; เป็น docs/store metadata change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case222_02 Profile email duplicate/stale index follow-up): แก้ follow-up จาก Case222_01 หลังหน้าแก้ไขข้อมูลผู้ใช้ verify Email OTP สำเร็จแล้วแสดง error เปล่า `Exception:`; สาเหตุคือ `_verifyEmailOtp()` ใช้ข้อความ duplicate email จาก auth key ที่ไม่มี fallback ภาษาไทยใน `msg()` และยังถือ `contactEmailHashes/{hash}` ที่ชี้ uid เก่าซึ่งไม่มี `users/{uid}` แล้วว่าเป็น email ถูกใช้งานอยู่; เพิ่มข้อความ `profileEditEmailUsed` ไทย/อังกฤษ, ตัด prefix `Exception:` ดิบใน generic profile error, และให้ email/phone hash transaction ของ `SP-12` อ่าน owner user doc แล้ว reuse stale index ได้ถ้า owner doc หายไป; อัปเดต `doc/SigninPage/SigninPageFlow.md`, `doc/FirstPage/FirstPageFlow.md`, และ `ProcessMapping.md`; เป็น app-only profile transaction/error-message fix ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case222_01 follow-up Profile email transaction fix): แก้ `SP-12` หน้าแก้ไขข้อมูลผู้ใช้หลังเปลี่ยน Email แจ้งเตือนและยืนยัน OTP แล้วขึ้น error `Transactions require all reads to be executed before all writes`; สาเหตุคือ `_verifyEmailOtp()` ใน `UserProfileEditScreen` เขียน `contactEmailHashes/{newHash}` ก่อนอ่าน `contactEmailHashes/{oldHash}` ใน Firestore transaction เดียวกัน; ปรับให้ transaction อ่าน `users/{uid}`, email hash index ใหม่ และ email hash index เดิมให้ครบก่อน write/delete พร้อมแก้ pattern เดียวกันใน phone hash transaction ทั้ง 2 จุดเพื่อกัน regression; อัปเดต `doc/SigninPage/SigninPageFlow.md`, `doc/FirstPage/FirstPageFlow.md`, และ `ProcessMapping.md`; เป็น app-only transaction ordering fix ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case225_01 English Store blank pages): เพิ่ม `OPS-04` ชุด blank pages ภาษาอังกฤษสำหรับทั้ง Google Play (`ScreenToStore/HuayJai_PlayStore/08_GIMP_Blank_Pages_EN/`, `1080x1920`) และ App Store iPhone (`ScreenToStore/HuayJai_AppStore_iPhone/04_GIMP_Blank_Pages_EN/`, `1242x2688`); เพิ่ม config ภาษาอังกฤษ, generator preset, placeholder ภาษาอังกฤษ และ README/store metadata references โดยใช้คำกลาง daily-routine ไม่ใช้ medical-claim wording บนภาพ; เป็น store-asset/docs/tooling change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case224_01 App Store iPhone blank pages): เพิ่ม `OPS-04` ชุด HuayJai App Store iPhone blank pages ใน `ScreenToStore/HuayJai_AppStore_iPhone/` สำหรับ App Store Connect iPhone 6.5 Display ขนาด `1242x2688`; เพิ่ม master template, `iphone_pages.json`, Swift/AppKit renderer, Python wrapper และ PNG blank 5 หน้า โดยใช้คำกลางแนว daily-routine เพื่อเลี่ยง medical-claim wording บนภาพ; อัปเดต `ScreenToStore/README.md` และ `docs/operations/STORE_METADATA.md`; เป็น store-asset/docs/tooling change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case223_01 Play Store wording de-medicalize): ปรับ `OPS-04` HuayJai Play Store Design Kit และ GIMP blank pages เพื่อลดความเสี่ยง Play Store review โดยเลี่ยงคำบนภาพ/config เช่น สุขภาพ, ยา, ความดัน และแทนด้วยคำกลาง เช่น ดูแลกันทุกวัน, กิจวัตรสำคัญ, สิ่งสำคัญ, รายงานประจำวัน, สรุปย้อนหลัง; regenerate master/template/example/blank PNG เป็น `1080x1920`; เป็น store-asset/docs/tooling change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case222_01 Play Store GIMP blank pages): ปรับ `OPS-04` ต่อจาก HuayJai Play Store Design Kit โดยวิเคราะห์ชุด screenshot ที่พอดีสำหรับ Google Play เป็น 5 หน้า ได้แก่ daily health, reminders, family/caregiver, reports, และ easy setup; เพิ่ม `gimp_pages.json`, generator preset `--preset gimp-blanks`, และไฟล์ PNG blank พร้อมข้อความเชิญชวนใน `ScreenToStore/HuayJai_PlayStore/07_GIMP_Blank_Pages/` เพื่อให้ผู้ใช้วาง screenshot เองใน GIMP; อัปเดต README/GIMP guide; เป็น store-asset/docs/tooling change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case221_01 Sign-in/register error banner visibility): แก้ `SP-05` และ `SP-06` หลังกรอกรหัสผ่านผิดแล้วหน้าเข้าสู่ระบบแสดงเฉพาะกล่อง error สีแดงอ่อนแต่ไม่เห็นข้อความ; เพิ่ม `_AuthErrorBanner` กลางใน auth flow ให้มี icon, border, live region, สีข้อความจาก theme error และซ่อน banner เมื่อ message ว่างจริง เพื่อไม่เหลือกล่องว่าง; ใช้กับ `UsernamePasswordAuthScreen` และ `UsernamePasswordRegisterScreen`; เพิ่ม fallback สำหรับ wrong-password/invalid-credential กรณี localization คืนค่าว่าง; เป็น app-only UI/error handling change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-30 (Case218_02 Firebase cost backend scheduler candidate index): ต่อยอด Case218_01 ลด Firestore Read Ops ของ `CF-REMIND`/`CF-MISSED` โดยเพิ่ม server-maintained index field `users/{uid}.scheduler.nextCheckinReminderAt` และ `users/{uid}.scheduler.nextMissedCheckAt`; ปรับ `runCheckinReminder()` และ `runMissedCheckDetection()` ให้ query เฉพาะ candidate ที่ถึงเวลาแทนการกวาด `users/*` ทั้งหมดทุก 10 นาที พร้อม legacy bootstrap scan แบบจำกัดจำนวนต่อรอบเพื่อ seed ผู้ใช้เก่า; เพิ่ม trigger `onUserScheduleWrite` เพื่อ refresh scheduler index เมื่อ `users/{uid}/schedules/default` เปลี่ยน; อัปเดต `docs/reference/FIRESTORE_SCHEMA.md`, `docs/operations/FIREBASE_COST_GUIDE.md`, และ `ProcessMapping.md`; ไม่เปลี่ยน Firestore permission/rules หรือ Android/iOS push permission flow; ต้อง deploy functions `detectMissedCheckins`, `detectMissedCheckinsNow`, `remindPatientToCheckin`, `remindPatientToCheckinNow`, `onUserScheduleWrite`; ไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case218_01 Firebase cost guardrails and low-risk read reduction): ตรวจค่าใช้จ่ายจาก billing ที่ชี้ไป `Cloud Firestore Read Ops Singapore` และเริ่มแก้จุดลด read ฝั่ง app ที่ปลอดภัยก่อน; เพิ่ม Cost Guardrails ใน `AGENTS.md` เพื่อบังคับ ChatGPT/Codex ประเมิน Firestore reads/listeners/polling/scheduler scans/Secret Manager ก่อนแก้โค้ด, อัปเดต `docs/operations/FIREBASE_COST_GUIDE.md` พร้อม checklist ลดต้นทุน, จำกัด `HM-02` `ReminderAckService.watchHistory()` ด้วย default limit 120 docs, และปรับ `FP-05` Home refresh จาก fixed 1-minute polling เป็น one-shot timer ที่คำนวณจาก check-in window boundary หรือ fallback 5-15 นาที; ยังไม่เปลี่ยน Cloud Functions scheduler full-scan ในรอบนี้ จึงยังมี checklist pending สำหรับ `CF-REMIND`/`CF-MISSED`; เป็น app/docs/agent-rule change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case216_01 follow-up Register Email OTP layout): แก้ `SP-06`/`OTP-01`/`OTP-02` หน้า `UsernamePasswordRegisterScreen` หลังปุ่ม `ส่งรหัส OTP` กับ `ตรวจสอบ OTP` อยู่ในแถวเดียวกันและใกล้กันเกินไปจนผู้ใช้สับสน; ปรับเป็นลำดับที่แอพทั่วไปใช้มากกว่า: กรอก email, ปุ่มส่งรหัสเต็มแถว, ช่องกรอก OTP, ปุ่มตรวจสอบเต็มแถว โดยปุ่มตรวจสอบ enable หลังมี session และกรอกครบ 6 หลัก; เมื่อแก้ email จะล้าง session/code เดิมตามกติกา Case70_01; อัปเดต `doc/SigninPage/SigninPageFlow.md`, `doc/FirstPage/FirstPageFlow.md`, และ `ProcessMapping.md`; เป็น app-only UI/flow state change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case217_01 Admin delete releases contact email): แก้ `ADMIN-01`/`CF-ADMIN-USERS` และผลกระทบต่อ `SP-06` หลัง Admin ลบผู้ใช้แล้วสมัครใหม่ด้วย email เดิมขึ้น `Email นี้ถูกใช้งานแล้ว` เพราะ `deleteAdminUser` ลบ `users/{uid}` และ `usernames/{usernameLower}` แต่ไม่ได้ลบ uniqueness index `contactEmailHashes/{hash}`/`phoneHashes/{hash}` ที่ยังชี้ uid เก่า; ปรับ callable ให้ลบ username/contact email/phone index เฉพาะเมื่อ index ไม่มี owner หรือ owner เป็น uid ที่ถูกลบ พร้อม audit hash เพื่อ trace; ไม่เปลี่ยน Firestore path/schema/rules หรือ Android/iOS push permission flow; ต้อง deploy functions `deleteAdminUser`, `completeUsernamePasswordRegistration` และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case216_01 HuayJai Play Store Design Kit): เพิ่ม `OPS-04` HuayJai Play Store Design Kit v1.0 ใน `ScreenToStore/HuayJai_PlayStore/` พร้อม master template `1080x1920`, design token docs, `titles.json`, Swift/AppKit renderer และ Python wrapper `generate.py` สำหรับสร้าง screenshot creative ซ้ำได้จาก screenshot จริง; เพิ่มตัวอย่าง input/output และอัปเดต `ScreenToStore/README.md`, `ScreenToStore/GooglePlay/README.md`, `docs/operations/STORE_METADATA.md`, และ `doc/ReleaseToGooglePlayStore.md`; เป็น store-asset/docs/tooling change ไม่เปลี่ยน app runtime, Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case215_01 Watcher Reminder add button standardization): แก้ `WD-05`/`WD-06` และ `RP-12`/`RP-13` หน้า `WatcherReminderManagementScreen` หลังพบปุ่มเพิ่ม Reminder แบบ `FloatingActionButton.extended` ถูกพื้นที่จอบีบจนอ่านข้อความไม่ออก; ปรับเป็น `FloatingActionButton` ไอคอน `+` พร้อม tooltip ข้อความเพิ่ม Reminder ให้เป็นมาตรฐานเดียวกับหน้าจัดการ Reminder ฝั่งผู้ป่วย; เป็น app-only UI change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case214_02 Home localized default prompt refresh): แก้ follow-up จาก Case214_01 หลังเปลี่ยนภาษาใน Settings แล้วกลับหน้าแรกแต่ default ข้อความรายงานตัวยังไม่เปลี่ยนจนกว่าจะ SignOut/SignIn; สาเหตุคือ `HomeScreenContent` เก็บ `_homeData` cache ที่มี `DailyHealthPromptConfig` ของ locale เดิมไว้ จึงเพิ่ม listener ให้ `_HomeScreenContentState` ฟัง `AppLocalizations.instance` และเรียก `FP-05`/`_refreshHomeStatus()` เมื่อ locale เปลี่ยน เพื่อ reload `users/{uid}/schedules/default` และ resolve default prompt/options ตามภาษาปัจจุบันทันที; เป็น app-only state refresh change ไม่เปลี่ยน Firestore path/schema/rules และไม่เปลี่ยน Cloud Functions behavior; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case214_01 Localized Daily Health Prompt Defaults): แก้ `HEALTH-01`/`HEALTH-02`/`FP-05`/`FP-06` สำหรับหน้ากำหนดข้อความรายงานตัวและตัวเลือกคำตอบรายงานตัว ให้ default แสดงตามภาษาปัจจุบันของผู้ใช้ (`th` ใช้ข้อความไทยเดิม, `en` ใช้ข้อความอังกฤษความหมายเดียวกัน), เพิ่ม `dailyHealthPrompt.textMode` และ `dailyHealthPrompt.optionsMode` (`default`/`custom`) เพื่อแยก default กับ custom; เมื่อผู้ใช้บันทึกข้อความจะเป็น custom และคงอยู่ข้ามเครื่องผ่าน Firestore, เมื่อกด reset default จะลบข้อความ custom แล้วกลับไปใช้ default ตามภาษา; ผู้ดูแลที่แก้ schedule ของผู้ป่วยใช้หลักเดียวกัน; อัปเดต `doc/FirstPage/FirstPageFlow.md`, `docs/reference/FIRESTORE_SCHEMA.md`, และ `ProcessMapping.md`; เป็น app/Firestore document-field change ใต้ path เดิม `users/{uid}/schedules/default` ไม่เปลี่ยน permission path และไม่เปลี่ยน Cloud Functions behavior; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules` หาก rules เดิมอนุญาต schedule map fields อยู่แล้ว

บันทึกเพิ่ม 2026-06-29 (Case213_02 deploy config correction): ปรับ predeploy ใน `firebase.json` เพิ่ม `npm --prefix functions ci` ก่อน `npm --prefix functions run build` เพื่อให้ deploy callable `requestPasswordReset` ติดตั้ง dependencies ใน `functions` และสร้าง `functions/lib/index.js` อัตโนมัติก่อน deploy; ต้อง deploy functions `requestPasswordReset` ใหม่ และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case213_02 deploy config fix): แก้ขั้นตอน deploy หลัง `firebase deploy --only functions:requestPasswordReset` ล้มเหลวเพราะยังไม่ได้ install/build ใน `functions` และ `functions/lib/index.js` ไม่มี; ปรับ `functions/package.json` และ `functions/package-lock.json` เป็น Node.js 22, ปรับ `firebase.json` runtime เป็น `nodejs22` และเพิ่ม predeploy `npm --prefix functions run build` เพื่อให้ Firebase CLI build TypeScript ก่อน deploy; กระทบ deployment config ของ callable `requestPasswordReset`; ต้อง deploy functions `requestPasswordReset` ใหม่ และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case213_02 Forgot Password email match fix): แก้ follow-up จาก Case213_01 หลังทดสอบกรอก Username + Email ถูกต้องแต่ callable `requestPasswordReset` ตอบว่าไม่ตรงบัญชี เพราะ logic เดิม strict กับ `usernames/{usernameLower}` และ `users/{uid}.contactEmail` เกินไป; ปรับ function ให้ fallback จาก username index ไป `auth.getUserByEmail(<username>@login.huayjai.local)` ได้ และยืนยัน email ได้จาก `contactEmailHashes/{emailHash}` ที่ map ไป uid เดียวกัน รวมถึงยังรองรับ user doc contactEmail ตามเดิม; อัปเดต `doc/SigninPage/SigninPageFlow.md`, `docs/reference/APP_FLOW_AND_API.md`, และ `ProcessMapping.md`; ไม่เปลี่ยน Firestore path/schema/rules หรือ Android/iOS push permission flow; ต้อง deploy functions `requestPasswordReset` และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case213_01 Forgot Password): เพิ่มระบบลืมรหัสผ่านสำหรับ username/password flow กระทบ `SP-05`, `SP-16`, `SET-05`, และ callable auth; เพิ่มปุ่ม `ลืมรหัสผ่าน?` ใน `UsernamePasswordAuthScreen`, เพิ่ม `ForgotPasswordScreen` ให้กรอก Username + Email ที่ยืนยันไว้, เพิ่ม callable `requestPasswordReset` ใน `functions/src/index.ts` เพื่อตรวจ `usernames/{usernameLower}` + `users/{uid}.contactEmail`, สร้าง Firebase Auth password reset link ของ synthetic `loginEmail`, และส่งไปยัง email จริงผ่าน SMTP; อัปเดต `doc/SigninPage/SigninPageFlow.md`, `docs/reference/APP_FLOW_AND_API.md`, คู่มือในแอป, `docs/guides/USER_GUIDE_TH.md`, `docs/guides/USER_GUIDE_EN.md`, และ `doc/Doc_006_UserManual.md`; ไม่เปลี่ยน Firestore path/schema/rules หรือ Android/iOS push permission flow; ต้อง deploy functions `requestPasswordReset` และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case212_01 Reminder time label): แก้ `HM-01`/`RP-03`/`RP-04` หน้าเพิ่มการเตือนและแก้ไขการเตือนฝั่งผู้ป่วยให้ปุ่มเลือกเวลาแสดงเวลาเสมอ โดยเพิ่มข้อความกลาง `formTimeLabel` (`เวลา: {time}` / `Time: {time}`) ที่ `AppLocalizations.formTimeLabel()` ใช้อยู่แล้ว พร้อมเพิ่ม test กัน regression; ไม่เปลี่ยน scheduling semantics, Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-29 (Case211_01 Watcher Dashboard UI/current menu fix): แก้ WD-03/WD-04/WD-14 ให้หน้า Watcher Dashboard โหมดภาษาไทยใช้ชื่อ ดูแลคนที่ติดตาม, ส่งค่า count เข้า placeholder watcherDashboardCount เพื่อไม่ให้แสดง ติดตาม {count} คน, ซ่อนปุ่มรายงานความดันจาก patient card, ปรับข้อความเมนูเป็น จัดการเตือนกิจกรรมทั้งหมด/จัดการเตือนกิจกรรม/แดชบอร์ดกิจกรรม, และอัปเดตคู่มือ Watcher Dashboard ทั้งในแอปและเอกสาร; เป็น app-only UI/docs change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

# Process Mapping
�ѹ�֡���� 2026-06-25 (Case190_09 Activity reminder exact-alarm false positive): ź���͡��͹�Է��� `Alarms & Reminders` ��˹�� `SelfHealthMedicationReminderScreen` �͡ ���� Android �ҧ����ͧ��§ҹ `canScheduleExactNotifications()` ����ʹ���ͧ�Ѻ�ĵԡ�����ԧ�ͧ�������͹ �����������繺��͡���������Դ�Է����駷���Դ����������Ѻ����͹�������; �� banner �Է��� `notification` ���੾�Сóշ���к�����һԴ notification ��ԧ � ������� UI �ç�Ѻʶҹз����ҹ���ԧ; �� app-only UI/clarity change �������¹ Firestore path/schema/rules, Cloud Functions behavior, ���� Android/iOS push notification flow; ����ͧ deploy functions �������ͧ deploy `firestore.rules`

วันที่จัดทำ: 2026-05-15  
บันทึกเพิ่ม 2026-06-27 (Case200_06 ตรวจสอบระบบการแจ้งเตือนเหลือ 3 ครั้ง): แก้ซ้ำต่อจาก Case200_05 หลัง FCM ถูกปิดแล้วแต่ local notification ยังเหลือหลายใบจาก pending alarm หลาย notification id/source; ปรับ `HealthReminderNotifier.cancelReminder` ให้รับ `HealthReminder` เต็มเพื่อ cancel ได้ทั้ง legacy id, id แบบกลับลำดับเดิม, runtime hash เก่า, dated cleanup range, และ fingerprint id; ปรับ `LocalNotificationsHealthReminderNotifier.scheduleReminder` ให้สร้าง visible notification id จาก fingerprint ของ title/body/time + date/weekday/daily occurrence แทนการผูกกับ reminder doc id อย่างเดียว เพื่อให้ reminder เนื้อหาเดียวกันที่ sync มาซ้ำจาก patient/watcher/legacy source replace กันเป็นใบเดียว; อัปเดต `HealthReminderService`, `WatcherManagedReminderSyncService`, `doc/FirstPage/FirstPageFlow.md`, `doc/HealthReminder_Flow.md`, `doc/NotificationSystem.md`, และ `ProcessMapping.md`; กระทบ `HM-03`, `FP-10`, `N-01`, `WD-11`, `CF-CLOUD-TASKS` เฉพาะ mapping เอกสาร ไม่เปลี่ยน push permission/token flow (`PUSH-*` ไม่เปลี่ยน); ต้อง deploy app และไม่ต้อง deploy functions เพิ่มจาก Case200_05 หาก `sendReminderFcm` ที่ปิด patient FCM deploy แล้ว; ไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-26 (Case200_05 ตรวจสอบระบบการแจ้งเตือนซ้ำ 4 ครั้ง): แก้ซ้ำจาก Case200_04 หลังพบว่าการส่ง patient `reminderFire` FCM แม้เป็น data-only/หรือ function เก่ายัง deployed สามารถทำให้เครื่องที่มีหลาย FCM token ได้ notification หลายใบ และ local alarm เก่าจากวันที่เดิมอาจค้าง; ปรับ `functions/src/index.ts` ให้ `sendReminderFcm` ไม่ส่ง patient reminder FCM แล้ว เหลือ local alarm เป็น visible notification ทางเดียว, email ตาม preference, escalation และ schedule occurrence ถัดไป; ปรับ `lib/health_reminders/health_reminder_notifier_io.dart` ให้ cancel reminder กวาด dated notification id รอบ reminder เดิมย้อนหลัง 31 วัน/ล่วงหน้า 366 วันก่อน schedule ใหม่ และแก้ fallback body เป็น `ถึงเวลาแล้ว กรุณาดำเนินการ`; อัปเดต `doc/FirstPage/FirstPageFlow.md`, `doc/HealthReminder_Flow.md`, `doc/NotificationSystem.md`, และ `ProcessMapping.md`; กระทบ `HM-03`, `FP-10`, `N-01`, `CF-CLOUD-TASKS`, `PUSH-*` เฉพาะ notification presentation ไม่เปลี่ยน permission/token flow; ต้อง deploy app และ functions `sendReminderFcm`, ไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-26 (Case200_04 ตรวจสอบระบบการแจ้งเตือนซ้ำ): แก้อาการถึงเวลาเตือนกิจกรรมแล้วผู้ใช้ได้รับข้อความซ้ำ 2 ครั้ง โดยยืนยันสาเหตุว่ามีทั้ง local scheduled notification และ server FCM `reminderFire` แบบ visible notification ยิงเวลาเดียวกัน; ปรับ `lib/app/firebase_bootstrap.dart` ให้ foreground `onMessage` skip `reminderFire` เพราะ local alarm เป็นตัวแสดงผลหลัก และปรับ `functions/src/index.ts` ให้ `sendReminderFcm` ส่ง patient reminder เป็น data-only FCM signal ไม่มี `notification` payload/Android notification/APNs visible alert เพื่อลด duplicate บน background/killed app; อัปเดต `doc/FirstPage/FirstPageFlow.md`, `doc/NotificationSystem.md`, และ `ProcessMapping.md`; กระทบ `HM-03`, `FP-10`, `N-01`, `CF-CLOUD-TASKS`, `PUSH-*` เฉพาะ presentation behavior ไม่เปลี่ยน permission/token flow; ต้อง deploy functions `sendReminderFcm` และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-26 (Case200_01 ระบบการเตือนกิจกรรมระบุวันที่และเวลา): เพิ่ม `scheduledDate` แบบ optional ให้ระบบเตือนกิจกรรม เพื่อให้ผู้ป่วยและ Watcher ตั้งเตือนครั้งเดียวโดยระบุวันที่ (`YYYY-MM-DD`) และเวลาได้ โดย reminder เดิมที่ไม่มี field นี้ยังใช้ `daysOfWeek` เหมือนเดิม; อัปเดต local notification, Home countdown/ack/escalation, watcher-managed sync, `sharedReminders`/`watcherReminders`, Cloud Functions reminder task scheduler ให้ใช้ `scheduledDate` เป็น one-time occurrence และไม่ enqueue รอบถัดไปหลังวันนั้นผ่านไป; อัปเดต `doc/FirstPage/FirstPageFlow.md`, `doc/HealthReminder_Flow.md`, `doc/ReminderPage/ReminderPageFlow.md`, และ `docs/reference/FIRESTORE_SCHEMA.md`; กระทบ `HM-01`, `HM-03`, `FP-08`, `WD-06`..`WD-08`, `WD-11`, `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`; Android/iOS push permission flow ไม่เปลี่ยน (`PUSH-*` ไม่เปลี่ยน); ต้อง deploy functions `onWatcherReminderWrite`, `onSharedReminderWrite`, `sendReminderFcm` และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-26 (Case200_02 ระบบการเตือนกิจกรรมเลือกได้หลายวัน): ต่อยอด Case200_01 จาก `scheduledDate` วันที่เดียวเป็น `scheduledDates` แบบ optional list เพื่อให้ผู้ป่วยและ Watcher เลือกวันที่เตือนกิจกรรมได้หลายวันใน reminder เดียว โดยยังเก็บ `scheduledDate` เป็นวันแรกเพื่อ compatibility กับข้อมูล/แอปเก่า; local notification ใช้ notification id แยกต่อวันที่และ cancel ด้วยชุดวันที่เดิมเพื่อไม่ให้ alarm เก่าค้าง, Home countdown/ack/escalation เลือก occurrence ถัดไปจากหลายวันที่, watcher-managed sync และ `sharedReminders`/`watcherReminders` เขียน field ใหม่, Cloud Functions reminder task scheduler เลือกวันถัดไปจาก `scheduledDates` และล้าง meta เมื่อครบทุกวันที่เลือก; อัปเดต `doc/FirstPage/FirstPageFlow.md`, `doc/HealthReminder_Flow.md`, `doc/ReminderPage/ReminderPageFlow.md`, และ `docs/reference/FIRESTORE_SCHEMA.md`; กระทบ `HM-01`, `HM-03`, `FP-08`, `WD-06`..`WD-08`, `WD-11`, `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`; Android/iOS push permission flow ไม่เปลี่ยน (`PUSH-*` ไม่เปลี่ยน); ต้อง deploy functions `onWatcherReminderWrite`, `onSharedReminderWrite`, `sendReminderFcm` และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-25 (Sync English manual with latest Thai in-app manual): ปรับข้อความคู่มือภาษาอังกฤษใน `lib/utilities/user_manual_screen.dart` และ `docs/guides/USER_GUIDE_EN.md` ให้สอดคล้องกับคู่มือภาษาไทยล่าสุด โดยเปลี่ยนคำอธิบายจาก health/medication wording เดิมไปเป็น check-in/activity wording ตาม flow ปัจจุบัน, ให้หัวข้อ Home, reminder, watcher, dashboard, Settings, และ troubleshooting เดินตามโครงไทยเดียวกัน; เป็น app/docs text update เท่านั้น ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-25 (Refresh user manual to current Settings menus): อัปเดต `SET-05` user manual ทั้งคู่มือในแอป `lib/utilities/user_manual_screen.dart`, เอกสาร `doc/Doc_006_UserManual.md`, `docs/guides/USER_GUIDE_TH.md`, และ `docs/guides/USER_GUIDE_EN.md` ให้ตรงกับเมนู Settings ที่เปิดใช้งานจริงตอนนี้ โดยเพิ่มคำอธิบาย profile card, reminder history, activity dashboard, health report dashboard, app version, และ email notification toggle; พร้อมถอดคำแนะนำที่พาไปเมนูซึ่งถูกซ่อนจาก Settings ตอนนี้ เช่น `Nearby Emergency Hospitals` และ mobile notification toggle; เป็น docs/app-manual update เท่านั้น ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-24 (Case190_08 ซ่อนเงื่อนไขการเตือน): ซ่อนตัวเลือก `เตือนทั่วไป` / `วัดความดัน` ในหน้าเพิ่มและแก้ไข reminder ทั้งฝั่งผู้ป่วย (`SelfHealthMedicationReminderScreen`) และ watcher (`WatcherReminderManagementScreen`) เพื่อให้ UI ผ่าน Play Store review ก่อน โดยยังคง field/model `reminderType` ไว้เพื่อไม่กระทบข้อมูลเดิมและ flow อื่น; เป็น app-only UI/compliance change ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-24 (Case180_09 แก้ไขหน้า ประวัติการดำเนินการ Reminder): แก้ `HM-02`/`BP-02` ใน `ReminderHistoryScreen` ให้ badge รายละเอียดความดัน/ชีพจร/น้ำหนักส่งค่าเข้า placeholder `reportValueSys`/`reportValueDia`/`reportValuePulse`/`reportValueWeight` จาก `app_texts_bilingual.dart` ผ่าน `args` แทนการแสดง `{value}` ค้างบนหน้าจอ และตรวจเส้นแนวนอนหลังวันที่แล้วพบว่าเป็น `Divider` สำหรับแบ่งกลุ่มประวัติตามวันที่ตามพฤติกรรมที่ตั้งใจไว้; เป็น app-only UI/localization fix ไม่เปลี่ยน Firestore path/schema/rules, Cloud Functions behavior, หรือ push notification flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-20 (Case180_01 MessageFile / app text centralization): วางรากฐานไฟล์ข้อความกลางสำหรับแอปใน `lib/l10n/app_texts_bilingual.dart` และเชื่อม `lib/l10n/app_localizations.dart` ให้ดึงข้อความจากไฟล์กลางแทน hardcoded text บางส่วน; ตอนนี้ `app_texts_bilingual.dart` เป็นแหล่งข้อความกลางเพียงที่เดียวแล้ว และเริ่มย้ายข้อความของ watcher / emergency contacts / auth / settings / report entry points ออกเป็น getter กลางแล้ว; รอบนี้เป็น app-only refactor เพื่อเตรียมให้แอปใช้ข้อความเดียวทั้ง build และแก้ข้อความภาษาไทย/อังกฤษได้จากไฟล์กลางทันที; ไม่เกี่ยวกับ Firestore schema/rules หรือ Cloud Functions behavior จึงไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-20 (Case180_02 คู่มือการแก้ไขไฟล์กลางข้อความ): สร้างคู่มือสำหรับโปรแกรมเมอร์เกี่ยวกับวิธีแก้ข้อความกลางของแอปใน `docs/guides/APP_TEXT_CENTRALIZATION_GUIDE.md` เพื่ออธิบายว่าเมื่อจะเปลี่ยนข้อความภาษาไทย/อังกฤษต้องแก้ไฟล์ไหน, ต้องระบุหน้า/component อย่างไร, และต้องตรวจอะไรหลังแก้; เป็น docs-only change ไม่เปลี่ยน runtime app flow, Firestore schema/rules, หรือ Cloud Functions behavior; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`
บันทึกเพิ่ม 2026-06-16 (Case160_02 Play Console Requirements Organization account): หลัง submit Health apps declaration ตาม 4 category ใน Case160_01 แล้ว Google reject ใหม่ด้วย `Play Console Requirements` เพราะ developer ที่ให้บริการ health apps เช่น Medical apps ต้องเป็น Organization account; อัปเดต runbook `docs/operations/GOOGLE_PLAY_HEALTH_APPS_DECLARATION.md`, `docs/operations/STORE_METADATA.md`, `doc/ReleaseToGooglePlayStore.md`, และ `docs/operations/STORE_SECURITY_REVIEW.md` ให้แยกสองทางชัดเจน: Path A คงฟีเจอร์ medical-category ปัจจุบันต้องใช้/โอนเป็น Organization account แล้ว declare 4 หมวดเดิม, Path B ถ้าต้องใช้ Individual account ต้องออก binary ใหม่ที่ลด/ซ่อน Activity Dashboard, blood-pressure logs/report, healthcare/care-of-elderly positioning และ screenshot/metadata ที่เกี่ยวข้องก่อนลด declaration; รอบนี้เป็น docs/store policy correction ไม่เปลี่ยน runtime code, Firestore schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-16 (Case160_01 Play Store Health Apps Declaration reject): แก้ `OPS-04` store review guidance จาก rejection `Inaccurate Health Apps Declaration` โดยเพิ่ม runbook `docs/operations/GOOGLE_PLAY_HEALTH_APPS_DECLARATION.md`, ระบุให้ Play Console Health apps declaration ของ HuayJai บัญชี Individual เลือก `Activity and Fitness`, `Diseases and Conditions Management`, `Healthcare Services and Management`, และ `Medication and Treatment Management`, ห้ามเลือก `Medical Device Apps`, และอัปเดต Google Play full description ใน `docs/operations/STORE_METADATA.md`/`doc/ReleaseToGooglePlayStore.md` ให้มี disclaimer ว่าแอปไม่ใช่อุปกรณ์ทางการแพทย์ ไม่วินิจฉัย/รักษา และควรปรึกษาแพทย์; กระทบ process inventory `OPS-04`, `HEALTH-05`, `HM-05`, `BP-01`..`BP-06`, `WD-04`, `SET-04`/`SET-05` เชิง declaration/store metadata เท่านั้น; ไม่เปลี่ยน runtime app flow, Firestore path/schema/rules, Cloud Functions behavior, หรือ Android/iOS push permission flow; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_01 Blood Pressure Reminder analysis): วิเคราะห์ฟีเจอร์แจ้งเตือนวัดความดันจากโค้ดจริง โดยพบว่า flow ที่เหมาะควรต่อยอดจาก Health/Medication Reminder เดิม (`HM-01`..`HM-05`, `FP-07`..`FP-11`) และเก็บข้อมูลความดันเป็น optional fields ใน `users/{uid}/reminderAcks/{ackId}` เพื่อให้ reminder ปกติทำงานเหมือนเดิมและ Watcher อ่านรายงานผ่านสิทธิ์เดิมได้; เพิ่มสเปก/checklist ที่ `docs/specs/FEATURE_BLOOD_PRESSURE_REMINDER_REPORT.md`, เพิ่ม process ใหม่ `BP-01`..`BP-06` สำหรับ reminder type, optional BP ack, report, export, email, PDF; รอบนี้เป็น analysis/docs เท่านั้น ยังไม่เปลี่ยน runtime schema/rules/functions; deploy functions ไม่จำเป็น และ deploy `firestore.rules` ไม่จำเป็นในรอบนี้ แต่รอบ implementation ที่เพิ่ม callable ส่ง email ต้อง deploy functions และถ้าแก้ rules/schema ต้อง deploy rules ตามรายการที่แตะ

บันทึกเพิ่ม 2026-06-14 (Case140_02 P1 reminder type foundation): ลงมือทำ P1 ของ BP-01 แล้วโดยเพิ่ม `reminderType` แบบ backward-compatible ให้ `HealthReminder`, patient local persistence, `sharedReminders`, `watcherReminders`, และ reminder form ทั้งฝั่งผู้ป่วย/Watcher; legacy reminder ที่ไม่มี field นี้ถูกอ่านเป็น `normal` เสมอ และมี test ครอบ parse/serialize/copyWith แล้ว; งานกรอกค่าความดัน/ack/report/export/email ยังอยู่ใน P2+; deployment รอบนี้เป็น app-only, ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_03 weight scope update): ปรับแผน 140 ให้เพิ่ม field น้ำหนักเป็น optional data ที่ต้องกรอกได้ร่วมกับ blood pressure เพราะเป็นข้อมูลที่แพทย์ใช้ประกอบการวินิจฉัย; อัปเดตสเปก `docs/specs/FEATURE_BLOOD_PRESSURE_REMINDER_REPORT.md` ให้ case 140_02/140_03 ถือว่าอยู่แผนเดียวกัน โดย P2+ ต้องรองรับ blood pressure + weight พร้อมกัน, ควบคุมว่า reminder ปกติยังไม่ regression และยังเป็น app-only จนกว่าจะมี callable/email/PDF หรือ rules/schema ใหม่

บันทึกเพิ่ม 2026-06-14 (Case140_04 P2 ack foundation): เริ่มทำ P2 โดยขยาย `users/{uid}/reminderAcks/{ackId}` ให้เก็บ `reminderType` และค่าที่เกี่ยวกับการกรอกสุขภาพได้แบบ optional พร้อมให้ `ReminderHistoryScreen` แสดง badge ค่าความดัน/น้ำหนักเมื่อมีข้อมูล; ยังไม่แตะ input panel บน card หรือ validation ร่างกายเต็มรูปแบบของ BP-02 จนกว่าจะถึงรอบต่อไป; deploy รอบนี้ยังเป็น app-only และยังไม่ต้อง deploy functions หรือ `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_08 P5 email delivery): เพิ่ม callable `sendBloodPressureReportEmail` ใน `functions/src/index.ts` พร้อมตรวจสิทธิ์ว่าผู้เรียกต้องเป็นเจ้าของข้อมูลหรือ watcher ที่ติดตามผู้ป่วย, ตรวจ `recipientEmail`/date range, โหลดข้อมูล `reminderAcks` ฝั่ง server แล้วส่งรายงานความดันเป็น `.txt` attachment ผ่าน Nodemailer; ฝั่งแอปเพิ่มปุ่มส่งอีเมลบน `BloodPressureReportScreen`; `tsc` ผ่าน แต่ `eslint` ติดเพราะ repo ยังไม่มี `eslint.config.js` ตาม ESLint v9; รอบนี้ต้อง deploy functions `sendBloodPressureReportEmail` และยังไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_09 P6 PDF export): เพิ่ม PDF export ฝั่งแอปด้วย dependency `pdf`/`printing` และ `BloodPressureReportPdfExporter`; `BloodPressureReportScreen` มีปุ่ม PDF เพื่อ share/พิมพ์รายงานความดันได้จากข้อมูลเดียวกับ text export; `flutter analyze`, `flutter test`, และ `functions tsc` ผ่าน; รอบนี้เป็น app-only เพิ่ม dependency โดยไม่ต้อง deploy `functions` หรือ `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_10 PDF Thai font fix): แก้บั๊กเอกสาร PDF รายงานความดันอ่านภาษาไทยไม่ออกจาก Case140_09 โดยเปลี่ยน `BloodPressureReportPdfExporter` ให้โหลดฟอนต์ Noto Sans Thai ผ่าน `printing` แทน Helvetica และเพิ่ม test สำหรับ PDF builder; กระทบ `BP-04` เป็นหลัก และ `BP-06` ทางอ้อมเพราะ Watcher ใช้รายงาน/export ชุดเดียวกัน; รอบนี้เป็น app-only ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_11 full name report display): ปรับการแสดงชื่อสำหรับเมนูรายงานความดันและหัวรายงานให้ใช้ `firstName` + `lastName` ก่อน nickname/username ผ่าน helper ใหม่ `userReportDisplayNameFromData()`; ฝั่ง Settings และ Watcher Dashboard จะส่งชื่อเต็มเข้า `BloodPressureReportScreen` เพื่อให้รายงานและเมนูใช้ชื่อ-นามสกุลจริงเมื่อผู้ใช้กรอกไว้; กระทบ `BP-04`/`BP-06` เป็นหลักและเป็น app-only ไม่ต้อง deploy functions หรือ `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case140_13 BP report integer display): ปรับรายงานความดันให้ `ความดันบน`/`ความดันล่าง`/`ชีพจร` แสดงเป็นจำนวนเต็มไม่มีจุดทศนิยมใน `BloodPressureReportScreen`, text export, PDF export และไฟล์แนบอีเมล `sendBloodPressureReportEmail`; เพิ่ม formatter ฝั่งแอปและแยก formatter ฝั่ง function ไม่ให้กระทบน้ำหนักซึ่งยังแสดงทศนิยมได้; กระทบ `BP-03`/`BP-04`/`BP-05`/`BP-06`; ต้อง deploy functions เฉพาะ `sendBloodPressureReportEmail` เพื่อให้รายงานอีเมลใช้รูปแบบใหม่ และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case150_01 app version placement): เพิ่มตำแหน่งแสดงเวอร์ชันแอปใน `Settings → แอปและเครื่องนี้` โดยดึงข้อมูลจาก `PackageInfo.fromPlatform()` และแสดงเป็นข้อมูลอ่านอย่างเดียวเพื่อให้ผู้ใช้ดู build/version ได้ง่ายเวลาตรวจสอบหรือแจ้งปัญหา; เป็น app-only change ไม่เปลี่ยน Firestore schema/rules/functions

บันทึกเพิ่ม 2026-06-14 (Case150_02 app version Android plugin fix): แก้ Android build error จาก Case150_01 ที่ `GeneratedPluginRegistrant.java` หา `dev.fluttercommunity.plus.packageinfo.PackageInfoPlugin` ไม่เจอ โดยถอด direct dependency/import ของ `package_info_plus` ออก ให้หน้า Settings อ่าน `version:` จาก `pubspec.yaml` ที่ bundle เป็น asset แทน และอัปเกรด transitive lock ของ `geolocator_linux`/`package_info_plus` เป็น `0.2.6`/`10.1.0` เพื่อให้ Android registrant อ้าง class ที่ build ได้; ยังคงแสดงเวอร์ชันใน `Settings → แอปและเครื่องนี้`; เป็น app-only change ไม่ต้อง deploy functions หรือ `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case150_03 iOS Pod sandbox sync): แก้ Xcode build error หลัง Case150_01/150_02 ที่แจ้ง `The sandbox is not in sync with the Podfile.lock` โดยรัน `pod install` ใน `ios/` เพื่อ sync CocoaPods sandbox กับ `Podfile.lock`; `ios/Podfile.lock` เพิ่ม pod `printing` ให้ตรงกับ dependency PDF/export ที่มีอยู่ และ `ios/Pods/Manifest.lock` ตรงกับ `Podfile.lock` แล้ว; กระทบ `OPS-02` และ `SET-02` เชิง build/dependency sync เท่านั้น ไม่เปลี่ยน Firestore schema/rules/functions

บันทึกเพิ่ม 2026-06-15 (Case151_01 English report locale follow-up): แก้ follow-up หลังพบว่าโหมดภาษาอังกฤษยังมีข้อความไทยค้างใน `HEALTH-05`, `HM-05`, `BP-04`, `BP-05`, และ `BP-06`; ปรับ report screens, Settings/Watcher entry points, text export, PDF export, และ callable `sendBloodPressureReportEmail` ให้เลือก label/summary/export/email ตาม locale (`th`/`en`) และให้ `HealthReportRepository` fallback ไปใช้ `healthStatusLabelEn` ก่อนเมื่ออยู่โหมดอังกฤษ; รอบนี้ต้อง deploy app และ deploy functions `sendBloodPressureReportEmail`, แต่ไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-15 (Case152_01 nearby hospitals Thai locale): แก้ `SET-04 Nearby emergency hospitals` ให้รองรับโหมดภาษาไทยจริง โดยเพิ่มข้อมูลชื่อโรงพยาบาล/จังหวัด/อำเภอ/ที่อยู่ภาษาไทยใน `assets/hospitals_th.json` และปรับ `NearbyEmergencyHospitalsScreen` ให้เลือกข้อความ UI กับข้อมูล dataset ตาม locale (`th`/`en`) แทนการแสดง province/hospital/address ภาษาอังกฤษตลอด; รอบนี้เป็น app-only ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-15 (Case153_01 nearby hospitals province list completeness): แก้ `SET-04 Nearby emergency hospitals` ต่อจาก Case152_01 โดยให้ dropdown จังหวัดใช้ master list จังหวัดไทยครบทั้งประเทศ แทนการ derive จากจังหวัดที่มีอยู่ใน dataset โรงพยาบาลเพียงบางส่วน; เพิ่ม empty state ชัดเจนเมื่อจังหวัดที่เลือกยังไม่มีข้อมูลโรงพยาบาลในแอป เพื่อไม่ให้ผู้ใช้เข้าใจว่าแอปพังหรือจังหวัดหายไป; รอบนี้เป็น app-only ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-15 (Case156_02 nearby hospitals full province baseline + maintenance guide): ขยาย `SET-04 Nearby emergency hospitals` ให้ `assets/hospitals_th.json` ครอบคลุมครบทั้ง 77 จังหวัดโดยใช้ baseline hospital records สำหรับจังหวัดที่ยังไม่มีรายละเอียดครบ, ปรับ UI ให้ disable ปุ่มโทรเมื่อยังไม่มีเบอร์โทรใน dataset, และเพิ่มคู่มือ `docs/guides/HOSPITAL_DATASET_MAINTENANCE.md` เป็นมาตรฐานสำหรับ programmer/AI ในการเติมข้อมูลโรงพยาบาลต่อจากนี้; รอบนี้เป็น app-only ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case130_07 Android install space): แก้ follow-up หลัง Case130_05 ที่ Android Studio install ล้มด้วย `Requested internal only, but not enough space` ระหว่าง `install-create`; ตรวจแล้วเป็นพื้นที่ internal `/data` ของเครื่อง/AVD ไม่พอ ไม่ใช่ Dart compile error หรือ regression จากการแยก `main.dart`; เพิ่ม `scripts/android_install_preflight.sh`, ให้ `scripts/run_real.sh android` และ `scripts/run_real_nodebug.sh android` เช็กพื้นที่ก่อน install, เพิ่ม runbook `docs/operations/ANDROID_INSTALL_TROUBLESHOOTING.md`; กระทบ `OPS-01` เป็นหลัก และ `SP-01` เฉพาะ build/install smoke เท่านั้น; ไม่เปลี่ยน app flow, Firestore path/schema/rules, หรือ Cloud Functions behavior; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-14 (Case130_01 แยก Coding รอบแรก): ตรวจ inventory หน้าจอและ helper ที่ยังอยู่ใน `lib/main.dart` แล้วสร้าง checklist ใน `docs/guides/MAIN_DART_SPLIT_GUIDE.md`; ย้าย 3 รายการแรกเป็น `part` file ได้แก่ root app shell (`lib/app/huayjai_app.dart`), `AuthGate` (`lib/auth/auth_gate.dart`), และ `AuthMethodSelectionScreen` + social button/icon (`lib/auth/auth_method_selection_screen.dart`); กระทบ `SP-01`, `SP-02`, `SP-07`, `SP-14`, `SP-15`, `PUSH-01`..`PUSH-04`, `WD-12` เชิง code location เท่านั้น ไม่เปลี่ยน app flow, Firestore path/schema/rules, หรือ Cloud Functions behavior; ต้อง deploy app เท่านั้น ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

บันทึกเพิ่ม 2026-06-08 (Case109_02 Turn Off Noti FCM follow-up): แก้ `ADMIN-04` / `PUSH-01` / `PUSH-02` / `HM-03` หลังพบว่าปิด FCM ใน Settings แล้วเปิดกลับยังไม่ resync token/permission จาก explicit user action และหน้าเตือนสุขภาพแสดง banner สิทธิ์ local reminder แม้ยังไม่มี reminder active ทำให้สับสนว่าเป็นปัญหา FCM; ตอนนี้สวิตช์ `แจ้งเตือนบนเครื่องนี้` จะเขียน preference แล้วเรียก `requestPermissionAndSyncFromUserGesture()` ตอนเปิด และ `clearDeviceToken()` ตอนปิด, snackbar/banner มีปุ่มเปิด Settings ตามสิทธิ์ที่เกี่ยวข้อง, ส่วนหน้า Health Reminder จะแสดง `Alarms & Reminders` / app notification banner เฉพาะเมื่อมี reminder ที่เปิดใช้งานอยู่เท่านั้น, Android/iOS native permission flow ยังเป็นของระบบเดิมแต่หน้า Settings ที่เปิดได้ต่างกันตาม OS, ต้อง deploy app เท่านั้น

บันทึกเพิ่ม 2026-06-08 (Case109_02 Turn Off Noti FCM): แก้ `ADMIN-04` / `WD-13` follow-up หลังพบว่าปิด `notificationMethods=['email']` แล้ว watcher app ยังเห็น local escalation notification ตอนแอปเปิดอยู่ เพราะ `WatcherReminderListenerService` ฟัง `reminderEscalations` จาก Firestore แล้วเรียก local notifier โดยไม่เช็ก FCM preference; เพิ่ม guard ให้ local watcher notification และ Android foreground FCM presentation เคารพ `notificationMethods` (`fcm`) ของ current user แล้ว, Android/iOS native permission/token sync (`PUSH-01`..`PUSH-04`) ไม่เปลี่ยน, ต้อง deploy app เท่านั้น
บันทึกเพิ่ม 2026-06-08 (Sign-in unblock follow-up): ปรับ `SP-05`/`SP-06` ให้ `claimDeviceBinding` fallback เป็น local device lock ทุก `FirebaseFunctionsException` รวมถึง `failed-precondition` ชั่วคราว เพื่อหยุดอาการ password sign-in/register สำเร็จแล้วแอป sign out เองทันทีในเครื่องที่ backend device binding/app instance ไม่ตรงกัน; cross-device enforcement ฝั่ง backend จึงยัง log อยู่แต่ไม่ block การเข้าใช้งานในรอบนี้, ต้อง deploy app เท่านั้น
บันทึกเพิ่ม 2026-06-08 (Case109_01 Turn Off Noti): แก้ `ADMIN-04` หลังพบว่า Settings notification toggle เขียน `users/{uid}.notificationMethods` ไม่สำเร็จเพราะ `firestore.rules` ยังไม่ allow field นี้ และ `CF-DISPATCH` incident FCM/email บางเส้นทางไม่เคารพ preference เดิม; เพิ่ม allowlist ใน rules, เพิ่ม error snackbar ฝั่ง app, และให้ incident FCM/email ของ patient/watcher respect `notificationMethods` เหมือน reminder/escalation แล้ว โดย emergency contact ยังใช้ contact-method ของตัวเอง; Android/iOS permission prompt, APNS/FCM token sync (`PUSH-01`..`PUSH-04`) ไม่เปลี่ยน, แต่ต้อง deploy app + functions ที่เปลี่ยน + `firestore.rules`
บันทึกเพิ่ม 2026-06-08 (Case108_01 Nick Name): เพิ่ม `users/{uid}.nickname` เป็นชื่อหลักที่ใช้แสดงในแอป, Firebase Functions, Google Scheduler/Cloud Tasks notification, FCM และ Email; `firstName`/`lastName` เป็นข้อมูลส่วนบุคคลสำหรับอ้างอิงเท่านั้น, nickname แก้ไขได้และซ้ำได้, flow ใหม่เขียน `displayName = nickname` เพื่อ compatibility แต่ UI/functions ต้องอ่าน nickname ก่อนและไม่ fallback เป็นชื่อจริงของ legacy records; กระทบ `SP-06`/`SP-07`/`SP-08`/`SP-12`, `FP-02`, `WD-04`, `WD-13`, `ADMIN-01`, `ADMIN-04`, `N-01`/`N-02`/`N-05`/`N-06`, `CF-REGISTER-COMPLETE`, `CF-ADMIN-USERS`, `CF-REMIND`, `CF-DISPATCH`, `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`; ต้อง deploy app, functions ที่เปลี่ยน และ `firestore.rules`
อัปเดตล่าสุด: 2026-06-04 — Case101_01 follow-up ตัดกล่องสรุปภาษาใต้ปุ่มเข้าสู่ระบบบนหน้า sign-in ออก เพราะซ้ำกับ segmented toggle ด้านบนและไม่มีคุณค่าต่อผู้ใช้ เหลือจุดเปลี่ยนภาษาเพียงตำแหน่งเดียวเพื่อลดความรก/ความสับสนสำหรับผู้สูงอายุ โดยเป็น app-only UI change ไม่เปลี่ยน Firestore schema/rules/functions; Case101_01 แก้ปุ่มสลับภาษาหน้า sign-in ให้เหลือเฉพาะ segment ที่กดได้จริง (`ไทย` / `EN`) โดยลบ decorative translate icon ที่ผู้ใช้เข้าใจผิดว่าเป็นปุ่ม และป้องกัน text overflow บนจอแคบ/ตัวหนังสือใหญ่ เป็น app-only UI change ไม่เปลี่ยน Firestore schema/rules/functions; Case100_01 follow-up ปรับ master logo/app icon ให้ crop เข้าด้านในและใช้พื้น teal เต็มภาพเพื่อตัดขอบขาวซ้าย-ขวาบนพื้นหลังเข้ม โดย regenerate Android/iOS launcher icons และ `assets/branding/huayjai_logo.png` เป็น app-only branding change; Case100_01 เปลี่ยน branding/logo ของ HuayJai ให้ใช้ `assets/branding/huayjai_logo.png` และ `HuayJaiLogoMark` ในจุด brand หลักของ app, แทนที่ launcher icon Android/iOS จาก Flutter logo เป็นโลโก้ห่วงใจใหม่, และอัปเดตเอกสาร Store/flow ที่อ้างถึง logo เดิม โดยเป็น app-only branding change ไม่เปลี่ยน Firestore schema/rules/functions; Case95_01 ปรับ `SET-05 User manual` ให้รองรับโหมดภาษาอังกฤษจริง โดยให้ `UserManualScreen` เลือกชุดเนื้อหาตาม locale (`th` / `en`) แทนการแปลเฉพาะชื่อเมนู, เพิ่มเอกสาร `docs/guides/USER_GUIDE_EN.md`, และกำหนดให้คู่มือไทย/อังกฤษกับคู่มือในแอปต้องอัปเดตพร้อมกัน; Case94_01 ปรับ `SET-01 Theme settings` และหน้าหลักที่เกี่ยวข้องกับ sign-in, Home, Reminder, Watcher, Daily Health config, และ Nearby Hospitals ให้ใช้สีข้อความ/พื้นหลังจาก theme context แทนค่าสี light แบบ fix เพื่อลดปัญหาอ่านข้อความไม่ออกใน dark mode โดยไม่เปลี่ยน app flow, Firestore schema/rules, หรือ Cloud Functions; Case93_01 ปรับ `SET-05 User manual` ให้ตรงเวอร์ชันเปิดตัวแรก โดยอัปเดตคู่มือในแอปและเอกสารคู่มือไทยให้ใช้ภาษาสั้น อ่านง่ายสำหรับผู้สูงอายุ, จัดลำดับตามงานจริงบน Home/Settings, ตัดขั้นตอนของฟีเจอร์ที่ปิดใน v1 (`Phone OTP`, `Emergency Contacts`, `Daily Monitor`, `Travel mode`), และเพิ่มข้อควรระวังเรื่องข้อมูลโรงพยาบาลอาจคลาดเคลื่อน โดยไม่เปลี่ยน Firestore schema/rules/functions; Case92_01 ปรับเมนู Settings ให้แยก `ใช้งานประจำ`, `ตั้งค่าครั้งแรก`, `เปิด / ปิดฟังก์ชัน`, `การแจ้งเตือน`, และ `แอปและเครื่องนี้` เพื่อให้ผู้สูงอายุแยก operation กับ one-time setup ได้ง่ายขึ้นโดยไม่เปลี่ยน Firestore schema/rules/functions; Case91_01 ปิดฟีเจอร์ `Emergency Contacts` สำหรับเวอร์ชันแรกโดยซ่อนเมนูจาก Settings และ Dashboard config/home shortcut, ปล่อย schema เดิมคงอยู่แต่ไม่ให้ app/runtime เปิดหน้าจัดการจาก normal flow, และตั้ง Cloud Functions guard `HUAYJAI_EMERGENCY_CONTACTS_FEATURE=OFF` เป็นค่าเริ่มต้นเพื่อให้ incident dispatch ไม่เก็บ recipient class `CONTACT` เพิ่มจาก `users/{uid}/emergencyContacts/*`; Case90_01 ปิดฟีเจอร์ `account phone auth / phone verification` สำหรับเวอร์ชันแรกโดยซ่อน `Phone OTP` login, ซ่อน section ยืนยันเบอร์โทรจาก register/settings/profile edit, ปิดการ bootstrap `phoneHash` เพิ่มจาก app/runtime, และตั้ง Cloud Functions guard `HUAYJAI_ACCOUNT_PHONE_FEATURE=OFF` เป็นค่าเริ่มต้นเพื่อให้ `completeUsernamePasswordRegistration` ไม่รับ/เขียน phone auth data เพิ่มโดยไม่ตั้งใจ; Case89_01 ปิดฟีเจอร์ `Daily Monitor` สำหรับเวอร์ชันแรกโดยซ่อนเมนูจาก Settings, ปิดการเขียน `dailyMonitor` timeline จาก app/runtime, ตั้ง Cloud Functions guard `HUAYJAI_DAILY_MONITOR_FEATURE=OFF` เป็นค่าเริ่มต้นเพื่อให้ `generateDailyMonitoringTasks*`, `generateCompensationEligibility*`, และ paid-volunteer monitoring callables ไม่ทำงานถ้ายังไม่เปิดฟีเจอร์, และเตรียมลบ scheduled functions ที่เกี่ยวข้องออกจากโปรเจกต์เพื่อลด background load; Case87_02 ปรับ `SET-04 Nearby emergency hospitals` ให้ใช้ฟรีและขึ้นสโตร์ง่ายขึ้นโดยใช้ local dataset + `lat/lng`, เพิ่มปุ่ม `ใช้ตำแหน่งปัจจุบัน` แบบกดเองเท่านั้นเพื่อ sort ระยะบนเครื่อง, ไม่ส่ง location ขึ้น server, ไม่ใช้ background tracking, และเพิ่มคำเตือนว่าข้อมูลโรงพยาบาล/พิกัดอาจคลาดเคลื่อนได้บ้าง; Case87_01 เพิ่ม `WD-14` ให้ Watcher เปิดเมนู `กำหนดเวลารายงานสุขภาพ` ของ Patient ได้จาก Watcher Dashboard และเปิดสิทธิ์เขียน `users/{patientId}/schedules/{scheduleId}` ให้ watcher ที่มี subscription; Case86_05 แก้ลำดับ Home ให้กรอบรายงานสุขภาพทั้ง session อยู่ติดกัน (`status` → `checkin`) ก่อนกรอบแจ้งเตือนสุขภาพ/ยา และคืนคำถาม `วันนี้สุขภาพเป็นอย่างไรบ้าง?` ไว้ในกรอบคำถามพร้อมปุ่มคำตอบเพื่อไม่ให้การแจ้งเตือนมาคั่น context; Case86_04 ตัดข้อความ countdown ซ้ำออกจากปุ่มล่างของ `ReminderCountdownCard` ให้เหลือเพียง `รอถึงเวลา` เพราะตัวเลขนับถอยหลังแสดงชัดเจนอยู่แล้วในกล่อง; Case85_08 ถอดการ์ด `รายงานสุขภาพครั้งถัดไป` และ local daily check-in reminder refresh ออกจาก Home เพราะคุณค่าต่อผู้ใช้ต่ำ ซ้ำ/สับสนกับการ์ดเตือนสุขภาพ/ยา และทำให้หน้าแรกดูรก; Case85_07 ซ่อน daily health next-schedule card หลังรายงานแล้วเมื่อไม่มี Health/Medication Reminder เพื่อไม่ให้กล่องขาวซ้ำ; Case85_06 ให้ Home แสดง empty state เมื่อไม่มี Health/Medication Reminder และเปลี่ยนคำ daily health schedule ไม่ให้สับสนกับ reminder ยา; Case85_05 คืนเมนูตั้งค่า Health/Medication Reminder ให้แสดงเสมอ และแตะเมนูเพื่อเปิด feature ก่อนตั้งค่าได้; Case85_04 ให้ Home แสดงกรอบ status/checkin เสมอเมื่อเปิดฟีเจอร์รายงานสุขภาพ และเพิ่ม empty state เมื่อไม่มีรอบแจ้งเตือนถัดไป; Case85_03 ปรับ SAFE status card ให้แสดง emoji ครั้งเดียวและชื่อสุขภาพบรรทัดเดียว; Case85_02 ปรับ UX หน้า Home ให้ `PENDING/MISSED` ใช้การ์ดรายงานสุขภาพใบเดียวและลดข้อความซ้ำ; Case85_01 เพิ่ม feature toggles สำหรับ `dailyHealthReportEnabled` และ `healthMedicationReminderEnabled`; เพิ่มคู่มือ `docs/guides/HowToReadSequenceDiagram.md` สำหรับอ่าน Sequence Diagram; Case79_04 ยกระดับ Recommendation For Future AI Agent Work เป็น operating rules; Case79_03 เติม deep mapping ส่วนที่เหลือ: `WD-*`, `CF-*`, `PUSH-*`, `ADMIN-*`
บันทึกเพิ่ม 2026-06-05 (Case104_01): แก้ Xcode iOS run error ใน `OPS-02` ที่หา `Pods-Runner-frameworks/resources-Debug-*.xcfilelist` ไม่เจอ หลัง `ios/Pods` หาย/ไม่ sync โดยปิด Flutter Swift Package Manager experimental ใน local Flutter config (`enable-swift-package-manager=false`) แล้ว regenerate CocoaPods ด้วย `flutter pub get` + `pod install --repo-update`; ตอนนี้ Pods support filelists กลับมาครบ แต่การรันบนเครื่องจริงยังต้องแก้ Apple ID/provisioning profile และต้องมี `ios/Runner/GoogleService-Info.plist` local config ให้ครบ เป็น local iOS build-config change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case106_01): แก้ operational guidance สำหรับ `OPS-04` หลัง Android internal test release build ล้มเพราะไม่มี `android/key.properties` โดยเพิ่ม `android/key.properties.example`, เติมขั้นตอน copy/กรอก upload keystore credential ในคู่มือ production/store review, และปรับ Gradle release signing guard ให้ตรวจ `storeFile` ที่ไม่มีจริงพร้อมชี้ไฟล์ตัวอย่าง เป็น Android release build-config/docs change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case107_01): ปรับ `SP-01`/`OPS-04` สำหรับ store-ready branding metadata โดยแก้ Android launcher label ให้ใช้ resource ที่ localize เป็น `HuayJai`/`ห่วงใจ`, แก้ iOS `CFBundleDisplayName`/`CFBundleName` และเพิ่ม `InfoPlist.strings` ไทย/อังกฤษ, เพิ่ม `docs/operations/STORE_METADATA.md` เป็น source of truth สำหรับ App Store Connect / Google Play Console (`HuayJai - Care for Loved Ones`, Thai localized `HuayJai - ห่วงใจคนที่รัก`, short/full descriptions) และอัปเดตคู่มือ release/store review เป็น app-only native branding + docs change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case110_01): ปรับ `OPS-04` สำหรับ App Store Connect compliance fields โดยเพิ่ม `ITSAppUsesNonExemptEncryption=false` ใน `ios/Runner/Info.plist` เพื่อระบุว่าแอปไม่ใช้ non-exempt encryption และไม่ต้อง upload encryption documentation, เพิ่มคำตอบมาตรฐานใน `docs/operations/STORE_METADATA.md`/`STORE_SECURITY_REVIEW.md` สำหรับ Digital Services Act, Vietnam Game License, Regulated Medical Devices และ License Agreement เป็น iOS app metadata/config + docs change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-08 (Case107_01 iOSNoti): ปรับ `PUSH-01`/`PUSH-02`/`PUSH-03`/`PUSH-04` และ `OPS-02` หลังสมัคร paid Apple Developer แล้ว โดยเปิด iOS Push Notifications capability ใน Xcode project, ให้ Debug/Profile/Release ใช้ `ios/Runner/Runner.entitlements` เป็นค่า default, และอัปเดต `docs/operations/PUSH_NOTIFICATION_GUIDE.md` เป็น checklist สำหรับ Apple App ID, provisioning profile, APNs Auth Key, Firebase Console Cloud Messaging และ iPhone real-device QA; Android permission/token flow ไม่เปลี่ยน, Firestore path/schema/rules ไม่เปลี่ยน, Cloud Functions ไม่เปลี่ยน; ต้องตั้งค่า Apple/Firebase Console ภายนอกก่อน iOS จะได้ APNS/FCM token จริง
บันทึกเพิ่ม 2026-06-07 (Case111_01): เพิ่ม `OPS-04` App Store screenshot asset set สำหรับ iPhone 6.5" (`1242x2688`) และ iPad 13" (`2048x2732`) ทั้งภาษาไทย/อังกฤษใน `docs/store_assets/app_store/`, เพิ่ม `scripts/generate_store_screenshots.swift` สำหรับ regenerate ภาพจาก HuayJai v1 feature copy และอัปเดต store metadata/security review docs เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case112_01): ปรับ `OPS-04` สำหรับชุดภาพ App Store จาก screenshot จริงของผู้ใช้ โดยอ่านไฟล์ต้นฉบับ `Screen/Thai` และ `Screen/English`, เพิ่ม `scripts/prepare_screen_to_store.swift` เพื่อ resize/crop เป็น iPhone 6.5" (`1242x2688`) และจัด iPad 13" canvas (`2048x2732`), mask ข้อมูลส่วนตัว/บัญชีตัวอย่างบางจุด, เก็บผลลัพธ์ใน `ScreenToStore/` พร้อม README และอัปเดต store metadata/security review docs เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case113_01): ปรับ `OPS-04` ตามคำสั่งผู้ใช้ให้ชุด `ScreenToStore/` คง content ต้นฉบับจาก `Screen/Thai` และ `Screen/English` โดยไม่ mask รูปโปรไฟล์/ชื่อ/อีเมล/ข้อมูลบัญชี เพื่อให้รูปที่ 3 และ 5 ตรงกับต้นฉบับทั้ง iPhone/iPad และไทย/อังกฤษ พร้อมอัปเดต README/store metadata/security review docs เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case114_01): ปรับ `OPS-04` ตามคำสั่งผู้ใช้ให้ชุด `ScreenToStore/` ใช้ชื่อสมมุติ `xxxxxx` แทนข้อมูลบัญชีจริง โดย scrub ชื่อ/handle/email/username ที่มองเห็นใน screenshot จริงก่อน resize/canvas แต่ยังคง layout และรูปโปรไฟล์ไว้ พร้อมอัปเดต README/store metadata/security review docs เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-11 (Case116_01): เพิ่ม `OPS-04` Google Play graphic assets ตามคำสั่งผู้ใช้ โดยสร้าง `ScreenToStore/GooglePlay/app_icon_512.png`, `feature_graphic_en_1024x500.jpg`, `feature_graphic_th_1024x500.jpg`, README และ `scripts/generate_google_play_store_assets.swift` จาก HuayJai brand logo ให้ผ่านขนาด Play Console เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-08 (Case115_01): ปรับ `OPS-04` ตามคำสั่งผู้ใช้ให้ชุด `ScreenToStore/` แทนรูปโปรไฟล์คนด้วย avatar การ์ตูนใน screenshot จริงที่มีบัญชีผู้ใช้ (Home/Settings) ทั้งไทย/อังกฤษและ iPhone/iPad โดยยังใช้ชื่อสมมุติ `xxxxxx` และอัปเดต README/store metadata/security review docs เป็น store-asset/docs change ไม่เปลี่ยน app runtime, Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case108_01): เพิ่ม `HEALTH-05 Check-in Dashboard summary` ให้ผู้ใช้เปิดเมนู `แดชบอร์ดการรายงานตัว` จาก Settings และ Watcher เปิดจาก patient card ใน `WD-04` เพื่อดูสรุปสุขภาพรายสัปดาห์/รายเดือน/รายปีจาก `users/{uid}/checkins/{dateKey}` เดิม โดยคำนวณบนแอป แยก `รายงานแล้ว`/`เลยเวลาแล้ว`/`รอรายงาน`/`ไม่มีข้อมูล`, ไม่เพิ่ม Google Scheduler/Cloud Functions/dependency ใหม่ และเป็น app-only UI/reporting change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-07 (Case109_01): เพิ่ม `HM-05 Activity Dashboard summary` ให้ผู้ใช้เปิดเมนู `แดชบอร์ดกิจกรรม` จาก Settings และ Watcher เปิดจาก patient card ใน `WD-04` เพื่อดูสรุปการกินยา/ยังไม่ยืนยันตามเวลารายสัปดาห์/รายเดือน/รายปีจาก `users/{uid}/reminderAcks/{ackId}` เดิม โดยคำนวณบนแอปตาม occurrence ที่มีอยู่ แยก `กิน/ทำแล้ว` กับ `ยังไม่ยืนยัน`, ไม่ตีความวันที่ไม่มี doc ว่าไม่ได้กินยา, ไม่เพิ่ม Google Scheduler/Cloud Functions/dependency ใหม่ และเป็น app-only UI/reporting change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-06 (Case105_01): ปรับ `SP-09 PDPA Consent` สำหรับ v1 ให้ยังต้องยอมรับ PDPA ก่อนเข้าแอป เพราะยังใช้ข้อมูลบัญชี/โปรไฟล์/แจ้งเตือน/ตารางเตือน/รายงานสุขภาพจริง แต่ถอด toggle ที่ยังไม่เปิดใช้จริง (`communityEnabled`, `locationShareOnMissedSos` / SOS-MISSED location sharing) ออกจาก UI เพื่อลดความตกใจของผู้ใช้ และบันทึกค่า future consent options เหล่านี้เป็น `false` เมื่อผู้ใช้ยอมรับ เป็น app-only consent wording/UI change ไม่เปลี่ยน Firestore path/rules/functions
บันทึกเพิ่ม 2026-06-05 (Case103_01): แก้ Android debug real-device build หลัง `flutter upgrade` แล้วล้มที่ `android/app/build.gradle.kts` เพราะ release signing config cast ค่า `key.properties` ที่ไม่มีเป็น `String`; ปรับให้ `scripts/run_real.sh android <device>` / debug build ไม่ต้องมี release keystore แต่ release task ยัง fail ชัดเจนถ้า `android/key.properties` ไม่ครบ, เปลี่ยน `DASH-02` reorder callback จาก deprecated `onReorder` เป็น `onReorderItem`, และกัน `flutter analyze` ไม่ให้ตรวจ generated `build/**` / platform dependency artifacts เพื่อให้เข้ากับ Flutter master ใหม่ โดยเป็น local Android build-config + compatibility change ไม่เปลี่ยน Firestore schema/rules/functions
บันทึกเพิ่ม 2026-06-04 (Case102_01): เพิ่มปุ่ม `ช่วยเหลือ` / `HELP` บน `UsernamePasswordAuthScreen` และปุ่มช่วยเหลือใน app bar ของ `AppHomeScreen` เพื่อเปิด `UserManualScreen` ได้จาก sign-in และ Home โดยตรง ลดการหลงทางของผู้ใช้ใหม่/ผู้สูงอายุ และไม่เปลี่ยน Firestore schema/rules/functions
ขอบเขต: HuayJai Flutter app, Firebase Functions, Firestore, Android, iOS  
บันทึกเพิ่ม 2026-05-30 (Case99_01 iOS flicker): ลดอาการ iOS กระพริบระหว่าง native storyboard → Flutter และระหว่าง theme/app rebuild โดยปิด `MaterialApp` theme animation, เพิ่ม stable scaffold background builder, และปรับ iOS Launch/Main storyboard background ให้ตรงกับพื้นหลัง light surface ของแอป; ตรวจซ้ำพบ regression pattern เดิมจาก stream route gate จึงเพิ่ม cached/stable Firestore streams ใน `AuthGate` และ `ConsentGate` ไม่ให้ `users/{uid}` / consent stream reconnect แล้วตกไปหน้า spinner ระหว่าง FCM/user-doc churn; กระทบ `SP-01`, `SP-02`, `SP-09`, `SET-01`, `FP-02`, และ `OPS-02` เท่านั้น ไม่เปลี่ยน Firestore/functions
บันทึกเพิ่ม 2026-05-30 (Case99_01): แก้บั๊ก `HM-01` แก้เวลา Health/Medication Reminder แล้วเจอ `[cloud_firestore/permission-denied]` โดยเปิด `firestore.rules` ให้ owner ลบเฉพาะ stale reminder escalation `users/{uid}/reminderEscalations/{id}` ของตัวเองที่มี `scheduledTime` และให้ no-op delete ผ่านเมื่อ doc ไม่มีอยู่จริง, ปรับ `updateReminder` ไม่ลบ escalation ถ้า reminder เดิมไม่ได้เปิด watcher escalation, เพิ่มข้อความ error แบบ user-friendly ใน dialog, และเพิ่ม test ให้ `WatcherReminderSyncService.deleteEscalation()` ลบ old time slot ได้
บันทึกเพิ่ม 2026-05-29 (Case98_01): เพิ่ม degraded-mode handling สำหรับ `SP-01`, `SP-02`, `SP-09`, `SP-10`, `FP-01`, `FP-02`, และ `FP-05` เพื่อให้แอปไม่ crash เมื่อ Firestore/Google service ผิดปกติ โดยเปลี่ยนจาก error ดิบเป็นหน้าสถานะพร้อมปุ่ม retry, ใช้ cached user/home data ต่อเมื่อมี, และเพิ่มคู่มือ `docs/operations/SERVICE_OUTAGE_AND_DEGRADED_MODE_ADMIN_GUIDE.md` สำหรับ admin
บันทึกเพิ่ม 2026-05-29 (Case97_01): เพิ่มปุ่มสลับภาษาแบบ segmented/pill ที่หน้า sign-in เพื่อให้ผู้ใช้ใหม่เปลี่ยนภาษาได้ตั้งแต่ก่อนเข้าสู่ระบบ โดยผูก `UsernamePasswordAuthScreen` กับ locale listener และแปล branding/tagline + device lock banner ให้เปลี่ยนตามภาษาได้ทันที โดยไม่เปลี่ยน schema/rules/functions
บันทึกเพิ่ม 2026-05-28 (Case96_01): เพิ่ม `ADMIN-05 Firestore backup / restore operations` พร้อมคู่มือ `docs/operations/FIRESTORE_BACKUP_RESTORE_ADMIN_GUIDE.md` และ script `scripts/firestore_user_backup_restore.cjs` สำหรับ backup/restore ข้อมูล Firestore แบบเฉพาะผู้ใช้ รวม index/root docs ที่เกี่ยวข้องและ Auth metadata บางส่วน โดยยังไม่เพิ่มเมนูในแอปและไม่เปลี่ยน schema/rules/functions
เป้าหมาย: รวมรายการ Process ทั้งหมดของระบบไว้เป็น checklist และ map รายละเอียดเป็นรอบ ๆ เพื่อให้ AI agent หรือ programmer ทำต่อได้เมื่อ token/context หมด

## วิธีใช้เอกสารนี้

- `Process Inventory Checklist` คือรายการ process ที่ค้นพบจาก code และเอกสารแล้ว
- `Detailed Mapping Checklist` คือสถานะการ map รายละเอียดของแต่ละ process
- เมื่อทำ process ใดเสร็จ ให้เปลี่ยนจาก `[ ]` เป็น `[x]` และเพิ่ม/อัปเดตรายละเอียดในหัวข้อ mapping ด้านล่าง
- ให้คงรหัส process เดิมไว้เสมอ เช่น `SP-01`, `FP-06`, `CF-REMIND` เพื่อให้ค้นย้อนกลับจากเอกสารเดิมได้
- ถ้าพบ process ใหม่ ให้เพิ่มใน checklist ก่อน แล้วค่อย map รายละเอียด
- ถ้าต้อง deploy ให้ระบุชัดเจนในคอลัมน์ `Deploy`

## แหล่งข้อมูลที่ตรวจสอบแล้ว

- `doc/SigninPage/SigninPageFlow.md`
- `doc/FirstPage/FirstPageFlow.md`
- `doc/CheckinReminder_Flow.md`
- `doc/HealthReminder_Flow.md`
- `doc/ReminderPage/ReminderPageFlow.md`
- `doc/WatcherDashboardPage/WatcherDashboardFlow.md`
- `docs/reference/APP_FLOW_AND_API.md`
- `docs/reference/FIRESTORE_SCHEMA.md`
- `docs/guides/DEVELOPER_GUIDE.md`
- `docs/guides/MAIN_DART_SPLIT_GUIDE.md`
- `docs/guides/HowToReadSequenceDiagram.md`
- `docs/guides/TEST_GUIDE.md`
- `functions/src/index.ts`
- `lib/**/*.dart`

## Progress

- [x] ค้นหา process จากเอกสาร flow
- [x] ค้นหา process จาก Flutter screens/services/repositories
- [x] ค้นหา process จาก Firebase Functions exports
- [x] สร้าง checklist รวม
- [x] ทำ summary mapping รอบแรก
- [x] Case180_01 ข้อความกลางสำหรับ app text
  - [x] สร้างไฟล์ข้อความกลางสองภาษา `lib/l10n/app_texts_bilingual.dart`
  - [x] เชื่อม `AppLocalizations` ให้ดึงข้อความจากไฟล์กลาง
  - [x] ตัด getter ซ้ำที่ชนกันใน `app_localizations.dart`
  - [x] ย้าย watcher invite / watcher dashboard / emergency contacts ให้เรียกข้อความกลาง
  - [x] ปิด emergency contacts screen ให้ใช้ข้อความกลางครบและลบ hardcoded `th:` ที่เหลือ
  - [x] ยืนยัน watcher invite ไม่มี hardcoded `th:` ค้างใน flow accept invite
  - [x] ย้าย auth method selection ให้เรียกข้อความกลางบางส่วน
  - [x] ย้าย username/password auth screen บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย username/password register screen บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย username/password register screen เพิ่มเติมให้เรียกข้อความกลาง
  - [x] ย้าย home screen content บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย home datetime suffix ให้เรียกข้อความกลาง
  - [x] ย้าย profile edit / phone verify บางส่วนให้เรียกข้อความกลาง
  - [x] เพิ่มข้อความกลางสำหรับ phone verify/profile edit
  - [x] ย้าย profile edit continuation ให้เรียกข้อความกลาง
  - [x] ย้าย profile placeholders ให้เรียกข้อความกลาง
  - [x] ย้าย phone OTP login screen บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย username/password register screen continuation ให้เรียกข้อความกลาง
  - [x] ย้าย watcher reminder management dialog ให้เรียกข้อความกลาง
  - [x] ย้าย watcher notification copy ให้เป็นข้อความกลาง/neutral
  - [x] ปรับ default daily check-in prompt ให้เป็นคำกลาง
  - [x] ย้าย blood-pressure report preview / email / export labels บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย blood-pressure report screen labels เพิ่มเติมให้เรียกข้อความกลาง
  - [x] ย้าย blood-pressure report summary / entry labels เพิ่มเติมให้เรียกข้อความกลาง
  - [x] ย้าย reminder history blood-pressure tags ให้เรียกข้อความกลาง
  - [x] ย้าย health/Activity Dashboard screens ต่อเพิ่มเติมให้เรียกข้อความกลาง
  - [x] ย้าย watcher reminder management / reminder history ให้เรียกข้อความกลาง
  - [x] ย้าย health report header / period / list titles ให้เรียกข้อความกลาง
  - [x] ย้าย Activity Dashboard header / period / list titles ให้เรียกข้อความกลาง
  - [x] ย้าย health report summary / trend / state labels ให้เรียกข้อความกลาง
  - [x] ย้าย Activity Dashboard summary / trend / state labels ให้เรียกข้อความกลาง
  - [x] ย้าย health report monthly breakdown / loading / status labels เพิ่มเติม
  - [x] ย้าย username/password register form labels/hints ให้เรียกข้อความกลางบางส่วน
  - [x] ตรวจ home/settings แล้วไม่พบ hardcoded text เพิ่ม
  - [x] ย้าย phone OTP login hint/label ให้เรียกข้อความกลาง
  - [x] ย้าย auth continuation screens (phone OTP / method selection / register / auth helper) ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile email/phone OTP errors ให้เรียกข้อความกลางบางส่วน
  - [x] ย้าย auth method selection error copy ให้เรียกข้อความกลาง
  - [x] ย้าย profile phone verification error copy ให้เรียกข้อความกลางบางส่วน
  - [x] ย้าย username/password register validation copy ให้เรียกข้อความกลางบางส่วน
  - [x] ย้าย username/password register form literal บางส่วนให้เรียกข้อความกลาง
  - [x] ย้าย username/password register email OTP section title ให้เรียกข้อความกลาง
  - [x] ไล่ย้ายข้อความที่ยัง hardcoded ใน auth/settings/home/profile/report screens บางส่วนเพิ่มเติม
  - [x] เติมข้อความกลางสำหรับ auth/profile validation และ OTP labels เพิ่มเติม
  - [x] ตรวจ scan รอบล่าสุดแล้วไม่พบ hardcoded text นอกเหนือจาก emergency contacts ที่ผู้ใช้สั่งเว้น
  - [x] รัน format/analyze แล้วเก็บผล
  - [x] ปรับ ProcessMapping รอบถัดไปตามไฟล์ที่ย้ายเพิ่ม
- [x] Case180_03 รวมข้อความกลางเป็น bilingual source เดียว
  - [x] ย้าย `appTagline` และ key ที่ซ้ำให้เหลือใน `app_texts_bilingual.dart`
  - [x] ปรับ `app_localizations.dart` ให้ไม่พึ่ง `app_texts_th.dart`
  - [x] ลบ `app_texts_th.dart`
  - [x] ตัด `AppLocalizations.instance.msg(... th: ...)` ที่ยังค้างใน `lib`
  - [x] ปรับ `app_localizations.dart` ให้เป็น adapter บางลง
  - [x] ยืนยันว่า `app_texts_bilingual.dart` เป็น source of truth สำหรับข้อความแอป และ `app_localizations.dart` ทำหน้าที่เป็น adapter/fallback เท่านั้น
  - [x] ย้าย `home/check-in` และ service issue text ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย reminder / history / status / push notification text ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย `settingsAccount` / `settingsNotifications` กลุ่มหลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย `settingsEnableReminders` / `settingsSchedule` / admin / dashboard text ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile edit text กลุ่มหลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย auth / PDPA consent text กลุ่มหลักให้เรียกข้อความกลางเพิ่มเติม

- [x] Case180_02 คู่มือการแก้ไขไฟล์กลางข้อความ
  - [x] สร้างคู่มือ `docs/guides/APP_TEXT_CENTRALIZATION_GUIDE.md` สำหรับโปรแกรมเมอร์
  - [x] อธิบายว่าต้องระบุหน้า/component/purpose ก่อนแก้ข้อความ
  - [x] อธิบายลำดับแก้ที่ปลอดภัยและย้ำว่า `app_texts_bilingual.dart` เป็น source of truth
  - [x] อัปเดต checklist ในคู่มือให้ตรวจ visual/text visibility หลังแก้

- [x] Case180_05 คู่มือการแก้ไขไฟล์กลางข้อความ
  - [x] อัปเดตคู่มือให้ครอบคลุมการเพิ่มข้อความใน component ใหม่
  - [x] อธิบายลำดับเลือก `page` / component / key / locale / `args`
  - [x] ย้ำ workflow หลังเพิ่ม component ใหม่: format, analyze, เปิดดูผลจริง, อัปเดต mapping

- [x] Case180_06 ทำให้ codex ใช้และอัพเดตไฟล์กลางข้อความทุกครั้ง
  - [x] เพิ่มกติกาบังคับในคู่มือว่าเมื่อทำงานเกี่ยวกับข้อความต้องตรวจ/แก้ `app_texts_bilingual.dart` ก่อนเสมอ
  - [x] ระบุให้ reuse key เดิมถ้าความหมายตรงกัน และห้ามสร้าง hardcoded string ใน widget โดยไม่ผ่านไฟล์กลาง
  - [x] ย้ำ workflow ว่าหลังแก้ข้อความต้องให้ UI อ่านจากไฟล์กลางทันทีและบันทึกลง mapping

- [x] Case180_07 แก้ไขหน้า ตั้ง เวลารายงานตัว ข้อความหาย
  - [x] ปรับ `HjSectionHeader` และ card text ให้ใช้สีข้อความที่อ่านได้ชัดขึ้น
  - [x] ปรับ `ScheduleConfigurationScreen` ให้ title/subtitle/button ชัดขึ้นในหน้า `กำหนดเวลารายงานตัว`
  - [x] เพิ่ม visible heading ข้างใน card เพื่อกัน label หายเมื่อ `TextField`/theme ทำให้ข้อความยุบ
  - [x] แก้ `AppLocalizations` schedule getters ให้ชี้ไป `settings` page ของ `app_texts_bilingual.dart` แทน `app` page เพื่อไม่ให้ได้ค่าว่าง
  - [x] รัน `dart format` และ `flutter analyze`

- [x] Case180_08 แก้ไขหน้า แดชบอร์การรายงานตัว
  - [x] เพิ่ม key กลาง `reportConfirmedOfDays` / `reportConfirmedDayRatio` สำหรับแดชบอร์ดการรายงานตัว
  - [x] ส่ง `reportedCount` และ `totalDays` เข้า placeholder ใน `HealthCheckReportScreen`
  - [x] ส่ง `ackedCount` และ `totalOccurrences` เข้า placeholder ใน `MedicationAdherenceReportScreen`
  - [x] เพิ่ม key อัตราส่วนสั้นสำหรับรายเดือนของแดชบอร์ดกิจกรรม

- [x] Case180_09 แก้ไขหน้า ประวัติการดำเนินการ Reminder
  - [x] ส่งค่า `bloodPressureSystolic` เข้า placeholder `{value}` ของ `reportValueSys`
  - [x] ส่งค่า `bloodPressureDiastolic` เข้า placeholder `{value}` ของ `reportValueDia`
  - [x] ส่งค่า `pulse` เข้า placeholder `{value}` ของ `reportValuePulse`
  - [x] ส่งค่า `weight` เข้า placeholder `{value}` ของ `reportValueWeight`
  - [x] ตรวจเส้นแนวนอนหลังวันที่แล้ว ยืนยันว่าเป็น `Divider` สำหรับแบ่งกลุ่มรายการตามวันที่

- [x] Case190_08 ซ่อนเงื่อนไขการเตือน
  - [x] ซ่อนตัวเลือก `เตือนทั่วไป` / `วัดความดัน` ในหน้าเพิ่ม reminder
  - [x] ซ่อนตัวเลือก `เตือนทั่วไป` / `วัดความดัน` ในหน้าแก้ไข reminder
  - [x] คง `reminderType` ไว้ใน model/storage เพื่อไม่กระทบข้อมูลเดิม

- [x] Case180_03 รวมข้อความกลางเป็น bilingual source เดียว
 
- [ ] Case180_04 กวาด null-check operator (`!`) ทั่วแอป
  - [x] สร้าง inventory `!` แบบ null-assertion แยกจาก `!` แบบ boolean negation
  - [x] ระบุจุดเสี่ยงสูงใน auth/sign-in banner ที่ทำให้ crash ตอนเปิดแอป
  - [x] ปิด `!` ใน startup gate (`auth_gate.dart`) ที่ทำให้ crash ระหว่าง bootstrap/profile stream/error handling
  - [x] ปิด `!` ใน `shared/service_issue.dart` และ `home/app_home_screen.dart`
  - [x] ปิด `!` ใน `auth/consent_gate.dart` และ `auth/force_care_mode_screen.dart`
  - [x] ปิด `!` ใน `auth/username_password_auth_screen.dart` และ `auth/username_password_register_screen.dart` กลุ่มหลัก
  - [x] กวาด `lib/l10n/app_localizations.dart` ให้ไม่มี `!` แบบ null-assertion เหลือใน getter/text adapter
  - [x] กวาด `lib/auth/*` ให้ไม่มี `!` ที่อาจ crash ระหว่าง sign-in/register/consent
  - [x] กวาด `lib/profile/*` ให้ไม่มี `!` ที่อาจ crash ระหว่าง edit profile/phone OTP/password change
  - [x] กวาด `lib/home/*` ให้ไม่มี `!` ที่อาจ crash ตอนเปิดหน้าแรก
  - [x] กวาด `lib/settings/*` ตรวจแล้วไม่พบ null-assertion ที่เป็นจุด crash ชัดเจน
  - [x] กวาด `lib/health_reminders/*` และ `lib/health_reporting/*` ให้ไม่มี `!` ที่อาจ crash ระหว่าง report/reminder flows
  - [x] กวาด `lib/watchers/*` และ `lib/contacts/*` ให้ไม่มี `!` ที่อาจ crash ระหว่าง invite/dashboard/contacts flows
  - [x] กวาด `lib/admin/*` และ `lib/shared/*` ให้ไม่มี `!` ที่อาจ crash ใน dialog/error widget
  - [x] ปรับสีข้อความของ settings/report cards และ switch tiles ให้ชัดขึ้น เพื่อกันข้อความกลืนพื้นหลังในหน้า setting/report
  - [x] เติม report localization ภาษาไทยให้ครบสำหรับหน้า Medication/Health report เพื่อไม่ให้ label ใต้การ์ดและ title แสดงว่างในโหมดภาษาไทย
  - [x] รัน `dart format` และ `flutter analyze`
  - [ ] ทดสอบเปิดแอปบนอุปกรณ์จริงหลังแก้
  - [x] ปิด null-check crash ใน sign-in banner (`authDeviceLockBanner`) และทำให้หน้า auth รับค่าจาก device owner ที่ยังมาไม่ครบได้
  - [x] ย้าย schedule / clear-checkin / clear-all-data / phone banner text ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile extended / auth footer / watcher invite text ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย help / device / notification settings กลุ่มที่เหลือให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile phone / OTP labels ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile edit validation/notice labels เบื้องต้นให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile edit error/phone validation labels ที่เหลือให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย profile password validation labels ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย settings feature/reminder/report labels หลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย dashboard / clear-device / clear-checkin header labels ให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย phone banner / notification / account labels หลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย auth login label และ PDPA notice หลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย schedule / retry labels หลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย check-in / service issue status labels หลักให้เรียกข้อความกลางเพิ่มเติม
  - [x] ย้าย daily health / reminder / auth error / watcher invite labels เพิ่มเติมให้เรียกข้อความกลาง
  - [x] ย้าย notification banner และ auth error labels ที่เหลือให้เรียกข้อความกลาง
  - [x] สแกนรอบล่าสุดเพื่อปิดงาน พบว่า `appTagline` ยังต้องอยู่ใน `app_localizations.dart` ในฐานะ adapter ที่หน้าจอใช้อยู่จริง และไม่พบ `AppLocalizations.instance.msg(... th: ...)` ค้างใน `lib`
  - [x] ย้าย auth method selection register label / success snackbar ให้เรียกข้อความกลาง
  - [x] ย้าย incident acknowledgement screen ให้เรียกข้อความกลาง
  - [x] ย้าย admin user management create/edit/delete labels ให้เรียกข้อความกลาง
  - [x] ย้าย watcher reminder management title/list/form labels ให้เรียกข้อความกลาง
  - [x] ย้าย daily monitor title, summary, empty state, retry, error labels ให้เรียกข้อความกลาง
  - [x] ย้าย register screen validation และ saving label ให้เรียกข้อความกลาง
- [ ] Case180_02 คู่มือการแก้ไขไฟล์กลางข้อความ
  - [x] สร้างคู่มือสำหรับโปรแกรมเมอร์วิธีแก้ข้อความกลางในแอป
  - [x] เชื่อมจุดอ้างอิงจากเอกสาร developer guide หรือคู่มือที่เกี่ยวข้อง
  - [x] ขยายคู่มือให้เริ่มงานแบบเสี่ยงต่ำจากเอกสารก่อนแตะ logic แอป
- [ ] ทำ deep mapping แบบ step-by-step สำหรับแต่ละ process
- [ ] เพิ่ม sequence diagram สำหรับ process สำคัญ
- [ ] เพิ่ม Firestore collection/path ราย process ให้ครบทุกจุด
- [ ] เพิ่ม test case ราย process ให้ครบทุกจุด

### Case180 Text Centralization Mapping

| Step | What to change | Safe order | Risk |
| --- | --- | --- | --- |
| 1 | ยืนยันว่า text ที่จะเปลี่ยนเป็นข้อความ UI/runtime ไม่ใช่คู่มือหรือโน้ตอธิบายงาน | เริ่มจากตรวจหน้า/component ก่อนเสมอ | ต่ำมาก |
| 2 | เพิ่มหรือแก้ key เฉพาะใน `app_texts_bilingual.dart` | แก้แหล่งเดียวให้ครบก่อน | ต่ำ |
| 3 | ให้ UI เรียกผ่าน `AppLocalizations.instance.msg(...)` | ค่อยเปลี่ยนจุดเรียกหลัง key พร้อม | ต่ำ-กลาง |
| 4 | ตรวจว่า `app_localizations.dart` ยังเป็น adapter/fallback เท่านั้น | หลีกเลี่ยงการสร้าง source ซ้ำ | ต่ำ |
| 5 | อัปเดต `ProcessMapping.md` และคู่มือถ้ามี flow impact | ปิดงานด้วยเอกสารและ analyze | ต่ำ |

Checklist สำหรับรอบถัดไปของ Case180:

- [x] ระบุ file of truth สำหรับข้อความกลาง
- [x] ระบุลำดับแก้ที่ปลอดภัยก่อนแตะ logic
- [ ] เลือก 1 screen/component ที่จะย้ายข้อความต่อไป
- [ ] ยืนยันข้อความนั้นไม่กระทบ flow หรือ schema
- [ ] ค่อยย้าย UI ให้เรียก key จากข้อความกลาง
- [x] เริ่มย้าย key ซ้ำระดับแอปที่ปลอดภัยที่สุด (`appTagline`) ให้ชี้ไป source กลาง
- [x] ย้าย key ปลอดภัยถัดไป (`help`) ให้ชี้ไป source กลาง
- [x] ตัด `app_texts_th.dart` ออกจาก path ของ `AppLocalizations.msg(...)`
- [x] ย้ายกลุ่ม App / Navigation และ `Settings → แอปและเครื่องนี้` ให้ชี้ไป source กลาง
- [x] ย้ายกลุ่ม Settings label หลักที่เป็นหัวข้อเมนูไป source กลาง
- [x] ย้ายกลุ่ม Settings watcher / hospitals / manual / admin / volunteer / theme / dashboard ไป source กลาง
- [x] ย้ายกลุ่ม Home / Daily Health / config text ไป source กลาง
- [x] ย้ายกลุ่ม Reminder / Form / History / status label ไป source กลาง
- [x] ย้ายกลุ่ม Auth sign-in/register/pdpa label ไป source กลาง
- [x] ย้ายกลุ่ม Auth sign-in header label ไป source กลาง
- [x] ย้ายกลุ่ม Auth register title / complete profile CTA ไป source กลาง
- [x] ย้ายกลุ่ม Auth register success / discard-changes label ไป source กลาง
- [x] ย้ายกลุ่ม PDPA consent label ไป source กลาง
- [x] ย้ายกลุ่ม Profile edit label หลักไป source กลาง
- [x] ย้ายกลุ่ม Profile photo label ไป source กลาง
- [x] ย้ายกลุ่ม Profile password label หลักไป source กลาง
- [x] ย้ายกลุ่ม Profile email label หลักไป source กลาง

## Process Inventory Checklist

### Auth, Register, Consent

- [x] `SP-01` App Init & Firebase Bootstrap
- [x] `SP-02` AuthGate & Auth State Router
- [x] `SP-03` Phone OTP Login
- [x] `SP-04` Email Link Login
- [x] `SP-05` Username + Password Login
- [x] `SP-06` Username + Password Register
- [x] `UI-01` Password visibility toggle
- [x] `SP-07` Bootstrap User Document
- [x] `SP-08` Profile Completion
- [x] `SP-09` PDPA Consent
- [x] `SP-10` Force Care Mode
- [x] `SP-11` Watcher Invite Accept Code
- [x] `SP-12` Edit Profile
- [x] `SP-13` Sign Out
- [x] `SP-14` Google Sign-In
- [x] `SP-15` LINE Sign-In
- [x] `REG-01` Register unsaved form back confirmation
- [x] `REG-02` Unique email validation
- [x] `REG-03` Optional unique phone validation
- [x] `OTP-01` Email OTP send
- [x] `OTP-02` Email OTP verify

### Home, Daily Health, Status

- [x] `FP-01` Home Screen Init
- [x] `FP-02` User Profile Stream
- [x] `FP-03` Status Derivation
- [x] `FP-05` Home Status Refresh
- [x] `FP-06` Daily Health Report
- [x] `FP-13` Daily Monitor Flow
- [x] `HEALTH-01` Daily health question configuration
- [x] `HEALTH-02` Daily health option configuration
- [x] `HEALTH-03` Health report submitted status update
- [x] `HEALTH-04` Missed health report status update
- [x] `HEALTH-05` Check-in Dashboard summary
- [x] `SCHED-01` Patient schedule configuration
- [x] `SCHED-02` dayStart/window status timing

### Reminder, Escalation, Local Notification

- [x] `FP-07` Reminder Countdown Init
- [x] `FP-08` Reminder Tick
- [x] `FP-09` Reminder Ack Stream
- [x] `FP-10` Reminder Pending Doc
- [x] `FP-11` Reminder Acknowledge
- [x] `FP-12` Escalation Flow
- [x] `RP-01` Escalation Window Rules
- [x] `HM-01` Self Health Medication Reminder CRUD
- [x] `HM-02` Reminder History
- [x] `HM-03` Health Reminder Local Scheduling
- [x] `HM-04` Watcher-managed reminder local sync
- [x] `HM-05` Activity Dashboard summary
- [x] `BP-01` Blood-pressure reminder type
- [x] `BP-02` Optional blood-pressure acknowledgement entry
- [x] `BP-03` Blood-pressure report range query
- [x] `BP-04` Blood-pressure text/PDF export
- [x] `BP-05` Blood-pressure report email delivery
- [x] `BP-06` Blood-pressure watcher access/report entry

### Watcher

- [x] `WD-01` Watcher Invite Create
- [x] `WD-02` Watcher Accept Invite
- [x] `WD-03` Watcher Dashboard Init
- [x] `WD-04` Watcher Status Card
- [x] `WD-05` Watcher Reminder Management Init
- [x] `WD-06` Watcher Create Reminder for Patient
- [x] `WD-07` Watcher Edit Watcher-created Reminder
- [x] `WD-08` Watcher Edit Patient-created Reminder
- [x] `WD-09` Watcher Delete Reminder
- [x] `WD-10` Watcher Toggle Reminder Enable/Disable
- [x] `WD-11` Patient Device Sync Watcher-managed Reminders
- [x] `WD-12` Watcher Listener Service Init
- [x] `WD-13` Escalation Notification to Watcher
- [x] `WD-14` Watcher Set Patient Schedule

### Push, Email, LINE, Incident

- [x] `PUSH-01` First-run native notification permission prompt
- [x] `PUSH-02` FCM token sync and Firestore binding
- [x] `PUSH-03` FCM token refresh listener
- [x] `PUSH-04` Clear current device token on sign out/reset
- [x] `N-01` Patient reminder local alarm/email
- [x] `N-02` Patient reminder email
- [x] `N-03` Watcher incident FCM
- [x] `N-04` Watcher incident LINE
- [x] `N-05` Watcher incident email
- [x] `N-06` Watcher daily health report notification

### Firebase Functions

- [x] `CF-HEALTH` Health check HTTP endpoint
- [x] `CF-REMIND` Scheduled patient reminder
- [x] `CF-REMIND-NOW` Manual patient reminder runner
- [x] `CF-MISSED` Scheduled missed health report detection
- [x] `CF-MISSED-NOW` Manual missed detection runner
- [x] `CF-DISPATCH` Scheduled incident notification dispatch
- [x] `CF-DISPATCH-NOW` Manual incident dispatch runner
- [x] `CF-MONITORING` Scheduled daily monitoring task generation
- [x] `CF-MONITORING-NOW` Manual daily monitoring task generation
- [x] `CF-COMPENSATION` Scheduled compensation eligibility generation
- [x] `CF-COMPENSATION-NOW` Manual compensation eligibility generation
- [x] `CF-ACK` Acknowledge incident callable
- [x] `CF-CLEAR-USER` Clear current user data callable
- [x] `CF-CLEAR-SYSTEM` Admin clear all system data callable
- [x] `CF-EMAIL-OTP-SEND` Send email verification code callable
- [x] `CF-EMAIL-OTP-VERIFY` Verify email verification code callable
- [x] `CF-REGISTER-COMPLETE` Complete username/password registration callable
- [x] `CF-ADMIN-USERS` Admin user management callables
- [x] `CF-PAID-VOLUNTEER` Paid volunteer task confirmation callables
- [x] `CF-LINE-SIGNIN` LINE sign-in callable
- [x] `CF-REMINDER-TRIGGER` Reminder write Firestore triggers
- [x] `CF-CLOUD-TASKS` Cloud Tasks queue workers

### Admin, Settings, Operations

- [x] `ADMIN-01` Admin user management screen
- [x] `ADMIN-02` Clear all data command
- [x] `ADMIN-03` Clear local admin binding after clear all data
- [x] `ADMIN-04` Notification method settings
- [x] `ADMIN-05` Firestore backup / restore operations
- [x] `SET-01` Theme settings
- [x] `SET-02` Language/localization settings
- [x] `SET-03` Emergency contacts
- [x] `SET-04` Nearby emergency hospitals
- [x] `SET-05` User manual
- [x] `Case201_01` ผู้รับการดูแลเห็นรายชื่อผู้ดูแลของตนเอง
- [x] `Case201_02` ซ่อมข้อมูล mirror ผู้ดูแลเก่า
- [x] `Case203_01` เพิ่ม/ลบ ผู้ดูแลและผู้ที่ฉันดูแล
- [x] `Case203_02` แก้ลบผู้ดูแลของฉัน permission-denied
- [x] `Case203_03` ปรับปรุงคู่มือ Case203
- [x] `Case203_04` ลบ watcher-managed activity reminders เมื่อถอนผู้ดูแล
- [x] `Case210_01` ปรับ default ช่วงเวลาแจ้งเตือนเป็น 1 ชั่วโมง
- [x] `Case210_02` restore patient-created reminders หลังล้างข้อมูลเครื่องแล้ว sign-in ใหม่
- [x] `SET-06` Feature toggles
- [x] `DASH-01` Dashboard load
- [x] `DASH-02` Dashboard configuration
- [x] `APP-01` Firebase App Check
- [x] `APP-02` Mobile-only guard
- [x] `OPS-01` Android real device run script
- [x] `OPS-02` iOS real device run script
- [x] `OPS-03` External cache setup
- [x] `OPS-04` Store security review

## Detailed Mapping Checklist

### Summary Mapping Done

- [x] Auth, register, consent group
- [x] Home, daily health, status group
- [x] Reminder, escalation, local notification group
- [x] Watcher group
- [x] Push, email, LINE, incident group
- [x] Firebase Functions group
- [x] Admin, settings, operations group

### Deep Mapping Backlog

- [x] `SP-01` ถึง `SP-15` deep step-by-step
- [x] `FP-01` ถึง `FP-13` deep step-by-step (`FP-04` removed/deprecated)
- [x] `HEALTH-01` ถึง `HEALTH-04` deep step-by-step
- [x] `WD-01` ถึง `WD-14` deep step-by-step
- [x] `CF-*` deep step-by-step พร้อม Firestore read/write path
- [x] `PUSH-*` deep step-by-step แยก Android/iOS
- [x] `ADMIN-*` deep step-by-step พร้อม safety guard

## Summary Mapping

### Auth, Register, Consent

| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `SP-01` | App Init & Firebase Bootstrap | App launch | `lib/main.dart`, `lib/app/huayjai_app.dart`, iOS storyboard, Android/iOS localized installed app name resources, clean full-bleed HuayJai branding asset | Firebase config, local prefs, native locale | App runtime state, startup fallback route, stable startup surface, launcher/display name `HuayJai`/`ห่วงใจ` | App only |
| `SP-02` | AuthGate & Auth State Router | Auth state changes | `lib/auth/auth_gate.dart`, `AuthService` | FirebaseAuth current user, stable cached `users/{uid}` stream | Local route state, cached profile route data, degraded-mode blocking screen state | App only |
| `SP-03` | Phone OTP Login | User requests SMS OTP | Phone OTP screen/service | FirebaseAuth phone provider | Auth session/user | App only |
| `SP-04` | Email Link Login | User requests email link | Email link login screen/service | FirebaseAuth email link | Auth session/user | App only |
| `SP-05` | Username + Password Login | User submits username/password | `UsernamePasswordAuthScreen` + sign-in locale toggle | `usernames/{usernameLower}`, FirebaseAuth | Auth session, local locale pref | App only |
| `SP-06` | Username + Password Register | User submits register form | `UsernamePasswordRegisterScreen`, `completeUsernamePasswordRegistration` | `usernames`, optional `contactEmailHashes`, optional `phoneHashes`, nickname/profile payload, optional first/last name | FirebaseAuth user, `users/{uid}.nickname`, `displayName=nickname`, optional indexes, audit logs | App/functions |
| `UI-01` | Password visibility toggle | User taps show/hide password icon | `UsernamePasswordAuthScreen`, `UsernamePasswordRegisterScreen` | password text fields only | UI-only state | App only |
| `SP-07` | Bootstrap User Document | First login/register | Auth/profile service | FirebaseAuth user, existing `users/{uid}` including `nickname` | `users/{uid}` defaults; social profile waits for explicit nickname | App/functions by owner |
| `SP-08` | Profile Completion | User completes profile when `profileCompleted == false` (mainly social/incomplete auth flows) | `RegisterScreen` | User profile state | `users/{uid}.nickname`, optional name fields, optional `contactEmail`, profile photo | App/rules |
| `SP-09` | PDPA Consent | User has no consent record | `ConsentGate`, `PdpaConsentScreen` | stable cached `users/{uid}/consents/*` and `users/{uid}` streams | Consent record | App/rules if path changes |
| `SP-10` | Force Care Mode | Legacy/watcher mode normalized | `ForceCareModeScreen` | `users/{uid}.mode` | `mode=CARE` | App only |
| `SP-11` | Watcher Invite Accept Code | User enters invite code | Invite accept screen/service | invite code, watcher/patient docs | watcher relationship docs | App/rules if path changes |
| `SP-12` | Edit Profile | User edits own profile | profile edit screen/service | `users/{uid}` | `users/{uid}.nickname`, optional private reference name fields, optional `contactEmail`, contact fields | App/rules |
| `SP-13` | Sign Out | User signs out/clear device | sign-out handlers, `LocalAppSessionGuard` | local prefs, FirebaseAuth | local state cleared, token removed | App only |
| `SP-14` | Google Sign-In | User uses Google | Google sign-in service | Google provider, FirebaseAuth | Auth session/user doc | App only |
| `SP-15` | LINE Sign-In | User uses LINE | `signInWithLine` callable | LINE token/profile | Auth/session mapping | Functions if callable changes |
| `REG-01` | Unsaved form back confirmation | Back navigation on register | `UsernamePasswordRegisterScreen` | local form dirty state | none | App only |
| `REG-02` | Optional unique email validation | Register submit | app validation + registration callable | `contactEmailHashes` when email is provided | index doc on success when email is provided | Functions if callable rules change |
| `REG-03` | Optional unique phone validation | Register submit with phone | app validation + registration callable | `phoneHashes` | index doc on success | Rules/functions if index path changes |
| `OTP-01` | Email OTP send | User taps send/resend OTP | `sendEmailVerificationCode` callable | `emailOtpSessions` state | OTP session, email send audit | Functions |
| `OTP-02` | Email OTP verify | User submits 6-digit OTP after send | `UsernamePasswordRegisterScreen`, `verifyEmailVerificationCode` callable | OTP session | verified session state | App/functions |

### Home, Daily Health, Status

| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `FP-01` | Home Screen Init | Authenticated CARE user opens Home | `AppHomeScreen`, `HomeScreenContent`, `HuayJaiLogoMark` app bar brand using clean full-bleed logo asset | user profile, schedules, reminders | UI state/listeners, stale-data fallback state | App only |
| `FP-02` | User Profile Stream | Firestore profile changes | profile stream in home | `users/{uid}.nickname`, settings/profile fields | UI state, degraded-mode warning state | App only |
| `FP-03` | Status Derivation | Home rebuild/status refresh | `StatusDerivationService` | checkins, schedule, escalations | derived UI status only | App only |
| `FP-05` | Home Status Refresh | Home init/profile/feature change/cost-aware timer | Home status loader | schedule/checkin docs, feature settings | UI cache only, degraded-mode issue state, indirect status sync via `FP-03` | App only |
| `FP-06` | Daily Health Report | Patient selects health option | Home health report UI/service | daily question/options, schedule, `settings.dailyHealthReportEnabled` | `users/{uid}/checkins/{dateKey}`, status/escalation/audit | App/rules if path changes |
| `FP-13` | Daily Monitor Flow | Home/monitor screen opens | `DailyMonitorScreen`, `DailyMonitorTimelineService` | daily monitor docs | monitor UI | App only |
| `HEALTH-01` | Daily health question configuration | Admin/settings edit | question config screen/repository | config doc | question text | App/rules if path changes |
| `HEALTH-02` | Daily health option configuration | Admin/settings edit | option config screen/repository | config/options docs | health options | App/rules if path changes |
| `HEALTH-03` | Reported today status update | Patient submits report | daily health submit flow | existing status/checkin | status becomes reported today | App/rules if path changes |
| `HEALTH-04` | Missed health report status update | Scheduler detects missed report | `detectMissedCheckins` | schedule, checkin/status | missed report incident/status | Functions |
| `HEALTH-05` | Check-in Dashboard summary | User or watcher opens report | `HealthCheckReportScreen`, `HealthReportRepository` | Marketing 8 one-shot `users/{uid}.subscription`, `users/{uid}/checkins/{dateKey}` only when period is allowed | locale-aware report UI state only | App only; Marketing 8 gate UI needs app deploy only |
| `SCHED-01` | Patient schedule configuration | User/admin edits schedule | schedule config screen/repository | existing schedule | schedule docs | App/rules if path changes |
| `SCHED-02` | dayStart/window timing | App/scheduler derives logical day | app service + functions helpers | schedule fields | derived status/monitor events | App/functions |

### Reminder, Escalation, Local Notification

| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `FP-07` | Reminder Countdown Init | Home starts | `ReminderCountdownCard` | schedules/reminders | countdown UI | App only |
| `FP-08` | Reminder Tick | local timer | countdown state | local time/schedule incl. optional `scheduledDates` | countdown UI | App only |
| `FP-09` | Reminder Ack Stream | Firestore reminder ack changes | reminder ack service | ack docs | UI state | App only |
| `FP-10` | Reminder Pending Doc | pending reminder exists | reminder service/card | pending reminder docs | UI state | App only |
| `FP-11` | Reminder Acknowledge | Patient taps acknowledge | `ReminderAckService` | pending reminder | ack doc, audit/log | App/rules if path changes |
| `FP-12` | Escalation Flow | missed reminder/report | app/functions escalation services | schedule, ack/checkin docs | escalation/incident docs | App/functions |
| `RP-01` | Escalation Window Rules | reminder scheduling/ack | reminder flow/services | window settings | derived due/escalation state | App/functions |
| `HM-01` | Self Health Medication Reminder CRUD | Patient edits reminder | `SelfHealthMedicationReminderScreen` | reminder docs, stale escalation docs, Marketing 7 one-shot `users/{uid}.subscription` before add gate | user reminder docs incl. optional `scheduledDates`, owner cleanup delete | App/functions if scheduling semantics change; rules deploy only if path/rules change; Marketing 7 gate UI is app-only |
| `HM-02` | Reminder History | User opens history | `ReminderHistoryScreen` | Marketing 8 one-shot `users/{uid}.subscription`, recent reminder ack/history docs bounded by `dateKey >= earliestVisibleDateKey` and limit 120 by default | none | App only; no rules deploy |
| `HM-03` | Health Reminder Local Scheduling | Reminder docs/feature change/app starts | `HealthReminderService` | reminder docs incl. optional `scheduledDates`, `settings.healthMedicationReminderEnabled` | local notification schedule/cancel with fingerprint dedupe and legacy id cleanup | App only |
| `HM-04` | Watcher-managed reminder local sync | Watcher-managed docs or feature flag changes | `WatcherManagedReminderSyncService` | shared/watcher reminder docs, user settings | local notification schedule/cancel | App only |
| `HM-05` | Activity Dashboard summary | User or watcher opens report | `MedicationAdherenceReportScreen`, `MedicationAdherenceReportRepository` | Marketing 8 one-shot `users/{uid}.subscription`, `users/{uid}/reminderAcks/{ackId}` only when period is allowed | locale-aware report UI state only | App only; Marketing 8 gate UI needs app deploy only |
| `BP-01` | Blood-pressure reminder type | Patient/watcher creates or edits reminder | reminder form/model/services | existing reminder data | `reminderType` on local/shared/watcher reminder records | App/functions triggers if server payload changes |
| `BP-02` | Optional blood-pressure acknowledgement entry | Patient acknowledges blood-pressure reminder | `ReminderCountdownCard`, `ReminderAckService` | reminder type, pending ack doc | optional BP fields on `users/{uid}/reminderAcks/{ackId}` | App/rules if validation/permissions change |
| `BP-03` | Blood-pressure report range query | Patient/watcher opens BP report | `BloodPressureReportScreen`, repository | Marketing 8 one-shot `users/{uid}.subscription`, `users/{uid}/reminderAcks/{ackId}` range only when period/custom range is allowed | report UI state only | App only unless rules change |
| `BP-04` | Blood-pressure report text/PDF export | Patient/watcher exports report | exporter/report screen | Marketing 8 one-shot `users/{uid}.subscription`, report rows only if export entitlement allows | locale-aware local text/PDF file or share payload when allowed | App; dependency review if PDF/share added |
| `BP-05` | Blood-pressure report email delivery | Patient/watcher sends report email | app callable + `sendBloodPressureReportEmail` | Marketing 8 one-shot `users/{uid}.subscription`; report rows, caller permission, recipient email, locale only when export entitlement allows | locale-aware email send result/log | Functions only if callable changes; Marketing 8 client gate is app-only |
| `BP-06` | Blood-pressure watcher access/report entry | Watcher opens patient BP report | `WatcherDashboardScreen` patient card/report entry | watcher subscription + patient BP records | locale-aware UI state only | App/rules if read permission changes |

### Watcher

| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `WD-01` | Watcher Invite Create | Patient creates invite | `WatcherInviteScreen`, `WatcherInviteService` | user profile, Marketing 7 one-shot `users/{uid}.subscription`, bounded `users/{uid}/watchers limit + 1` before invite gate | invite doc/code when entitlement allows | App/rules if path changes; Marketing 7 gate UI is app-only |
| `WD-02` | Watcher Accept Invite | Watcher enters code | watcher invite accept flow | invite doc | watcher relationship docs | App/rules if path changes |
| `WD-03` | Watcher Dashboard Init | Watcher opens dashboard | `WatcherDashboardScreen` | watched patient docs | UI state/listeners | App only |
| `WD-04` | Watcher Status Card | watched patient status changes | watcher dashboard services | patient nickname/profile + checkin/status docs | UI state showing nickname, no legal-name fallback | App only |
| `WD-05` | Watcher Reminder Management Init | Watcher opens reminder mgmt | `WatcherReminderManagementScreen` | patient reminders | UI state | App only |
| `WD-06` | Watcher Create Reminder for Patient | Watcher creates reminder | watcher reminder service | relationship permission | shared/watcher reminder docs incl. optional `scheduledDates` | App/functions triggers |
| `WD-07` | Watcher Edit Watcher-created Reminder | Watcher edits own reminder | watcher reminder service | reminder owner/source | reminder doc update | App/functions triggers |
| `WD-08` | Watcher Edit Patient-created Reminder | Watcher edits patient reminder | watcher reminder service | patient reminder doc | shared update if allowed | App/rules if path changes |
| `WD-09` | Watcher Delete Reminder | Watcher deletes reminder | watcher reminder service | reminder permissions | reminder doc delete/disable | App/functions triggers |
| `WD-10` | Watcher Toggle Reminder Enable/Disable | Watcher toggles reminder | watcher reminder service | reminder doc | enabled flag | App/functions triggers |
| `WD-11` | Patient Device Sync Watcher-managed Reminders | patient device listener or Settings manual sync tap | `WatcherManagedReminderSyncService` | watcher-managed reminder docs, user settings | local notifications | App only |
| `WD-12` | Watcher Listener Service Init | watcher app starts | `WatcherReminderListenerService` | watched relationships/reminders | local listener state | App only |
| `WD-13` | Escalation Notification to Watcher | incident/escalation created | functions + notification services | watcher relationship/contact method | FCM/LINE/email dispatch state | Functions |
| `WD-14` | Watcher Set Patient Schedule | Watcher opens patient schedule settings | `WatcherDashboardScreen` → `ScheduleConfigurationScreen` | patient profile/schedule/subscription | `users/{patientId}/schedules/default` | App/rules |

### Push, Email, LINE, Incident

| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `PUSH-01` | First-run native notification permission prompt | User first enters app after login/register | `PushTokenSyncService.startForUser` | local prompted marker, native permission state | local prompted marker, permission fields | App only |
| `PUSH-02` | FCM token sync and Firestore binding | app starts or retry timer | `PushTokenSyncService`, iOS Push Notifications capability/APNs setup | Firebase Messaging token/permission, iOS APNS token readiness | `users/{uid}` token fields/device token docs | App/rules if path changes; Apple/Firebase Console if iOS APNs credentials change |
| `PUSH-03` | FCM token refresh listener | Firebase token refresh | `FirebaseMessaging.onTokenRefresh` | new token | token fields/device token docs | App/rules if path changes |
| `PUSH-04` | Clear current device token on sign out/reset | sign out/clear device | token sync/clear services | local token, user doc | token removed / sync state updated | App/rules if path changes |
| `N-01` | Patient reminder local alarm/email | reminder task reaches fire time | local notifier + `sendReminderFcm` | reminder doc, contact settings, notificationMethods | single local alarm visible notification via occurrence fingerprint; optional email send result/log; no patient reminder FCM | App/functions |
| `N-02` | Patient reminder email | scheduler finds pending health report | `remindPatientToCheckin` | contact email/settings, nickname | email send result/log using nickname-safe copy | Functions |
| `N-03` | Watcher incident FCM | incident dispatch | `dispatchIncidentNotifications` | incident, watcher tokens | FCM send result/log | Functions |
| `N-04` | Watcher incident LINE | incident dispatch | `dispatchIncidentNotifications` | LINE profile/settings | LINE send result/log | Functions |
| `N-05` | Watcher incident email | incident dispatch | `dispatchIncidentNotifications` | watcher email/settings/notificationMethods, patient nickname | email send result/log using nickname-safe copy | Functions |
| `N-06` | Daily health report watcher notification | patient submits report | app/functions notification path | watcher relationships/contact methods, patient nickname | notification/log using nickname-safe copy | App/functions |

### Firebase Functions

| ID | Export | Type | Main Responsibility | Reads | Writes | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `CF-HEALTH` | `health` | HTTP | health check endpoint | none | response only | Functions |
| `CF-DAILY-HEALTH-SCHEDULER` | `dailyHealthSchedulerPipeline` | Scheduled | combined daily-health scheduler that runs reminder, missed detection, and incident dispatch phases every 15 minutes | reminder and missed scheduler candidate queries, bounded legacy bootstrap slices, open incident query, phase follow-up reads | scheduler index fields, reminder dedupe, missed status/incident, dispatch status/logs, monitor events | Functions |
| `CF-REMIND` | `runCheckinReminder` via `dailyHealthSchedulerPipeline` | Scheduled phase | remind patients to report health when scheduler index says the check-in window is due; skip when daily health report disabled; email copy uses nickname | scheduler candidate users, bounded legacy bootstrap slice, schedules, status/checkins, settings, nickname | scheduler index fields, FCM/email logs, monitor events | Functions |
| `CF-REMIND-NOW` | `remindPatientToCheckinNow` | HTTP | manual reminder runner | same as `CF-REMIND` | same as `CF-REMIND` | Functions |
| `CF-MISSED` | `runMissedCheckDetection` via `dailyHealthSchedulerPipeline` | Scheduled phase | detect missing daily health report when scheduler index says missed check is due; skip when daily health report disabled | scheduler candidate users, bounded legacy bootstrap slice, schedules, checkins, settings | scheduler index fields, missed status, incident/escalation, monitor events | Functions |
| `CF-MISSED-NOW` | `detectMissedCheckinsNow` | HTTP | manual missed detection runner | same as `CF-MISSED` | same as `CF-MISSED` | Functions |
| `CF-DISPATCH` | `runNotificationDispatch` via `dailyHealthSchedulerPipeline` | Scheduled phase | dispatch pending incident notifications; email copy uses nickname | incident/escalation docs, watchers, nickname | dispatch status/logs | Functions |
| `CF-DISPATCH-NOW` | `dispatchIncidentNotificationsNow` | HTTP | manual incident dispatch runner | same as `CF-DISPATCH` | same as `CF-DISPATCH` | Functions |
| `CF-MONITORING` | `generateDailyMonitoringTasks` | Scheduled | generate daily monitoring tasks | users/config | `monitoringTasks` | Functions |
| `CF-MONITORING-NOW` | `generateDailyMonitoringTasksNow` | HTTP | manual monitoring task generation | users/config | `monitoringTasks` | Functions |
| `CF-COMPENSATION` | `generateCompensationEligibility` | Scheduled | generate compensation eligibility | monitoring tasks/config | eligibility docs/logs | Functions |
| `CF-COMPENSATION-NOW` | `generateCompensationEligibilityNow` | HTTP | manual compensation eligibility | monitoring tasks/config | eligibility docs/logs | Functions |
| `CF-ACK` | `acknowledgeIncident` | Callable | acknowledge incident | incident doc | incident ack fields | Functions |
| `CF-CLEAR-USER` | `clearAllUserData` | Callable | clear current user data | user subcollections/indexes | deletes user-owned data | Functions |
| `CF-CLEAR-SYSTEM` | `clearAllSystemData` | Callable | admin clear data to fresh-install state | all runtime collections | deletes non-admin users/runtime logs, preserves defaults/admin | Functions |
| `CF-EMAIL-OTP-SEND` | `sendEmailVerificationCode` | Callable | create/send email OTP | existing session/index state | `emailOtpSessions`, email dispatch log | Functions |
| `CF-EMAIL-OTP-VERIFY` | `verifyEmailVerificationCode` | Callable | validate OTP session | `emailOtpSessions` | verified/consumed session | Functions |
| `CF-REGISTER-COMPLETE` | `completeUsernamePasswordRegistration` | Callable | server-side final register including nickname | username/email/phone indexes | user doc `nickname`, `displayName=nickname`, index docs/audit | Functions |
| `CF-ADMIN-USERS` | `listAdminUsers`, `createAdminUser`, `updateAdminUser`, `deleteAdminUser` | Callable | admin user CRUD including nickname and index cleanup on delete | admin/user docs and username/email/phone indexes | admin/user docs, username/email/phone indexes, audit with nickname-safe display | Functions |
| `CF-PAID-VOLUNTEER` | `listPaidVolunteerPendingTasks`, `confirmMonitoringTask`, `notifyAuthority` | Callable | paid volunteer workflow | monitoring tasks/users | confirmation/notification state | Functions |
| `CF-LINE-SIGNIN` | `signInWithLine` | Callable | LINE sign-in bridge | LINE token/profile | auth custom token/session mapping | Functions |
| `CF-DAILY-SCHEDULER-INDEX` | `onUserScheduleWrite` | Firestore trigger | refresh daily health scheduler candidate index when `users/{uid}/schedules/default` changes | user doc + schedule doc | `users/{uid}.scheduler.nextCheckinReminderAt`, `users/{uid}.scheduler.nextMissedCheckAt` | Functions |
| `CF-REMINDER-TRIGGER` | `onReminderEscalationCreated`, `onWatcherReminderWrite`, `onSharedReminderWrite` | Firestore trigger | react to reminder/escalation writes; skip disabled feature notifications/tasks; watcher email fallback uses nickname | changed document, user settings, nickname | tasks/notifications/sync docs | Functions |
| `CF-CLOUD-TASKS` | `sendReminderFcm`, `escalateToWatchers` | Cloud Tasks | reminder email/escalation/next occurrence execution; no patient reminder FCM; skip when health reminder disabled; downstream escalation remains nickname-safe | task payload/user docs/settings/nickname | email/escalation/schedule result | Functions |

### Admin, Settings, Operations
◊
| ID | Process | Actor / Trigger | Entry Point | Data Read | Data Written | Deploy |
| --- | --- | --- | --- | --- | --- | --- |
| `ADMIN-01` | Admin user management | admin opens settings | `AdminUserManagementScreen` + admin callables | admin/user docs including nickname/private reference names | admin/user docs including nickname | App/functions/rules |
| `ADMIN-02` | Clear all data command | admin confirms `RESET` | admin settings + `clearAllSystemData` | all runtime collections | deletes runtime data, preserves defaults/admin | App/functions |
| `ADMIN-03` | Clear local admin binding after clear all data | clear all success | local session/device services | local prefs/FirebaseAuth | local state cleared and sign out | App only |
| `ADMIN-04` | Notification method settings | user/admin changes channels | Settings → `การแจ้งเตือน` | current settings | notification method config | App/rules if path changes |
| `ADMIN-05` | Firestore backup / restore operations | admin maintenance / recovery work | local admin terminal + GCP console/CLI | Firestore database, selected user data, Auth metadata | backup files, optional restored docs/Auth user | App only unless future callable added |
| `ADMIN-06` | Web Admin access and role guard (planned) | authorized staff signs in | planned `web_admin/` + Auth + server-side claim verification | admin token/role | admin session and audit | Web/functions when implemented |
| `ADMIN-07` | Web Admin user operations (planned) | admin searches or mutates a user | planned paginated UI + bounded callables | bounded Auth/user/index/activity data | validated updates and audit | Web/functions/rules if required |
| `ADMIN-08` | Maintenance and operations dashboard (planned) | operator views health or changes maintenance state | planned operations module + health/config APIs | bounded health/config/usage summaries | maintenance config and audit | App/web/functions/rules depending on design |
| `SET-01` | Theme settings | user changes theme | Settings → `แอปและเครื่องนี้`, `MaterialApp` theme shell | local/user theme | local/user preference, no implicit theme flicker | App only |
| `SET-02` | Language/localization settings | user changes language | Settings → `แอปและเครื่องนี้` หรือ sign-in quick toggle | local/user locale | local/user preference | App only |
| `SET-03` | Emergency contacts | user edits contacts | Settings → `ตั้งค่าครั้งแรก` → `EmergencyContactsScreen` (hidden by release flag in v1) | emergency contact docs | emergency contact docs | App/functions if feature behavior changes |
| `SET-04` | Nearby emergency hospitals | user opens hospital helper | Settings → `ใช้งานประจำ` → `NearbyEmergencyHospitalsScreen` | locale-aware local hospital dataset, optional foreground device location | none/app intent | App only |
| `SET-05` | User manual | user opens manual | Settings → `แอปและเครื่องนี้` → `คู่มือการใช้งาน`, `HuayJaiLogoMark` manual header using clean full-bleed logo asset | bundled/manual docs aligned to v1 launch | none | App only |
| `SET-06` | Feature toggles | user toggles Check-in or Health/Medication Reminder | Settings → `เปิด / ปิดฟังก์ชัน` | `users/{uid}.settings` | `settings.dailyHealthReportEnabled`, `settings.healthMedicationReminderEnabled`, legacy `settings.remindersEnabled` | App/functions; rules deploy not needed |
| `DASH-01` | Dashboard load | dashboard opens | dashboard screen/service | dashboard config/data | UI state | App only |
| `DASH-02` | Dashboard configuration | user/admin edits dashboard | `DashboardConfigurationScreen`, Flutter master-compatible reorder callback | dashboard config | dashboard config | App/rules if path changes |
| `APP-01` | Firebase App Check | app/network init | Firebase setup | App Check provider/platform config | App Check token/cache | App/Firebase console |
| `APP-02` | Mobile-only guard | app starts on unsupported platform | platform guard | platform info | route/error state | App only |
| `OPS-01` | Android real device run script | developer runs script / Android Studio installs debug APK | `scripts/run_real.sh`, `scripts/run_real_nodebug.sh`, `scripts/android_install_preflight.sh`, `docs/operations/ANDROID_INSTALL_TROUBLESHOOTING.md`, Android debug Gradle config that skips release keystore when absent | Flutter/Gradle env, Android device internal `/data` space, optional `android/key.properties` only for release | build outputs/logs, clear preflight error before install if storage is low | Local only |
| `OPS-02` | iOS real device run script | developer runs script | `scripts/run_real_nodebug.sh`, `ios/Runner.xcworkspace`, CocoaPods support files, iOS Push Notifications capability | Flutter/Xcode/CocoaPods env, Apple ID/provisioning with `aps-environment`, local `GoogleService-Info.plist` | build outputs/logs, regenerated Pods filelists, APNS registration logs | Local/App config only |
| `OPS-03` | External cache setup | developer configures cache | external cache scripts/docs | local env/cache dirs | external cache dirs/env vars | Local only |
| `OPS-04` | Store security review | developer prepares App Store / Play Store release | `lib/subscription/subscription_product_config.dart`, `lib/config/release_feature_flags.dart`,  `docs/operations/STORE_SECURITY_REVIEW.md`, `docs/operations/STORE_METADATA.md`, `docs/operations/GOOGLE_PLAY_HEALTH_APPS_DECLARATION.md`, `doc/ReleaseToGooglePlayStore.md`, `docs/store_assets/app_store/`, `ScreenToStore/`, `ScreenToStore/GooglePlay/`, `ScreenToStore/HuayJai_PlayStore/`, `ScreenToStore/HuayJai_AppStore_iPhone/`, `scripts/generate_store_screenshots.swift`, `scripts/prepare_screen_to_store.swift`, `scripts/generate_google_play_store_assets.swift`, `ios/Runner/Info.plist` export-compliance key, `android/key.properties.example`, clean full-bleed Android/iOS app icon/name assets, Android release signing guard | rules, functions, manifests, dependencies, branding/trademark checklist, App Store compliance declarations, store metadata/screenshots, Google Play graphic assets, Play Store screenshot design kit/generator, Health apps declaration, `android/key.properties` completeness and `storeFile` existence | hardened rules/functions/docs, app icon/name assets, generated/prepared App Store screenshots, generated Google Play icon/feature graphic, generated `1080x1920` Play Store screenshot creatives and GIMP blank pages, generated `1242x2688` App Store iPhone blank pages, generated English store blank pages, local release signing readiness, store metadata/compliance checklist, Play Console health declaration checklist | Rules/functions deploy only for backend/security changes |

## Deep Mapping

### Auth / Register / Consent Group (`SP-01` ถึง `SP-15`)

สถานะ: [x] Completed ใน Case79_02
แหล่งอ้างอิงหลัก: `doc/SigninPage/SigninPageFlow.md`, `lib/main.dart`, `lib/app/huayjai_app.dart`, `lib/auth/auth_gate.dart`, `lib/auth/auth_method_selection_screen.dart`, `lib/watchers/watcher_invite_service.dart`, `functions/src/index.ts`, `firestore.rules`

```mermaid
sequenceDiagram
    participant App as Mobile App
    participant Auth as Firebase Auth
    participant FS as Firestore
    participant FN as Cloud Functions
    participant Push as FCM/APNs

    App->>App: SP-01 main() + _bootstrapFirebase()
    App->>Auth: SP-02 authStateChanges()
    alt user == null
        App->>App: Show UsernamePasswordAuthScreen
        App->>Auth: SP-05 signInWithEmailAndPassword()
        App->>FN: claimDeviceBinding()
    else user != null
        App->>FS: SP-07 get/set users/{uid}
        App->>Push: startForUser(uid)
        App->>FS: SP-09 listen users/{uid}/consents/pdpa
        App->>FS: SP-10 normalize users/{uid}.mode = CARE
        App->>App: AppHomeScreen
    end
```

#### `SP-01` App Init & Firebase Bootstrap

Status: [x] Completed
Owner: App / Firebase client config
Actor: OS launches app
Trigger: `main()` in `lib/main.dart`
Entry points: `main()`, `_bootstrapFirebase()`, `_setupAndroidForegroundNotifications()`, `HuayJaiApp` in `lib/app/huayjai_app.dart`

Steps:
1. Initialize Flutter binding, localization, theme preference, timezone database, and device timezone.
2. Register FCM background handler before `Firebase.initializeApp()`.
3. Initialize Firebase app with `DefaultFirebaseOptions.currentPlatform`; ignore only `duplicate-app` on iOS native startup.
4. If not emulator mode, enable FCM auto-init and activate Firebase App Check provider by platform/build mode.
5. Configure foreground FCM presentation options; Android also creates notification channel `health_reminders` and local-notification listener.
6. If emulator mode, connect Firestore, Functions, and Auth emulators and disable app verification for testing.
7. Initialize AndroidAlarmManager on Android and LINE SDK when `_lineChannelId` is configured.
8. If every startup dependency succeeds, run `HuayJaiApp`, which routes to `AuthGate`.
9. If bootstrap throws (for example Firebase initialize/App Check/foreground notification setup fails), log the error and run `HuayJaiStartupFailureApp` instead of letting the process crash.

Firestore reads: none directly during bootstrap
Firestore writes: none directly during bootstrap
External services: Firebase Core, Firebase Auth, Firestore, Cloud Functions, Firebase Messaging, App Check, local notifications, AndroidAlarmManager, LINE SDK
Error handling: `duplicate-app` is tolerated; other bootstrap failures switch to a blocking degraded-mode screen with a friendly message instead of crashing to OS
Tests: launch smoke test on Android/iOS, foreground notification smoke test, emulator boot if `FirebaseEnv.useEmulators=true`
Deploy: App only; Firebase console/App Check/FCM/APNs settings only if provider credentials or capabilities change

#### `SP-02` AuthGate & Auth State Router

Status: [x] Completed
Owner: App
Actor: Firebase Auth session stream
Trigger: `FirebaseAuth.instance.authStateChanges()`
Entry points: `AuthGate` in `lib/auth/auth_gate.dart`, `_reconcilePersistedSessionAfterLocalReset()`, `_bootstrapSignedInUser()`

Steps:
1. Create auth-state stream and instantiate push token, watcher reminder, and watcher-managed reminder sync services.
2. Run startup guard to detect local reset/reinstall where SharedPreferences were cleared but FirebaseAuth persisted in platform storage.
3. If guard says force sign-out, sign out persisted user and clear the force marker before routing.
4. When `user == null`, stop active push/watcher services, clear `_currentUid`, and show `UsernamePasswordAuthScreen`.
5. When `user != null` and uid changed, run `_bootstrapSignedInUser(user)`.
6. Inline password registration sessions skip bootstrap/services until registration callable finishes.
7. If startup guard, bootstrap, or profile stream fails, classify the error and show a blocking degraded-mode screen with retry; session-expired cases also offer sign out.
8. After bootstrap, stream `users/{uid}` through a State-owned cached stream instead of creating `.snapshots()` in `build()`.
9. If the profile stream reconnects or briefly returns `waiting` while cached profile data exists, keep routing from the cached data instead of showing a spinner.
10. If `profileCompleted == false`, show `RegisterScreen`; otherwise route to `ConsentGate`.

Firestore reads: `users/{uid}` stream, `users/{uid}` get during bootstrap
Firestore writes: indirect via `SP-07`; no route-only write
External services: Firebase Auth, Firestore streams, `PushTokenSyncService`, `WatcherReminderListenerService`, `WatcherManagedReminderSyncService`
Error handling: startup/auth/profile bootstrap errors show blocking degraded-mode screen with retry instead of raw error text; null user always returns to sign-in screen; cached profile data is preserved through Firestore reconnects to avoid iOS route flicker
Tests: clear app data then relaunch, reinstall with old FirebaseAuth session, sign in/out loop, inline register flow, iOS user-doc updates from FCM token sync must not show route spinner
Deploy: App only

#### `SP-03` Phone OTP Login

Status: [x] Completed
Owner: App / Firebase Auth
Actor: User requesting SMS OTP
Trigger: Phone OTP screen, currently not normal entry after Case61_01
Entry points: phone OTP login screen/service, `FirebaseAuth.verifyPhoneNumber()`

Steps:
1. Validate phone number in E.164 format such as `+66812345678`.
2. Set pending auth provider to `phone_otp`.
3. Start timeout/countdown guard so the UI does not wait forever on devices/simulators.
4. Call `FirebaseAuth.instance.verifyPhoneNumber()`.
5. If Android auto-verification completes, sign in with the returned credential.
6. If `codeSent`, store `verificationId` and allow user to enter 6-digit OTP.
7. Build `PhoneAuthProvider.credential(verificationId, otpCode)`.
8. Call `signInWithCredential()`; `AuthGate` then continues to `SP-07`.

Firestore reads: none in OTP step; `SP-07` reads `users/{uid}` after auth succeeds
Firestore writes: none in OTP step; `SP-07` may create/update `users/{uid}`, `phoneHashes/{hash}`, `auditLogs/{id}`
External services: Firebase Auth Phone provider, App Check for abuse protection
Error handling: invalid phone/OTP, timeout, simulator unsupported path, provider errors shown as friendly auth errors
Tests: real Android/iOS device SMS OTP, invalid OTP, duplicate phone, timeout behavior
Deploy: App only; Firebase console/Auth/App Check settings if provider policy changes

Case90_01 release note:
- version 1 ซ่อน entry point `Phone OTP` จากหน้า Login ด้วย release flag `kEnableAccountPhoneFeature=false`
- ถ้ามี route เก่าหรือ deep link พยายามเปิด `PhoneOtpLoginScreen` ระบบจะแสดงข้อความว่า feature ถูกปิดแทนการยิง OTP
- ถ้าจะเปิดกลับ ต้องเปิดทั้ง release flag ใน app และ Firebase Auth phone provider/policy ที่เกี่ยวข้อง

#### `SP-04` Email Link Login

Status: [x] Completed
Owner: App / Firebase Auth
Actor: User requesting email sign-in link
Trigger: Email Link screen, currently not normal entry after Case61_01
Entry points: email link login screen/service, `sendSignInLinkToEmail()`

Steps:
1. Validate email format.
2. Set pending auth provider to `email_link`.
3. Save `pending_email_link_signin_email` in SharedPreferences.
4. Send Firebase Auth email link with in-app action settings for bundle/package `com.pfsoft.huayjai`.
5. Receive link from deep link/manual paste path.
6. Validate with `FirebaseAuth.instance.isSignInWithEmailLink(link)`.
7. Read pending email from SharedPreferences.
8. Call `signInWithEmailLink(email, link)`; `AuthGate` continues to `SP-07`.

Firestore reads: none in email-link step; `SP-07` reads `users/{uid}` after auth succeeds
Firestore writes: none in email-link step; `SP-07` may create/update user defaults
External services: Firebase Auth email link provider, dynamic/deep link handling
Error handling: invalid email, invalid/expired link, missing pending email, unauthorized domain/provider disabled
Tests: send link, open link on same device, expired link, email changed before completion
Deploy: App only; Firebase console/Auth domain setup if action URL or provider changes

#### `SP-05` Username + Password Login

Status: [x] Completed
Owner: App / Firebase Auth / Functions fallback for device binding
Actor: User submits username/password on root sign-in screen
Trigger: `UsernamePasswordAuthScreen._signInWithUsernamePassword()`
Entry points: `UsernamePasswordAuthScreen`, `DeviceBindingService.claimAndRememberOwner()`

Steps:
1. User can open `UserManualScreen` directly from the root sign-in screen through the `ช่วยเหลือ` / `HELP` button without needing to authenticate first.
2. User can switch app language directly on the root sign-in screen before entering credentials using only two actionable segments: `ไทย` and `EN`.
3. Validate username against 4-24 chars pattern and require non-empty password.
4. Lowercase username and convert to synthetic email `{usernameLower}@login.huayjai.local`.
5. Set pending auth provider to `password`.
6. Call `FirebaseAuth.signInWithEmailAndPassword(loginEmail, password)`.
7. On auth success, call `claimDeviceBinding` callable with current device id hash, platform, and username.
8. If `claimDeviceBinding` returns any callable error (including current backend `failed-precondition` false positives), log fallback and continue with local device lock.
9. Persist `DeviceLock` owner locally with `uid`, `usernameLower`, `deviceIdHash`, and version.
10. Return to first route; `AuthGate` receives auth change and continues to `SP-07`.

Firestore reads: callable may read `users/{uid}` binding fields; app itself does not query username index during login
Firestore writes: callable may write backend device binding fields under `users/{uid}`; app writes local SharedPreferences owner and locale preference when language is switched
External services: Firebase Auth password provider, Cloud Function `claimDeviceBinding`, device identity provider, SharedPreferences locale storage
Error handling: FirebaseAuth errors show friendly messages; callable/device-binding failures currently fall back local-only so login/register does not sign out immediately; locale switch must not reset typed credentials
Tests: valid login, wrong password, username case normalization, login from second device, callable unavailable fallback, sign-in page locale toggle updates text immediately and has no non-actionable icon/overflow, help button opens `UserManualScreen` before login
Deploy: App only for client changes; deploy functions if `claimDeviceBinding` behavior/enforcement changes

#### `SP-06` Username + Password Register

Status: [x] Completed
Owner: App / Firebase Auth / Cloud Functions / Firebase Storage
Actor: User submits registration form
Trigger: `UsernamePasswordRegisterScreen._register()`
Entry points: register form, email OTP callables, phone OTP, `completeUsernamePasswordRegistration`

Steps:
1. Validate username, first name, last name, password length, confirm password, and verified contact email.
2. Send email OTP with `sendEmailVerificationCode` from a full-width button under the email field and keep server-returned `sessionId`.
3. Enable the OTP field after send; verify email OTP with a separate full-width `verifyEmailVerificationCode` button after 6 digits, and clear old session/code if email field changes before verification.
4. Optionally send and verify phone OTP; phone is not required after Case41_01.
5. Mark inline password registration active so `AuthGate` skips bootstrap/services while the new auth account is still being completed.
6. Create Firebase Auth account using synthetic login email.
7. Wait for fresh authenticated session and ID token.
8. If phone OTP was entered, link phone credential to the new auth user.
9. Upload optional profile photo to `profilePhotos/{uid}/profile.jpg`.
10. Call `completeUsernamePasswordRegistration` with username/profile/contact/photo fields.
11. Function validates uniqueness indexes and writes user profile, indexes, default schedule, and audit logs using Admin SDK.
12. Claim backend/local device binding for the new uid and username.
13. Sign out after success so the user signs in normally from `SP-05`.
14. On failure after auth creation, best-effort delete dangling auth user and sign out.
15. Always clear inline registration active flag in `finally`.

Firestore reads: `contactEmailHashes/{hash}`, optional `phoneHashes/{hash}`, `usernames/{usernameLower}` inside function
Firestore writes: `users/{uid}`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, optional `phoneHashes/{hash}`, `users/{uid}/schedules/default`, `auditLogs/{id}`
Storage writes: `profilePhotos/{uid}/profile.jpg` if photo selected
External services: Firebase Auth, Firebase Storage, Functions `sendEmailVerificationCode`, `verifyEmailVerificationCode`, `completeUsernamePasswordRegistration`, `claimDeviceBinding`
Error handling: duplicate username/email/phone rejected by callable, invalid phone OTP rejected, photo upload is non-critical, dangling auth user is deleted best-effort
Tests: register without phone, register with phone, duplicate email, duplicate phone, duplicate username, photo upload, callable unavailable, failed device binding policy, email OTP layout/send/verify button enablement
Deploy: deploy functions if email OTP callable behavior, registration completion, or device binding callables change; app-only register UI changes do not require functions/rules deploy

Case90_01 release note:
- version 1 ซ่อน section ยืนยันเบอร์โทรออกจาก `UsernamePasswordRegisterScreen`
- register flow ยังทำงานปกติด้วย email OTP + username/password โดยไม่พึ่ง phone OTP
- app จะส่ง `phoneNumber=""` ไปที่ `completeUsernamePasswordRegistration` เมื่อ feature ปิด

#### `SP-07` Bootstrap User Document

Status: [x] Completed
Owner: App / Firestore
Actor: `AuthGate` after any successful Firebase Auth sign-in
Trigger: `_bootstrapSignedInUser(user)` when uid changes
Entry points: `_ensureUserDocument(user)`, `PushTokenSyncService.startForUser()`, watcher reminder services

Steps:
1. Skip bootstrap during inline password registration for synthetic `@login.huayjai.local` accounts.
2. Read `users/{uid}` and `users/{uid}/schedules/default`.
3. Consume pending auth provider or infer provider from Firebase provider data.
4. Normalize phone number and compute `phoneHash` if Firebase Auth has phone number.
5. If user doc exists, patch missing `phoneHash`, `authProvider`, and real `contactEmail` as needed.
6. If existing profile is incomplete and provider is password with completed profile data, set `profileCompleted=true`; social provider names do not complete profile until user enters `nickname`.
7. For Google/LINE, auto-fill private reference `firstName`, `lastName`, and `photoUrl` when provider profile supplies them, but do not write public `displayName` from provider name.
8. Ensure default schedule doc exists.
9. If user doc does not exist, create default user record with role/status/provider/contact fields.
10. Create default schedule and audit log `UserRegistered` for new auth-created users.
11. Start FCM token sync and watcher reminder sync services after bootstrap.

Firestore reads: `users/{uid}`, `users/{uid}/schedules/default`
Firestore writes: `users/{uid}`, `users/{uid}/schedules/default`, optional `phoneHashes/{hash}`, `auditLogs/{id}`
External services: Firebase Auth provider data, Firestore, PushTokenSyncService, watcher services
Error handling: bootstrap failure blocks route with error screen; inline registration guard avoids permission/session race
Tests: first social login, first phone login, existing user login, missing schedule repair, missing authProvider repair
Deploy: App only unless Firestore rules/path semantics change

Case90_01 release note:
- app runtime ปัจจุบันจะไม่เติม `phoneHash` ใหม่จาก Firebase Auth เข้า `users/{uid}` หรือ `phoneHashes/{hash}` เมื่อ `kEnableAccountPhoneFeature=false`
- ข้อมูล `phoneNumber/phoneHash/phoneVerified` เก่าที่ยืนยันไว้ก่อนหน้ายังไม่ถูกลบทิ้ง เพื่อให้เปิด feature กลับได้ในอนาคต

#### `SP-08` Profile Completion

Status: [x] Completed
Owner: App / Firestore / Firebase Auth
Actor: User with `profileCompleted == false`
Trigger: `AuthGate` routes to `RegisterScreen`
Entry points: `RegisterScreen`, `_saveProfile()`

Steps:
1. Load current auth/profile defaults into the form.
2. Use dirty-form guard to confirm back navigation only when user actually changed data.
3. Validate username, nickname, first name, last name, and optional password setup requirements.
4. Run Firestore transaction to check uniqueness of `usernames/{usernameLower}` and related email/phone hash ownership before any write.
5. Resolve and validate contact email hash ownership if contact email exists.
6. Resolve and validate phone hash ownership if phone exists.
7. Update `users/{uid}` with username, nickname, `displayName=nickname`, contact fields, phone fields, and `profileCompleted=true`.
8. Set `usernames/{usernameLower}` index.
9. Ensure `users/{uid}/schedules/default` exists.
10. If password setup is required, link password credential to Firebase Auth user.
11. Write audit log `UserProfileCompleted`.
12. Sign out after save so the user signs in again via root auth flow.

Case108_01 follow-up 2026-06-08:
- `AuthGate` จะไม่บังคับพา user ที่ `profileCompleted=true` แต่ยังไม่มี `nickname` กลับเข้า `RegisterScreen` อีกต่อไป
- ผู้ใช้กลุ่มนี้เข้า Home ได้ตามปกติและไปเพิ่ม/แก้ `nickname` ที่ `SP-12 Edit Profile`
- แก้ transaction ใน `RegisterScreen` ให้ read ทั้งหมดเกิดก่อน write เพื่อกัน error Firestore `Transactions require all reads to be executed before all writes`

Firestore reads: `users/{uid}`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, `users/{uid}/schedules/default`
Firestore writes: `users/{uid}`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, `users/{uid}/schedules/default`, `auditLogs/{id}`
External services: Firebase Auth credential linking, Firestore transaction
Error handling: duplicate username/email/phone blocked in transaction; save-in-progress blocks back navigation
Tests: first phone/email-link profile completion, dirty back confirmation, duplicate indexes, password link path
Deploy: App only unless Firestore path/rules change

#### `SP-09` PDPA Consent

Status: [x] Completed
Owner: App / Firestore
Actor: Authenticated user with completed profile
Trigger: `ConsentGate` observes missing or unaccepted PDPA doc
Entry points: `ConsentGate`, `PdpaConsentScreen`

Steps:
1. Create stable State-owned streams for `users/{uid}/consents/pdpa` and `users/{uid}`.
2. If doc is missing or `accepted != true`, render `PdpaConsentScreen`.
3. Require user to check PDPA acceptance before saving.
4. Save v1 consent with future community and missed-SOS location options set to `false`; the UI does not expose those future toggles until the features are enabled.
5. Set `accepted=true`, `acceptedAt`, and `updatedAt` server timestamps.
6. Stream update returns to `ConsentGate`.
7. If consent/user streams reconnect while cached data exists, keep the previous route instead of showing a spinner.
8. Continue to `SP-10` mode normalization or Home.

Firestore reads: `users/{uid}/consents/pdpa`
Firestore writes: `users/{uid}/consents/pdpa`
External services: Firestore stream
Error handling: consent/profile stream error shows a blocking degraded-mode screen with retry only when no cached route data exists; save still requires accepted checkbox
Tests: fresh user without consent, user declines then retries, accepted consent relaunch, clear-data old-session guard from Case77_01, iOS Firestore reconnect/user-doc churn keeps Home route visible
Deploy: App only; deploy firestore.rules only if consent path permissions change

#### `SP-10` Force Care Mode

Status: [x] Completed
Owner: App / Firestore
Actor: Authenticated user after PDPA acceptance
Trigger: `ConsentGate` sees `users/{uid}.mode != 'CARE'`
Entry points: `ForceCareModeScreen`

Steps:
1. After PDPA accepted, stream `users/{uid}`.
2. Read and normalize `mode` to uppercase.
3. If mode is not `CARE`, show force-mode screen.
4. In `initState`, call `_ensureCareMode()`.
5. Merge `{mode: 'CARE', updatedAt: serverTimestamp()}` into `users/{uid}`.
6. On successful stream update, route to `AppHomeScreen`.
7. If update fails, classify the issue and show degraded-mode retry/sign-out actions instead of raw error text.

Firestore reads: `users/{uid}` stream
Firestore writes: `users/{uid}.mode`, `users/{uid}.updatedAt`
External services: Firestore stream/write
Error handling: write failure shows degraded-mode retry UI instead of entering Home with unsupported mode
Tests: legacy user with mode missing, mode watcher/admin value, retry after network failure
Deploy: App only unless rules for `users/{uid}.mode` change

#### `SP-11` Watcher Invite Accept Code

Status: [x] Completed
Owner: App / Firestore rules
Actor: Patient creates code; watcher accepts code
Trigger: Watcher management/settings invite actions
Entry points: `WatcherInviteService.createInviteCode()`, `WatcherInviteService.acceptInviteCode()`

Steps:
1. Patient creates invite code; service retries up to 5 generated 6-character codes.
2. For each generated code, read `watcherInvites/{code}` to avoid collision.
3. Create `watcherInvites/{code}` with `code`, `userId`, `status=PENDING`, and `createdAt`.
4. Watcher enters code; service reads `watcherInvites/{code}`.
5. Reject missing invite, non-`PENDING` invite, invalid user id, or self-watch.
6. Batch merge `watchers/{watcherId}` with `updatedAt`.
7. Batch set `watchers/{watcherId}/subscriptions/{userId}` with `inviteCode`, `readOnly=true`, `status=ACTIVE`, `acceptedAt`.
8. Batch update invite to `ACCEPTED`, `acceptedBy`, and `acceptedAt`.
9. Watcher dashboard/listener services observe subscriptions for downstream watcher processes.

Firestore reads: `watcherInvites/{code}`
Firestore writes: `watcherInvites/{code}`, `watchers/{watcherId}`, `watchers/{watcherId}/subscriptions/{userId}`
External services: Firestore batch; Firestore rules use accepted invite conditions for safe subscription creation
Error handling: missing/used/self invite rejected before batch; collision retry on create
Tests: create invite, accept invite, reuse invite, self-watch rejection, malicious subscription write blocked by rules
Deploy: App only for UI/service changes; deploy firestore.rules if invite/subscription permission rules change

#### `SP-12` Edit Profile

Status: [x] Completed
Owner: App / Firestore / Firebase Auth / Firebase Storage / Functions for email OTP
Actor: Authenticated user edits own profile from Settings
Trigger: Settings profile card opens `UserProfileEditScreen`
Entry points: `_saveBasicInfo()`, `_uploadPhoto()`, `_changePassword()`, `_sendEmailOtp()`, `_verifyEmailOtp()`, `_sendPhoneOtp()`, `_verifyPhoneOtp()`

Steps:
1. Load `users/{uid}` into editable fields for name, photo, contact email, phone, username, and auth provider.
2. Save basic name fields by merging first name, last name, display name, and `updatedAt`.
3. Pick photo from camera/gallery, upload to `profilePhotos/{uid}/profile.jpg`, then merge `photoUrl`.
4. For password accounts, re-authenticate with current password and call `updatePassword()`.
5. Send contact email OTP via `sendEmailVerificationCode` and store server-returned `sessionId`.
6. Verify contact email OTP via `verifyEmailVerificationCode`.
7. In transaction, read `users/{uid}`, new `contactEmailHashes/{hash}`, old contact email hash, and any other owner user doc before write; stale email indexes whose owner user doc is gone are reusable, otherwise duplicate email is rejected with profile copy.
8. Send phone OTP via Firebase Auth.
9. Verify phone OTP, link credential, read new/old `phoneHashes/{hash}` and any other owner user doc before write; stale phone indexes whose owner user doc is gone are reusable, otherwise duplicate phone is rejected.
10. Keep username and authProvider read-only.

Firestore reads: `users/{uid}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`
Firestore writes: `users/{uid}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`
Storage writes: `profilePhotos/{uid}/profile.jpg`
External services: Firebase Auth re-auth/update password/link phone, Firebase Storage, Functions email OTP callables
Error handling: duplicate email/phone rejected transactionally with localized profile messages; stale email/phone indexes are reused when owner user doc is missing; invalid OTP/password shows section-specific error; transaction reads must complete before writes; photo permission failure is ignored or surfaced as photo error
Tests: edit name, upload photo, change password, change email with OTP including changed email hash and stale/duplicate hash, change phone with OTP including changed phone hash and stale/duplicate hash, duplicate contact data

Case90_01 release note:
- version 1 ซ่อน banner `ยืนยันเบอร์โทร` ใน Settings
- ซ่อน section แก้ไขเบอร์โทรจากหน้า Edit Profile
- การแก้ชื่อ, รูป, รหัสผ่าน, และ email OTP ยังทำงานปกติ
Deploy: App only unless OTP functions, storage rules, or Firestore rules change

#### `SP-13` Sign Out / Clear Current Device State

Status: [x] Completed
Owner: App / Functions for backend device binding release
Actor: User signs out, clears device, or admin clear-all completes
Trigger: Settings sign-out/clear-device actions; admin clear all success path
Entry points: `_clearCurrentDeviceStateAndSignOut()`, `DeviceBindingService.releaseCurrentDeviceBinding()`

Steps:
1. Optionally mark `LocalAppSessionGuard` to force sign out on next startup.
2. Optionally clear current device FCM token from remote user state via `PushTokenSyncService.clearDeviceToken()`.
3. Call `releaseDeviceBinding` callable using current device id hash while auth session still exists.
4. Clear all local health reminder data and scheduled alarms.
5. Clear local `DeviceLock` owner fields.
6. Clear transient auth state such as pending provider, inline registration, and email-link pending state.
7. Call `FirebaseAuth.signOut()`.
8. `AuthGate` receives `user == null`, stops active services, and routes to `UsernamePasswordAuthScreen`.
9. Admin clear-all uses `clearRemotePushToken=false` because server reset already deletes runtime user/token data, but still signs out and clears local binding.

Firestore reads: current user/device binding via callable; token clear may read active user/token state
Firestore writes: user token fields/device token docs, backend device binding fields, local-only reminder/auth state
External services: Firebase Auth, Functions `releaseDeviceBinding`, PushTokenSyncService, HealthReminderService, SharedPreferences
Error handling: cleanup steps catch/log non-fatal errors and continue to sign out; backend release failure does not trap user on device
Tests: normal sign out, clear device, admin clear all then app restart, FCM token removal, device binding release before local owner clear
Deploy: App only for client cleanup changes; deploy functions if `releaseDeviceBinding` behavior changes

#### `SP-14` Google Sign-In

Status: [x] Completed
Owner: App / Firebase Auth / Google provider config
Actor: User taps Google sign-in on auth method selection screen
Trigger: `_AuthMethodSelectionScreenState._signInWithGoogle()`
Entry points: `GoogleSignIn(scopes: ['email', 'profile'])`, `FirebaseAuth.signInWithCredential()`

Steps:
1. Guard against duplicate loading.
2. Start Google account picker with email/profile scopes.
3. If user cancels, return without error.
4. Read Google auth access token and id token.
5. Create `GoogleAuthProvider.credential()`.
6. Set pending auth provider to `google`.
7. Call `FirebaseAuth.signInWithCredential()`.
8. `AuthGate` routes to `SP-07`, which auto-populates profile from Google displayName/photo when available.
9. If profile is complete and PDPA accepted, user reaches Home; otherwise continue through `SP-09`.

Firestore reads: `SP-07` reads `users/{uid}` and schedule after auth success
Firestore writes: `SP-07` may create/update `users/{uid}`, `users/{uid}/schedules/default`, optional `auditLogs/{id}`
External services: Google Sign-In SDK, Firebase Auth Google provider
Error handling: user cancel returns silently; FirebaseAuth and generic errors display on auth method screen
Tests: first Google login, repeat Google login, user cancel, missing iOS reversed client id, disabled provider
Deploy: App only; Firebase console/GoogleService files if OAuth config changes

#### `SP-15` LINE Sign-In

Status: [x] Completed
Owner: App / Cloud Functions / Firebase Auth / LINE Login config
Actor: User taps LINE sign-in on auth method selection screen
Trigger: `_AuthMethodSelectionScreenState._signInWithLine()`
Entry points: `LineSDK.instance.login()`, callable `signInWithLine`, `FirebaseAuth.signInWithCustomToken()`

Steps:
1. Guard against duplicate loading.
2. If `_lineChannelId` is empty, show setup error and do not show/complete LINE flow.
3. Login with LINE SDK using profile scope and read LINE access token.
4. Call Cloud Function `signInWithLine` with LINE access token.
5. Function verifies token against LINE OAuth API and checks channel id against `LINE_CHANNEL_ID` secret.
6. Function fetches LINE profile and creates Firebase custom token for uid `line_{lineUserId}`.
7. App validates custom token is non-empty.
8. Set pending auth provider to `line`.
9. Sign in with Firebase custom token.
10. `AuthGate` routes to `SP-07`, which auto-populates profile from LINE displayName/photo when available.

Firestore reads: `SP-07` reads `users/{uid}` and schedule after auth success
Firestore writes: `SP-07` may create/update `users/{uid}`, `users/{uid}/schedules/default`, optional `auditLogs/{id}`
External services: LINE SDK, LINE OAuth/profile APIs, Functions `signInWithLine`, Firebase Auth custom token
Error handling: missing channel id blocks flow; LINE cancel returns without user-facing error; function/profile/token failures show auth error
Tests: first LINE login, repeat LINE login, LINE cancel, wrong channel secret, missing custom token, iOS URL scheme
Deploy: deploy functions if `signInWithLine` changes or secret changes; App only for UI/client changes; LINE console config if channel/package/bundle changes

### Home / Daily Health / Reminder Group (`FP-01` ถึง `FP-13`)

สถานะ: [x] Completed ใน Case79_02
แหล่งอ้างอิงหลัก: `doc/FirstPage/FirstPageFlow.md`, `doc/CheckinReminder_Flow.md`, `lib/main.dart`, `lib/status/status_derivation_service.dart`, `lib/health_reminders/reminder_countdown_card.dart`, `lib/health_reminders/reminder_ack_service.dart`, `lib/monitoring/daily_monitor_screen.dart`

```mermaid
sequenceDiagram
    participant Home as AppHomeScreen
    participant Content as HomeScreenContent
    participant Status as StatusDerivationService
    participant FS as Firestore
    participant Watcher as Watcher/FCM Path

    Home->>FS: FP-02 stream users/{uid}
    Home->>Content: Build HomeScreenContent
    Content->>Status: FP-05 refresh home status
    Status->>Status: FP-03 syncTodayStatusRecord()
    Status->>FS: read schedules/default + checkins/{dateKey}
    Status->>FS: write PENDING/MISSED when needed
    alt patient reports health
        Content->>FS: FP-06 set checkins/{dateKey}=SAFE
        Content->>FS: write auditLogs + dailyMonitor event
        Content->>Watcher: create daily_health_report escalation notification
    else reminder window expires
        Watcher->>FS: scheduled/function flow records missed/escalation
        FS->>Watcher: listener/function dispatches watcher notification
    end
```

#### `FP-01` Home Screen Init Flow

Status: [x] Completed
Owner: App
Actor: Authenticated CARE user
Trigger: `AppHomeScreen` mounts after `ConsentGate`
Entry points: `AppHomeScreen`, `HomeScreenContent.initState()`

Steps:
1. Resolve `userId` from widget or route arguments.
2. Create Firestore stream for `users/{userId}` and keep `_cachedUserData` to avoid blank UI during reconnect.
3. If the profile stream fails before any data arrives, show a blocking degraded-mode screen with retry/sign-out instead of rendering false defaults.
4. If the profile stream fails after cache already exists, keep rendering the cached profile and show a compact warning banner above the tabs.
5. Build `HomeScreenContent` and `AppSettingsScreen` inside `IndexedStack` so both tabs stay mounted.
6. Pass profile fields, dashboard configuration, admin flag, `dailyHealthReportEnabled`, and `healthMedicationReminderEnabled` into Home content.
7. `HomeScreenContent.initState()` creates `DailyHealthPromptRepository`, `WatcherReminderSyncService`, and `DailyMonitorTimelineService`.
8. Restore `_HomeData` from session cache if available.
9. Build the app bar with quick actions for `UserManualScreen` (help) and sign out so users can access guidance from Home without going through Settings first.
10. Run `_refreshHomeStatus()` immediately; each refresh schedules the next one-shot Home status refresh near the next status boundary or fallback interval.
11. Dispose the one-shot Home refresh timer on widget dispose.

Firestore reads: `users/{userId}` stream
Firestore writes: none directly
External services: Firestore stream
Error handling: missing user id shows `missingUserProfile`; stream waiting uses cache before loading spinner; cached profile survives transient stream outage with a warning banner
Tests: open Home after login, switch tabs, reconnect Firestore, remount Home content and confirm cached data restores, tap app-bar help and confirm `UserManualScreen` opens
Deploy: App only

#### `FP-02` User Profile Stream Flow

Status: [x] Completed
Owner: App / Firestore
Actor: Firestore profile updates
Trigger: `users/{userId}` snapshot changes
Entry points: `AuthGate`, `ConsentGate`, `AppHomeScreen.build()`

Steps:
1. Listen to `users/{userId}.snapshots()` through State-owned streams in route gates and Home.
2. Cache fresh user data in `_cachedUserData`.
3. Read `settings.dailyHealthReportEnabled`, `settings.healthMedicationReminderEnabled`, `displayName`, `photoUrl`, `role`, `isAdmin`, and `dashboardWidgets`.
4. Create `HomeScreenContent` with the same `GlobalKey` to preserve Home tab state.
5. Create `AppSettingsScreen` with matching settings/admin/dashboard config.
6. When daily health or health/medication feature flags change, `HomeScreenContent.didUpdateWidget()` triggers `FP-05`.
7. `AuthGate` and `ConsentGate` keep cached profile/consent route data through reconnects so upstream user-doc writes do not reset the app to a spinner.
8. If `.snapshots()` emits an error while cached data exists, keep the previous profile data and classify the outage as a compact degraded-mode banner.
9. When `dashboardWidgets` changes, the mounted `IndexedStack` propagates updated widgets without losing tab state.

Firestore reads: `users/{userId}`
Firestore writes: none
External services: Firestore realtime stream
Error handling: stale cached data is used during reconnect; if no cached profile exists, a blocking degraded-mode screen replaces the page; if cached data exists, the page stays usable with a warning banner
Tests: toggle daily health and health/medication settings, update profile photo/name, update dashboard widgets, admin role update, route gates keep cached data during Firestore reconnect
Deploy: App only unless profile/settings fields or rules change

#### `FP-03` Status Derivation Flow

Status: [x] Completed
Owner: App / Firestore
Actor: Home refresh loop or daily health submit
Trigger: `_loadHomeData()` and `StatusDerivationService.syncTodayStatusRecord()`
Entry points: `_loadHomeData()`, `deriveTodayStatus()`, `syncTodayStatusRecord()`

Steps:
1. Load schedule from `users/{userId}/schedules/default`.
2. Calculate logical `dateKey` using `timezoneId` and `dayStartTime`.
3. Read `users/{userId}/checkins/{dateKey}`.
4. Derive status from schedule, stored status, and current time.
5. If derived status is `PENDING` or `MISSED` and stored status differs, merge status payload into checkin doc.
6. If status becomes `PENDING`, write daily monitor event `DAY_STARTED_PENDING`.
7. If status becomes `MISSED`, write missing `DAY_STARTED_PENDING` if needed and event `MISSED_STATUS_RECORDED`.
8. Load schedule again through prompt repository to get daily health question/options.
9. Read report record from `checkins/{dateKey}` and return `_HomeData`.
10. Request ids prevent older async results from overwriting newer results.

Firestore reads: `users/{userId}/schedules/default`, `users/{userId}/checkins/{dateKey}`
Firestore writes: `users/{userId}/checkins/{dateKey}`, `users/{userId}/dailyMonitor/{dateKey}/events/{eventId}` when status changes
External services: timezone package, Firestore transaction/write helpers
Error handling: load errors are stored in `_homeDataError`; previous `_homeData` remains visible when already loaded
Tests: before first window, during window, after missed window, already SAFE report, dayStartTime crossing midnight, SAFE card shows one emoji and one-line health label, Home renders status when daily health feature is enabled, `checkin` card appears only while user action is needed
Deploy: App only unless schedule/checkin/dailyMonitor rules or schema change

#### `FP-04` Trip Context Load Flow

Status: [x] Removed / Deprecated
Owner: none
Actor: none
Trigger: none
Entry points: none

Steps:
1. Flow was removed by Case22_01.
2. Travel Mode, TripInfoBadge, and `lib/travel/` are not active in the current app flow.
3. Do not add new dependencies to this process; use `FP-03`, `SCHED-*`, or watcher flows instead when handling health status.

Firestore reads: none
Firestore writes: none
External services: none
Error handling: not applicable
Tests: ensure no Home route depends on trip context
Deploy: none

#### `FP-05` Home Status Refresh Flow

Status: [x] Completed
Owner: App
Actor: Home init, cost-aware one-shot timer, locale change, or feature setting change
Trigger: `_refreshHomeStatus()`
Entry points: `HomeScreenContent._refreshHomeStatus()`

Steps:
1. If a refresh is already running, set `_refreshQueued=true` and return.
2. Capture `userId`, `dailyHealthReportEnabled`, and increment `_homeDataRequestId`.
3. If `dailyHealthReportEnabled=true`, run `_loadHomeData()` which starts `FP-03`.
4. If `dailyHealthReportEnabled=false`, clear cached `_HomeData`, do not call status sync, and hide status/checkin/schedule/daily monitor widgets.
5. If successful and still latest request, cache `_HomeData` in `_sessionHomeDataCache`.
6. If failed and still latest request, store `_homeDataError`.
7. Do not schedule local daily-health check-in reminders from Home. Case85_08 intentionally removed this local background refresh together with the `รายงานสุขภาพครั้งถัดไป` card.
8. If `_refreshQueued` became true, loop once more before clearing `_refreshingHomeState`.
9. For `PENDING/MISSED`, normalize Home ordering to keep the full daily-health action session together: `status` first, `checkin` question/options second, then Health/Medication Reminder.
10. When `_homeDataError` exists, render a friendly degraded-mode issue card. If there is cached `_HomeData`, keep showing the last known good status; if there is no cached `_HomeData`, hide status/checkin widgets instead of rendering a fake pending state.

UX/performance rationale: the next daily-health schedule card had low practical value after the user already reported health, looked similar to the Health/Medication Reminder card, could confuse elderly users, and added extra Home/local-notification work. Home now keeps the clear green/blue status card plus the Health/Medication Reminder card only; `checkin` is rendered only for `PENDING` or `MISSED` when action is needed. Case86_05 keeps `status` and the whole `checkin` question/options card adjacent so a reminder card cannot split one daily-health task into two separated contexts.

Firestore reads: `users/{userId}/schedules/default`, `users/{userId}/checkins/{dateKey}`
Firestore writes: indirect via `FP-03` status sync
External services: cost-aware one-shot in-app Home refresh timer, timezone package
Error handling: status load errors are stored in `_homeDataError` and do not clear the last good Home UI; if there is no cached Home data, daily-health widgets are hidden and the user sees a retryable degraded-mode message instead of raw exception text
Tests: initial refresh, setting `dailyHealthReportEnabled=false`, overlapping refresh calls, cost-aware timer refresh, SAFE status hides `checkin`, no local daily-health reminder refresh is invoked from Home
Deploy: App only

#### `FP-06` Daily Health Report Flow

Status: [x] Completed
Owner: App / Firestore / watcher notification path
Actor: Patient taps a daily health option
Trigger: `_submitDailyHealthReport(option)`
Entry points: daily health prompt card in Home

Steps:
1. Guard double tap with `_submittingDailyHealthReport`.
2. Derive current logical `dateKey` via `StatusDerivationService.deriveTodayStatus()`.
3. Batch merge `users/{userId}/checkins/{dateKey}` to `status=SAFE`, `reportMode=daily_health`, timestamps, and selected health option fields.
4. Batch write `auditLogs/{autoId}` with `DailyHealthReported`.
5. Commit batch.
6. Write daily monitor event `DAILY_HEALTH_REPORTED` with `statusCode=SAFE`.
7. Call watcher notification helper to create `users/{userId}/reminderEscalations/daily_health_report_{dateKey}`.
8. Refresh Home through `FP-05` and `FP-03`; after status becomes `SAFE`, the `checkin` action card is hidden and no next-schedule card is shown.
9. Show updated SAFE status card as the success confirmation; no success SnackBar is shown.
10. On error, store error text and keep the report UI available.

UI note: in `PENDING/MISSED`, Home renders the status hero card immediately followed by the white `checkin` card containing the question and answer buttons. The Health/Medication Reminder card is placed after this daily-health session so elderly users do not see an unrelated reminder between the report status and the health question.

Firestore reads: schedule/checkin via status derivation
Firestore writes: `users/{userId}/checkins/{dateKey}`, `auditLogs/{id}`, `users/{userId}/dailyMonitor/{dateKey}/events/dailyHealthReported`, `users/{userId}/reminderEscalations/daily_health_report_{dateKey}`
External services: Firestore batch, `WatcherReminderSyncService`
Error handling: double submit guard; watcher notification failure is logged and does not undo the health report
Tests: submit each option severity, double tap, submit after MISSED from the overdue action card, watcher notification doc creation, daily monitor event creation
Deploy: App only unless rules/functions for watcher notification path change

#### `HEALTH-05` Check-in Dashboard Summary

Status: [x] Completed
Owner: App / Firestore read-only report
Actor: Patient opens own report from Settings; Watcher opens watched patient's report from `WD-04`
Trigger: Tap `แดชบอร์ดการรายงานตัว`
Entry points: `HealthCheckReportScreen`, `HealthReportRepository.loadPeriod()`

Steps:
1. Settings `ใช้งานประจำ` opens `HealthCheckReportScreen(userId: currentUserId)` for the patient/care user.
2. Watcher patient card opens `HealthCheckReportScreen(userId: patientId, watcherView: true)`.
3. Select report period: weekly = last 7 days, monthly = first day of current month through today, yearly = Jan 1 through today.
4. Query `users/{userId}/checkins` ordered by document id between the period start/end date keys.
5. Build an in-app summary for every date in the period, counting missing docs as `ไม่มีข้อมูล` instead of treating them as missed reports.
6. Show summary cards for `รายงานแล้ว`, `เลยเวลาแล้ว`, `รอรายงาน`, and `ไม่มีข้อมูล`, plus health trend/common label/average severity.
7. For yearly view, group elapsed days by month; for weekly/monthly, show daily rows.
8. Refresh only when the user taps refresh or changes tabs; no local/background scheduler is created.

Firestore reads: `users/{userId}/checkins/{dateKey}` range by document id
Firestore writes: none
External services: none beyond existing Firestore read; no Google Scheduler/Cloud Functions/dependency added
Error handling: Firestore load errors render retry card; no-data dates are explicit UI rows
Tests: summary counts reported/missed/pending/no-data days, legacy checkedAt record becomes reported, yearly month grouping
Deploy: App only; no functions deploy; no `firestore.rules` deploy unless watcher/self read rules change

#### `FP-07` Reminder Countdown Init Flow

Status: [x] Completed
Owner: App / Local reminder storage
Actor: Home dashboard renders reminder widget
Trigger: `ReminderCountdownCard` mount
Entry points: `ReminderCountdownCard.initState()`

Steps:
1. Create `HealthReminderService` with notifier and optional watcher sync service.
2. Create `ReminderAckService`.
3. Load reminders from SharedPreferences via `HealthReminderService.loadReminders()`.
4. Merge patient-created and watcher-managed local reminders.
5. Filter enabled reminders into local state.
6. Initialize `_now`, acked stream cache, escalation doc cache, and pending doc guard.
7. Report whether enabled reminders exist back to `HomeScreenContent`.
8. If no enabled reminders remain, render a Home empty-state card that says no Health/Medication reminders are set instead of returning an invisible widget.
9. Start 1-second ticker for `FP-08` and reload immediately when the Home route becomes current again after returning from reminder settings.
10. Dispose ticker and streams when card unmounts.

Firestore reads: none at init; ack stream starts in `FP-09`
Firestore writes: none at init
Local reads: SharedPreferences keys `health_reminders_v1`, `health_reminders_watcher_v1`
External services: local notification/alarm notifier through `HealthReminderService`
Error handling: corrupt local reminder JSON is ignored by service parsing; loading state prevents invalid UI; local permission warning banners should stay tied to enabled local reminders so they do not masquerade as FCM account-setting errors on an empty reminder screen, and app-notification banner should offer a direct jump into system notification settings
Tests: no reminders shows empty-state card, one enabled reminder, disabled reminders filtered, watcher-managed reminder present, route pop reload after deleting reminders, Home hides SAFE next daily-health schedule when reminder empty state is shown, remount card
Deploy: App only

#### `FP-08` Reminder Tick Flow

Status: [x] Completed
Owner: App
Actor: 1-second timer
Trigger: `Timer.periodic(1 second)`
Entry points: `_ReminderCountdownCardState` ticker, `_resolveTarget()`, `_checkEscalations()`

Steps:
1. Every second, call `_checkEscalations(now)` outside the build path.
2. Wait until ack stream first snapshot has loaded before escalation checks to avoid cold-start false alarm.
3. Update `_now` and rebuild countdown/actionable UI.
4. Use cached ack stream instead of reconnecting Firestore every second.
5. Resolve target priority 1: latest fired reminder today that is not acknowledged and still inside escalation window.
6. Resolve target priority 2: next upcoming reminder within the next 8 days.
6a. If the next reminder has `scheduledDates`, treat it as one-time occurrences on those selected dates; otherwise if it is weekday-specific (`daysOfWeek` not empty), show the actual upcoming weekday in the subtitle such as `วันพุธ 13:00` instead of generic `กำหนดเวลา 13:00`.
6b. If that weekday-specific reminder is more than 24 hours away, format the countdown as `dd วัน hh:mm:ss` so elderly users do not need to translate large hour totals like `146:02:40`.
7. When target is actionable, `FP-10` writes pending doc and backup escalation alarm.
8. Reload reminders from SharedPreferences every 30 seconds.
9. Never add Firestore queries directly to the tick loop.

Firestore reads: no new per-tick query; uses cached `FP-09` stream
Firestore writes: possible indirect `FP-10` or `FP-12` writes
External services: in-memory timer, local reminder storage
Error handling: ack cache and `_escalatedDocIds` prevent duplicate/false escalation in normal loop
Tests: countdown updates, action button appears at fire time, countdown button label stays static as `รอถึงเวลา`, acked reminder skipped, expired window moves to next reminder, weekday-specific reminder shows weekday label, long weekday countdown uses `dd วัน hh:mm:ss`, no query churn
Deploy: App only

#### `FP-09` Reminder Ack Stream Flow

Status: [x] Completed
Owner: App / Firestore
Actor: Firestore acknowledgement updates
Trigger: countdown card mount or date change
Entry points: `ReminderAckService.streamAckedIdsForDate()`

Steps:
1. Build dateKey for current day.
2. If dateKey is unchanged, reuse cached stream.
3. If date changed, create a new stream on `users/{userId}/reminderAcks`.
4. Filter docs by `dateKey`.
5. Convert docs with `status == 'ดำเนินการแล้ว'` into `Set<String>` of `reminderId`.
6. Cache latest acked ids for `_checkEscalations()`.
7. Rebuild reminder target resolution when stream emits.

Firestore reads: `users/{userId}/reminderAcks` where `dateKey == today`
Firestore writes: none
External services: Firestore realtime stream
Error handling: stream cache avoids reconnect storm; first-snapshot guard blocks escalation until data arrives
Tests: ack doc added, date change, multiple reminders same day, pending docs excluded from ack set
Deploy: App only unless ack schema/rules change

#### `FP-10` Reminder Pending Doc + Escalation Alarm Schedule Flow

Status: [x] Completed
Owner: App / Firestore / Local alarm
Actor: reminder becomes actionable
Trigger: `_resolveTarget()` returns actionable target
Entry points: `_maybeWritePendingDoc()`, `ReminderAckService.createPendingIfAbsent()`, `HealthReminderService.scheduleEscalationAlarm()`

Steps:
1. Build deterministic occurrence doc id from reminder id, dateKey, and scheduled time.
2. If `_lastPendingDocId` matches, return to avoid repeat fire-and-forget writes.
3. Run transaction to create `users/{userId}/reminderAcks/{docId}` only if missing.
4. Set status to `รอดำเนินการ`, with reminder title/time/date and `createdAt`.
5. If reminder has escalation window, watcher notification enabled, and deadline has not passed, schedule backup escalation alarm.
6. Backup scheduling cancels/replaces existing local notification and AndroidAlarmManager alarm for the same occurrence.
7. Primary escalation alarm is already scheduled earlier by reminder create/update/enable/init.
8. Pending doc write does not block UI.

Firestore reads: `users/{userId}/reminderAcks/{docId}` transaction get
Firestore writes: `users/{userId}/reminderAcks/{docId}` create-if-absent
External services: local notifications, AndroidAlarmManager on Android
Error handling: deterministic doc id and transaction prevent duplicate pending docs
Tests: first actionable creates pending, repeated build does not duplicate, backup alarm scheduled, no alarm when `notifyWatchers=false`
Deploy: App only

#### `FP-11` Reminder Acknowledge Flow

Status: [x] Completed
Owner: App / Firestore / Local alarm
Actor: Patient taps acknowledge button
Trigger: `_acknowledge(target)`
Entry points: `ReminderAckService.acknowledge()`, `HealthReminderService.cancelEscalationAlarm()`

Steps:
1. Guard double tap with `_acking`.
2. Merge acknowledgement payload into `users/{userId}/reminderAcks/{docId}`.
3. Set `status='ดำเนินการแล้ว'` and `ackedAt=serverTimestamp()`.
4. If reminder has escalation window and watcher notification enabled, cancel escalation alarm for that occurrence.
5. `FP-09` stream emits updated acked ids.
6. `FP-08` skips acknowledged reminder and shows next countdown/actionable target.
7. On failure, show SnackBar and leave button available.

Firestore reads: indirect stream update through `FP-09`
Firestore writes: `users/{userId}/reminderAcks/{docId}`
External services: local notifications, AndroidAlarmManager cancellation
Error handling: `_acking` prevents duplicate writes; cancel alarm happens only after ack write succeeds
Tests: acknowledge before deadline, duplicate tap, ack write failure, alarm cancellation, next reminder appears
Deploy: App only unless ack rules/schema change

#### `HM-05` Activity Dashboard Summary

Status: [x] Completed
Owner: App / Firestore read-only report
Actor: Patient opens own Activity Dashboard from Settings; Watcher opens watched patient's Activity Dashboard from `WD-04`
Trigger: Tap `แดชบอร์ดกิจกรรม`
Entry points: `MedicationAdherenceReportScreen`, `MedicationAdherenceReportRepository.loadPeriod()`

Steps:
1. Settings `ใช้งานประจำ` opens `MedicationAdherenceReportScreen(userId: currentUserId)` for the patient/care user.
2. Watcher patient card opens `MedicationAdherenceReportScreen(userId: patientId, watcherView: true)` when `settings.healthMedicationReminderEnabled` is enabled.
3. Select report period: weekly = last 7 days, monthly = first day of current month through today, yearly = Jan 1 through today.
4. Query `users/{userId}/reminderAcks` ordered by `dateKey` between the period start/end date keys.
5. Build an in-app summary from reminder occurrences that already exist in `reminderAcks`.
6. Count `status='ดำเนินการแล้ว'` as `กิน/ทำแล้ว`; any other occurrence is `ยังไม่ยืนยัน`.
7. Do not infer missed medication from dates with no ack doc, because no doc may mean no reminder occurred or no pending doc was created yet.
8. Show adherence rate, counts, days with records, item needing follow-up, daily occurrence rows, and monthly grouping for yearly view.
9. Refresh only when the user taps refresh or changes tabs; no local/background scheduler is created.

Firestore reads: `users/{userId}/reminderAcks/{ackId}` range by `dateKey`
Firestore writes: none
External services: none beyond existing Firestore read; no Google Scheduler/Cloud Functions/dependency added
Error handling: Firestore load errors render retry card; empty period states say no reminder occurrences are available
Tests: summary counts acked/pending occurrences, filters outside period, yearly month grouping
Deploy: App only; no functions deploy; no `firestore.rules` deploy unless watcher/self read rules change

#### `BP-01` Blood-pressure Reminder Type

Status: [x] Completed in Case140_01
Owner: App / Reminder model / Watcher reminder sync
Actor: Patient or watcher creates/edits a reminder
Trigger: reminder form save
Entry points: `HealthReminder`, `SelfHealthMedicationReminderScreen`, `WatcherReminderManagementScreen`, `HealthReminderService`, `WatcherManagedReminderSyncService`

Steps:
1. Add `reminderType` to `HealthReminder` with allowed values `normal` and `bloodPressure`.
2. Missing legacy `reminderType` defaults to `normal`.
3. Patient reminder form shows a segmented control: `เตือนทั่วไป` / `วัดความดัน`.
4. Watcher reminder form shows the same segmented control.
5. Persist `reminderType`, legacy `scheduledDate`, and optional `scheduledDates` in local `SharedPreferences`, `users/{patientId}/sharedReminders`, and `users/{patientId}/watcherReminders`.
6. Normal reminders must serialize/deserialize exactly as before except for optional default field handling.
7. If server reminder Cloud Tasks/FCM copy needs the type, update functions payload and deploy changed exports.

Firestore reads: existing shared/watcher reminder docs
Firestore writes: optional `reminderType` on reminder docs when saved/synced
Local writes: `health_reminders_v1`, `health_reminders_watcher_v1`
External services: local notifications unchanged
Safety guard: legacy reminders without `reminderType` remain normal; no normal reminder UI regression
Tests: legacy JSON parse, normal create/edit, blood-pressure create/edit, watcher create/edit, sync roundtrip
Deploy: App only unless functions reminder trigger/task payload changes; no `firestore.rules` deploy unless rules add field validation

#### `BP-02` Optional Blood-pressure Acknowledgement Entry

Status: [x] Completed in Case140_01
Owner: App / Firestore ack write
Actor: Patient taps acknowledge for a blood-pressure reminder
Trigger: `ReminderCountdownCard` actionable state
Entry points: `ReminderCountdownCard`, `ReminderAckService.createPendingIfAbsent()`, `ReminderAckService.acknowledge()`

Steps:
1. Pending ack docs for blood-pressure reminders include `reminderType='bloodPressure'`.
2. Actionable normal reminders keep the existing single acknowledge button.
3. Actionable blood-pressure reminders render optional large numeric inputs for systolic, diastolic, and pulse.
4. All three fields may be blank; blank values must remain null/missing, never `0`.
5. If a value is entered, validate ranges in app before write: systolic 40-260, diastolic 30-180, pulse 30-220.
6. On submit, merge optional values into `users/{uid}/reminderAcks/{ackId}` with `status='ดำเนินการแล้ว'`, `ackedAt`, `reminderType`, and optional `bloodPressureRecordedAt`.
7. Cancel watcher escalation alarm only after the ack write succeeds, same as current `FP-11`.

Firestore reads: current ack stream through `FP-09`
Firestore writes: optional BP fields on `users/{uid}/reminderAcks/{ackId}`
External services: local notifications/alarm cancellation unchanged
Safety guard: empty BP values still acknowledge; invalid entered values do not write partial invalid data
Tests: normal ack unchanged, BP ack empty values, BP ack partial values, BP ack all values, invalid value errors, duplicate tap guard
Deploy: App only unless `firestore.rules` adds explicit schema validation; if rules change, deploy `firestore.rules`

#### `BP-03` Blood-pressure Report Range Query

Status: [x] Implemented through Case140_13 / Case151_01
Owner: App / Firestore read-only report
Actor: Patient or watcher opens blood-pressure report
Trigger: Settings menu or watcher patient card action
Entry points: planned `BloodPressureReportScreen`, planned `BloodPressureReportRepository`

Steps:
1. Patient Settings opens `BloodPressureReportScreen(userId: currentUserId)`.
2. Watcher patient card opens `BloodPressureReportScreen(userId: patientId, watcherView: true)`.
3. Support date presets: last 7 days, current month, custom range.
4. Query `users/{userId}/reminderAcks` ordered by `dateKey` between start/end keys.
5. Filter to records where `reminderType='bloodPressure'` or any BP field exists.
6. Show rows with date, scheduled time, recorded time, systolic, diastolic, pulse, title, and status; systolic, diastolic, and pulse must display as whole numbers without decimal places.
7. Show no-data and error states explicitly.

Firestore reads: `users/{userId}/reminderAcks/{ackId}` range by `dateKey`
Firestore writes: none
External services: none
Safety guard: report is read-only; watcher access must stay limited to subscribed patients
Tests: range filtering, empty period, watcher report read, partial values, legacy records excluded unless BP field exists
Deploy: App only unless watcher/self read rules change

#### `BP-04` Blood-pressure Report Text/PDF Export

Status: [x] Implemented through Case140_09; Thai PDF font fix completed in Case140_10
Owner: App / Exporter
Actor: Patient or watcher exports report
Trigger: tap export on BP report screen
Entry points: `BloodPressureReportTextExporter`, `BloodPressureReportPdfExporter`, `BloodPressureReportScreen`

Steps:
1. Phase 1 generates doctor-friendly text because current `pubspec.yaml` has no PDF/share/file dependency.
2. Text export includes patient display name or masked id, date range, generated time, summary, and table rows.
3. Preserve text export as fallback even after PDF is added.
4. Phase 2 may add app-side PDF via approved dependencies or server-side PDF generation.
5. Long ranges must paginate or remain readable; do not create a UI that freezes on large history.
6. PDF export must use a Thai-capable embedded font; Helvetica renders Thai labels as unreadable boxes.
7. Text/PDF export must display systolic, diastolic, and pulse as whole numbers without decimal places; weight may keep decimal places.

Firestore reads: none beyond loaded report rows
Firestore writes: none
External services: optional share/file/PDF dependency after review
Safety guard: no medical interpretation; report records raw user-entered values only
Tests: text format, partial values, Thai/English labels if localized, long range output
Deploy: App only for app-side export; functions deploy only for server-side PDF/export

#### `BP-05` Blood-pressure Report Email Delivery

Status: [x] Completed in Case140_08
Owner: App / Cloud Functions / SMTP
Actor: Patient or watcher sends report to an email address
Trigger: submit email dialog on BP report screen
Entry points: planned app callable + planned `sendBloodPressureReportEmail` function

Steps:
1. App validates recipient email format and date range before calling backend.
2. Callable validates caller is self or watcher of the target patient.
3. Callable loads BP report rows server-side for the requested range.
4. Callable generates a doctor-friendly text attachment first; systolic, diastolic, and pulse must display as whole numbers without decimal places, while weight may keep decimal places.
5. Callable sends through existing Nodemailer SMTP helper.
6. Callable returns success/failure message to app; email failure must not mutate report data.
7. If PDF is added later, attach PDF in addition to text.

Firestore reads: `users/{targetUserId}`, watcher subscription, `users/{targetUserId}/reminderAcks/{ackId}`
Firestore writes: optional audit/email log only if designed later
External services: SMTP email
Safety guard: caller permission check must be server-side; never let app pass arbitrary rows for someone else
Tests: self send, watcher send subscribed patient, watcher denied for unsubscribed patient, invalid email, no-data range, SMTP missing credentials
Deploy: deploy functions export `sendBloodPressureReportEmail`; no `firestore.rules` deploy unless new client paths are added

#### `BP-06` Blood-pressure Watcher Access / Report Entry

Status: [x] Completed in Case140_11
Owner: App / Watcher dashboard
Actor: Watcher viewing a subscribed patient
Trigger: tap BP report action on watcher patient card
Entry points: `WatcherDashboardScreen`, planned `BloodPressureReportScreen`

Steps:
1. Add report action to watcher patient card without cluttering critical status/reminder actions.
2. Use current `isWatcherOf(patientId)` rule for `reminderAcks` read.
3. Watcher can view/export/send report but cannot edit patient BP records.
4. Empty report state should say no blood-pressure records in selected period.
5. Keep existing Activity Dashboard action available.

Firestore reads: watcher subscription, `users/{patientId}/reminderAcks/{ackId}`
Firestore writes: none from watcher report
External services: optional email callable through `BP-05`
Safety guard: watcher read-only; no acknowledgement on behalf of patient
Tests: watcher subscribed access, unsubscribed denied by rules/callable, UI entry opens selected patient, empty state
Deploy: App only unless rules/callable behavior changes

#### `FP-12` Escalation Flow

Status: [x] Completed
Owner: App / Firestore / Local alarm / Functions notification trigger
Actor: reminder window expires without acknowledgement
Trigger: ticker path while app is open or AndroidAlarmManager while app is closed
Entry points: `_checkEscalations()`, `_maybeEscalate()`, `_onEscalationAlarmFired()`, `WatcherReminderSyncService.writeEscalation()`

Steps:
1. Only reminders with `escalationWindowSeconds >= 10` and `notifyWatchers=true` are eligible.
2. Open-app path waits for ack snapshot, then scans fired reminders whose deadline passed.
3. Skip if latest ack set contains reminder id.
4. Skip if occurrence already exists in `_escalatedDocIds`.
5. Write escalation with deterministic doc id `{reminderId}_{dateKey}_{HHMM}` or equivalent service id.
6. Firestore transaction checks existing escalation doc before create.
7. Closed-app path uses AndroidAlarmManager callback initialized with Firebase in background isolate.
8. Background callback checks ack doc first; if acked, returns without escalation.
9. Background callback checks escalation doc; if existing, returns without duplicate.
10. Create `users/{patientId}/reminderEscalations/{docId}` with reminder/patient/date metadata and `escalatedAt`.
11. Watcher app listener and Cloud Function trigger dispatch watcher notification.
12. Background path reschedules next occurrence so future reminders still work even if app stays closed.

Firestore reads: `users/{patientId}/reminderAcks/{docId}`, `users/{patientId}/reminderEscalations/{docId}`
Firestore writes: `users/{patientId}/reminderEscalations/{docId}`; updateReminder time changes may delete the stale old-time escalation doc owned by the same patient
External services: AndroidAlarmManager, flutter_local_notifications, watcher listener, Cloud Function `onReminderEscalationCreated`, FCM
Error handling: create-if-not-exists transaction makes ticker/background race safe; ack check prevents watcher alert after successful ack
Tests: app open escalation, app killed escalation, ack before deadline, path A/B race, notifyWatchers=false, reschedule next occurrence
Deploy: deploy `firestore.rules` if reminderEscalations owner-delete permission changes; deploy functions if watcher dispatch trigger changes

#### `FP-13` Daily Monitor Flow

Status: [x] Completed
Owner: App / Firestore
Actor: User opens Daily Monitor from Settings
Trigger: `DailyMonitorScreen` mount
Entry points: `DailyMonitorScreen`, `DailyMonitorTimelineService`

Case89_01 (version 1 release state):
- ฟีเจอร์นี้ถูกปิดแบบ global release flag
- เมนู `Daily Monitor` ถูกซ่อนจาก Settings
- `DailyMonitorTimelineService.writeEvent()` return ทันทีเมื่อ `kEnableDailyMonitorFeature=false`
- timeline path `users/{uid}/dailyMonitor/*` คง schema เดิมไว้เพื่อรองรับการเปิดกลับในภายหลัง แต่ runtime ปัจจุบันไม่ควรสร้าง event ใหม่เพิ่ม

Steps:
1. Derive today status to determine selected logical `dateKey`.
2. Read `users/{userId}/schedules/default` for timezone/dayStart formatting.
3. Set selected date key in screen state.
4. Stream `users/{userId}/checkins/{selectedDateKey}` for daily status/report summary.
5. Stream `users/{userId}/dailyMonitor/{dateKey}/events/*` ordered by `occurredAt`.
6. Render known event types such as `DAY_STARTED_PENDING`, `PATIENT_REMINDER_SENT`, `MISSED_STATUS_RECORDED`, `INCIDENT_NOTIFICATIONS_DISPATCHED`, and `DAILY_HEALTH_REPORTED`.
7. Use stable event ids so app and scheduler writers do not create duplicate timeline rows.
8. Do not read legacy `monitoringTasks` for this user-facing daily timeline.

Firestore reads: `users/{userId}/schedules/default`, `users/{userId}/checkins/{dateKey}`, `users/{userId}/dailyMonitor/{dateKey}/events/{eventId}`
Firestore writes: none from screen; events are written by `FP-03`, `FP-06`, and scheduler/functions
External services: Firestore streams, timezone formatting
Error handling: missing events render empty timeline; unknown event types fall back to generic presentation
Tests: when disabled, Settings must not show Daily Monitor; no new `dailyMonitor` events should be written from app actions; when re-enabled, open Daily Monitor after PENDING, after report, after MISSED, after scheduler reminder/dispatch, dateKey with non-midnight dayStart
Deploy: App only unless dailyMonitor rules/schema or scheduler writers change

### Daily Health Configuration / Status Group (`HEALTH-01` ถึง `HEALTH-04`)

สถานะ: [x] Completed ใน Case79_02
แหล่งอ้างอิงหลัก: `lib/health_reporting/*`, `lib/status/status_derivation_service.dart`, `doc/CheckinReminder_Flow.md`, `docs/reference/FIRESTORE_SCHEMA.md`, `functions/src/index.ts`

#### `HEALTH-01` Daily Health Question Configuration

Status: [x] Completed
Owner: App / Firestore
Actor: User/admin configuring daily health prompt text
Trigger: open question configuration screen and tap save
Entry points: `DailyHealthQuestionConfigurationScreen`, `DailyHealthPromptRepository.savePromptTexts()`

Steps:
1. Initialize repository with Firestore instance.
2. Load current config from `users/{userId}/schedules/default`.
3. Parse config with `DailyHealthPromptConfig.fromScheduleData()`.
4. Fill question and reminder-message text controllers.
5. Validate both text fields are non-empty before save.
6. Merge `dailyHealthPrompt.questionText` and `dailyHealthPrompt.reminderMessageText` into schedule doc.
7. Set `updatedAt=serverTimestamp()`.
8. Delete legacy fields `dailyHealthPrompt.questionTh`, `dailyHealthPrompt.questionEn`, and `dailyHealthPrompt.reminderMessage`.
9. Show save SnackBar; Home uses new values on next `FP-03/FP-05` refresh.

Firestore reads: `users/{userId}/schedules/default`
Firestore writes: `users/{userId}/schedules/default.dailyHealthPrompt.questionText`, `.reminderMessageText`, `.updatedAt`, legacy field deletes
External services: Firestore
Error handling: load/save errors stored in screen `_error`; empty fields blocked client-side
Tests: load defaults, save custom Thai text, save custom English text if locale uses it, confirm legacy fields are deleted, Home prompt refresh
Deploy: App only unless schedule rules/schema change

#### `HEALTH-02` Daily Health Option Configuration

Status: [x] Completed
Owner: App / Firestore
Actor: User/admin configuring selectable health options
Trigger: open option configuration screen and tap save
Entry points: `DailyHealthOptionConfigurationScreen`, `DailyHealthPromptRepository.saveOptions()`

Steps:
1. Load prompt config from `users/{userId}/schedules/default`.
2. Merge persisted options with `DailyHealthOption.defaults` by stable option id.
3. Create text controllers for each option label.
4. Render fixed options with emoji/severity from default model and editable label only.
5. Validate every label is non-empty.
6. Preserve each option id, emoji, and severity while replacing label.
7. Merge `dailyHealthPrompt.options[]` into schedule doc.
8. Set `updatedAt=serverTimestamp()`.
9. Home prompt buttons use updated labels on next refresh; submitted reports store selected `healthStatus*` snapshot on checkin doc.

Firestore reads: `users/{userId}/schedules/default`
Firestore writes: `users/{userId}/schedules/default.dailyHealthPrompt.options[]`, `.updatedAt`
External services: Firestore
Error handling: load/save errors stored in screen `_error`; empty option label blocked before write
Tests: load default options, edit labels, keep severity colors stable, empty label validation, submit report after option change
Deploy: App only unless schedule rules/schema change

#### `HEALTH-03` Health Report Submitted Status Update

Status: [x] Completed
Owner: App / Firestore / watcher notification path
Actor: Patient submitting daily health report
Trigger: `FP-06` daily health option tap
Entry points: `_submitDailyHealthReport()`, `StatusDerivationService.deriveTodayStatus()`, `DailyMonitorTimelineService.writeEvent()`

Steps:
1. Derive logical `dateKey` from schedule timezone and `dayStartTime`.
2. Batch merge `users/{userId}/checkins/{dateKey}` with status `SAFE`.
3. Set `statusUpdatedAt`, `checkedAt`, `reportedAt`, and `reportMode='daily_health'`.
4. Store selected `healthStatusId`, `healthStatusEmoji`, `healthStatusLabel`, and `healthStatusSeverity`.
5. Delete old multilingual status label fields to keep single-field model.
6. Batch write `auditLogs/{id}` with event `DailyHealthReported`.
7. Write daily monitor event `DAILY_HEALTH_REPORTED`.
8. Create watcher notification escalation doc for daily health report notification.
9. Refresh Home data so status card changes from prompt/PENDING to reported/SAFE.

Firestore reads: `users/{userId}/schedules/default`, existing `users/{userId}/checkins/{dateKey}`
Firestore writes: `users/{userId}/checkins/{dateKey}`, `auditLogs/{id}`, `users/{userId}/dailyMonitor/{dateKey}/events/dailyHealthReported`, `users/{userId}/reminderEscalations/daily_health_report_{dateKey}`
External services: Firestore batch, watcher reminder notification sync
Error handling: double-submit guard; watcher notification failure is logged but report remains saved
Tests: submit while PENDING, submit after MISSED, verify status SAFE, verify healthStatus fields, verify daily monitor/audit/watcher notification docs
Deploy: App only unless watcher notification trigger/rules change

#### `HEALTH-04` Missed Health Report Status Update

Status: [x] Completed
Owner: App status sync / Cloud Functions scheduler
Actor: Home refresh or scheduled missed detection
Trigger: logical day window expires without SAFE report
Entry points: `StatusDerivationService.syncTodayStatusRecord()`, backend missed detection functions

Steps:
1. Load user schedule and compute logical `dateKey` using timezone and `dayStartTime`.
2. Read `users/{userId}/checkins/{dateKey}`.
3. Preserve `SAFE` and existing `MISSED` statuses.
4. If no report exists or status is `PENDING`, compare current local time with latest schedule window end.
5. If still inside the latest window, keep or create `PENDING`.
6. If after the latest window, merge `status='MISSED'`, `statusUpdatedAt`, and `missedAt`.
7. Write daily monitor event `MISSED_STATUS_RECORDED`; if needed also backfill `DAY_STARTED_PENDING`.
8. Backend scheduler additionally creates missed-checkin incident and notification dispatch state when running Cloud Functions path.
9. Home refresh displays missed report state; Daily Monitor shows missed event.

Firestore reads: `users/{userId}/schedules/default`, `users/{userId}/checkins/{dateKey}`, backend may read users/schedules/checkins in batches
Firestore writes: `users/{userId}/checkins/{dateKey}`, `users/{userId}/dailyMonitor/{dateKey}/events/{eventId}`, backend may write `incidents/{incidentId}` and logs
External services: Cloud Scheduler/Functions for backend detection, Firestore, timezone conversion
Error handling: status sync is idempotent; stored SAFE never downgrades to MISSED; backend uses deterministic incident id to avoid duplicate incidents
Tests: before window creates/keeps PENDING, after window becomes MISSED, SAFE remains SAFE, dayStartTime before-midnight case, scheduler missed detection creates incident once
Deploy: App only for client derivation changes; deploy functions if backend missed detection changes

### Watcher Group (`WD-01` ถึง `WD-14`)

สถานะ: [x] Completed ใน Case79_03
แหล่งอ้างอิงหลัก: `doc/WatcherDashboardPage/WatcherDashboardFlow.md`, `lib/watchers/*`, `lib/main.dart`, `functions/src/index.ts`, `firestore.rules`

```mermaid
sequenceDiagram
    participant Patient as Patient App
    participant Watcher as Watcher App
    participant FS as Firestore
    participant Local as Local Alarm
    participant FN as Functions/FCM

    Patient->>FS: WD-01 read users/{uid}.subscription + bounded watchers gate
    Patient->>FS: WD-01 create watcherInvites/{code}
    Watcher->>FS: WD-02 read watcherInvites/{code}
    Watcher->>FS: WD-02 set watchers/{watcherId}/subscriptions/{patientId}
    Watcher->>FS: WD-03 stream subscriptions
    Watcher->>FS: WD-14 read/write users/{patientId}/schedules/default
    Watcher->>FS: WD-06/07/08 write patient reminder docs
    Patient->>FS: WD-11 stream watcherReminders
    Patient->>Local: WD-11 schedule local alarms
    Local->>FS: WD-13 create reminderEscalations/{id}
    FS->>FN: onReminderEscalationCreated
    FN->>Watcher: FCM/email escalation notification
```

#### `WD-01` Watcher Invite Create

Status: [x] Completed
Owner: App / Firestore
Actor: Patient หรือ user ที่ต้องการให้ watcher ดูแล
Trigger: เปิด `WatcherInviteScreen` แล้วกดสร้าง invite code
Entry points: `WatcherInviteScreen._createInvite()`, `WatcherInviteService.createInviteCode(userId)`

Steps:
1. รับ `userId` ของ patient/current user จาก auth session.
2. Marketing 7: อ่าน `users/{uid}.subscription` แบบ one-shot เพื่อหา effective tier.
3. Marketing 7: อ่าน `users/{uid}/watchers` แบบจำกัด `limit + 1` เพื่อนับจำนวน watcher ปัจจุบัน.
4. ถ้า Free มี watcher ครบ limit แล้ว ให้แสดง HuayJai Plus placeholder และไม่สร้าง invite code.
5. ถ้ายังไม่เกิน entitlement limit ให้สุ่ม code จาก charset `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`.
6. ตรวจ `watcherInvites/{code}` ว่าซ้ำหรือไม่.
7. ถ้าซ้ำให้สุ่มใหม่ สูงสุด 5 ครั้ง.
8. ถ้าไม่ซ้ำให้สร้าง `watcherInvites/{code}` พร้อม `status='PENDING'`.
9. แสดง code ให้ patient ส่งต่อให้ watcher.
10. ถ้าสุ่มครบ 5 ครั้งแล้วยังซ้ำ ให้ throw error เพื่อให้ UI แสดง retry.

Firestore reads: Marketing 7 `users/{uid}` 1 doc และ `users/{uid}/watchers` bounded `limit + 1` ตอนกดสร้าง invite; `watcherInvites/{code}`
Firestore writes: `watcherInvites/{code}` fields `code`, `userId`, `status`, `createdAt`
External services: Firestore
Error handling: entitlement limit แสดง Plus placeholder โดยไม่เรียก store payment; collision retry 5 ครั้ง; Firestore failure แสดง error ในหน้า invite
Tests: create code success, collision retry, collision ครบ 5 ครั้ง, unauthenticated user blocked by caller flow, Marketing 7 watcher gate trigger at Free limit
Deploy: App only; deploy `firestore.rules` ถ้าเปลี่ยน permission/path ของ `watcherInvites`

#### `WD-02` Watcher Accept Invite

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher
Trigger: watcher กรอก invite code แล้วกดยืนยัน
Entry points: `WatcherInviteService.acceptInviteCode(watcherId, code)`

Steps:
1. Normalize code เป็น uppercase และ reject ค่าว่าง.
2. อ่าน `watcherInvites/{code}`.
3. Reject ถ้า doc ไม่มีอยู่, `status` ไม่ใช่ `PENDING`, หรือไม่มี `userId`.
4. Reject self-watch เมื่อ `watcherId == userId`.
5. เปิด Firestore batch.
6. Merge `watchers/{watcherId}` เพื่ออัปเดต `updatedAt`.
7. Set `watchers/{watcherId}/subscriptions/{userId}` เป็น `ACTIVE`, `readOnly=true`, `acceptedAt`, และ `inviteCode`.
8. Merge `watcherInvites/{code}` เป็น `ACCEPTED`, `acceptedBy`, `acceptedAt`.
9. Dashboard listener ได้ subscription ใหม่ทันที.

Firestore reads: `watcherInvites/{code}`
Firestore writes: `watchers/{watcherId}`, `watchers/{watcherId}/subscriptions/{userId}`, `watcherInvites/{code}`
External services: Firestore batch
Error handling: invalid/used code แสดงข้อความไม่สร้าง subscription; self-watch ถูก block ก่อน write
Tests: accept valid code, invalid code, used code, self-watch, duplicate accept idempotency, subscription appears in dashboard
Deploy: App only; deploy `firestore.rules` ถ้าเปลี่ยน invite/subscription write policy

#### `WD-03` Watcher Dashboard Init

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher ที่มี subscription อย่างน้อย 1 รายการ
Trigger: เปิด Settings section ของ watcher dashboard
Entry points: `WatcherDashboardScreen.build()`, `WatcherInviteService.watchSubscriptions(watcherId)`

Steps:
1. Stream `watchers/{watcherId}/subscriptions`.
2. แสดง loading ระหว่างรอ snapshot แรก.
3. ถ้าไม่มี subscription ให้แสดง empty state/ซ่อน entry point ตาม context.
4. ถ้ามี subscription ให้แสดง header count และปุ่มจัดการ reminder ทั้งหมด.
5. Render card ต่อ patient ผ่าน `WD-04`.
6. ทุก snapshot update จะ rebuild list แบบ realtime.

Firestore reads: `watchers/{watcherId}/subscriptions/*`
Firestore writes: none
External services: Firestore realtime stream
Error handling: stream error แสดง error state; empty list ไม่ crash
Tests: no subscriptions, one subscription, multiple subscriptions, subscription removed while screen open
Deploy: App only; rules deploy เฉพาะเมื่อเปลี่ยน read policy

#### `WD-04` Watcher Status Card

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher viewing patient status
Trigger: `WD-03` renders each watched user card
Entry points: `_WatchedUserStatusCard`, `StatusDerivationService.deriveTodayStatus(userId)`

Steps:
1. Load patient profile once from `users/{patientId}`.
2. Resolve display name/photo so UI ไม่โชว์ masked UID เป็นหลัก.
3. Derive today status from schedule/checkin data.
4. Stream recent `users/{patientId}/checkins` ordered latest first, limit 30.
5. Render status badge, latest report, and short history.
6. ปุ่ม `แดชบอร์ดการรายงานตัว` เปิด `HealthCheckReportScreen(userId: patientId, watcherView: true)` เพื่ออ่าน `HEALTH-05`.
7. ปุ่ม `กำหนดเวลารายงานสุขภาพ` เปิด `ScheduleConfigurationScreen(userId: patientId, preserveExistingTimezone: true)` ตาม `WD-14`.
8. ถ้า `settings.healthMedicationReminderEnabled` เปิดอยู่ ปุ่ม `แดชบอร์ดกิจกรรม` เปิด `MedicationAdherenceReportScreen(userId: patientId, watcherView: true)` เพื่ออ่าน `HM-05`.
9. ปุ่มจัดการ reminder เปิด `WatcherReminderManagementScreen(watcherId, initialPatientId: patientId)`.

Firestore reads: `users/{patientId}`, `users/{patientId}/schedules/default`, `users/{patientId}/checkins/*`, `users/{patientId}/reminderAcks/*` when opening Activity Dashboard
Firestore writes: none from card; status write belongs to `HEALTH-03`/`HEALTH-04`
External services: Firestore
Error handling: missing profile falls back to patient id; missing checkins shows empty history
Tests: profile found, profile missing, SAFE/PENDING/MISSED display, 30-history limit, navigation to health report, navigation to Activity Dashboard, navigation to reminder management
Deploy: App only; rules deploy if watcher read access changes

#### `WD-05` Watcher Reminder Management Init

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher
Trigger: watcher opens manage reminders
Entry points: `WatcherReminderManagementScreen`, `_patientsStream()`, `_ReminderListSection`

Steps:
1. Stream active subscriptions from `watchers/{watcherId}/subscriptions`.
2. Build patient picker from subscription user ids.
3. If `initialPatientId` exists, select it; otherwise select first patient after first frame.
4. For selected patient, stream `users/{patientId}/sharedReminders`.
5. Stream `users/{patientId}/watcherReminders` ordered by `createdAt` desc.
6. Merge shared/patient-created reminders and watcher-created reminders into `_currentReminders`.
7. Use merged list for display and overlap validation.

Firestore reads: `watchers/{watcherId}/subscriptions/*`, `users/{patientId}/sharedReminders/*`, `users/{patientId}/watcherReminders/*`
Firestore writes: none
External services: Firestore realtime streams
Error handling: no patients shows empty state; missing selected patient reselects first available
Tests: initial patient selection, subscription list update, both reminder sources merge, no subscription empty state
Deploy: App only; rules deploy if reminder read policy changes

#### `WD-06` Watcher Create Reminder for Patient

Status: [x] Completed
Owner: App / Firestore / Patient local sync
Actor: Watcher
Trigger: FAB in watcher reminder management
Entry points: `_WatcherReminderFormDialog`, `WatcherManagedReminderSyncService.create(...)`

Steps:
1. Open form with title, note, time, days, escalation window, and notify-watchers flag.
2. Validate title is non-empty.
3. Validate at least one day or accepted repeat rule.
4. Validate `escalationWindowSeconds >= 10`.
5. Check overlap against `_currentReminders`.
6. Add doc under `users/{patientId}/watcherReminders`.
7. Patient device `WD-11` sees snapshot and schedules local alarm.
8. Cloud Function `CF-REMINDER-TRIGGER` also schedules server-side FCM task.

Firestore reads: current merged reminders from `WD-05`
Firestore writes: `users/{patientId}/watcherReminders/{autoId}`
External services: Firestore, local alarm sync on patient, Cloud Functions trigger if deployed
Error handling: validation blocks write; Firestore write error shown in dialog/screen
Tests: create enabled reminder, overlap blocked, escalation window below 10 blocked, patient device schedules alarm, function trigger creates schedule meta
Deploy: App only for UI/service changes; deploy functions if server scheduling behavior changes; rules deploy if write policy changes

#### `WD-07` Watcher Edit Watcher-created Reminder

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher who manages a reminder
Trigger: tap edit on watcher-created reminder
Entry points: `WatcherManagedReminderSyncService.upsert(...)`

Steps:
1. Confirm reminder source is `watcher`.
2. Open form prefilled from existing `watcherReminders/{reminderId}`.
3. Run same validation as `WD-06`.
4. Upsert `users/{patientId}/watcherReminders/{reminderId}` with updated fields.
5. Set `managedByWatcherId` and `updatedAt`.
6. Patient device reschedules/cancels local alarms based on changed fields.
7. Server reminder trigger refreshes nonce/task for the new schedule.

Firestore reads: `users/{patientId}/watcherReminders/{reminderId}` via list stream
Firestore writes: `users/{patientId}/watcherReminders/{reminderId}`
External services: Firestore, patient local alarm sync, Cloud Tasks scheduling trigger
Error handling: validation blocks write; deleted doc during edit becomes write/upsert path and should be reviewed in UI tests
Tests: edit title/time/days, disable via edit, overlap with another reminder blocked, task nonce changes after update
Deploy: App only unless rules/functions scheduling change

#### `WD-08` Watcher Edit Patient-created Reminder

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher editing a shared patient reminder
Trigger: tap edit on patient-created/shared reminder
Entry points: shared reminder update path in `WatcherReminderManagementScreen`

Steps:
1. Confirm reminder source is `patient`.
2. Open form prefilled from `users/{patientId}/sharedReminders/{reminderId}`.
3. Run same validation as `WD-06`.
4. Update `users/{patientId}/sharedReminders/{reminderId}` with edited fields.
5. Upsert `users/{patientId}/watcherReminders/{reminderId}` as watcher-managed mirror for patient device scheduling.
6. Preserve source metadata so UI still knows original reminder came from patient.
7. Patient device sync uses watcher mirror for alarm behavior.

Firestore reads: `users/{patientId}/sharedReminders/{reminderId}` via list stream
Firestore writes: `users/{patientId}/sharedReminders/{reminderId}`, `users/{patientId}/watcherReminders/{reminderId}`
External services: Firestore, patient local alarm sync, functions reminder trigger
Error handling: if shared update succeeds but mirror update fails, UI must surface error and retry because local sync may diverge
Tests: edit shared reminder, mirror created/updated, patient alarm follows mirror, permissions for watcher editing shared reminder
Deploy: App only unless rules/functions scheduling change

#### `WD-09` Watcher Delete Reminder

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher
Trigger: tap delete reminder and confirm
Entry points: delete handlers in watcher reminder management

Steps:
1. Determine reminder source.
2. If source is watcher-created, delete `users/{patientId}/watcherReminders/{reminderId}`.
3. If source is patient-created, delete `users/{patientId}/sharedReminders/{reminderId}`.
4. For patient-created reminder, also attempt delete mirror `users/{patientId}/watcherReminders/{reminderId}`.
5. Patient device `WD-11` cancels removed local alarm and removes local prefs entry.
6. Server trigger clears `users/{patientId}/reminderSchedule/{collection}_{reminderId}`.

Firestore reads: reminder source from list stream
Firestore writes: delete `users/{patientId}/watcherReminders/{reminderId}`, optionally delete `users/{patientId}/sharedReminders/{reminderId}`
External services: Firestore, patient local alarm sync, functions trigger
Error handling: mirror delete is best-effort/no-op if absent; primary delete failure blocks success message
Tests: delete watcher reminder, delete shared reminder and mirror, stale local alarm cancelled, server meta removed
Deploy: App only unless rules/functions scheduling change

#### `WD-10` Watcher Toggle Reminder Enable/Disable

Status: [x] Completed
Owner: App / Firestore
Actor: Watcher
Trigger: toggle enabled switch on reminder row
Entry points: toggle handlers in watcher reminder management

Steps:
1. Determine reminder source.
2. If source is watcher-created, update `users/{patientId}/watcherReminders/{reminderId}`.
3. If source is patient-created, update `users/{patientId}/sharedReminders/{reminderId}`.
4. Write `enabled` and `updatedAt`.
5. Patient device sync schedules enabled reminder or cancels disabled reminder.
6. Server trigger creates/refreshes schedule meta when enabled, deletes meta when disabled.

Firestore reads: reminder source from list stream
Firestore writes: `users/{patientId}/watcherReminders/{reminderId}` or `users/{patientId}/sharedReminders/{reminderId}`
External services: Firestore, local alarm sync, functions trigger
Error handling: write failure should roll UI switch back or show error; disabled reminders must not fire locally/server-side
Tests: toggle off cancels alarm/meta, toggle on schedules alarm/meta, patient-created toggle path, permission denied path
Deploy: App only unless rules/functions scheduling change

#### `WD-11` Patient Device Sync Watcher-managed Reminders

Status: [x] Completed
Owner: App / Local notification
Actor: Patient device after login or patient tapping Settings manual sync
Trigger: Firestore snapshot of watcher-managed reminders changes, or Settings -> sync caregiver reminders
Entry points: `WatcherManagedReminderSyncService.startForPatient(patientId)`, `_onSnapshot(snapshot)`, `syncNowForPatient(patientId, notifier)`

Steps:
1. Start service after active patient auth state is resolved.
2. Listen to `users/{patientId}/watcherReminders`; manual sync instead reads `users/{patientId}/watcherReminders.limit(64)` once after checking user settings.
3. Parse docs into local `HealthReminder` models.
4. Load previous synced ids from `SharedPreferences` key `health_reminders_watcher_v1`.
5. Cancel alarms for reminders removed from Firestore.
6. Cancel old alarms before rescheduling changed reminders.
7. Persist current watcher reminders locally.
8. Schedule enabled reminder alarms.
9. Schedule escalation alarms when `escalationWindowSeconds >= 10`.

Firestore reads: realtime stream reads `users/{patientId}/watcherReminders/*` while enabled; manual sync reads `users/{patientId}` settings plus bounded `users/{patientId}/watcherReminders.limit(64)` per tap
Firestore writes: none in sync step; escalation alarm later writes via `WD-13`
External services: `SharedPreferences`, `AndroidAlarmManager`, `flutter_local_notifications`, iOS local notification APIs
Error handling: parse invalid docs defensively; local alarm scheduling errors logged but stream remains active
Tests: add/update/delete reminder sync, disabled reminder not scheduled, app restart reloads prefs, manual sync success/empty/feature-off/error feedback, Android/iOS local notification behavior
Deploy: App only

#### `WD-12` Watcher Listener Service Init

Status: [x] Completed
Owner: App / Firestore stream
Actor: Watcher device after login
Trigger: `AuthGate` starts watcher services
Entry points: `WatcherReminderListenerService.startForWatcher(watcherId)`

Steps:
1. Stop previous listener if any.
2. Store `_startTime` to ignore old escalation docs.
3. Initialize local notification presenter.
4. Listen `watchers/{watcherId}/subscriptions`.
5. For added/active subscription, start watching patient reminders/escalations.
6. For removed subscription, cancel patient-specific streams.
7. Reminder stream tracks known reminder ids and cancels stale local watcher alarms if needed.
8. Escalation stream delegates new docs to `WD-13`.
9. Logout stops Firestore streams; local alarms are preserved unless sign-out reset explicitly clears them.

Firestore reads: `watchers/{watcherId}/subscriptions/*`, `users/{patientId}/watcherReminders/*`, `users/{patientId}/reminderEscalations/*`
Firestore writes: none
External services: Firestore realtime streams, local notification presenter
Error handling: stream errors logged; service can be restarted on next auth/session start
Tests: start/stop on login/logout, added subscription starts patient listener, removed subscription cancels listener, old escalation ignored
Deploy: App only; rules deploy if watcher read access changes

#### `WD-13` Escalation Notification to Watcher

Status: [x] Completed
Owner: App / Functions / FCM / Email
Actor: Patient local alarm, server Cloud Task, watcher device
Trigger: reminder not acknowledged before escalation window
Entry points: `WatcherReminderSyncService.writeEscalation`, `WatcherReminderListenerService._onEscalationSnapshot`, `onReminderEscalationCreated`

Steps:
1. Patient local alarm or server `escalateToWatchers` checks whether ack exists.
2. If not acknowledged, create `users/{patientId}/reminderEscalations/{reminderId}_{dateKey}_{hhmm}` with create-if-not-exists semantics.
3. Watcher app listener receives added doc.
4. Listener skips docs older than service `_startTime`.
5. Listener shows immediate local notification when app is open only if the watcher's own `notificationMethods` still includes `fcm`.
6. Firestore trigger `onReminderEscalationCreated` loads patient display name and watcher ids.
7. Function collects watcher FCM tokens/emails respecting `notificationMethods`.
8. Function sends FCM notification with data payload and optional email fallback.
9. Foreground app skips duplicated FCM `onMessage` for `reminderEscalation` because Firestore listener already showed it, and foreground local presentation must also respect the current user's `notificationMethods.fcm` preference.

Firestore reads: `users/{patientId}/reminderAcks/{ackId}`, `watchers/*/subscriptions` via watcher collection query/helper, `users/{watcherId}`, `users/{patientId}`
Firestore writes: `users/{patientId}/reminderEscalations/{escalationId}`
External services: Local notifications, FCM, SMTP email, Cloud Functions trigger
Error handling: create-if-not-exists prevents duplicate escalation; missing watcher token/email logs and skips per watcher
Tests: escalation created once from local+server race, watcher foreground notification, killed app FCM notification, email fallback, notificationMethods respected by both backend send path and watcher/local foreground path
Deploy: App only for listener/local changes; deploy functions for FCM/email trigger changes; rules deploy if escalation path access changes

#### `WD-14` Watcher Set Patient Schedule

Status: [x] Completed
Owner: App / Firestore Rules
Actor: Watcher with an active subscription to a patient
Trigger: Watcher taps `กำหนดเวลารายงานสุขภาพ` in `_WatchedUserStatusCard`
Entry points: `WatcherDashboardScreen` → `ScheduleConfigurationScreen(userId: patientId, preserveExistingTimezone: true)`

Steps:
1. `WD-03` streams watcher subscriptions and renders each patient card through `WD-04`.
2. If the patient has `settings.dailyHealthReportEnabled != false`, show the schedule command in the patient card.
3. Tapping the command opens `ScheduleConfigurationScreen` with the watched patient id.
4. The screen reads `users/{patientId}/schedules/default` and pre-fills report time, report window, day-start time, and timezone.
5. In watcher mode, keep the patient's existing schedule timezone when present, so a watcher in another timezone does not overwrite it accidentally.
6. Saving writes the same schedule payload used by patient self-service: `times`, `windowMinutes`, `timezone`, `dayStartTime`, and `updatedAt`.
7. Firestore rules allow the write only when `isWatcherOf(patientId)` is true.
8. Patient Home/status refresh and scheduler/function flows use the updated schedule on their next read.

Firestore reads: `watchers/{watcherId}/subscriptions/*`, `users/{patientId}`, `users/{patientId}/schedules/default`
Firestore writes: `users/{patientId}/schedules/default`
External services: Firestore
Error handling: schedule screen shows validation/write errors; permission denied means missing/removed watcher subscription or stale rules deployment
Tests: watcher sees schedule command, opens selected patient schedule, saves schedule as watcher, non-watcher denied by rules, existing patient timezone preserved when watcher edits
Deploy: App + deploy `firestore.rules`; no functions deploy

### Firebase Functions Group (`CF-*`)

สถานะ: [x] Completed ใน Case79_03
แหล่งอ้างอิงหลัก: `functions/src/index.ts`, `firestore.rules`, `docs/reference/FIRESTORE_SCHEMA.md`

Common safeguards:
1. Callable functions require `request.auth.uid` when user/admin context is needed.
2. Admin functions call `ensureAdmin(callerUid)`.
3. Callable/HTTP paths use `enforceCallableGuard()` or `enforceHttpGuard()` to rate-limit and validate payload/method/internal token.
4. Scheduled/manual runners use `runWithDependencyGuard()` and `withExecutionLock()` to avoid duplicate concurrent execution.
5. Scheduler exports use `allowScheduledInvocation()` so production/manual toggles can disable unsafe runs.

Common Firestore guard paths: `functionUsageGuards`, `functionExecutionLocks`
Common deploy: any change in `functions/src/index.ts` behavior requires `firebase deploy --only functions:<functionName>` for the changed exports; no `firestore.rules` deploy unless Firestore paths/permissions also change.

#### `CF-HEALTH` Health Check HTTP Endpoint

Status: [x] Completed
Owner: Functions / Operations
Trigger: HTTP health probe
Entry points: `health`

Steps:
1. Receive HTTP request in `asia-southeast1`.
2. Apply HTTP guard if configured for method/rate/security.
3. Return health payload without touching business data.

Firestore reads: none for business data; guard may read `functionUsageGuards`
Firestore writes: none for business data; guard may write `functionUsageGuards`
External services: Firebase Functions HTTP
Error handling: guard failure returns security/error response
Tests: valid health request, blocked method/token if guard is enabled
Deploy: deploy function only if endpoint behavior changes

#### `CF-REMIND` / `CF-REMIND-NOW` Patient Reminder Runner

Status: [x] Completed
Owner: Functions / Scheduler / Notification
Trigger: `dailyHealthSchedulerPipeline` every 15 minutes for automatic runs, or internal manual HTTP POST for phase-level testing
Entry points: `dailyHealthSchedulerPipeline`, `remindPatientToCheckinNow`, `runCheckinReminder()`

Steps:
1. Automatic path runs inside `dailyHealthSchedulerPipeline` after `allowScheduledInvocation("dailyHealthSchedulerPipeline")`; manual path validates internal token.
2. Dependency guard checks Firestore availability.
3. Execution lock prevents overlapping runs.
4. Query `users` by `scheduler.nextCheckinReminderAt <= now` and merge a bounded legacy bootstrap slice; load schedule/checkin only for those candidates.
5. Skip users already reminded for the same date/window.
6. Respect `notificationMethods` before sending FCM/email.
7. Send patient reminder notification.
8. Write dedupe/log docs so the same reminder is not sent repeatedly.

Firestore reads: `users` candidate query by `scheduler.nextCheckinReminderAt`, bounded legacy bootstrap slice, `users/{uid}/schedules/default`, `users/{uid}/checkins/{dateKey}`, `users/{uid}/checkinReminders/{dateKey}`
Firestore writes: `users/{uid}.scheduler.nextCheckinReminderAt`, `users/{uid}.scheduler.nextMissedCheckAt`, `users/{uid}/checkinReminders/{dateKey}`, daily monitor/audit/dispatch log docs as implemented
External services: Cloud Scheduler, FCM, SMTP email
Error handling: dependency error returns 503 on manual runner; execution lock prevents duplicate run; missing token/email skips channel
Tests: due window reminder, duplicate run dedupe, notificationMethods fcm/email, manual internal-token guard
Deploy: deploy `dailyHealthSchedulerPipeline`, `remindPatientToCheckinNow`, and `onUserScheduleWrite` when scheduler index logic changes; delete or disable the old scheduled `remindPatientToCheckin` job after Cost001_06 deploy

#### `CF-MISSED` / `CF-MISSED-NOW` Missed Health Report Detection

Status: [x] Completed
Owner: Functions / Scheduler / Firestore
Trigger: `dailyHealthSchedulerPipeline` every 15 minutes for automatic runs, or internal manual HTTP POST for phase-level testing
Entry points: `dailyHealthSchedulerPipeline`, `detectMissedCheckinsNow`, `runMissedCheckDetection()`

Steps:
1. Automatic path runs inside `dailyHealthSchedulerPipeline`; manual path validates internal token.
2. Run dependency guard and execution lock.
3. Query `users` by `scheduler.nextMissedCheckAt <= now` and merge a bounded legacy bootstrap slice before reading per-user schedule/checkin state.
4. Read `checkins/{dateKey}` for each candidate.
5. Preserve existing `SAFE` or already `MISSED` state.
6. Mark missing report as `MISSED` where needed.
7. Create deterministic missed incident/monitoring event so reruns are idempotent.
8. Return `{ok:true,event:"CheckInMissedDetected"}` for manual runner.

Firestore reads: `users` candidate query by `scheduler.nextMissedCheckAt`, bounded legacy bootstrap slice, `users/{uid}/schedules/default`, `users/{uid}/checkins/{dateKey}`, existing `incidents/{incidentId}`
Firestore writes: `users/{uid}.scheduler.nextCheckinReminderAt`, `users/{uid}.scheduler.nextMissedCheckAt`, `users/{uid}/checkins/{dateKey}`, `incidents/{incidentId}`, daily monitor/audit logs
External services: Cloud Scheduler, Functions HTTP
Error handling: idempotent deterministic ids; dependency error returns 503 on manual runner
Tests: before window no miss, after window miss once, SAFE not overwritten, manual token guard
Deploy: deploy `dailyHealthSchedulerPipeline`, `detectMissedCheckinsNow`, and `onUserScheduleWrite` when scheduler index logic changes; delete or disable the old scheduled `detectMissedCheckins` job after Cost001_06 deploy

#### `CF-DISPATCH` / `CF-DISPATCH-NOW` Incident Notification Dispatch

Status: [x] Completed
Owner: Functions / Notification
Trigger: `dailyHealthSchedulerPipeline` every 15 minutes for automatic runs, or internal manual HTTP POST for phase-level testing
Entry points: `dailyHealthSchedulerPipeline`, `dispatchIncidentNotificationsNow`, `runNotificationDispatch()`

Steps:
1. Automatic path runs inside `dailyHealthSchedulerPipeline`; manual path validates internal token; dependency/lock guards protect both paths.
2. Query open/pending incident notifications.
3. Resolve patient, watchers, emergency contacts, and notification preferences.
4. Collect FCM tokens and emails for patient/watcher only when their `notificationMethods` allow the channel; emergency contacts still use their own contact-method fields.
5. Send each channel once per incident/recipient when possible.
6. Record dispatch result/failure state.
7. Manual runner returns `{ok:true,eventName:"NotificationDispatched"}`.

Firestore reads: `incidents/*`, `users/{uid}`, `watchers/{watcherId}/subscriptions/*`, emergency contact docs, token fields/subcollections
Firestore writes: incident dispatch/log fields, audit/daily monitor notification events
External services: FCM, LINE Messaging/Profile APIs, SMTP email
Error handling: per-channel failures logged without aborting whole run where possible; dependency error returns 503
Tests: fcm-only, email-only, line-only, mixed methods, no token skip, duplicate dispatch dedupe, patient/watcher `notificationMethods` respected for incident FCM/email
Deploy: deploy `dailyHealthSchedulerPipeline` and `dispatchIncidentNotificationsNow` if notification logic changes; delete or disable the old scheduled `dispatchIncidentNotifications` job after Cost001_06 deploy; configure LINE/SMTP secrets if changed

Case91_01 release note:
- version 1 ปิด recipient class `CONTACT` ด้วย env `HUAYJAI_EMERGENCY_CONTACTS_FEATURE=OFF`
- scheduled/manual dispatch ยังทำงานสำหรับ `OWNER` และ `WATCHER` ตามปกติ
- ข้อมูล `users/{uid}/emergencyContacts/*` เก่ายังไม่ถูกลบทิ้ง เพื่อให้เปิด feature กลับได้ในอนาคต

#### `CF-MONITORING` / `CF-MONITORING-NOW` Daily Monitoring Task Generation

Status: [x] Completed
Owner: Functions / Monitoring
Trigger: Cloud Scheduler every 10 minutes or internal manual HTTP POST
Entry points: `generateDailyMonitoringTasks`, `generateDailyMonitoringTasksNow`, `runMonitoringTaskGeneration()`

Case89_01 (version 1 release state):
- default cloud flag = `HUAYJAI_DAILY_MONITOR_FEATURE=OFF`
- scheduled invocation must skip immediately when feature is off
- manual runner must reject with `failed-precondition` when feature is off
- production rollout should delete scheduled functions `generateDailyMonitoringTasks` and `generateCompensationEligibility` from cloud to stop background invocations completely

Steps:
1. Validate scheduled/manual invocation.
2. Run dependency guard and execution lock.
3. Scan eligible users and logical dates.
4. Determine whether monitoring task already exists.
5. Create or update daily monitoring task records.
6. Return generation counts in manual runner payload.

Firestore reads: `users/*`, user schedules/checkins, existing `monitoringTasks/*`
Firestore writes: `monitoringTasks/{taskId}`, optional audit/generation logs
External services: Cloud Scheduler, Functions HTTP
Error handling: lock prevents duplicate generation; manual runner returns dependency payload on 503
Tests: when disabled, scheduler skip log appears and no new `monitoringTasks` are written; when enabled, creates task once, no duplicate on rerun, manual runner output counts
Deploy: deploy monitoring functions if generation rules change; delete related scheduled functions from cloud when disabling the feature in production

#### `CF-COMPENSATION` / `CF-COMPENSATION-NOW` Compensation Eligibility Generation

Status: [x] Completed
Owner: Functions / Monitoring compensation
Trigger: Cloud Scheduler every 10 minutes or internal manual HTTP POST
Entry points: `generateCompensationEligibility`, `generateCompensationEligibilityNow`, `runCompensationEligibilityGeneration()`

Case89_01 (version 1 release state):
- default cloud flag = `HUAYJAI_DAILY_MONITOR_FEATURE=OFF`
- scheduled invocation must skip immediately when feature is off
- manual runner must reject with `failed-precondition` when feature is off

Steps:
1. Validate scheduled/manual invocation.
2. Run dependency guard and execution lock.
3. Read completed/eligible monitoring tasks.
4. Apply compensation eligibility rules.
5. Create/update compensation records idempotently.
6. Return generation result in manual runner.

Firestore reads: `monitoringTasks/*`, `compensationRecords/*`, related user/task data
Firestore writes: `compensationRecords/{recordId}`, optional audit logs
External services: Cloud Scheduler, Functions HTTP
Error handling: idempotent records and execution lock prevent duplicates
Tests: when disabled, no `compensationRecords` are generated; when enabled, eligible task creates record, ineligible task skipped, rerun idempotent
Deploy: deploy compensation functions if eligibility rules change; delete related scheduled functions from cloud when disabling the feature in production

#### `CF-ACK` Acknowledge Incident Callable

Status: [x] Completed
Owner: Functions / Incident workflow
Actor: authenticated user/admin/watcher depending on incident policy
Trigger: app calls acknowledge incident
Entry points: `acknowledgeIncident`

Steps:
1. Require authenticated caller.
2. Apply callable guard.
3. Validate incident id/payload.
4. Read incident document and permission context.
5. Write acknowledgement fields such as status, acknowledged by, and timestamp.
6. Append audit/log event.
7. Return success payload.

Firestore reads: `incidents/{incidentId}`, `users/{callerUid}` if role/permission required
Firestore writes: `incidents/{incidentId}`, `auditLogs/{id}` or incident log subdocs
External services: Firebase callable functions
Error handling: unauthenticated, permission-denied, not-found, invalid-argument
Tests: valid ack, wrong user denied, missing incident, duplicate ack idempotency
Deploy: deploy `acknowledgeIncident` if callable behavior changes

#### `CF-CLEAR-USER` / `CF-CLEAR-SYSTEM` Clear Data Callables

Status: [x] Completed
Owner: Functions / Admin operations
Actor: Admin
Trigger: admin clear all data command
Entry points: `clearAllUserData`, `clearAllSystemData`, `executeClearAllSystemData()`

Steps:
1. Require authenticated caller.
2. Apply callable guard with low limit.
3. Call `ensureAdmin(callerUid)`.
4. Load all user docs and Auth users.
5. Build retained admin identities from admin user docs/Auth records.
6. Ensure caller is included in retained admins.
7. Delete non-admin Firebase Auth users.
8. Recursively delete reset root collections.
9. Delete non-admin `users/{uid}` docs and clear admin subcollections.
10. Rebuild retained admin user docs, default schedule, username/email/phone indexes.
11. Re-clear ephemeral root collections.
12. Verify no residual non-admin user docs and no residual monitoring tasks.
13. Return counts for deleted users/auth users/retained admins/residuals.

Firestore reads: `users/*`, root collections in reset list, Auth user records
Firestore writes/deletes: `users/*`, `incidents`, `monitoringTasks`, `compensationRecords`, `authorityNotifications`, `watcherInvites`, `watchers`, `auditLogs`, `usernames`, `contactEmailHashes`, `phoneHashes`, `emailOtpSessions`, guard/lock collections
External services: Firebase Auth Admin SDK, Firestore recursiveDelete
Error handling: caller admin profile missing -> failed-precondition; residual data -> aborted; callable guard -> resource-exhausted
Tests: admin retained, non-admin auth deleted, root collections cleared, residual verification, legacy `clearAllUserData` still maps to system reset
Deploy: deploy `clearAllSystemData` and `clearAllUserData` if reset behavior changes

#### `CF-EMAIL-OTP-SEND` / `CF-EMAIL-OTP-VERIFY` Email OTP

Status: [x] Completed
Owner: Functions / Registration
Actor: registering user
Trigger: send/verify contact email OTP
Entry points: `sendEmailVerificationCode`, `verifyEmailVerificationCode`

Steps:
1. Send callable validates email and rate/payload guard.
2. Generate OTP/session with expiry and attempt limits.
3. Write `emailOtpSessions/{sessionId}`.
4. Send code to contact email.
5. Verify callable validates session id/code.
6. Reject expired/consumed/too many attempts sessions.
7. Mark session verified/consumed or increment attempts.
8. Return verification result for registration flow.

Firestore reads: `emailOtpSessions/{sessionId}`, rate/guard docs, possible email hash/index checks
Firestore writes: `emailOtpSessions/{sessionId}`, guard docs
External services: SMTP email, callable functions
Error handling: invalid email/code, expired session, attempts exceeded, email send failure
Tests: send success, verify success, wrong code increments attempts, expired session, resend/rate limit
Deploy: deploy OTP functions if behavior or SMTP secret usage changes

#### `CF-REGISTER-COMPLETE` Complete Username/Password Registration

Status: [x] Completed
Owner: Functions / Auth / Firestore
Actor: authenticated temporary/new registration user
Trigger: app submits completed username/password registration payload
Entry points: `completeUsernamePasswordRegistration`

Steps:
1. Require authenticated caller.
2. Apply callable guard and payload validation.
3. Validate username/password/profile/contact fields.
4. Check unique `usernames/{usernameLower}`.
5. Check contact email/phone hash uniqueness when provided; stale username/email/phone index docs whose `uid` no longer has `users/{uid}` are treated as reusable.
6. Create/update Firebase Auth login email/password state as needed.
7. Transactionally write user profile and index docs.
8. Write default schedule/settings.
9. Write audit log.
10. Return completion payload to app.

Firestore reads: `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, existing `users/{uid}`
Firestore writes: `users/{uid}`, `users/{uid}/schedules/default`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, `auditLogs/{id}`
External services: Firebase Auth Admin SDK, callable functions
Error handling: already-exists, invalid-argument, unauthenticated; transaction rollback on index conflict
Tests: new registration, duplicate username, duplicate contact email, optional phone, profile fields persisted
Deploy: deploy `completeUsernamePasswordRegistration` if registration behavior changes; Case217_01 requires deploy for stale index reuse; rules deploy only if client paths change

Case90_01 release note:
- `HUAYJAI_ACCOUNT_PHONE_FEATURE=OFF` เป็นค่าเริ่มต้นของ Cloud Functions ใน version 1
- เมื่อปิด feature callable นี้จะ ignore `phoneNumber` จาก client และไม่สร้าง `phoneHashes/{hash}` ใหม่จาก flow สมัครสมาชิกปัจจุบัน
- uniqueness index/schema เดิมยังคงอยู่เพื่อรองรับการเปิด feature กลับในอนาคต

#### `CF-ADMIN-USERS` Admin User Management Callables

Status: [x] Completed
Owner: Functions / Admin UI
Actor: Admin
Trigger: admin list/create/update/delete user
Entry points: `listAdminUsers`, `createAdminUser`, `updateAdminUser`, `deleteAdminUser`

Steps:
1. Require authenticated caller.
2. Apply callable guard per operation.
3. Call `ensureAdmin(callerUid)`.
4. List: read Auth users and matching `users/{uid}` profiles, filter by search.
5. Create: validate username/password/profile, create Auth user, transactionally write `usernames/{usernameLower}`, `users/{uid}`, and audit log.
6. Update: validate target user, update Firestore profile and Auth displayName/disabled state.
7. Delete: block deleting own account, delete `users/{uid}`, owned username/contact email/phone indexes, audit log, and Auth user.
8. Return operation result.

Firestore reads: `users/{uid}`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, `auditLogs` append path
Firestore writes/deletes: `users/{uid}`, `usernames/{usernameLower}`, `contactEmailHashes/{hash}`, `phoneHashes/{hash}`, `auditLogs/{id}`
External services: Firebase Auth Admin SDK
Error handling: permission denied for non-admin, already-exists username, rollback Auth user if create transaction fails, self-delete blocked
Tests: list search, create active/inactive user, duplicate username, update status disables Auth, delete user, self-delete blocked
Deploy: deploy admin user functions if behavior changes; Case217_01 requires deploy `deleteAdminUser`, no `firestore.rules` deploy

#### `CF-PAID-VOLUNTEER` Paid Volunteer Task Confirmation

Status: [x] Completed
Owner: Functions / Monitoring operations
Actor: paid volunteer/admin
Trigger: list pending tasks, confirm task, notify authority
Entry points: `listPaidVolunteerPendingTasks`, `confirmMonitoringTask`, `notifyAuthority`

Case89_01 (version 1 release state):
- ปิดตาม Daily Monitor feature
- callable ทุกตัวต้อง reject ด้วย `failed-precondition` เมื่อ `HUAYJAI_DAILY_MONITOR_FEATURE=OFF`
- เหลือโค้ดและ schema ไว้เพื่อเปิดกลับภายหลัง แต่ไม่ควรมี monitoring workflow ใหม่ใน production v1

Steps:
1. Require authenticated caller and callable guard.
2. Validate role/permission according to task policy.
3. List pending monitoring tasks for volunteer/admin review.
4. Confirm selected task with action note/result.
5. Update task status and audit trail.
6. Optional notify authority creates/sends authority notification.

Firestore reads: `monitoringTasks/*`, related `users/{uid}`, existing authority notification state
Firestore writes: `monitoringTasks/{taskId}`, `authorityNotifications/{id}`, `auditLogs/{id}` or task logs
External services: callable functions, optional notification/email channel
Error handling: invalid task, permission denied, already confirmed handled idempotently where implemented
Tests: when disabled, each callable returns `failed-precondition`; when enabled, list pending, confirm once, duplicate confirm, notify authority, non-volunteer denied
Deploy: deploy paid-volunteer functions if workflow changes

#### `CF-LINE-SIGNIN` LINE Sign-in Callable

Status: [x] Completed
Owner: Functions / LINE Auth
Actor: user signing in with LINE
Trigger: app obtains LINE access token and calls function
Entry points: `signInWithLine`

Steps:
1. Validate callable payload contains LINE access token.
2. Verify/fetch LINE profile with LINE APIs.
3. Map LINE user id to Firebase uid such as `line_{lineUserId}`.
4. Create/update Firebase Auth user record as needed.
5. Issue Firebase custom token.
6. Return `customToken` to app.
7. App signs in with custom token and continues `SP-07`.

Firestore reads: optional existing user/profile mapping if implemented in bootstrap path
Firestore writes: none directly in callable unless profile bootstrap is added; app `SP-07` writes `users/{uid}`
External services: LINE API, Firebase Auth Admin SDK
Error handling: invalid token, missing LINE profile, custom-token generation failure
Tests: first LINE signin, repeat signin, invalid LINE token, missing channel secret/config
Deploy: deploy `signInWithLine` if callable changes; update LINE/Firebase config if channel/package changes

#### `CF-REMINDER-TRIGGER` Reminder Write Firestore Triggers

Status: [x] Completed
Owner: Functions / Cloud Tasks scheduler
Trigger: reminder doc created/updated/deleted
Entry points: `onWatcherReminderWrite`, `onSharedReminderWrite`, `scheduleNextReminderTask()`

Steps:
1. Fire when `users/{patientId}/watcherReminders/{reminderId}` or `sharedReminders/{reminderId}` changes.
2. If doc deleted, delete `users/{patientId}/reminderSchedule/{collection}_{reminderId}`.
3. Read `users/{patientId}.settings.healthMedicationReminderEnabled`; if disabled, clear schedule meta and skip task creation.
4. If reminder doc itself is disabled, clear schedule meta and skip task creation.
5. Compute next fire time in Bangkok timezone; if `scheduledDates` is present, schedule only the next selected one-time occurrence.
6. Generate task nonce.
7. Write schedule meta under `reminderSchedule`.
8. Enqueue Cloud Task `sendReminderFcm` with patient/reminder/collection/nonce payload.

Firestore reads: changed reminder doc from trigger event, `users/{patientId}.settings`
Firestore writes: `users/{patientId}/reminderSchedule/{collection}_{reminderId}`
External services: Firestore triggers, Cloud Tasks
Error handling: invalid time/day returns no task; stale tasks later self-cancel by nonce
Tests: create schedules task, update changes nonce/time, reminder disabled clears meta, feature disabled clears meta, delete clears meta, timezone next-fire edge cases
Deploy: deploy `onWatcherReminderWrite` and/or `onSharedReminderWrite` if scheduling behavior changes

#### `CF-CLOUD-TASKS` Reminder Cloud Task Workers

Status: [x] Completed
Owner: Functions / Cloud Tasks / FCM
Trigger: Cloud Tasks queue dispatch
Entry points: `sendReminderFcm`, `escalateToWatchers`

Steps:
1. `sendReminderFcm` receives patient/reminder/collection/nonce payload.
2. Read schedule meta and skip if nonce is stale.
3. Read reminder doc and patient token preferences.
4. If `settings.healthMedicationReminderEnabled=false`, clear schedule meta and skip patient email/escalation.
5. Do not send patient reminder FCM; local alarm is the single visible reminder notification and `sendReminderFcm` may send email only if enabled.
6. If watcher escalation is enabled and window is valid, enqueue `escalateToWatchers`.
7. Schedule next occurrence by refreshing schedule meta and next `sendReminderFcm` task; one-time reminders with `scheduledDates` schedule the next selected date and clear meta after the last selected date fires.
8. `escalateToWatchers` rechecks `settings.healthMedicationReminderEnabled` before reading ack state.
9. `escalateToWatchers` checks `reminderAcks/{id}_{dateKey}`.
10. If not acked, create `reminderEscalations/{id}_{dateKey}`.
11. `onReminderEscalationCreated` handles watcher FCM/email delivery but skips disabled daily/reminder feature events.

Firestore reads: `users/{patientId}/reminderSchedule/{key}`, reminder doc, `users/{patientId}`, `users/{patientId}/reminderAcks/{ackId}`
Firestore writes: `users/{patientId}/reminderSchedule/{key}`, `users/{patientId}/reminderEscalations/{escalationId}`
External services: Cloud Tasks, FCM, Firestore trigger chain
Error handling: stale nonce skip, deleted/disabled reminder skip, disabled feature skip, ack exists skip escalation, task retry max attempts configured
Tests: stale task ignored, feature disabled ignored, no patient reminder FCM sent, local dated/legacy/fingerprint notification cleanup prevents stale duplicates, duplicate reminder sources replace into one visible notification, escalation task enqueued, ack prevents escalation, next occurrence scheduled
Deploy: deploy `sendReminderFcm` and/or `escalateToWatchers` if task behavior changes

### Push Token Group (`PUSH-01` ถึง `PUSH-04`)

สถานะ: [x] Completed ใน Case79_03
แหล่งอ้างอิงหลัก: `lib/notifications/push_token_sync_service.dart`, `lib/main.dart`, iOS Push Notifications capability/entitlements/provisioning, Firebase Console APNs key, Android notification permission

Case108_01 Nick Name note:
- Android permission flow: ไม่เปลี่ยน permission prompt/token sync/channel behavior; เปลี่ยนเฉพาะข้อความ FCM/email ที่ functions/app สร้างให้ใช้ nickname-safe display copy
- iOS permission/APNS flow: ไม่เปลี่ยน entitlement/provisioning/APNS token wait; เปลี่ยนเฉพาะข้อความ notification/email ที่ downstream dispatch ใช้ nickname

```mermaid
sequenceDiagram
    participant App as Mobile App
    participant OS as Android/iOS Permission
    participant FCM as Firebase Messaging
    participant APNS as APNs
    participant FS as Firestore

    App->>OS: PUSH-01 get/request notification permission
    App->>FS: write notificationPermission
    alt iOS
        App->>APNS: wait getAPNSToken() up to 10s
        APNS-->>App: APNS token or null
    end
    App->>FCM: PUSH-02 getToken() up to 3 attempts
    FCM-->>App: FCM token or null
    App->>FS: write deviceTokens/{sha256} + user token fields
    FCM-->>App: PUSH-03 onTokenRefresh
    App->>FS: replace token and remove previous token
```

#### `PUSH-01` First-run Native Notification Permission Prompt

Status: [x] Completed
Owner: App / OS permission
Actor: signed-in user on Android/iOS
Trigger: `PushTokenSyncService.startForUser(userId)` or explicit enable action
Entry points: `_resolvePermissionStatus()`, `requestPermissionAndSyncFromUserGesture()`

Steps:
1. Read current Firebase Messaging notification settings.
2. If auto prompt is allowed and status is `denied`/`notDetermined`, check local prompt marker.
3. If marker not set, store marker in `SharedPreferences` and call native `requestPermission(alert,badge,sound)`.
4. Write `notificationPermission`, `notificationPermissionUpdatedAt`, and web origin cleanup to `users/{uid}`.
5. If permission remains `denied` or `notDetermined`, write `lastTokenSyncState='PERMISSION_REQUIRED'`.
6. Store human-readable hint in `lastTokenSyncError`.
7. Schedule retry on mobile platforms because user may enable permission later in Settings.
8. If authorized/provisional, continue to `PUSH-02`.
9. Explicit user action from Settings FCM toggle may call the same path immediately so re-enable does not depend on app restart.
10. If permission remains blocked, app offers a direct jump to system notification settings from the UI message.

Android behavior: Android notification permission can be denied; retry keeps checking and message points to Android Settings.
iOS behavior: permission can be authorized while APNS token is still unavailable; that case continues to `PUSH-02` and may become `NO_TOKEN`.
Firestore reads: none required except current user context
Firestore writes: `users/{uid}.notificationPermission`, `notificationPermissionUpdatedAt`, `notificationWebOrigin`, `lastTokenSyncState`, `lastTokenSyncAt`, `lastTokenSyncError`, `lastTokenSyncDebug`
External services: Firebase Messaging permission APIs, OS notification settings
Error handling: denied/notDetermined becomes retryable `PERMISSION_REQUIRED`; web does not auto retry permission state
Tests: Android denied, Android authorized, iOS authorized, iOS denied, marker prevents repeated native prompt spam, Case107_01 iOSNoti confirms Android flow unchanged while iOS uses paid-team APNs entitlement
Deploy: App only; iOS push capability/provisioning/APNs key must be configured in Apple Developer/Xcode/Firebase Console, not by Firestore rules

#### `PUSH-02` FCM Token Sync and Firestore Binding

Status: [x] Completed
Owner: App / Firebase Messaging / Firestore
Actor: signed-in user
Trigger: successful auth/session start or permission granted
Entry points: `_syncCurrentToken()`, `_getToken()`, `_syncTokenForActiveUser(token)`

Steps:
1. Confirm active user is still current to avoid stale-session writes.
2. Resolve permission via `PUSH-01`.
3. iOS only: call `getAPNSToken()` up to 10 attempts with 1-second wait.
4. If iOS APNS token is unavailable, write `lastTokenSyncState='NO_TOKEN'`, debug `apnsTokenReady=false`, and retry later.
5. Call `FirebaseMessaging.getToken()` up to 3 attempts.
6. If token is null/empty, write `NO_TOKEN`, failure reason, and diagnostics.
7. Hash token with SHA-256 for deterministic device token doc id.
8. In transaction, set `users/{uid}/deviceTokens/{tokenHash}`.
9. Merge user root token fields `fcmToken`, `pushToken`, `fcmTokens`, `lastTokenSyncAt`.
10. Mark sync state `SYNCED` and clear `lastTokenSyncError`.
11. Cancel retry timer and reset retry attempt.
12. Settings FCM re-enable uses the same sync path immediately after preference write so backend token binding returns without waiting for next login/bootstrap.
13. UI wording should describe “notifications on this device” rather than developer terms like FCM token.

Android behavior: no APNS wait; once permission and Google Play/Firebase are ready, `getToken()` should return token.
iOS behavior: APNS token requires Push Notifications capability, `aps-environment` entitlement, valid APNs provisioning profile, APNs key uploaded in Firebase Console, and real device/network; after Case107_01 iOSNoti the Xcode target uses `Runner.entitlements` by default, but Apple/Firebase Console setup is still required before FCM token is available.
Firestore reads: transaction reads `users/{uid}` only when removing previous token; sync transaction primarily writes
Firestore writes: `users/{uid}/deviceTokens/{tokenHash}`, `users/{uid}.fcmToken`, `pushToken`, `fcmTokens`, `lastTokenSyncAt`, `lastTokenSyncState`, `lastTokenSyncError`, `lastTokenSyncDebug`, `lastTokenSyncDebugAt`
External services: Firebase Messaging, APNs on iOS, Firestore
Error handling: stale session skip; null token becomes retryable `NO_TOKEN`; exceptions become `ERROR` and schedule retry
Tests: Android token success, iOS APNS unavailable diagnostic, iOS token success after APNS ready on physical iPhone, token hash doc created, duplicate token does not duplicate array
Deploy: App only; Apple Developer provisioning and Firebase Console APNs key setup required for iOS FCM; no functions/rules deploy unless paths change

#### `PUSH-03` FCM Token Refresh Listener

Status: [x] Completed
Owner: App / Firebase Messaging
Actor: Firebase Messaging SDK
Trigger: FCM token rotates while user session is active
Entry points: `FirebaseMessaging.onTokenRefresh.listen(...)`, `_syncTokenForActiveUser(token)`

Steps:
1. `startForUser()` registers `onTokenRefresh` listener after stopping previous session listener.
2. When SDK emits a token, validate active user and non-empty token.
3. If token equals `_latestToken`, skip write.
4. Write new hashed token doc and merge user token fields.
5. If previous token differs, remove previous token from `fcmTokens`.
6. Keep root `fcmToken`/`pushToken` pointing at latest token.

Firestore reads: `users/{uid}` when removing old token/root comparison
Firestore writes: `users/{uid}/deviceTokens/{newHash}`, delete/update old token refs via `PUSH-04` helper behavior, `users/{uid}.fcmTokens`
External services: Firebase Messaging token refresh stream
Error handling: stale session skip; write error bubbles to logs/retry through caller paths
Tests: token refresh updates doc, unchanged token skipped, previous token removed, sign-out cancels listener
Deploy: App only

#### `PUSH-04` Clear Current Device Token on Sign Out/Reset

Status: [x] Completed
Owner: App / Firestore / Firebase Messaging
Actor: user sign-out, admin reset local cleanup, clear cache/session flow
Trigger: `PushTokenSyncService.stop(removeTokenFromActiveUser:true)` or `clearDeviceToken()`
Entry points: `stop()`, `clearDeviceToken()`, sign-out/reset handlers in app shell

Steps:
1. Cancel token refresh subscription and retry timer.
2. Capture active user id and cached latest token.
3. Try to fetch current native token as additional cleanup target.
4. For each known token, delete `users/{uid}/deviceTokens/{tokenHash}`.
5. Remove token from `users/{uid}.fcmTokens`.
6. Delete root `fcmToken`/`pushToken` if they match removed token.
7. `clearDeviceToken()` additionally deletes all docs under `users/{uid}/deviceTokens`.
8. Clear sync fields `lastTokenSyncState`, `lastTokenSyncAt`, `lastTokenSyncError`, `lastTokenSyncDebug`, `lastTokenSyncDebugAt`.
9. Call `FirebaseMessaging.deleteToken()` best-effort.
10. Reset local `_activeUserId`, `_latestToken`, permission cache, and reported state.

Android behavior: removes current Android FCM token and local SDK token where possible.
iOS behavior: removes FCM token fields; APNS token remains OS-managed and is not a Firestore binding by itself.
Firestore reads: `users/{uid}` during token removal transaction
Firestore writes/deletes: `users/{uid}/deviceTokens/*`, `users/{uid}.fcmTokens`, `fcmToken`, `pushToken`, sync/debug fields
External services: Firebase Messaging deleteToken, Firestore
Error handling: deleteToken failure is non-critical; if admin server reset already removed remote data, local cleanup can skip remote token clearing depending on caller flag
Tests: normal sign out clears token, admin reset signs out without stale user token, token rotation then signout removes latest and previous, no active user no-op
Deploy: App only; rules deploy if token subcollection permission changes

### Admin Group (`ADMIN-01` ถึง `ADMIN-05`)

สถานะ: [x] Completed ใน Case79_03
แหล่งอ้างอิงหลัก: `lib/main.dart`, `lib/admin/admin_user_management_screen.dart`, `functions/src/index.ts`, `docs/operations/STORE_SECURITY_REVIEW.md`

```mermaid
sequenceDiagram
    participant Admin as Admin App
    participant FS as Firestore
    participant FN as Cloud Functions
    participant Auth as Firebase Auth
    participant Local as Local Device State

    Admin->>FS: read users/{adminUid}.isAdmin/role
    Admin->>FN: ADMIN-01 list/create/update/delete user
    FN->>Auth: create/update/delete auth user
    FN->>FS: write users/usernames/auditLogs
    Admin->>FN: ADMIN-02 clearAllSystemData
    FN->>FS: clear root runtime collections, retain admins
    FN->>Auth: delete non-admin auth users
    Admin->>Local: ADMIN-03 clear local binding + sign out
```

#### `ADMIN-01` Admin User Management Screen

Status: [x] Completed
Owner: App / Functions / Firebase Auth
Actor: Admin
Trigger: admin opens Settings admin section and chooses user management
Entry points: admin Settings section, `AdminUserManagementScreen`, `CF-ADMIN-USERS`

Steps:
1. Settings streams `users/{currentUid}`.
2. Show admin section only when `isAdmin == true` or `role == 'admin'`.
3. Admin opens user management screen.
4. Screen calls `listAdminUsers` to load Auth users plus Firestore profiles.
5. Create user calls `createAdminUser` with username/password/profile/status.
6. Update user calls `updateAdminUser` with profile/status changes.
7. Delete user calls `deleteAdminUser`.
8. Functions enforce admin, update Auth and Firestore, and write audit logs.

Firestore reads: `users/{currentUid}`, `users/{targetUid}`, `usernames/{usernameLower}`
Firestore writes: `users/{targetUid}`, `usernames/{usernameLower}`, `auditLogs/{id}`
External services: Firebase Auth Admin SDK, Cloud Functions callable
Safety guard: UI hides admin entry for non-admin; server still enforces `ensureAdmin`; delete-own-account blocked server-side
Error handling: function errors mapped to UI messages; duplicate username blocked; Auth rollback attempted on create failure
Tests: non-admin cannot see/call, admin list/search, create/update/delete, self-delete blocked, inactive user disables Auth
Deploy: App only for UI changes; deploy functions if callable behavior changes; rules deploy not required for server-only Auth writes

#### `ADMIN-02` Clear All Data Command

Status: [x] Completed
Owner: App / Functions / Firebase Auth / Firestore
Actor: Admin
Trigger: admin taps clear all system data and confirms keyword `RESET`
Entry points: `_AdminClearAllDataDialog`, `clearAllSystemData`, fallback `clearAllUserData`

Steps:
1. Show destructive confirmation dialog.
2. Require admin to type exact keyword `RESET`.
3. Before calling function, mark local force-sign-out-on-next-startup.
4. Call `clearAllSystemData` in `asia-southeast1`.
5. If function not found, fallback to legacy `clearAllUserData`.
6. Function requires auth, callable guard, and `ensureAdmin`.
7. Function retains admin identities and deletes non-admin Auth users.
8. Function clears root runtime collections and non-admin user docs.
9. Function rebuilds retained admin profiles/default schedules/indexes.
10. Function verifies residual non-admin users/monitoring tasks are gone.
11. App receives counts and closes dialog with success result.

Firestore reads: all `users/*`, root runtime collections, admin indexes
Firestore writes/deletes: same as `CF-CLEAR-USER` / `CF-CLEAR-SYSTEM`
External services: Cloud Functions callable, Firebase Auth Admin SDK, Firestore recursive delete
Safety guard: keyword confirmation, non-dismissible dialog while clearing, callable rate guard, `ensureAdmin`, caller admin profile must be retained, residual verification aborts unsafe result
Error handling: not-found suggests deploy functions; permission-denied/unauthenticated/resource-exhausted mapped to Thai friendly errors; local force marker cleared if function fails
Tests: wrong keyword blocked, success returns counts, function not deployed message, non-admin denied, residual verification failure path
Deploy: deploy `clearAllSystemData` and `clearAllUserData` if reset code changes; no `firestore.rules` deploy unless client reset paths change

#### `ADMIN-03` Clear Local Admin Binding After Clear All Data

Status: [x] Completed
Owner: App / Local session / Firebase Auth
Actor: Admin device after successful reset
Trigger: `ADMIN-02` returns success result
Entry points: `_clearCurrentDeviceStateAndSignOut(clearRemotePushToken:false, forceNextStartupSignOut:true)`, `LocalAppSessionGuard`

Steps:
1. After dialog returns success, call local cleanup immediately.
2. Skip remote push-token cleanup because server reset may already have deleted the user/token docs.
3. Clear local session/binding markers so device is not still associated with old admin/user state.
4. Stop push token sync and watcher/reminder listeners.
5. Clear reminder/local app caches as implemented by app cleanup.
6. Sign out FirebaseAuth.
7. Force next startup to remain signed out if previous auth cache tries to restore session.
8. App should return to sign-in instead of PDPA/old user flow.

Firestore reads: none required after reset success
Firestore writes: none from local cleanup when `clearRemotePushToken=false`
External services: FirebaseAuth signOut, SharedPreferences/local cache, notification/reminder services
Safety guard: force-startup sign-out marker prevents stale Auth/local cache from entering app after destructive reset
Error handling: cleanup should be best-effort but sign-out is mandatory; failures should not leave app in authenticated route
Tests: reset then app restarts to sign-in, no PDPA screen with old user, admin device not bound, watcher/reminder listeners stopped
Deploy: App only

#### `ADMIN-04` Notification Method Settings

Status: [x] Completed
Owner: App / Firestore / Functions notification helpers
Actor: user/admin changing notification channels
Trigger: toggle FCM or Email in Settings notification section
Entry points: Settings notifications section in `lib/main.dart`, functions helper `methodEnabled(...)`

Steps:
1. Settings streams `users/{uid}`.
2. Read `notificationMethods`; if absent/non-list default to `['fcm', 'email']`.
3. Compute toggles for FCM and Email.
4. On toggle, add/remove selected method.
5. Prevent saving an empty method list.
6. Merge `notificationMethods` and `updatedAt` into `users/{uid}`.
7. If user enables `fcm`, app immediately runs explicit permission/token sync via `requestPermissionAndSyncFromUserGesture()` instead of waiting for next bootstrap.
8. If user disables `fcm`, app clears the current device token binding via `clearDeviceToken()` so backend push to this account stops on the device.
9. Functions notification dispatch helpers read `notificationMethods`.
10. If field absent or empty in backend data, functions treat all methods enabled for backward compatibility.
11. If OS notification permission is still blocked, app surfaces a clear message plus an action to open system settings instead of only technical wording.
12. App must surface Firestore write failure (for example missing rules deployment) instead of failing silently.

Firestore reads: `users/{uid}.notificationMethods`
Firestore writes: `users/{uid}.notificationMethods`, `updatedAt`; FCM token field/doc writes flow through `PUSH-01` / `PUSH-02` / `PUSH-04`
External services: Firestore, OS settings deep link / app settings intents; downstream FCM/Email functions respect field
Safety guard: UI blocks empty notification method list so user keeps at least one channel
Error handling: write error should show snackbar/error from surrounding settings flow; if explicit FCM enable still lacks OS permission, app keeps user preference but surfaces a plain-language snackbar with an action to open notification settings
Tests: default both enabled, disable fcm leaves email and clears device token, re-enable fcm re-runs permission/token sync, blocked OS permission shows open-settings action, disable email leaves fcm, attempt disable last method blocked, functions respect disabled fcm/email
Deploy: App only for settings UI; deploy functions if `methodEnabled` behavior changes; rules deploy if user update field policy changes

#### `ADMIN-05` Firestore Backup / Restore Operations

Status: [x] Completed
Owner: Admin terminal / Firestore / Firebase Auth / Cloud Storage
Actor: Admin
Trigger: admin wants a recovery point before risky work or needs to restore data after accidental deletion/corruption
Entry points: `docs/operations/FIRESTORE_BACKUP_RESTORE_ADMIN_GUIDE.md`, `scripts/firestore_user_backup_restore.cjs`, Firestore managed export/import CLI

Steps:
1. Decide scope first: full database or one user.
2. For full backup, use Firestore managed export/import to Cloud Storage instead of custom app code.
3. For user-level backup, run `scripts/firestore_user_backup_restore.cjs backup-user --uid <uid> --out <file>`.
4. Script reads `users/{uid}` recursively and gathers related root/index docs (`usernames`, email/phone hash indexes, watcher invites/subscriptions, incidents, monitoring tasks, compensation, authority notifications, audit logs).
5. Script also snapshots Firebase Auth metadata when the user exists, but never exports password hashes.
6. Store backup file outside the app sandbox if long-term retention is required.
7. For restore one user, run `restore-user --input <file> --confirm RESTORE_USER`.
8. Restore writes docs back to original paths only and can optionally recreate/update Firebase Auth user with `--restore-auth-user`.
9. If Auth user is recreated, admin must set/reset password separately because password hashes are not recoverable from this backup.
10. Before destructive restore, create a fresh backup of current state first.

Firestore reads: full export reads every exported doc; user backup script reads target user doc tree plus related root collections by `uid` / `userId`
Firestore writes: none during backup; restore writes backed-up docs to original paths
External services: Google Cloud Storage, Firestore managed export/import, Firebase Auth Admin SDK, local filesystem, optional Cloud Scheduler / backup schedules
Safety guard: restore requires explicit `RESTORE_USER`; script restores only same uid; no automatic delete of extra live docs; full restore should be tested in staging first
Error handling: if ADC is missing, admin must run `gcloud auth application-default login`; if Firestore/Auth permissions are missing, use a project owner/admin account
Tests: script syntax check, `--help` output, recommend dry-run in staging with one test uid before production use
Deploy: App only for docs/script changes; no `firestore.rules` deploy; no functions deploy unless backup/restore is later moved into callable/scheduled backend flow

#### `SET-01` Theme Settings

Status: [x] Completed
Owner: App / Local preferences
Actor: user changes app theme or opens screens under active dark mode
Trigger: Settings theme change or screen rebuild under current theme
Entry points: `AppThemeNotifier`, `lib/theme/app_theme.dart`, sign-in/home/reminder/watcher/settings screens

Steps:
1. App boot loads saved `ThemeMode` from local preferences before rendering.
2. `MaterialApp` applies `AppTheme.light` or `AppTheme.dark`.
3. User can switch theme from Settings → `แอปและเครื่องนี้`.
4. Shared UI and screen-level text must read colors from `Theme.of(context).colorScheme.*` or `AppTheme.*Of(context)` instead of fixed light-only colors.
5. Cards/backgrounds that were previously hard-coded to `Colors.white` or `AppTheme.surface` must use `AppTheme.cardBgOf(context)`, `AppTheme.cardDecorationOf(context)`, or `AppTheme.surfaceOf(context)` where the page should adapt to dark mode.
6. Case94_01 specifically corrected dark-mode readability in sign-in, Home greeting, Reminder History, Reminder management, Watcher pages, Daily Health config, and Nearby Hospitals.

Firestore reads: none
Firestore writes: local theme preference only
External services: SharedPreferences
Safety guard: theme changes must not alter business logic, Firestore data, reminder scheduling, or functions behavior
Error handling: if preference load fails, app falls back to default theme and remains usable
Tests: switch light/dark in Settings, open sign-in/home/reminder/watcher/config pages, verify titles/subtitles/cards remain readable in both themes
Deploy: App only

#### `SET-02` Language / Localization Settings

Status: [x] Completed
Owner: App / Local preferences
Actor: user changes app language from Settings or root sign-in screen
Trigger: user selects Thai/English in a language picker
Entry points: Settings → `แอปและเครื่องนี้`, sign-in quick toggle on `UsernamePasswordAuthScreen`, `AppLocalizations`

Steps:
1. App boot loads saved locale from SharedPreferences, or auto-detects device language on first launch.
2. `AppLocalizations.instance` exposes the current locale and supported locale list.
3. User can switch language from Settings after login.
4. Case97_01 also allows switching language directly from the sign-in screen before authentication.
5. Case101_01 keeps the sign-in quick toggle to two tappable choices only (`ไทย` / `EN`), removes the decorative translate icon to avoid a false affordance for elderly users, and removes the duplicated language summary card under the sign-in button so the page has a single, obvious place to change language.
6. `setLocale(locale)` writes the selected code to SharedPreferences and notifies listeners.
7. Widgets bound to `AppLocalizations.instance` rebuild immediately so labels/titles update without forcing sign-out.

Firestore reads: none
Firestore writes: local locale preference only
External services: SharedPreferences
Safety guard: language switching must not alter auth session, typed credentials, Firestore data, or scheduler state
Error handling: if locale persistence fails, app falls back to current in-memory locale or default locale and remains usable
Tests: switch Thai/English from sign-in, switch Thai/English from Settings, verify sign-in labels, settings titles, and home strings update immediately; verify compact sign-in toggle does not overflow on narrow screens or large text scale
Deploy: App only

#### `SET-05` User Manual

Status: [x] Completed
Owner: App / Documentation
Actor: user opens manual from Settings, sign-in screen, or Home
Trigger: Settings menu tap, sign-in help tap, or Home help tap
Entry points: `AppSettingsScreen` → `UserManualScreen`, `UsernamePasswordAuthScreen` help button, `AppHomeScreen` app-bar help button, `doc/Doc_006_UserManual.md`, `docs/guides/USER_GUIDE_TH.md`, `docs/guides/USER_GUIDE_EN.md`

Steps:
1. User can open the guide from Settings (`แอปและเครื่องนี้` → `คู่มือการใช้งาน`) or from the quick help buttons on sign-in and Home.
2. App opens `UserManualScreen`, a static bundled guide with expansion chapters.
3. `UserManualScreen` chooses Thai or English chapter content from the current locale instead of showing Thai content for every language.
4. Manual content must reflect only v1 launch behavior that normal users can access.
5. Manual must not instruct users to use hidden v1 features: `Phone OTP`, account phone verification, `Emergency Contacts`, `Daily Monitor`, or `Travel mode`.
6. Manual must explain the Home order from Case86_05: daily-health status and question stay together before Health/Medication Reminder.
7. Manual must explain the Settings menus that are actually visible now, including profile card, reminder history, activity dashboard, health report dashboard, app version, and the email notification toggle.
8. Markdown guides must be updated with the same user-facing wording when the in-app manual changes, in both Thai and English.

Firestore reads: none
Firestore writes: none
External services: none
Safety guard: static content only; no permission, scheduler, function, or Firestore side effects
Error handling: no runtime data dependency; if content changes, ship via app rebuild
Tests: open Settings → `คู่มือการใช้งาน` / `User Guide`, open manual from sign-in help and Home help, expand every chapter in Thai and English modes, confirm disabled or hidden menus are described as unavailable rather than actionable steps, confirm the Settings chapter matches the menus currently visible in `AppSettingsScreen`
Deploy: App rebuild required for in-app manual changes; deploy Functions not required; Firestore rules deploy not required

#### `SET-06` Feature Toggles

Status: [x] Completed
Owner: App / Functions / Firestore settings
Actor: user toggles Check-in or Health/Medication Reminder in Settings
Trigger: Settings switch changes
Entry points: Settings general section in `lib/main.dart`, `feature_settings.dart`, functions helpers `dailyHealthReportFeatureEnabled(...)` and `healthMedicationReminderFeatureEnabled(...)`

Steps:
1. `AppHomeScreen` streams `users/{uid}` and reads `settings.dailyHealthReportEnabled` and `settings.healthMedicationReminderEnabled` with default `true`; legacy `settings.remindersEnabled` is still written for compatibility but is no longer read by Home.
2. Toggle Check-in writes `settings.dailyHealthReportEnabled` and legacy `settings.remindersEnabled` together.
3. When daily health is disabled, Home hides status/checkin/schedule, Settings hides schedule/question/options/daily monitor, and `_refreshHomeStatus()` skips status sync/checkin writes.
3a. When daily health is enabled and today is `SAFE`, Home shows only the green status card for daily health; the old `รายงานสุขภาพครั้งถัดไป` card and its local daily check-in reminder refresh were removed in Case85_08 for clarity and performance.
4. Toggle Health/Medication Reminder writes `settings.healthMedicationReminderEnabled`.
5. When medication reminder is disabled, Home hides `ReminderCountdownCard`, `HealthReminderService.cancelAllScheduledAlarmsOnDevice()` cancels local alarms without deleting reminder storage, and Settings still shows reminder/history menus so users can re-enable and configure the feature.
5a. If the disabled reminder settings menu is tapped, the app writes `settings.healthMedicationReminderEnabled=true` first, then opens `SelfHealthMedicationReminderScreen`.
6. `WatcherManagedReminderSyncService` listens to the same feature flag; disabled state cancels stored watcher-managed alarms and ignores reminder snapshots, enabled state replays the latest snapshot.
7. Functions skip daily scheduler/missed/monitoring tasks through `shouldSkipPatientMonitoring(...)` when daily health is disabled.
8. Functions reminder triggers/tasks skip schedule meta, patient FCM, watcher escalation, and watcher FCM/email when health reminder is disabled.
9. `onReminderEscalationCreated` additionally skips daily-health-report watcher notifications when daily health is disabled.
10. Cloud Scheduler jobs remain global and still run on their cron schedule; the feature flags are per-user guards inside each function/Cloud Task, so disabling one user never disables other users.

Firestore reads: `users/{uid}.settings`, `users/{patientId}.settings`
Firestore writes: `users/{uid}.settings.dailyHealthReportEnabled`, `users/{uid}.settings.healthMedicationReminderEnabled`, legacy `users/{uid}.settings.remindersEnabled`
External services: local notifications/AndroidAlarmManager cancellation, Cloud Tasks, FCM, Email dispatch
Safety guard: defaults are `true` for legacy users; disabling cancels/suppresses work but does not delete user reminder/checkin history
Error handling: app defaults to enabled if settings map is absent/malformed; functions default enabled unless the exact field is `false`
Tests: default enabled, daily disabled hides UI and skips FP-03/05/06 + CF-REMIND/CF-MISSED, `SAFE` daily health hides `checkin` next-schedule UI, medication disabled hides Home reminder card and cancels local alarms but Settings reminder/history menus remain visible, medication enabled with no reminders shows Home empty state, tapping disabled reminder menu re-enables and opens configuration, CF-REMINDER/CF-CLOUD-TASKS skip while disabled, re-enable resumes existing data
Deploy: App deploy required for Settings/Home toggle UX; deploy Functions only when server-side feature guard logic changes; Firestore rules deploy not required because `settings` map is already allowlisted

## Case201_01 Patient Watchers Mirror

**Process ที่เกี่ยวข้อง:** `FP-02`, `SET-05`, `WD-02`, `WD-03`

**สรุปการเปลี่ยนแปลง:** เมื่อ watcher ยอมรับ invite สำเร็จ ระบบจะเขียน mirror ของผู้ดูแลลงใน `users/{patientId}/watchers/{watcherId}` เพื่อให้ผู้รับการดูแลอ่านรายชื่อผู้ดูแลของตนเองได้จากหน้า `เพิ่ม/ลบ ผู้ดูแล` โดยไม่ต้องอ่าน collection ของ watcher โดยตรง; หน้า `WatcherInviteScreen` ใช้จัดการทั้งการเชื่อมต่อและการลบในจุดเดียว

**Deploy impact:** ต้อง deploy app และ `firestore.rules`; ไม่ต้อง deploy functions

## Case201_02 Legacy Watcher Mirror Backfill

**Process ที่เกี่ยวข้อง:** `FP-02`, `SET-05`, `WD-02`, `WD-03`

**สรุปการเปลี่ยนแปลง:** สำหรับผู้ใช้เก่าที่เคยมี watcher accepted แล้วก่อนมี mirror ใหม่ ให้ watcher ที่เป็นเจ้าของ subscription เปิดหน้า `เพิ่ม/ลบ ผู้ดูแล` เพื่อให้แอป backfill mirror ของ patient ทุกคนจาก `watchers/{watcherId}/subscriptions`; หน้า `เพิ่ม/ลบ ผู้ดูแล` ต้องไม่แสดงเป็นช่องว่างและถ้ายังไม่มีข้อมูลให้แสดง loading/empty state ที่ชัดเจนแทน

**Deploy impact:** ต้อง deploy app และ `firestore.rules`; ไม่ต้อง deploy functions



## Case210_02 Restore Patient Reminders After Local Clear

**Process ที่เกี่ยวข้อง:** `FP-07`, `FP-08`, `HM-04`, `RP-02`, `RP-03`, `RP-11`, `WD-11`, `PUSH-04`, `ADMIN-03`

**สรุปการเปลี่ยนแปลง:** แก้ bug หลังล้างข้อมูลเครื่องแล้ว sign-in กลับมาใหม่ที่ patient-created reminders หายจากเครื่อง เพราะ local key `health_reminders_v1` ถูกล้าง แต่ข้อมูล remote ใน `users/{uid}/sharedReminders` ยังอยู่; เพิ่ม restore ระหว่าง `AuthGate` bootstrap ให้โหลด `sharedReminders` กลับเข้า `health_reminders_v1` และ schedule local alarms/escalation ใหม่เมื่อ `settings.healthMedicationReminderEnabled` ยังเปิดอยู่ โดยทำแบบ best-effort ไม่ block login หาก restore ล้มเหลว

**Deploy impact:** ต้อง deploy app เท่านั้น; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

## Case210_01 Default Reminder Escalation Window

**Process ที่เกี่ยวข้อง:** `HM-01`, `HM-03`, `RP-03`, `RP-13`, `WD-06`, `WD-11`, `SET-05`

**สรุปการเปลี่ยนแปลง:** ปรับค่า default ของช่วงเวลาแจ้งเตือนในหน้าเพิ่มการเตือนจาก 10 วินาทีเป็น 1 ชั่วโมง โดยตั้งค่าเริ่มต้นช่องชั่วโมงเป็น `01` ทั้ง `_ReminderFormDialog` ฝั่ง patient และ `_WatcherReminderFormDialog` ฝั่ง watcher; รายการเดิมยังอ่าน `escalationWindowSeconds` ที่บันทึกไว้ตามเดิม และ validation ขั้นต่ำ 10 วินาทียังไม่เปลี่ยน

**Deploy impact:** ต้อง deploy app เท่านั้น; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

## Case203_04 Delete Watcher Reminders On Relationship Removal

**Process ที่เกี่ยวข้อง:** `SET-05`, `WD-02`, `WD-03`, `WD-06`, `WD-07`, `WD-08`, `WD-09`, `WD-10`, `WD-11`, `CF-REMINDER-TRIGGER`, `CF-CLOUD-TASKS`

**สรุปการเปลี่ยนแปลง:** เมื่อ patient หรือ watcher ถอนความเชื่อมต่อผ่านหน้า `เพิ่ม/ลบ ผู้ดูแล` ระบบจะลบ `users/{patientId}/watcherReminders/{reminderId}` ที่ `managedByWatcherId == watcherId` ก่อนลบ `watchers/{watcherId}/subscriptions/{patientId}` และ `users/{patientId}/watchers/{watcherId}` เพื่อให้ข้อมูลเตือนกิจกรรมที่ watcher ตั้งไว้ไม่ค้าง; เพิ่ม `scripts/delete_stale_watcher_reminders.cjs` สำหรับ dry-run/cleanup reminder เก่าที่ค้างและ schedule meta `reminderSchedule/watcherReminders_{reminderId}`; โหมด `--all-stale` scan collection group แล้วกรองในสคริปต์เพื่อไม่ต้องสร้าง Firestore index เพิ่ม

**Deploy impact:** ต้อง deploy app; ไม่ต้อง deploy `firestore.rules`; ไม่ต้อง deploy functions หาก `onWatcherReminderWrite` เวอร์ชันที่ลบ `reminderSchedule` ตอน reminder ถูกลบ deploy อยู่แล้ว

## Case203_02 Patient Remove Caregiver Permission Fix

**Process ที่เกี่ยวข้อง:** `SET-05`, `WD-02`, `WD-03`

**สรุปการเปลี่ยนแปลง:** แก้ bug หลัง Case203_01 ที่ลบความเชื่อมต่อฝั่ง patient แล้วเจอ `permission-denied` โดยปรับ `firestore.rules` ของ `watchers/{watcherId}/subscriptions/{userId}` ให้เจ้าของความสัมพันธ์ลบได้ทั้งกรณี path wildcard ตรงกับ UID และกรณีตรวจจาก `resource.data.userId`; Case203_04 ปรับ service ให้ลบ watcher-managed reminders ที่ `managedByWatcherId` ตรงกับ watcher ก่อน แล้วจึงลบ subscription และ mirror เพื่อไม่ให้ข้อมูลเตือนกิจกรรมค้างหลังถอนความสัมพันธ์

**Deploy impact:** ต้อง deploy app และ deploy `firestore.rules`; ไม่ต้อง deploy functions

## Case203_01 Settings Caregiver Relationship Removal

**Process ที่เกี่ยวข้อง:** `SET-05`, `WD-01`, `WD-02`, `WD-03`

**สรุปการเปลี่ยนแปลง:** ปรับเมนู Settings กลุ่มตั้งค่าครั้งแรกให้เหลือ entry `เพิ่ม/ลบ ผู้ดูแล` และปรับหน้า `WatcherInviteScreen` ให้เป็นหน้าเดียวสำหรับดูและลบทั้งผู้ดูแลของคุณและผู้ที่คุณดูแล; การลบใช้ `WatcherInviteService.removeWatcherRelationship()` ลบ `users/{patientId}/watcherReminders` ที่ `managedByWatcherId == watcherId` ก่อน แล้วจึงลบ `users/{patientId}/watchers/{watcherId}` และ `watchers/{watcherId}/subscriptions/{patientId}` เพื่อไม่ให้ข้อมูล reminder/mirror/subscription ค้าง

**Deploy impact:** ต้อง deploy app และ deploy `firestore.rules`; ไม่ต้อง deploy functions

## Case202_01 Settings Menu Regroup

**Process ที่เกี่ยวข้อง:** `SET-05`, `FP-02`

**สรุปการเปลี่ยนแปลง:** จัดหน้า Settings ใหม่ตามภาพอ้างอิง โดยแยกกลุ่ม `ใช้งานประจำ` เดิมออกเป็น `ตั้งเวลาแจ้งเตือน` สำหรับเมนูตั้งเตือนกิจกรรมและตั้งเตือนรายงานตัว และ `รายงาน` สำหรับประวัติการเตือน แดชบอร์ดกิจกรรม แดชบอร์ดการรายงานตัว และเมนู watcher/report ที่เกี่ยวข้อง; `ตั้งค่าครั้งแรก` เหลือเมนูตั้งค่า one-time เช่น ผู้ดูแล ผู้ดูแลของฉัน คำถามประจำวัน และตัวเลือกคำตอบ พร้อมปรับ icon ให้สื่อหน้าที่แต่ละหมวดชัดขึ้น

**Deploy impact:** ต้อง deploy app เท่านั้น; ไม่ต้อง deploy functions และไม่ต้อง deploy `firestore.rules`

## Case160_01 Play Store Health Apps Declaration Checklist

Source of truth: `docs/operations/GOOGLE_PLAY_HEALTH_APPS_DECLARATION.md`

Process impact: `OPS-04`, `HEALTH-05`, `HM-05`, `BP-01`..`BP-06`, `WD-04`, `SET-04`, `SET-05`; `PUSH-*` checked as not changed because this case does not modify notification permission/token flow.

Deploy impact: Play Console declaration/store listing only; no app binary deploy required unless a future runtime disclosure/UI change is added; no functions deploy; no `firestore.rules` deploy.

- [x] Inspect Google Play rejection and attached screenshots for visible health features.
- [x] Verify current Google Play Health apps declaration/category policy from official Google support pages.
- [x] Map HuayJai features to required categories: `Activity and Fitness`, `Diseases and Conditions Management`, `Healthcare Services and Management`, `Medication and Treatment Management`.
- [x] Document Individual developer positioning: family caregiver support app, not clinic/provider/government/medical-device manufacturer.
- [x] Add Google Play store description disclaimer that HuayJai is not a medical device and does not diagnose, treat, cure, or prevent medical conditions.
- [x] Confirm this case does not change Firestore path/schema/permission.
- [x] Confirm this case does not change callable, scheduler, trigger, or Cloud Functions behavior.
- [x] Confirm this case does not change Android/iOS push notification permission flow.

## Case160_02 Play Console Requirements Organization Checklist

Source of truth: `docs/operations/GOOGLE_PLAY_HEALTH_APPS_DECLARATION.md`

Process impact: `OPS-04`, `HEALTH-05`, `HM-05`, `BP-01`..`BP-06`, `WD-04`, `SET-04`, `SET-05`; `PUSH-*` checked as not changed because the rejection is account/declaration scope, not notification permission/token flow.

Deploy impact: Docs/store-policy correction only in this turn; no functions deploy; no `firestore.rules` deploy. If choosing Individual-compatible Path B, a new app binary deploy will be required because app UI/features/screenshots must be de-scoped before declaration can be reduced.

- [x] Verify Play Console Requirements policy says developers providing health apps such as Medical apps and Human Subjects Research apps must register as Organization.
- [x] Record that selecting HuayJai's current Medical categories on Individual account is not accepted by Google Play review.
- [x] Update release guidance to split Path A Organization account vs Path B Individual-compatible de-scoped binary.
- [x] Warn that reducing declaration while current binary still shows medication/blood-pressure/caregiver health features risks `Inaccurate Health Apps Declaration`.
- [x] Confirm this follow-up does not change Firestore path/schema/permission.
- [x] Confirm this follow-up does not change callable, scheduler, trigger, or Cloud Functions behavior.
- [x] Confirm this follow-up does not change Android/iOS push notification permission flow.

## Case226_01 Play Store Listing Copy Refresh Checklist

Source of truth: `docs/operations/STORE_METADATA.md`

Process impact: `OPS-04`, `HM-05`, `WD-04`, `SET-04`, `SET-05`; `PUSH-*` checked as not changed because this case does not modify notification permission/token flow.

Deploy impact: Play Console store listing/docs only; no functions deploy; no `firestore.rules` deploy; no app binary deploy required if only updating Play Console metadata. A new app binary is required only if visible in-app wording/screenshots still conflict with the Individual-compatible listing.

- [x] Review latest Play Store screenshot wording using daily-routine/family support language.
- [x] Replace Google Play short descriptions with neutral daily check-in/routine reminder wording under 80 characters.
- [x] Replace Thai and English full descriptions to avoid primary-copy claims around medication, blood pressure, diagnosis, or treatment.
- [x] Keep clear disclaimer that HuayJai is not a medical device, healthcare provider, telehealth service, or emergency service.
- [x] Confirm this case does not change Firestore path/schema/permission.
- [x] Confirm this case does not change callable, scheduler, trigger, or Cloud Functions behavior.
- [x] Confirm this case does not change Android/iOS push notification permission flow.

## Case140_01 Blood Pressure Reminder Checklist

Source of truth: `docs/specs/FEATURE_BLOOD_PRESSURE_REMINDER_REPORT.md`

Process impact: `BP-01`..`BP-06`, `HM-01`..`HM-05`, `FP-07`..`FP-11`, `WD-04`..`WD-13`, `PUSH-*`, `CF-CLOUD-TASKS` if server notification payload changes.

Deploy impact for Case140_01 analysis: docs only; no functions deploy; no `firestore.rules` deploy.

Implementation deploy impact: App deploy required when UI/model/report is implemented; deploy functions if `sendBloodPressureReportEmail` or reminder task payload changes; deploy `firestore.rules` if new validation/paths/permissions are added.

- [x] P0 inspect current reminder/ack/history/report/watcher/email/rules flows.
- [x] P0 create feature spec and implementation checklist.
- [x] P0 add `BP-01`..`BP-06` process mapping.
- [x] P1 add reminder type foundation and legacy compatibility.
- [x] P2 add optional blood-pressure entry on acknowledgement.
- [x] P3 add patient/watcher blood-pressure report screen and repository.
- [x] P4 add doctor-friendly text export.
- [x] P5 add email delivery callable and app email UI.
- [x] P6 add PDF export after dependency strategy is approved.
- [x] P7 update `docs/reference/FIRESTORE_SCHEMA.md` when runtime fields are implemented.
- [ ] P8 update `firestore.rules` only if validation/permission changes are needed, then deploy rules.
- [x] P9 run full regression: normal reminder, BP reminder empty/partial/full values, watcher sync/report, notification flow, export/email.

## Case130_01 Main.dart Split Checklist

Source of truth: `docs/guides/MAIN_DART_SPLIT_GUIDE.md`

Process impact for first batch: `SP-01`, `SP-02`, `SP-07`, `SP-14`, `SP-15`, `PUSH-01`..`PUSH-04`, `WD-12` code location only.

Deploy impact for first batch: App only; no functions deploy; no `firestore.rules` deploy.

- [x] P1 root app shell moved from `lib/main.dart` to `lib/app/huayjai_app.dart`.
- [x] P2 auth router moved from `lib/main.dart` to `lib/auth/auth_gate.dart`.
- [x] P3 auth method selector and social sign-in widgets moved from `lib/main.dart` to `lib/auth/auth_method_selection_screen.dart`.
- [x] P4 username/password sign-in screen.
- [x] P5 username/password register screen.
  - Centralized register screen labels, hints, button text, and OTP copy in `lib/auth/username_password_register_screen.dart` to use `AppLocalizations.msg(...)` without inline `th/en` fallbacks.
- [x] P6 email link login screen.
- [x] P7 phone OTP login screen.
- [x] P4-P7 review pass completed for the current localization cleanup batch; no additional inline `th/en` fallback blocks remained in `lib/auth/username_password_register_screen.dart` or `lib/auth/phone_otp_login_screen.dart`.
- [x] P8 profile completion screen.
- [x] P9 consent/care-mode screens.
- [x] P10 Home shell/content/cache.
- [x] P11 Settings screen.
- [x] P11 review pass completed for the current localization cleanup batch; `lib/settings/app_settings_screen.dart` stayed on shared localization getters and did not need a text override cleanup.
- [x] P12 profile edit screen/widgets/dialogs.
  - Centralized phone/email OTP copy in `lib/profile/user_profile_edit_screen.dart` to use `AppLocalizations.msg(...)` only, without per-call `th/en` overrides.
- [x] P13 admin clear-data dialogs/data classes.
- [x] P14 incident acknowledgement screen.
- [x] P15 auth/session/device shared helpers.
- [x] P16 auth/profile data helpers.

## Case130_02 Main.dart Split Checklist

Process impact: `SP-03`, `SP-04`, `SP-05`, `SP-06`, `SP-08`

Deploy impact: App only; no functions deploy; no `firestore.rules` deploy.

- [x] P4 username/password sign-in screen.
- [x] P5 username/password register screen.
- [x] P6 email link login screen.
- [x] P7 phone OTP login screen.
- [x] P6-P7 review pass completed for the current localization cleanup batch; `lib/auth/email_link_login_screen.dart` and `lib/auth/phone_otp_login_screen.dart` did not contain inline `th/en` fallback blocks to remove in this pass.
- [x] P8 profile completion screen.
- [x] Health report review pass completed for the current localization cleanup batch; `lib/health_reporting/health_check_report_screen.dart` stayed on shared localization getters and did not need a text override cleanup.
- [x] Health reminder review pass completed for the current localization cleanup batch; the currently inspected reminder/report screens did not contain inline `th/en` fallback blocks to remove in this pass.
- [x] Full non-admin `lib` scan completed for the current localization cleanup batch; no `\bth:` or `\ben:` fallback blocks remained outside `lib/admin/**`.
- [x] Profile phone OTP null-safety guard added to prevent `null check operator used on a null value` when auth/session state is not ready.
- [x] Profile password-change null-safety guard added to prevent `null check operator used on a null value` when auth/session state is not ready.
- [x] Removed remaining auth/profile `!` operators in phone/login/register flows so null session or missing Firebase user now returns a handled error instead of crashing.
- [x] Fixed missing localization key `authRegisterTitle` by adding a safe alias in `lib/l10n/app_texts_bilingual.dart`, which removed the `AppLocalizations.authRegisterTitle` null-check crash seen in Logcat.
- [x] P17 startup/FCM bootstrap helpers.
- [x] P18 incomplete feature flags from `main.dart`.

## Case130_03 Main.dart Split Checklist

Process impact: `SP-09`, `SP-10`, `FP-01`, `FP-02`, `SET-*`, `SP-12`, `ADMIN-02`, `ADMIN-03`, `CF-ACK`

Deploy impact: App only; no functions deploy; no `firestore.rules` deploy.

- [x] P9 consent/care-mode screens.
- [x] P10 Home shell/content/cache.
- [x] P11 Settings screen.
- [x] P12 profile edit screen/widgets/dialogs.
- [x] P13 admin clear-data dialogs/data classes.

## Case130_05 Main.dart Split Checklist

Process impact: `CF-ACK`, `SP-01`, `SP-02`, `SP-05`, `SP-06`, `SP-13`, `ADMIN-03`, `PUSH-*`, `DASH-*`, `SCHED-01`

Deploy impact: App only; no functions deploy; no `firestore.rules` deploy.

- [x] P14 incident acknowledgement screen.
- [x] P15 auth/session/device shared helpers.
- [x] P16 auth/profile data helpers.
- [x] P17 startup/FCM bootstrap helpers.
- [x] P18 incomplete feature flags from `main.dart`.

## Case130_07 Android Install Space Follow-up

Process impact: `OPS-01`, `SP-01` build/install smoke only.

Deploy impact: Local/tooling/docs only; no functions deploy; no `firestore.rules` deploy.

- [x] Confirmed reported Android Studio error is install-time internal storage exhaustion (`install-create` / `/data`), not a Dart analyzer/build error from Case130_05.
- [x] Added read-only preflight script `scripts/android_install_preflight.sh <android_device_id>`.
- [x] Wired Android real-device run scripts to run the preflight before `flutter run`.
- [x] Added troubleshooting runbook `docs/operations/ANDROID_INSTALL_TROUBLESHOOTING.md`.
- [x] Updated `docs/operations/RUNBOOK.md` and `OPS-01` mapping.

## Deep Mapping Template

ใช้ template นี้เมื่อขยาย process ทีละรายการ

```md
### <ID> <Process Name>

Status: [ ] Not started / [x] Completed
Owner: App / Functions / Firestore rules / Operations
Actor:
Trigger:
Entry points:
Preconditions:
Steps:
1. ...
2. ...
Firestore reads:
Firestore writes:
External services:
Error handling:
Tests:
Deploy:
Open questions:
```

## Ambiguous / Need Confirmation

- Case79_03 เติม deep mapping backlog หลักครบตามรายการ `WD-01` ถึง `WD-13`, `CF-*`, `PUSH-*`, และ `ADMIN-*` แล้ว
- ยังมี process inventory บางกลุ่มที่เป็น summary-level เป็นหลัก เช่น `REG-*`, `OTP-*`, `RP-*`, `HM-*`, `N-*`, `SET-*`, `DASH-*`, `APP-*`, `OPS-*` ถ้าต้องการละเอียดเท่ากลุ่มหลักให้ทำต่อในรอบถัดไป
- บาง process อยู่ทั้ง app และ functions เช่น escalation, notification, watcher reminder sync ต้องตรวจ regression ทั้งสองฝั่งเสมอแม้ mapping แยก responsibility แล้ว
- บางชื่อ process ในเอกสารเดิมเป็นชื่อจากระบบ Check-in เดิม แต่ business wording ใหม่คือระบบรายงาน/ตรวจติดตามสุขภาพ ต้องทยอย normalize ใน deep mapping
- มี sequence diagram สำหรับกลุ่มหลักแล้ว แต่ยังไม่ได้ทำ diagram แยกครบทุก sub-process
- ระบุ test scenario ราย process หลักแล้ว แต่ยังไม่ได้ map เป็น automated test command ครบทุก process

## Recommendation For Future AI Agent Work

- Case79_04: กติกาใน section นี้ถูกบันทึกเป็น operating rules สำหรับ Codex แล้วใน `AGENTS.md`, `docs/meta/AGENTS.md`, และ `docs/meta/PROMPT.md`
- เริ่มทุก case ด้วยการค้น `ProcessMapping.md` ก่อน แล้วอัปเดต checklist หลังแก้เสร็จ
- ถ้าแก้ app flow ให้ update `doc/FirstPage/FirstPageFlow.md` และ process row ที่เกี่ยวข้องในไฟล์นี้
- ถ้าแก้ callable/scheduler/trigger ให้ update `functions/src/index.ts` mapping และระบุว่า `deploy functions` จำเป็นหรือไม่
- ถ้าแก้ Firestore path หรือ permission ให้ update `firestore.rules`, `docs/reference/FIRESTORE_SCHEMA.md`, และระบุว่า `deploy firestore.rules` จำเป็นหรือไม่
- ถ้าแก้ push notification ให้ตรวจ Android/iOS permission flow แยกกัน และบันทึกผลใน `PUSH-*`
- ถ้าแก้ clear data/reset ให้ตรวจทั้ง server data, local app state, FirebaseAuth session, FCM token และ cache ของเครื่อง
- หลังแก้ทุก case ให้รันอย่างน้อย `dart format`, `flutter analyze`, และ command เฉพาะส่วนที่แตะ ถ้ารันไม่ได้ให้บันทึกเหตุผล
- ถ้าเพิ่มหรือแก้ Sequence Diagram ให้ใช้แนวทางจาก `docs/guides/HowToReadSequenceDiagram.md` เพื่อให้ participant, ลูกศร, เงื่อนไข, Firestore path, และ process id อ่านต่อได้ง่าย
บันทึกเพิ่ม 2026-06-27 (Case200_07 NotificationSystem N-01 doc sync): updated doc/NotificationSystem.md N-01 to match current sendReminderFcm behavior; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_08 HealthReminder_Flow N-01 doc sync): updated doc/HealthReminder_Flow.md N-01 to match current sendReminderFcm/escalateToWatchers flow; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_09 CheckinReminder wording sync): updated doc/CheckinReminder_Flow.md intro wording to daily health report terminology while keeping existing function names; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_10 APP_FLOW_AND_API wording sync): added current terminology note for daily health report, reminder, and incident notification flow; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_11 FIRESTORE_SCHEMA wording sync): added current terminology note for daily health report / reminder / sendReminderFcm and kept schema paths unchanged; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_12 DATA_STRUCTURE wording sync): added current terminology note for daily health report / reminder / sendReminderFcm and kept summarized fields unchanged; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_13 DEVELOPER_GUIDE wording sync): added current terminology note for daily health report / reminder / sendReminderFcm and updated feature-flag wording without changing code paths; no code or rules changes.

บันทึกเพิ่ม 2026-06-27 (Case200_14 PRD wording sync): updated PRD summary and phase wording to daily health report terminology while keeping existing Firestore paths and functional scope unchanged; no code or rules changes.
