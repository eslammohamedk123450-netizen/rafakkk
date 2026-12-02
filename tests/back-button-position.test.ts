import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");

describe("موضع أزرار الرجوع والتنقل", () => {
  it("زر الرجوع العائم أعلى الشاشة لا أسفلها", () => {
    const source = read("components/suly-ui.tsx");
    const block = source.slice(source.indexOf("export function FloatingBackButton"), source.indexOf("export function AppScreen"));
    expect(block).toContain("top: 8");
    expect(block).not.toContain("bottom:");
  });

  it("المصحف: أزرار السابقة والتالية في أسفل الصفحة والرجوع في الأعلى", () => {
    const source = read("app/quran-reader.tsx");
    const lastNext = source.lastIndexOf('title="التالية"');
    const textEnd = source.indexOf("حجم الخط");
    expect(lastNext).toBeGreaterThan(textEnd);
    expect(source).toContain("showBack");
    expect(source).toContain("scrollTopKey={page}");
  });
});

describe("عرض المحتوى على الشاشات العريضة", () => {
  it("كل الشاشات تحدّ عرض المحتوى بـ contentColumn", () => {
    for (const file of ["components/suly-ui.tsx", "components/section-browser.tsx", "app/hijri-calendar.tsx", "app/zakat-calculator.tsx"]) {
      expect(read(file)).toContain("...contentColumn");
    }
    expect(read("components/suly-ui.tsx")).toContain("CONTENT_MAX_WIDTH = 720");
  });
});
