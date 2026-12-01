import { describe, expect, it } from "vitest";
import { PRAYER_GUIDE_SECTIONS } from "../lib/content/prayer-guide";

describe("prayer guide khushu and madhhab details", () => {
  it("keeps general khushu guidance free of source references", () => {
    const section = PRAYER_GUIDE_SECTIONS.find((item) => item.id === "khushu");
    expect(section).toBeDefined();
    expect(section?.intro).toBe("إرشادات عامة تساعد على الخشوع، وليست نصًا من مصدر معين");
    expect(section).not.toHaveProperty("source");
    for (const item of section?.items ?? []) {
      expect(item).not.toHaveProperty("source");
    }
  });

  it("states that the well-known Maliki position does not recite basmala in obligatory prayer", () => {
    const section = PRAYER_GUIDE_SECTIONS.find((item) => item.id === "differences");
    const basmala = section?.items.find((item) => item.title === "الجهر بالبسملة");
    expect(basmala?.body).toContain("المشهور عند المالكية");
    expect(basmala?.body).toContain("لا تُقرأ في صلاة الفريضة أصلًا");
    expect(basmala).toHaveProperty("source");
  });
});
