# Google Drive backup: design and setup

## What it does
Each user connects their own Google account. The app saves the existing backup JSON (same format as Backup and restore, same "Check backup" validation) as one file, `rafeeq-backup.json`, in the hidden app-private `appDataFolder` of that user's Drive. Restore on another device = connect the same account, tap "Restore from Drive". No server of ours.

## Decisions
- Scope: `https://www.googleapis.com/auth/drive.appdata` (+ `openid email` to show the account). appDataFolder is invisible to the user's file list and the app cannot read any other Drive file. It is a non-sensitive scope, so no Google security assessment, only normal consent-screen publishing.
- Web/PWA: Google Identity Services token client (script from accounts.google.com). Needs a Web OAuth client ID. Token about 1 hour, kept in memory. Silent renewal works only while the browser's Google session allows it, otherwise the user taps Connect again. Auto backup on web runs only while the app is open.
- Android: authorization code + PKCE in the system browser (expo-web-browser + expo-crypto), Android OAuth client (package + SHA-1), custom URI scheme `cloud.suly.rafeeq:/oauth2redirect`. No client secret. Refresh token in expo-secure-store. No native Google SDK, so no new native module except expo-network (Wi-Fi check).
  - Risk: Google disables custom URI schemes for Android clients by default. The setting must be enabled in the client's Advanced settings (step below). Google also recommends its native Credential Manager / Authorization API. If Google blocks the custom scheme, fallback is `@react-native-google-signin/google-signin` (native module, needs a rebuild). Only `lib/backup/drive-auth.ts` would change.
- Free: Drive API has no cost. Default quotas (12,000 requests/min per project) are far above one small file per user per day. Storage counts against the user's own 15 GB, not ours.
- File size: the backup is plain JSON, tens of KB. Fine to upload whole.
- Offline: nothing blocks the app. Failed backup shows a message and retries on next app start/foreground. Auto backup is silent and never opens a sign-in window.
- Conflicts: the device remembers the Drive `modifiedTime` it last synced. If Drive has a different one (another device wrote), manual backup asks before replacing, auto backup pauses and says so. A fresh install that finds an existing cloud copy cannot overwrite it by backing up first. Restore always shows a summary and asks before replacing local data. Whole-file, last-confirmed-writer wins (no field merge in phase 1).
- Auto backup: at most once per 20 hours, only when data changed, Wi-Fi only by default (detected on Android; web cannot detect it and treats it as allowed).
- Sync state (email, last time, last remote version, toggles) is stored on the device outside the app store, so it is never inside a backup.

## Google Cloud Console checklist (Suly)
1. Go to console.cloud.google.com, create a project (e.g. "Rafeeq").
2. APIs & Services > Library > "Google Drive API" > Enable.
3. APIs & Services > OAuth consent screen (Google Auth Platform > Branding): app name "Rafeeq Al-Darb", support email, developer email. User type External.
4. Data Access > Add or remove scopes: add `.../auth/drive.appdata`, `openid`, `.../auth/userinfo.email`. Save.
5. Audience: while "Testing", only listed test users (max 100) can connect and Google expires their refresh tokens after 7 days. For real users, click "Publish app" (In production). With only non-sensitive scopes this needs no verification. Do not add a logo or extra sensitive scopes unless you want to go through brand verification.
6. Clients > Create client > **Web application** (for the PWA). Authorized JavaScript origins: `https://eslammohamedk123450-netizen.github.io` (current site, origin only, no path) and `https://rafeeq.suly.cloud` if the PWA is served there. No redirect URI needed. Copy the Client ID.
7. Clients > Create client > **Android**. Package name `cloud.suly.rafeeq`. SHA-1 of the key that signs the release APK (the `rafeeq` keystore from GitHub secrets): `keytool -list -v -keystore <file> -alias rafeeq` and copy "SHA1". If you also install builds signed by another key (debug, Play App Signing), add a separate Android client for each SHA-1 and use the one that matches the build you test. Open the client's Advanced settings and turn on "Enable custom URI scheme". Copy the Client ID.
8. Put the two IDs in `constants/google-drive.ts` (or set build env `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` and `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` in the GitHub Actions workflows). They are public IDs, not secrets. Rebuild web and APK.
9. Test with your own account on the APK and on the PWA: connect, back up, check the file appears (Drive has no visible file; confirm via the app's "Restore from Drive" on a second device), restore.

## Privacy page wording (suly.cloud/rafeeq/privacy.html)
Arabic: "النسخة الاحتياطية على Google Drive اختيارية. عند ربط حسابك يحفظ التطبيق ملف نسخة احتياطية واحد في مجلد خاص بالتطبيق داخل Drive الخاص بك. لا يستطيع التطبيق رؤية أي ملف آخر في Drive. لا نستلم هذه البيانات ولا نخزنها على أي خادم، وتبقى بينك وبين Google. يمكنك فصل الحساب أو حذف النسخة من داخل التطبيق، أو إزالة صلاحية التطبيق من إعدادات حسابك في Google. نطلب فقط صلاحية مجلد بيانات التطبيق وعنوان بريدك لعرض اسم الحساب."
English: "Google Drive backup is optional. When you connect your account, the app saves one backup file in a private app folder in your own Drive. The app cannot see any other Drive file. We do not receive or store this data on any server; it stays between you and Google. You can disconnect, delete the copy from inside the app, or remove the app's access in your Google account settings. We request only the app-data-folder permission and your email address (to show which account is connected). The app's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements."
Also add the Google API Services User Data Policy link and a contact email. Mention that the backup contains prayer logs, reading progress, favorites, notes/journal entries and settings.

## Phase 2 (plan, not built): downloaded media in Drive
- Do not move large media by default. appDataFolder counts against the user's quota and Drive is slow for streaming. Recommend: Quran page images and reciter audio are re-downloadable from their source, so keep them on device as a cache the user can clear (nothing to back up). Back up only a small manifest (what the user chose to keep).
- User-created content that cannot be re-downloaded (recorded radio, saved personal files): upload as separate files in appDataFolder with a manifest file (`manifest.json`: id, name, size, sha256, modifiedTime). Use resumable upload (`uploadType=resumable`), chunk 5-8 MB, Wi-Fi only, with a size cap and a visible "Drive space used" line (`about.get`, `storageQuota`).
- "Don't take device space": stream-from-Drive playback means downloading with `alt=media` to a temp cache and evicting by LRU; offline = pin item. Needs a cache manager and per-file state (local, cloud-only, both). Delete is two-sided and explicit.
- Conflicts per file are simple (content-addressed by sha256, never edited). Build order: manifest and cache manager, then recordings upload, then cloud-only mode with eviction.
- Needs the same scope (appdata). Files the user should see/share in Drive would need `drive.file`, a different consent; not recommended.
