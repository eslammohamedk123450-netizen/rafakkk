import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const settings = readFileSync(new URL("../app/settings.tsx", import.meta.url), "utf8");

const advancedSection = () => {
  const start = settings.indexOf("{advancedOpen ? (");
  const end = settings.indexOf(") : null}", start);
  return start >= 0 && end > start ? settings.slice(start, end) : "";
};

describe("تنظيف شاشة الإعدادات", () => {
  it("يحذف الشروحات القديمة ويختصر تنبيه أندرويد", () => {
    const removedTexts = [
      "الحساب يتم على الجهاز دون الحاجة إلى الاتصال بخادم خارجي.",
      "تُضبط المنطقة الزمنية تلقائيًا عند اختيار مدينة",
      "قد تختلف المواقيت قليلًا بين الطرق المعتمدة",
      "التذكير اللاحق اختياري، ويُلغى عند تسجيل الصلاة مكتملة",
      "بسبب أذونات النظام أو توفير البطارية؛ لا نضمن توقيتًا دقيقًا دائمًا.",
    ];

    for (const text of removedTexts) {
      expect(settings).not.toContain(text);
    }

    expect(settings).toContain("قد يؤخر أندرويد بعض التنبيهات عند تفعيل توفير البطارية.");
  });

  it("يبقي الرجوع وينقل رقم النسخة إلى أسفل الشاشة بخط صغير", () => {
    expect(settings).toMatch(/<ScreenHeading[^>]*showBack/);
    expect(settings).toMatch(/fontSize: fs\(11\)[^>]*>\{pick\("رقم النسخة"/);
    expect(settings.lastIndexOf("رقم النسخة")).toBeGreaterThan(settings.lastIndexOf("الأذونات والخصوصية"));
  });

  it("يجعل القسم المتقدم مغلقًا افتراضيًا ويضع الإعدادات المطلوبة بداخله", () => {
    const advanced = advancedSection();

    expect(settings).toContain("متقدم");
    expect(settings).toContain("useState(false)");
    expect(settings).toContain("setAdvancedOpen((open) => !open)");
    expect(settings).toContain('advancedOpen ? "chevron-up" : "chevron-down"');

    for (const text of [
      "اسم المدينة أو الموقع",
      "خط العرض",
      "خط الطول",
      "حفظ الموقع يدويًا",
      "طريقة الحساب",
      "طريقة حساب العصر",
      "رسائل لطيفة",
      "حفظ تفضيلات الرسائل",
      "تذكير بعد",
    ]) {
      expect(advanced).toContain(text);
    }

    const nameField = settings.indexOf('label={pick("اسم المدينة أو الموقع"');
    const start = settings.indexOf("{advancedOpen ? (");
    const end = settings.indexOf(") : null}", start);
    expect(nameField).toBeGreaterThan(start);
    expect(nameField).toBeLessThan(end);
  });

  it("لا يعرض نصوصًا إنجليزية في عناصر الواجهة الثابتة", () => {
    const textNodes = [...settings.matchAll(/<Text\b[^>]*>([\s\S]*?)<\/Text>/g)]
      .map((match) => match[1].replace(/\{[^}]*\}/g, " ").replace(/<[^>]+>/g, " "));
    const visibleProps = [...settings.matchAll(/\b(?:title|label|placeholder|accessibilityLabel)=["']([^"']*)["']/g)]
      .map((match) => match[1]);

    expect([...textNodes, ...visibleProps].join(" ").replace(/Rafeeq Al-Darb/g, "")).not.toMatch(/[A-Za-z]/);
  });

  it("يبقي الأقسام الظاهرة خارج المتقدم", () => {
    const outsideAdvanced = settings.replace(advancedSection(), "");

    expect(outsideAdvanced).toContain("استخدام موقعي الحالي");
    expect(outsideAdvanced).toContain("مدن شائعة");
    expect(outsideAdvanced).toContain("المظهر");
    expect(outsideAdvanced).toContain("تنبيهات الصلاة");
    expect(outsideAdvanced).toContain("الأذونات والخصوصية");
    expect(outsideAdvanced).not.toContain("حفظ الموقع يدويًا");
    expect(outsideAdvanced).not.toContain("رسائل لطيفة");
  });
});
