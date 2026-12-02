import { describe, expect, it } from "vitest";
import { searchAll } from "../lib/search";

describe("ترتيب نتائج البحث", () => {
  it("الموضوع الذي في عنوانه الكلمة يسبق مواضيع قسم يحمل الكلمة في عنوانه", () => {
    const results = searchAll("الفاتحة");
    const index = results.findIndex((entry) => entry.title === "سورة الفاتحة");
    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(3);
  });
});
