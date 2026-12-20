import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import ts from "typescript";

const root = new URL("..", import.meta.url).pathname;
const notifications = readFileSync(join(root, "lib/notifications/index.ts"), "utf8") + "\n" + readFileSync(join(root, "lib/notifications/plan.ts"), "utf8");
const storeSource = readFileSync(join(root, "lib/app-store.tsx"), "utf8");
const settings = readFileSync(join(root, "app/settings.tsx"), "utf8");
const prayer = readFileSync(join(root, "app/(tabs)/prayer.tsx"), "utf8");
const appConfig = readFileSync(join(root, "app.config.ts"), "utf8");

const migrationStart = storeSource.indexOf("export function isLegacyPrayerNotificationsUnchanged");
const migrationEnd = storeSource.indexOf("export { defaultStore }", migrationStart);
if (migrationStart < 0 || migrationEnd < 0) {
  throw new Error("تعذر العثور على دوال ترحيل تفضيلات التنبيهات.");
}
const migrationModule = ts.transpileModule(storeSource.slice(migrationStart, migrationEnd), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const migrationExports: { activatePrayerNotifications?: (value: any) => any } = {};
runInNewContext(migrationModule, { exports: migrationExports });
const activatePrayerNotifications = migrationExports.activatePrayerNotifications;
if (!activatePrayerNotifications) {
  throw new Error("لم يتم تحميل دالة تفعيل تنبيهات الصلاة للاختبار.");
}

const makePrayerPreferences = () => ({
  fajr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
  dhuhr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
  asr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
  maghrib: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
  isha: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
});

const makeSavedState = () => ({
  notificationPrefsVersion: 0,
  notificationPrefs: {
    enabled: false,
    prayers: makePrayerPreferences(),
    gentleMessages: false,
    messageCategories: { prayer: false, repentance: false, istighfar: false, quran: false, dhikr: false, encouragement: false },
    messageTimes: ["09:00", "14:00", "19:00"],
    dailyLimit: 3,
    quietStart: "22:00",
    quietEnd: "07:00",
  },
});

describe("تنبيهات الصلاة والأذان", () => {
  it("ينشئ القنوات الثلاث وقناة ما قبل الصلاة ويستخدم الصوت المختار", () => {
    for (const channel of ["suly-adhan-1", "suly-adhan-2", "suly-adhan-3", "suly-adhan-alarm-1", "suly-adhan-alarm-2", "suly-adhan-alarm-3", "suly-prayer-before"]) {
      expect(notifications).toContain(channel);
    }
    expect(notifications).toContain("adhanChannelFor(selectedSound, globalPreferences.adhanLoud)");
    expect(notifications).toContain("globalPreferences.adhanSound");
    // قنوات التنبيه لا تقرأ إلا ملفات مضمّنة في الحزمة، فتوحّد الصوت الافتراضي دائمًا.
    expect(notifications).not.toContain('sound: ADHAN_SOUND_FILES[id]');
    expect(notifications.match(/sound: ADHAN_SOUND_FILES\.adhan_1/g)?.length).toBe(2);
    expect(notifications).toContain('sound: ADHAN_SOUND_FILES.adhan_1');
    expect(notifications).toContain('"suly-prayer-before"');
    expect(notifications).toContain("AndroidImportance.HIGH");
    expect(notifications).toContain('"suly-prayer-silent"');
  });

  it("يطبق الإعدادات الجديدة على من لم يغيّر تفضيلاته", () => {
    const original = makeSavedState();
    const activated = activatePrayerNotifications!(original);

    expect(activated.notificationPrefs.enabled).toBe(true);
    expect(activated.notificationPrefs.beforeMinutes).toBe(15);
    expect(activated.notificationPrefs.adhanMode).toBe("adhan");
    expect(activated.notificationPrefs.adhanSound).toBe("adhan_1");
    expect(activated.notificationPrefsVersion).toBe(2);
    for (const prayer of Object.values(activated.notificationPrefs.prayers) as Array<any>) {
      expect(prayer.enabled).toBe(true);
      expect(prayer.atTime).toBe(true);
      expect(prayer.beforeMinutes).toBe(15);
      expect(prayer.silent).toBe(false);
    }
  });

  it("يحافظ على إعدادات المستخدم الذي ضبط تنبيهاته بنفسه", () => {
    const original = makeSavedState();
    original.notificationPrefs.prayers.fajr = {
      enabled: true,
      atTime: false,
      beforeMinutes: 5,
      followupMinutes: 30,
      silent: true,
    };
    const originalPrayerPrefs = structuredClone(original.notificationPrefs.prayers);
    const activated = activatePrayerNotifications!(original);

    expect(activated.notificationPrefs.enabled).toBe(true);
    expect(activated.notificationPrefs.prayers).toEqual(originalPrayerPrefs);
    expect(activated.notificationPrefs.beforeMinutes).toBeUndefined();
    expect(activated.notificationPrefs.adhanMode).toBeUndefined();
    expect(activated.notificationPrefsVersion).toBe(2);
  });

  it("يضمّن الصوت الافتراضي فقط ويترك الباقي للتحميل عند الطلب", () => {
    const files = ["adhan_1.mp3", "adhan_2.m4a", "adhan_3.mp3"];
    for (const file of files) {
      expect(file).toMatch(/^[a-z0-9_]+\.(mp3|m4a)$/);
    }
    expect(appConfig).toContain("./assets/sounds/adhan_1.mp3");
    expect(appConfig).not.toContain("./assets/sounds/adhan_2.m4a");
    expect(appConfig).not.toContain("./assets/sounds/adhan_3.mp3");
  });

  it("يعرض أسماء الأصوات والنصوص العربية المطلوبة", () => {
    for (const label of ["المؤذن الأول", "المؤذن الثاني", "المؤذن الثالث"]) {
      expect(prayer).toContain(label);
    }
    const visible = [settings, prayer].flatMap((sourceText) => {
      const textNodes = [...sourceText.replace(/`[^`]*`/g, " ").matchAll(/<Text\b[^>]*>([\s\S]*?)<\/Text>/g)]
        .map((match) => match[1].replace(/\{[^}]*\}/g, " ").replace(/<[^>]+>/g, " "));
      const visibleProps = [...sourceText.matchAll(/\b(?:title|label|placeholder|accessibilityLabel)=["']([^"']*)["']/g)]
        .map((match) => match[1]);
      return [...textNodes, ...visibleProps];
    }).join(" ");
    expect(visible.replace(/Rafeeq Al-Darb/g, "")).not.toMatch(/[A-Za-z]/);
    expect(prayer).toContain("اختيار صوت الأذان");
    expect(settings).toContain("التنبيهات متاحة على تطبيق أندرويد");
  });
});
