/**
 * Google Drive backup configuration. These are OAuth *client IDs*: they are public by design (not secrets).
 * Fill them from Google Cloud Console (see docs/GOOGLE_DRIVE_SETUP.md), or set the EXPO_PUBLIC_* env vars at build time.
 * While they are empty, the Drive card in Backup says "not set up yet" and everything else keeps working.
 */
export const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "670627603473-ui8eldobjl2gvmkfk7a00g198psn3km0.apps.googleusercontent.com";
export const GOOGLE_ANDROID_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? "670627603473-l13fmjmslqjgcn1sc11epfr3sd3mj0oe.apps.googleusercontent.com";
export const ANDROID_PACKAGE = "cloud.suly.rafeeq";

/** Only the app's hidden private folder in the user's Drive. No access to any other Drive file. */
export const DRIVE_APPDATA_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
export const GOOGLE_SCOPES = `${DRIVE_APPDATA_SCOPE} openid email`;
