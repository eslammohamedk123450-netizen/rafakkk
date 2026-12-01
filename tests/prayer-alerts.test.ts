import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { describe, expect, it } from "vitest";

const root = new URL("..", import.meta.url).pathname;
const notifications = readFileSync(join(root, "lib/notifications/index.ts"), "utf8");
const store = readFileSync(join(root, "lib/app-store.tsx"), "utf8");
const settings = readFileSync(join(root, "app/settings.tsx"), "utf8");
const prayer = readFileSync(join(root, "app/(tabs)/prayer.tsx"), "utf8");
const appConfig = readFileSync(join(root, "app.config.ts"), "utf8");

describe("تنبيهات الصلاة والأذان", () => {
  it("ينشئ قنوات الأصوات الثلاث وقناة التنبيه السابق ويستخدم الصوت المختار", () => {
    for (const channel of ["suly-adhan-1", "suly-adhan-2", "suly-adhan-3", "suly-prayer-before"]) {
      expect(notifications).toContain(channel);
    }
    expect(notifications).toContain("ADHAN_CHANNEL_IDS[selectedSound]");
    expect(notifications).toContain("globalPreferences.adhanSound");
    expect(notifications).toContain('sound: ADHAN_SOUND_FILES[id]');
    expect(notifications).toContain('"suly-prayer-before"');
    expect(notifications).toContain("AndroidImportance.HIGH");
    expect(notifications).toContain('"suly-prayer-silent"');
  });

  it("ينقل الإعدادات الافتراضية فقط ويحافظ على تفضيلات من ضبط تنبيهاته", () => {
    expect(store).toContain("notificationPrefsVersion");
    expect(store).toContain("isLegacyPrayerNotificationsUnchanged");
    expect(store).toContain("!preferences.enabled");
    expect(store).toContain("!item.enabled && item.atTime && item.beforeMinutes === 0 && item.followupMinutes === 0 && !item.silent");
    expect(store).toContain("beforeMinutes: 10");
    expect(store).toContain('adhanMode: "adhan"');
    expect(store).toContain("notificationPrefs: { ...current.notificationPrefs, enabled: true }");
    expect(store).toContain("followupMinutes");
  });

  it("يحتفظ بأسماء الملفات الصوتية الجديدة بأحرف لاتينية صغيرة فقط", () => {
    const files = ["adhan_1.mp3", "adhan_2.m4a", "adhan_3.mp3"];
    for (const file of files) {
      expect(file).toMatch(/^[a-z0-9_]+\.(mp3|m4a)$/);
      expect(existsSync(join(root, "assets/sounds", file))).toBe(true);
      expect(basename(join(root, "assets/sounds", file))).toBe(file);
      expect(appConfig).toContain(`./assets/sounds/${file}`);
    }
  });

  it("يعرض أسماء الخيارات الثلاثة والنصوص العربية", () => {
    for (const label of ["المؤذن الأول", "المؤذن الثاني", "المؤذن الثالث"]) {
      expect(prayer).toContain(label);
    }
    const visible = [settings, prayer].flatMap((sourceText) => {
      const textNodes = [...sourceText.matchAll(/<Text\b[^>]*>([\s\S]*?)<\/Text>/g)]
        .map((match) => match[1].replace(/\{[^}]*\}/g, " ").replace(/<[^>]+>/g, " "));
      const visibleProps = [...sourceText.matchAll(/\b(?:title|label|placeholder|accessibilityLabel)=["']([^"']*)["']/g)]
        .map((match) => match[1]);
      return [...textNodes, ...visibleProps];
    }).join(" ");
    expect(visible).not.toMatch(/[A-Za-z]/);
    expect(prayer).toContain("اختيار صوت الأذان");
    expect(settings).toContain("التنبيهات متاحة على تطبيق أندرويد");
  });
});
