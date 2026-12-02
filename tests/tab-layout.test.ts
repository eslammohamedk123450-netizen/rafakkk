import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

describe("تنظيم التابات", () => {
  it("يعرض التابات الخمسة بالترتيب المطلوب من اليمين إلى اليسار", () => {
    const layout = source("../app/(tabs)/_layout.tsx");
    const navItems = layout.match(/const navItems: NavItem\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? "";
    const routes = [...navItems.matchAll(/route: "([^"]+)"/g)].map((match) => match[1]);

    expect(routes).toEqual(["index", "quran", "adhkar", "prayer", "explore"]);
    expect(layout).not.toMatch(/name="quran" options=\{\{ href: null \}\}/);
    expect(layout).toContain('name="favorites" options={{ href: null }}');
    expect(layout).toContain('name="achievements" options={{ href: null }}');
    expect(layout).toContain('route: "quran", label: "tab.quran", icon: "book-open-page-variant"');
    expect(layout).toContain('route: "explore", label: "tab.more", icon: "dots-horizontal"');
  });

  it("يزيل العناصر المكررة من قائمة المزيد", () => {
    const explore = source("../app/(tabs)/explore.tsx");
    for (const route of [
      "/(tabs)/adhkar",
      "/quran-reader",
      "/audio",
      "/qibla",
      "/hijri-calendar",
      "/prayer-guide",
    ]) {
      expect(explore).not.toContain(route);
    }
    for (const title of ["وردي اليوم", "أوقات الصلاة", "اتجاه القبلة", "التقويم الهجري", "شرح الصلاة", "أذكار المسلم", "القرآن الكريم", "إذاعة القرآن"]) {
      expect(explore).not.toContain(title);
    }
  });

  // بطلب المستخدم (١ ديسمبر ٢٠٢٦): مدخل مقصود لأدوات الصلاة في قائمة المزيد مع بقاء تبويب الصلاة كما هو
  it("يعرض مدخل أدوات الصلاة في قائمة المزيد ويفتح قسم الصلاة", () => {
    const explore = source("../app/(tabs)/explore.tsx");
    expect(explore).toContain('title: "أدوات الصلاة"');
    expect(explore).toContain('route: "/(tabs)/prayer"');
  });

  it("يفتح زر المفضلة من شاشة الأذكار", () => {
    expect(source("../app/(tabs)/adhkar.tsx")).toContain('router.push("/(tabs)/favorites")');
  });

  it("يعرض مسارات أدوات الصلاة الثلاث", () => {
    const prayer = source("../app/(tabs)/prayer.tsx");
    expect(prayer).toContain('route: "/qibla"');
    expect(prayer).toContain('route: "/prayer-guide"');
    expect(prayer).toContain('route: "/hijri-calendar"');
  });
});
