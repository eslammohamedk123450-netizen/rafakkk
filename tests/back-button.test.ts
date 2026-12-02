import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

const secondaryScreens = [
  "../components/section-browser.tsx",
  "../app/hijri-calendar.tsx",
  "../app/islamic-stories.tsx",
  "../app/prayer-guide.tsx",
  "../app/qibla.tsx",
  "../app/settings.tsx",
  "../app/audio.tsx",
  "../app/quran-reader.tsx",
  "../app/hadith.tsx",
  "../app/(tabs)/favorites.tsx",
  "../app/(tabs)/achievements.tsx",
];

const primaryTabs = [
  "../app/(tabs)/index.tsx",
  "../app/(tabs)/quran.tsx",
  "../app/(tabs)/adhkar.tsx",
  "../app/(tabs)/prayer.tsx",
  "../app/(tabs)/explore.tsx",
];

describe("الرجوع الموحد", () => {
  it("يعرض زر الرجوع الموحد في كل شاشة ثانوية مطلوبة", () => {
    for (const path of secondaryScreens) {
      expect(source(path), path).toMatch(/showBack|<BackButton\b/);
    }
  });

  it("يستخدم سهم الرجوع العربي ومساحة لمس ٤٤ ويعود للاستكشاف عند غياب سجل سابق", () => {
    const ui = source("../components/suly-ui.tsx");
    expect(ui).toContain('accessibilityLabel={t("common.back")}');
    expect(ui).toContain('name={backArrow()}');
    expect(ui).toContain("width: 44");
    expect(ui).toContain("height: 44");
    expect(ui).toContain("router.canGoBack()");
    expect(ui).toContain('router.replace("/(tabs)/explore"');
  });

  it("يعيد القصص والقارئ المفتوح إلى قائمته الداخلية", () => {
    expect(source("../app/islamic-stories.tsx")).toContain("onBack={closeStory}");
    expect(source("../app/audio.tsx")).toContain("onBack={selectedReciter && section === \"reciters\" ? returnToReciters : undefined}");
  });

  it("لا يضيف سهم رجوع إلى التابات الأساسية", () => {
    for (const path of primaryTabs) {
      expect(source(path), path).not.toMatch(/showBack|<BackButton\b/);
    }
  });

  it("يزيل زر الرجوع القديم من قارئ القرآن والإعدادات", () => {
    expect(source("../app/quran-reader.tsx")).not.toContain("الورد</Text>");
    expect(source("../app/settings.tsx")).not.toContain('name="arrow-left"');
  });
});
