import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type AppConfigShape = {
  name?: string;
  slug?: string;
  scheme?: string | string[];
  version?: string;
  ios?: { bundleIdentifier?: string };
  android?: {
    package?: string;
    versionCode?: number;
    permissions?: string[];
    blockedPermissions?: string[];
  };
  experiments?: { baseUrl?: string };
};

const configSource = readFileSync(new URL("../app.config.ts", import.meta.url), "utf8");
const oauthSource = readFileSync(new URL("../constants/oauth.ts", import.meta.url), "utf8");

function readString(source: string, key: string): string | undefined {
  return source.match(new RegExp(`\\b${key}:\\s*"([^"]*)"`))?.[1];
}

function readConfigFromSource(): AppConfigShape {
  const envBlock = configSource.match(/const env = \{([\s\S]*?)\n\};/)?.[1] ?? "";
  const androidBlock = configSource.match(/android: \{([\s\S]*?)\n  \},\n  web:/)?.[1] ?? "";
  const readEnv = (key: string) => readString(envBlock, key);
  const readAndroidList = (key: string) => {
    const body = androidBlock.match(new RegExp(`\\b${key}:\\s*\\[([\\s\\S]*?)\\]`))?.[1] ?? "";
    return [...body.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  };

  return {
    name: readEnv("appName"),
    slug: readEnv("appSlug"),
    scheme: readEnv("scheme"),
    version: configSource.match(/^\s*version: "([^"]+)"/m)?.[1],
    ios: { bundleIdentifier: readEnv("iosBundleId") },
    android: {
      package: readEnv("androidPackage"),
      versionCode: Number(androidBlock.match(/^\s*versionCode: (\d+)/m)?.[1]),
      permissions: readAndroidList("permissions"),
      blockedPermissions: readAndroidList("blockedPermissions"),
    },
    experiments: { baseUrl: configSource.match(/baseUrl: "([^"]+)"/)?.[1] },
  };
}

async function loadAppConfig(): Promise<AppConfigShape> {
  try {
    const imported = await import("../app.config");
    return imported.default as AppConfigShape;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!message.includes("load-env")) throw error;
    return readConfigFromSource();
  }
}

const appConfig = await loadAppConfig();

const BLOCKED_PERMISSIONS = [
  "android.permission.RECORD_AUDIO",
  "android.permission.SYSTEM_ALERT_WINDOW",
  "android.permission.READ_EXTERNAL_STORAGE",
  "android.permission.WRITE_EXTERNAL_STORAGE",
  "android.permission.MODIFY_AUDIO_SETTINGS",
];

describe("هوية بناء Rafeeq Al-Darb", () => {
  it("يستخدم الاسم العربي والـscheme والـpackage الثابتة", () => {
    expect(appConfig.name).toBe("Rafeeq Al-Darb");
    expect(appConfig.slug).toBe("suly");
    expect(appConfig.scheme).toBe("rafeeq");
    expect(appConfig.android?.package).toBe("cloud.suly.rafeeq");
    expect(appConfig.ios?.bundleIdentifier).toBe("cloud.suly.rafeeq");
    expect(appConfig.name).toBe("Rafeeq Al-Darb");
    expect(appConfig.android?.package).toMatch(/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/);
  });

  it("يحجب الصلاحيات الخمس المطلوبة ولا يعلن أيًا منها كصلاحية مسموحة", () => {
    const blocked = appConfig.android?.blockedPermissions ?? [];
    const permissions = appConfig.android?.permissions ?? [];

    expect(blocked).toHaveLength(BLOCKED_PERMISSIONS.length);
    for (const permission of BLOCKED_PERMISSIONS) {
      expect(blocked).toContain(permission);
      expect(permissions).not.toContain(permission);
    }
  });

  it("يزيل هوية Manus القديمة ويحافظ على أرقام الإصدار ومسار الويب", () => {
    expect(`${appConfig.scheme} ${appConfig.android?.package} ${oauthSource}`).not.toMatch(/manus/i);
    // بطلب من المالك: إصدار الإطلاق النهائي 2.0.0 يُطبق في آخر بناء من الطابور،
    // ورقم البناء يزيد تلقائيًا مع كل بناء (1000 + رقم تشغيل سير البناء في CI)
    // حتى يقبل أندرويد التحديث فوق النسخة السابقة.
    expect(appConfig.version).toBe("2.2.0");
    expect(appConfig.android?.versionCode).toBeGreaterThanOrEqual(1004);
    // الموقع على النطاق rafeeq.suly.cloud من الجذر، فلا مسار فرعي
    expect(appConfig.experiments?.baseUrl).toBeUndefined();
  });
});
