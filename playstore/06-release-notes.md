# Release notes — v1.9.2 (versionCode 27)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.9.2

• Forms are more reliable: validation was rebuilt on a newer, safer library
• New Settings option to opt in to text messages (appears once it is switched on)
• Security and stability updates
```

---

## Internal changelog — v1.9.2 (versionCode 27)

Built from production `main` at 3d71958b, on top of the released 1.9.1 (versionCode 26). Web changes since 1.9.1, all
live on the web: zod 3 -> 4 and @hookform/resolvers 3 -> 5 (onboarding, Edit Profile, schedule / filter / resource /
community forms; custom validation messages verified identical to zod 3 across 222 cases, smoke-tested on web, NOT yet
on a device); an opt-in text-messages (SMS) row in Settings that stays hidden until the server enables it
(9e3a9980); dependency security updates (`npm audit fix`, @capacitor/cli moved to devDependencies). The CSP change in
this period (drop 'unsafe-eval') is web-only: the mobile build uses next.config.mobile.mjs. Backend changes (wingtime
controller split, ruff cleanup) are live and reach every installed version.

No native or permission changes.

**Device test before promoting:** onboarding (each tab: empty Next -> messages, then valid), Edit Profile -> Next,
Book for Later -> Send Request empty, Learners/Volunteers filters, Settings (SMS row should be absent while the server
flag is off).

---

# Release notes — v1.9.1 (versionCode 26)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.9.1

• Book for Later no longer jumps while you fill it in
• Time and filter pickers now fit small phone screens
• Profile pictures in session requests fall back cleanly
• Small layout fixes
```

---

## Internal changelog — v1.9.1 (versionCode 26)

Built from production `main` at 16ed53d3, on top of the released 1.9.0 (versionCode 25). Web changes since 1.9.0, all
already live on the web (2026-11-30 live end-to-end pass): Category/Skill always shown (disabled until usable) on the
Book for Later form so it no longer jumps; default-avatar fallback in the Session Requests drawer; one `<h1>` on
/join-us; the "date-specific slot" dialog and the Volunteer Filters "Available Time" row now fit a 375 px phone (the two
time pickers were ~222 px each, so the row was 508-524 px wide). Backend changes (Send/Accept database-call reduction,
booking skill check) are live and reach every installed version.

No native or permission changes.

---

# Release notes — v1.8.7 (versionCode 24)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.7

• Choose push and email notifications separately in Settings
• Session reminders: a day before scheduled sessions and WingTimes; an hour and 5 minutes before instant sessions
• Volunteer cards show all skills on one line, and you can filter volunteers by Academic or Arts & Life
• Book for Later opens faster and keeps you on My Matches
• Set an end date on a weekly availability time
• View Demo now opens the latest demo video
```

---

## Internal changelog — v1.8.7 (versionCode 24)

Web changes from the 2026-11-26 manager feedback round, now baked into the app bundle (all already live on the web):
Email Notifications switch in Settings (separate from push), volunteer card + Academic / Arts & Life filter and split
profile view, Book for Later no longer refetches the browse list / keeps the My Matches tab, availability drawer layout
+ Set / Edit end date on recurring slots, View Demo reads the admin-set link (GET /tutorial-links/demo). The reminder,
WingTime and matcher changes are backend-only and already reach every installed version.

No native or permission changes.

---

# Release notes — v1.8.6 (versionCode 23)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.6

• Notifications now pop up on your screen so you don't miss a message or a session update
• Small reliability improvements
```

---

## Internal changelog — v1.8.6 (versionCode 23)

Notification channel: pushes used Android's default FCM fallback channel (importance 3: shade + sound, no pop-up).
The app now creates a high-importance channel `melodywings_alerts` (importance 4, private on the lock screen, vibration) at
every start and at push registration, and the manifest sets it as `default_notification_channel_id`, so pushes that arrive
while the app is closed use it. Pair with backend PR chitraganesan-sun2/melodywings-backend#21 (high-priority delivery);
neither depends on the other. A user who changed the channel's settings in Android keeps their choice.

---

# Release notes — v1.8.5 (versionCode 22)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.5

• Fixed: feedback after a session could not be submitted
• Forms no longer send twice if you tap a button quickly
• Clearer error messages with a Try again option when a page can't load
• More reliable notifications on your phone
• Smaller improvements to accessibility and reliability
```

---

## Internal changelog — v1.8.5 (versionCode 22)

Ships the 2026-11-20 audit fixes to the user app (PR chitraganesan-sun2/mw-frontend#50, merged to main as ec1c07ea):
feedback after a session was rejected with a 422 (no session id) and showed a blank volunteer name; synchronous in-flight
guards on every submit handler; profile and instant-session pages show an error with retry instead of zeros; onboarding
Next no longer advances when saving fails; text-only community posts; the private shell verifies the member with the
server first; accessible names for icon-only controls; the bell drawer no longer marks everything read; Android donation
return URLs use the public site and only follow https checkout URLs; `android:allowBackup="false"`; CSP `media-src`.
Also: push token sync (src/services/pushTokenSync.ts) - a device token that arrives after the 5 s wait, or that Firebase
refreshes while the app is open, is now sent to the backend (it used to wait for the next app start); listeners attach once.
Needs the backend from 2026-11-21 (melodywings-backend 34f9819; push for every event: 230e529) - already live. Older app versions keep working.

---

# Release notes — v1.8.4 (versionCode 21)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.4

• New in Settings: see when you agreed to session recording, withdraw your consent, or give it again
• Clearer messages when a parent or guardian signs up a learner
• Small fixes and improvements
```

---

## Internal changelog — v1.8.4 (versionCode 21)

Ships the web changes that went live on 2026-11-16: the Settings "Session Recording" card (when the member agreed, Withdraw
with a confirm step, "Give consent again", support email) for learners and volunteers, shown only while recording or
transcription is on and the member has a consent record; and the guardian-field error text no longer says "under 13".
The server already enforces a withdrawal for every app version (booking, inviting, claiming, accepting and requesting
recorded sessions are refused, declining and cancelling stay open), so 1.8.3 and older keep working: those members just
cannot withdraw from inside the app until they update. Needs the backend from 2026-11-16 (a155d0b) - already live.

---

# Release notes — v1.8.3 (versionCode 20)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.3

• Learners under 18 are now guided to have a parent or guardian sign them up
• A short one-time notice about how sessions are recorded
• WingTime hosts see the exact notice time when proposing a session
```

---

## Internal changelog — v1.8.3 (versionCode 20)

Ships the web changes that went live on 2026-11-14: the sign-up form blocks a learner under 18 who picks "for myself" and
points them to the parent / guardian option (the server enforces the same rule); the one-time recording consent prompt for
members who onboarded before recording existed (saved with a date and version; shown only while recording is on); the
WingTime proposal form follows the server's minimum notice (default 3 hours). Needs the backend from 2026-11-14
(revision melodywings-backend-00243 or later) - already live. 1.8.2 keeps working without it; those members just are not
shown the consent prompt until they update.

---

# Release notes — v1.8.2 (versionCode 19)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.2

• Fixed: new learners can finish signing up again
• Recorded WingTime videos are easier to play with a keyboard or screen reader
• Smoother, more reliable start-up
```

---

## Internal changelog — v1.8.2 (versionCode 19)

Audit fix: the learner onboarding form dropped `recording_consent_accepted` (zod strips undeclared keys, and the final submit
sends the parsed output), so with recording / transcripts on the server rejected every new learner's last step. 1.8.0 and
1.8.1 have the bug on Android (the web app was fixed by the same commit). Also: the recording notices request retries, the
WingTime recording player moves focus to the video and has a clearer poster, the back button is registered before any slow
native call. Needs backend with RECORDING_CONSENT_ENFORCED support only if that escape hatch is ever used.

---

# Release notes — v1.8.1 (versionCode 18)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.1

• Fixed: a short "Something went wrong" message could flash when opening the app
• Smoother, more reliable start-up
```

---

## Internal changelog — v1.8.1 (versionCode 18)

On a real phone (1.7.2) a red "Something went wrong. Please try again." toast flashed ~2 s after every cold start while the page
loaded fine and every backend call was 200. Cause: the global "uncaught error" safety net (useGlobalErrorReporting) toasted an
uncaught client-side error from the launch. The exact error is still unknown (release builds hide the WebView console); Sentry
should now have it tagged `source:startup-quiet`. Changes: no generic toast for uncaught errors in the first 8 s of a NATIVE launch
(still reported to Sentry; web unchanged), and the mobile startup (useMobileInit, push + lifecycle listeners) can no longer
let a rejected native call escape as an uncaught rejection. Root cause to be found from Sentry.
ALSO: the app's Sentry DSN (and the web CSP connect-src) moved to the owner's own `melody-wings` Sentry org/project - the old DSN
pointed at a different Sentry organization (o4509625850658816) that the owner cannot see, so no app error was ever visible.
Events are separated by `environment` (mobile-native / mobile-web) and `release` (melodywings-frontend@1.8.1).

---

# Release notes — v1.8.0 (versionCode 17)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.8.0

• WingTime group sessions can now be recorded and, after our team reviews them, shared in Resources
• Sessions may be transcribed for safety. You will see a short notice before you join
• Sign-up now has just two tick-boxes, with a link to read the Terms and Privacy Policy first
• Clearer wording and error messages
```

---

## Internal changelog — v1.8.0 (versionCode 17)

Ships the recording / transcript work to the app: the recording-notice component (WingTime, 1:1 and instant sessions; renders only
when the backend says that capture is on, so it is safe before and after the flags), the consent step folded into the two
Privacy / Terms tick-boxes (Guardian consent included), the click-to-play WingTime recording preview in Resources, and the
"click Agree when Google Meet asks" line (Meet only captures people who agree). Needs backend 041b9c8 or later (already live).
`POLICY_ACCEPTANCE_ENFORCED` is already true; nothing to change there.

---

# Release notes — v1.7.2 (versionCode 16)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.7.2

• Fixed: the menu now closes after you tap Book for Later
• Easier-to-tap like, comment and save buttons in Community
• Learner stories on our website are clearer and friendlier to read
• Tidier Features, About, Privacy and Terms pages
• Clearer wording and error messages
```

---

## Internal changelog — v1.7.2 (versionCode 16)

Fixes the mobile menu staying open after switching between My Schedule and Book for Later (shared header never reset its
drawer; reproduced on a real phone on 1.7.1; fix a458c441). Also ships the 10 web commits merged to main since 1.7.1
(Community like/comment/save buttons now 44px tap targets, learner-stories card redesign + disability shown by default with an opt-out, Features/About/Privacy/Terms layout).
Do not set `POLICY_ACCEPTANCE_ENFORCED` changes here - it is already true.

---

# Release notes — v1.7.1 (versionCode 15)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.7.1

• A fresh white app icon and a clean white look on every phone, including dark mode
• Book for Later: schedule sessions ahead of time on its own page
• Cookie choice: analytics in the app only runs if you tap Allow
• Updated Terms and Privacy Policy, with a one-time prompt to review and accept them
• Learners (or their guardians) can choose in Settings whether their age and learning goals are shown anonymously on our website
• Clearer wording and error messages
```

---

## Internal changelog — v1.7.1 (versionCode 15)

1.7.0 (14) is already in Play Internal testing with the OLD black launcher icon / dark-mode-following theme, so the
white icon + white theme (frontend main@532e3cd6) ships as 15. Same web bundle as 1.7.0 otherwise. Do not promote 14.
Do not set `POLICY_ACCEPTANCE_ENFORCED=true` until 1.7.x is the version people are on.

---

# Release notes — v1.7.0 (versionCode 14)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.7.0

• Book for Later: schedule sessions ahead of time on its own page
• Cookie choice: analytics in the app only runs if you tap Allow
• Updated Terms and Privacy Policy, with a one-time prompt to review and accept them
• Learners (or their guardians) can choose in Settings whether their age and learning goals are shown anonymously on our website
• Clearer wording, headings and error messages throughout
• Stability improvements
```

---

## Internal changelog — v1.7.0 (versionCode 14)

Built from frontend main@88b6da1e (38 commits since v1.6.2). `NEXT_PUBLIC_ENABLE_WINGTIME=true` kept.
Needs backend master@eb6d7f8+ (already live) and Cloud Run `TERMS_VERSION`/`PRIVACY_VERSION`/`*_MIN_VERSION`=2026-11-05 (set).

- Cookie card now shown in the app; Google Analytics waits for Allow (`utils/consent.ts`); PostHog never runs in the app.
- Terms/Privacy acceptance is recorded (version + time) at the last onboarding step (`POST /policies/accept`),
  and signed-in members get a one-time "We've updated our Terms and Privacy Policy" prompt when the required
  version is newer than what they accepted (`GET /policies/status`).
- Learner Settings: "Share my learning goals anonymously" switch (on by default; `PUT /learner/{id}/showcase_consent`).
  Onboarding asks the same question plus an optional one-sentence statement.
- Landing-page work (Learner Stories marquee, sticky header, Features page, server-rendered SEO) ships in the bundle but mainly matters on the website.
- Book for Later page; wording/heading/error-message consistency pass; legal text rewritten.
- Onboarding submit calls `POST /policies/accept` first. **Do not set `POLICY_ACCEPTANCE_ENFORCED=true` on Cloud Run
  until 1.7.0 is the version people are on** - older builds (<= 1.6.2) never call it and would be blocked at the last
  onboarding step.

---

# Release notes — v1.6.2 (versionCode 13)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.6.2

• WingTime: volunteers can host short 30-minute group sessions and learners can sign up
• Volunteers can pause new requests or limit how many wait at once
• Add a reason when declining a request; the other person sees it
• Booking greys out times that overlap your own sessions
• Block or report a person, message or session
• Quicker, optional feedback questions after a session
• Stability improvements
```

---

## Internal changelog — v1.6.2 (versionCode 13)

Identical code to 1.6.1 (versionCode 12). Re-versioned only because Play Console would not let
12 be re-attached after its production submission was cancelled. Contains WingTime
(`NEXT_PUBLIC_ENABLE_WINGTIME=true` in `.env.mobile`). Do not upload 12 and 13 together.

---

# Release notes — v1.6.1 (versionCode 12)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.6.1

• WingTime: volunteers can host short 30-minute group sessions and learners can sign up
• Volunteers can pause new requests or limit how many wait at once
• Add a reason when declining a request; the other person sees it
• Booking greys out times that overlap your own sessions
• Block or report a person, message or session
• Quicker, optional feedback questions after a session
• Stability improvements
```

---

## Internal changelog — what 1.6.1 contains

Everything in 1.6.0 (below) plus WingTime: `NEXT_PUBLIC_ENABLE_WINGTIME=true` in `.env.mobile`
(backend `WINGTIME_ENABLED` is already on in production). Version: versionCode 12 / 1.6.1.
Supersedes 1.6.0 (versionCode 11), which did not include WingTime - do not upload both.

---

# Release notes — v1.6.0 (versionCode 11)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.6.0

• Volunteers can pause new requests or limit how many wait at once
• Add a reason when declining a request; the other person sees it
• Booking greys out times that overlap your own sessions
• Block or report a person, message or session
• Quicker, optional feedback questions after a session
• Faster, smoother screens and stability improvements
```

---

## Internal changelog — what 1.6.0 contains

Covers everything since 1.5.0, built from `main@4c227163`.

- Decline reason, request pause/cap, "No answer in time" notices, goals in the approval drawer, "no open times" note
- Block a member (Settings to manage), report a person / message / session
- Feedback v2 (one-tap questions), bell panel outcomes, wrong-date booking fix
- Big dependency upgrade: Next 16, React 19, MUI 9, antd 6 - **smoke-test on a device** (login, booking, pickers, modals)
- WingTime screens exist but stay hidden (flag off)
- Needs the matching backend live (deployed 2026-10-29)
- Version bumped: `android/app/build.gradle` versionCode 11 / versionName 1.6.0, `.env.mobile` 1.6.0

---

# Release notes — v1.5.0 (versionCode 10)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.5.0

• Book for Later: pick from a volunteer's available times and add what to prepare
• My Sessions now shows your sessions in three easy-to-scan columns
• Clearer guidance and friendlier empty and error messages across the app
• New "How did you hear about us?" question when you sign up
• Stability improvements
```

---

## Internal changelog — what 1.5.0 contains

Covers everything since 1.4.0 (`ad4b2fcc`), built from `main@400f1757`.

- **Book for Later**: availability dropdown, learning goal + preparation note merged into one required field, Profile label
- **My Sessions**: three independently scrolling columns instead of tabs
- **UX copy/guidance**: shared InfoTip/PageIntro, central copy constants, clearer empty/error states and names on Community, Resources, Messages, My Volunteers/Learners
- **Onboarding**: required "How did you hear about us?" question (Handshake first) on the volunteer and learner forms
- Volunteer propose form uses the Available Times dropdown; learner picture shown as required; About tab
- CSP now allows Google Analytics hosts; official support phone set for the mobile build
- Web-only in this range (no app effect): SEO share image / structured data, careers form revamp, About page team update
- Needs the matching backend changes live (onboarding question, booking fields): confirm before release
- Version bumped: `android/app/build.gradle` versionCode 10 / versionName 1.5.0, `.env.mobile` 1.5.0

---

# Release notes — v1.4.0 (versionCode 7)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.4.0

• Log in or sign up with any email address: no Google account needed
• Request changes to your profile after you're approved, and track the review
• Clearer My Sessions page and other small fixes
• Stability improvements
```

---

## Internal changelog — what 1.4.0 contains

Covers everything since 1.3.1 (`main@ea8da22c`; the 1.3.1 tag was `4688115`).

- **Email + password sign-in** for people without a Google account: email is verified with a 6-digit emailed
  code, then a password is chosen. Strict email validation (Gmail rules, domain check), password rules, lockout
  after 5 wrong attempts, forgot-password via the same code. Google sign-in is unchanged. Needs the backend
  deployed first (it is: `master@ce6d5b4`)
- **Edit Profile -> admin-reviewed change requests** for approved members
- Consistency / contract fixes: notifications mark-as-read, replies in Community, login 403 reason shown,
  expired open instant sessions offer Withdraw, logout waits for push-token unregister
- My Sessions empty state no longer shows a duplicate "Add New Session" button
- iOS groundwork is in the code (platform-aware push, Donate hidden on iOS); no effect on Android
- Version bumped: `android/app/build.gradle` versionCode 7 / versionName 1.4.0, `.env.mobile` 1.4.0

---

# Release notes — v1.3.1 (versionCode 6)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.3.1

• Deleting your account now fully clears your data from the device
• Updated privacy policy inside the app
• Smaller fixes and stability improvements
```

---

## Internal changelog — what 1.3.1 contains

Covers everything since 1.3.0 (`main@c60680f`, bundle of 2026-10-08).

- **Delete Account** uses the same cleanup as a normal log out (cookies plus the stored auth backup and
  persisted store) and does a full page load in the app, so the deleted user's cached data does not stay in
  memory; a confirmation is shown after the reload
- In-app privacy policy matches the website (Mobile App Information, special-needs info is required,
  volunteer background information)
- `.env.mobile` version corrected to 1.3.1 (it still said 1.2.0, so crash reports carried the wrong release)
- Manifest: `READ_/WRITE_EXTERNAL_STORAGE` limited to API 32 and below (they are inert on Android 13+ and
  drew broad-storage scrutiny)

---

# Release notes — v1.3.0 (versionCode 5)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.3

• Reschedule an accepted session from My Sessions or the calendar
• New My Schedule: next-session banner, search, filters and full history
• Join opens 3 minutes before a session starts
• See your session partner's local time when time zones differ
• Softer button colours and one Notifications settings card
• Clearer error messages and many booking and Community fixes
```

*(~430 chars.)*

---

## Internal changelog — what 1.3.0 contains

Covers everything since 1.2.0 (`main@a330bd3`). Server-side changes (reschedule rules,
conflict checks, full Past history, time-zone fields on session lists) are live for every
client through the shared API; the items below are what the app build itself changes.

**New**
- Reschedule an accepted, not-yet-started session (My Sessions, volunteer Availability rows,
  desktop calendar popover and mobile calendar sheet); the original stays booked until accepted
- My Schedule redesign: next-session banner, date groups, search + status filter, Past "Show more",
  other participant's time zone, "meeting link not available" note
- One Notifications settings card (push + instant-session email)
- Dismissible profile-completion reminder (< 80%, hides for a week)

**Fixes / behaviour**
- Join button available only 3 minutes before the start, everywhere (focusable, names its session)
- Global error toast + Sentry report for unhandled failures
- Community / booking race / time-zone Join / cancelled-blocks-slot fixes from the QA click-through
- Consistent wording and headings; softer slate (not black) for common action buttons
- Removed duplicate empty-state buttons; landing header no longer lists For Learners / For Volunteers

**Excluded from the mobile build (verify in the synced bundle)**
- `/dev-login` route and its strings; no localhost API URL

---

# Release notes — v1.2.0 (versionCode 4)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.2

• Time picker OK button now always saves your choice
• Clearer messages when something fails to load or send
• Consistent wording and dates across the app (e.g. 28 Sep 2026)
• Only see sessions and tutors from your own country
• Fixed profile labels, missing avatars and a few crashes
• Faster tutor search, now including skills like Guitar or Piano
• Accessibility improvements for keyboard and screen-reader users
```

*(~440 chars.)*

---

## Internal changelog — what 1.2.0 contains

Bundle synced 2026-09-29 from `main@a330bd3`. Covers everything since 1.1.0 (`482e125`).
Server-side changes (same-country rule, deleted-account session revocation, rate
limits, search/sort) are already live for every client via the shared API; the items
below are what the app build itself changes.

**Fixes**
- MUI time picker OK was silently reverted (schedule + New Instant Session modals)
- Hydration mismatch on every private page (cookies read during render) + follow-ups
- antd button wave threw "reactRender is not a function" on every click
- Learner mobile profile showed volunteer stat labels; avatar fallbacks; "undefined undefined" names
- Chat send feedback / wrong recipient; meeting-modal recipient cache; silent accept failures
- Error states instead of empty lists when a request fails; session-expiry handling
- Adult volunteer age 18 (was 21), matching the backend
- Native `window.confirm` replaced with the app's confirm modal (instant sessions)

**Copy / UX**
- "session" terminology everywhere; one date format (`28 Sep 2026`)
- Production-readiness: unreachable blog/donate pages, SEO metadata, 404/error pages

**Accessibility**
- ~30 click-only div/span targets made keyboard-accessible
- Select / date-picker / contact inputs associated with their labels

**Excluded from the mobile build (verified in the synced bundle)**
- `/dev-login` route and its strings; no localhost API URL

---

# Release notes — v1.1.0 (versionCode 3)

## "What's new" text  *(Play limit: 500 chars per language)*

```
What's new in 1.1

• See why you were matched — a new "Why You Matched" panel on profiles
• Add any accepted session straight to your calendar
• Download your volunteer hours certificate
• Download a copy of your own data from Settings
• All your notification settings now in one place
• View your donation history
• Accessibility improvements across cards, modals and forms
• Updated core libraries and added crash reporting
```

*(~420 chars.)*

---

## Internal changelog — what 1.1.0 contains

Covers everything since versionCode 1.

**Play Console state, confirmed 2026-09-21:** versionCode 1 (1.0.0) is *Inactive*;
**versionCode 2 (1.0.1) is live on the Internal testing track**, full roll-out, uploaded
10 Sept 2026. **Production has never been published — it is still a Draft, 0 of 177
countries.** So versionCode 3 is both correct and required (it must exceed 2), and this
upload is still a *first production release*, not an update: the full store-listing /
data-safety / content-rating gate in `09` applies, and new-app review can take ~14 days.

**New features**
- "Why You Matched" panel on volunteer/learner profile views
- "Add to calendar" `.ics` export on accepted sessions
- "Download my data" self-export in Settings
- "Download certificate" for volunteer hours
- Unified "Notification Preferences" section in Settings
- Donation history page + account linkage for logged-in donors
- `session_reminder` notifications now deep-link to /schedule

**Fixes**
- Volunteer discovery page crashed on a null profile picture
- Push token is now unregistered on logout, closing a cross-account leak window
- A 403 no longer force-logs-you-out; it shows a toast instead
- Stripped the transitively-merged `AD_ID` permission — the app does not use advertising ID
- Accessibility: form labels now associated with their controls; clickable cards and
  modal icons are keyboard-reachable and labelled

**Security / dependencies**
- Next.js 14.2.21 → 15.5.25 (critical RCE advisories)
- axios (SSRF bypass, prototype pollution, cookie ReDoS), js-cookie (prototype hijack),
  sharp/libvips/libheif, postcss, @capacitor/cli (tar DoS); removed unused lodash
- Sentry native plugin registered — the app had no native crash reporting before

**Privacy**
- Privacy-policy third-party list corrected (Cloud Run / Firebase / Gemini; Render removed)

---

# Release notes — v1.0.0 (versionCode 1)

## "What's new" text  *(Play limit: 500 chars per language)*

```
Welcome to MelodyWings 1.0 — free 1:1 online tutoring that connects learners with volunteer teachers.

• Get matched with a tutor who fits your goals and schedule
• Book sessions on a shared calendar, or start an Instant Session now
• Message your tutor directly
• Share and follow along in the community feed
• Sign in with Google; your contact details stay private
• Delete your account and data anytime from Settings
```

*(~430 chars.)*

For a first release you may also just use: `First public release of MelodyWings.`

---

## Internal changelog — what 1.0.0 contains

Not shown on the store. For the release record / internal testers.

**Accounts & onboarding**
- Google Sign-In (native via `@capgo/capacitor-social-login`)
- Learner and volunteer onboarding + verification flow; DOB (13+), profile photo
- Email / phone hidden from other users on all profile views

**Matching & discovery**
- Volunteer↔learner matching with an AI-generated shortlist (server-side Gemini)
- Tiered volunteer search; academic / non-academic skill filters

**Sessions**
- Scheduled sessions on a shared calendar with conflict checks
- Instant Sessions (claim / unclaim / withdraw, calendar + notification cleanup)
- Mark-complete time gate; feedback & ratings

**Community & messaging**
- Community feed with text, image, and video posts; comments; reporting & moderation
- 1:1 chat between matched learners and volunteers, with notifications

**Platform**
- Push notifications (FCM) for sessions, chat, matches
- Resources library, donations (external), testimonials
- Full Aug-2026 security pass: authz on all CRUD routes, JWT audience checks,
  `safeHref()` on user links, PII no longer logged
- **Mobile hardening for this release:** `/dev-login` excluded from the build,
  production env pinned via `.env.mobile`, WebView remote debugging off,
  cleartext traffic disabled

---

## Versioning policy going forward

- `versionCode` **must increase by 1** for every upload to any track (internal → prod).
- Bump both `android/app/build.gradle` (`versionCode`, `versionName`) — it is the
  source of truth; `package.json` `version` is informational.
- Keep `NEXT_PUBLIC_CURRENT_VERSION` in `.env.mobile` in sync with `versionName`.
