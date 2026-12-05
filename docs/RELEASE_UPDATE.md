# Release and in-app update prompt

The workflow `android-apk.yml` only uploads the APK as an Actions artifact. It does not create a GitHub Release or `latest.json`. That step is manual.

The app (Android only) reads
`https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/latest.json`
3 seconds after launch. If `versionCode` is higher than the installed one, it shows a modal with the release notes, a Download button (opens `apkUrl`), a "What's new" button and Later.

## latest.json shape

```json
{
  "versionName": "1.0.4",
  "versionCode": 1234,
  "apkUrl": "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/download/v1.0.4/rafeeq-1.0.4.apk",
  "size": 123456789,
  "notes": ["...Arabic line 1", "..."],
  "notesEn": ["...English line 1", "..."]
}
```

`notes` and `notesEn` are optional arrays of strings (max 30 lines used). If both are missing the modal shows only the version and the buttons. `size` is optional.

## Release steps

1. Set `WHATS_NEW_ID` and the items in `lib/whats-new/content.ts` (single source for the one-time dialog, the Settings "What's new" entry and the notes).
2. Make sure `version` in `app.config.ts`/`package.json` matches. `versionCode` is `max(1004, GITHUB_RUN_NUMBER + 1000)`, so read it from the built APK or the run number.
3. Build the APK (workflow on `main`), download the artifact. The workflow builds one APK per ABI plus a universal one (`rafeeq-apks-<sha7>` artifact).
   `apkUrl` in `latest.json` must be a file that installs on any phone: the universal APK (about 138MB on 2.1.0) or a build that carries both ABIs. The app's updater never looks at the device ABI; it hands `apkUrl` to the browser and then to the Android installer, so an `arm64-v8a`-only file is offered to 32-bit phones as well and their install fails with INSTALL_FAILED_NO_MATCHING_ABIS. The per-ABI APKs are for the site's manual download buttons, not for `apkUrl`.
   The site's two download buttons point at stable asset names inside the latest release, so every release must include both: the `arm64-v8a` APK as `rafeeq-arm64.apk` (light build) and the universal APK as `rafeeq.apk` (all phones). A release that misses one of them leaves that button on the site broken.
4. Generate the file: `npx tsx scripts/make-latest-json.ts --version-name 1.0.4 --version-code <N> --apk-url <APK URL> --size <bytes> > latest.json`
5. Create a GitHub Release (not a pre-release, so it is "latest"), attach the APK and `latest.json`.
6. Open the `latest.json` URL above in a browser and check it.
