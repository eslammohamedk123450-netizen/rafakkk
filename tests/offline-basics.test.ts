import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEFAULT_ADHAN_SOUND, effectiveAdhanSound, isRemoteAdhanSound } from "../lib/adhan-tones-core";

const read = (p: string) => readFileSync(p, "utf8");

// الأساسيات تعمل بلا إنترنت: الأذان الافتراضي مضمّن، والأذكار ونص المصحف مضمّنة،
// والمحتوى الثقيل وحده يُنزَّل عند الطلب.
describe("العمل بلا إنترنت", () => {
  it("الأذان الافتراضي مضمّن في الحزمة ويُجدول بلا شبكة", () => {
    expect(DEFAULT_ADHAN_SOUND).toBe("adhan_1");
    expect(read("app.config.ts")).toContain("./assets/sounds/adhan_1.mp3");
    // الجدولة تحسم الصوت من الملفات المحلية قبل أي شيء آخر.
    expect(read("lib/notifications/index.ts")).toContain("resolveAdhanForScheduling");
    // والخدمة الأصلية ترجع إلى المورد المضمّن إن غاب الملف.
    expect(read("modules/suly-adhan/android/src/main/java/expo/modules/sulyadhan/AdhanService.kt")).toContain('getIdentifier("adhan_1", "raw", packageName)');
  });

  it("الصوت الإضافي لا يُختار قبل اكتمال تنزيله", () => {
    // غير محمّل: يرجع الافتراضي المضمّن، فلا أذان على ملف مفقود.
    expect(effectiveAdhanSound("adhan_2", [])).toBe("adhan_1");
    // الاختيار ينتظر نتيجة التنزيل ثم يختار فقط عند النجاح.
    const prayer = read("app/(tabs)/prayer.tsx");
    expect(prayer).toContain("if (!(await startToneDownload(id))) return;");
    expect(prayer).toContain("selectAdhanSound(id)");
    // التنزيل لا يُعدّ ناجحًا إلا بردّ 2xx، ويحذف أي بقايا عند الفشل.
    const tones = read("lib/adhan-tones.ts");
    expect(tones).toContain("result.status >= 200 && result.status < 300");
    expect(tones).toContain("deleteAsync(uri, { idempotent: true })");
  });

  it("الأذكار ونص المصحف مضمّنة، والمحتوى الثقيل وحده يُنزَّل", () => {
    expect(read("lib/quran/index.ts")).toContain('assets/quran/quran-data.json');
    const adhkar = read("lib/content/adhkar-pack.ts");
    expect(adhkar).toContain("packDataSync");
    expect(adhkar).toMatch(/BUILTIN|builtin/);
    // شاشة محوّلة إلى التنزيل عند الطلب: لا تستورد محتواها المضمّن.
    const personalities = read("app/personalities.tsx");
    expect(personalities).toContain("sections={[]}");
    expect(personalities).not.toContain("PERSONALITIES_SECTIONS");
  });

  it("شاشة بلا حزمة تعرض بطاقة تنزيل ولا تعرض محتوى ناقصًا", () => {
    const browser = read("components/section-browser.tsx");
    expect(browser).toContain("useOnDemandSections");
    expect(browser).toContain("if (onDemand && arabicSections.length === 0)");
    const ondemand = read("lib/content-packs/ondemand.ts");
    expect(ondemand).toContain('setState("error")');
    expect(ondemand).toContain("if (!ok)");
  });

  it("الأصوات الإضافية خارج قائمة الاختيار ما دامت حقوقها غير محسومة", () => {
    expect(isRemoteAdhanSound("adhan_2")).toBe(false);
    expect(read("app/(tabs)/prayer.tsx")).toContain("ADHAN_OPTIONS");
  });
});
