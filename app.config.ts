// Load environment variables with proper priority (system > .env)
import "./scripts/load-env.js";
import type { ExpoConfig } from "expo/config";

const env = {
  // App branding - update these values directly (do not use env vars)
  appName: "Rafeeq Suly",
  appSlug: "suly",
  // Public CDN URL used as the WebDev project logo; native image files remain bundled below.
  // Leave empty to use the default icon from assets/images/icon.png
  logoUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519664037900359/ZMWEOfyGXWmViKEE.png",
  scheme: "rafeeq",
  iosBundleId: "cloud.suly.rafeeq",
  androidPackage: "cloud.suly.rafeeq",
};

// Expo serializes this browser-safe subset into native and web bundles. The server-only
// MANUS_API_KEY and MANUS_JWT_SECRET must never enter this object.
const publicRuntime = {
  buildSha: process.env.GITHUB_SHA ?? "",
  oauthPortalUrl:
    process.env.MANUS_OAUTH_PORTAL_URL ??
    process.env.VITE_OAUTH_PORTAL_URL ??
    process.env.EXPO_PUBLIC_OAUTH_PORTAL_URL ??
    "",
  oauthServerUrl:
    process.env.MANUS_OAUTH_API_URL ??
    process.env.OAUTH_SERVER_URL ??
    process.env.EXPO_PUBLIC_OAUTH_SERVER_URL ??
    "",
  appId:
    process.env.MANUS_PROJECT_ID ??
    process.env.VITE_APP_ID ??
    process.env.EXPO_PUBLIC_APP_ID ??
    "",
  apiBaseUrl:
    process.env.NODE_ENV === "development"
      ? process.env.EXPO_PUBLIC_API_BASE_URL ?? ""
      : process.env.SULY_PUBLIC_ORIGIN ?? "https://rafeeq.suly.cloud",
};

const APP_VERSION = "2.1.0";

const config: ExpoConfig = {
  name: env.appName,
  slug: env.appSlug,
  version: APP_VERSION,
  // تحديثات OTA مستضافة على موقعنا (بدون EAS): مجلد ثابت لكل إصدار أصلي.
  runtimeVersion: { policy: "appVersion" },
  updates: {
    url: `https://rafeeq.suly.cloud/updates/${APP_VERSION}/manifest.json`,
    enabled: true,
    checkAutomatically: "ON_LOAD",
    fallbackToCacheTimeout: 0,
  },
  extra: publicRuntime,
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: env.scheme,
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
    bundleIdentifier: env.iosBundleId,
    "infoPlist": {
        "ITSAppUsesNonExemptEncryption": false
      }
  },
  android: {
    // في CI: 1000 + رقم تشغيل سير البناء (يزيد مع كل بناء) حتى يقبل أندرويد التحديث فوق النسخة السابقة.
    versionCode: Math.max(1004, Number(process.env.GITHUB_RUN_NUMBER ?? 0) + 1000),
    adaptiveIcon: {
      backgroundColor: "#213D33",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    package: env.androidPackage,
    permissions: ["POST_NOTIFICATIONS", "SCHEDULE_EXACT_ALARM", "USE_EXACT_ALARM"],
    blockedPermissions: [
      "android.permission.RECORD_AUDIO",
      "android.permission.SYSTEM_ALERT_WINDOW",
      "android.permission.READ_EXTERNAL_STORAGE",
      "android.permission.WRITE_EXTERNAL_STORAGE",
      "android.permission.MODIFY_AUDIO_SETTINGS",
    ],
    intentFilters: [
      {
        action: "VIEW",
        data: [
          {
            scheme: env.scheme,
            host: "*",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
      {
        // Google Drive backup sign-in returns to "<package>:/oauth2redirect" (Android OAuth client, custom URI scheme).
        action: "VIEW",
        data: [{ scheme: env.androidPackage, pathPrefix: "/oauth2redirect" }],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
  },
  web: {
    bundler: "metro",
    output: "single",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    "./plugins/with-android-no-lint",
    "expo-asset",
    [
      "expo-audio",
      {
        enableBackgroundPlayback: true,
      },
    ],
    "expo-router",
    "expo-sqlite",
    [
      "expo-notifications",
      {
        // أيقونة الإشعار الصغيرة: شعار رفيق أبيض على خلفية شفافة (أندرويد يرفض الأيقونة الملونة ويعرضها مربعًا).
        icon: "./assets/images/notification-icon.png",
        color: "#188D7F",
        // الأصوات المضمّنة: الافتراضي فقط + أصوات «قبل الصلاة». المؤذن الثاني والثالث
        // يُحمَّلان عند الطلب (lib/adhan-tones.ts) ويشغّلهما المسار الأصلي من ملفهما.
        sounds: [
          "./assets/sounds/adhan_1.mp3",
          "./assets/sounds/prayer_before_fajr.mp3",
          "./assets/sounds/prayer_before_dhuhr.mp3",
          "./assets/sounds/prayer_before_asr.mp3",
          "./assets/sounds/prayer_before_maghrib.mp3",
          "./assets/sounds/prayer_before_isha.mp3",
        ],
      },
    ],
    [
      "expo-location",
      {
        locationWhenInUsePermission: "نحتاج إلى موقعك لحساب مواقيت الصلاة في مدينتك.",
      },
    ],
    [
      "react-native-android-widget",
      {
        widgets: [
          {
            name: "NextPrayer",
            label: "الصلاة التالية",
            description: "الصلاة التالية ووقتها والمتبقي عليها",
            minWidth: "180dp",
            minHeight: "110dp",
            targetCellWidth: 3,
            targetCellHeight: 2,
            resizeMode: "horizontal|vertical",
            updatePeriodMillis: 1800000,
          },
        ],
      },
    ],
    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash-icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#1F3B2F",
        dark: {
          backgroundColor: "#1F3B2F",
        },
      },
    ],
    [
      "expo-build-properties",
      {
        android: {
          buildArchs: ["armeabi-v7a", "arm64-v8a"],
          minSdkVersion: 24,
          // R8 وتقليص الموارد: لا يُفعّلان في البناء العادي، بل في بناء تجريبي
          // (SULY_MINIFY=1) يُختبر على الهاتف قبل أن يصبح الافتراضي.
          ...(process.env.SULY_MINIFY === "1"
            ? { enableMinifyInReleaseBuilds: true, enableShrinkResourcesInReleaseBuilds: true }
            : {}),
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
};

export default config;
