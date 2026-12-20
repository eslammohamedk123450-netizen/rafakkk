import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../components/web-app-notice.tsx", import.meta.url), "utf8");
const strings = [...src.matchAll(/"([^"{}]*[ء-ي][^"{}]*)"/g)].map((m) => m[1]);

describe("تنبيه ميزات التطبيق على الويب", () => {
  it("يذكر الأذان والمنبه والصوتيات الكبيرة بنص عربي بلا إنجليزي", () => {
    const all = strings.join(" ");
    for (const word of ["الأذان", "المنبه", "الصوتيات الكبيرة", "تطبيق أندرويد"]) expect(all).toContain(word);
    expect(all.replace(/APK|Rafeeq Al-Darb/g, "")).not.toMatch(/[A-Za-z]/);
  });
  it("لا يظهر إلا على الويب", () => {
    expect(src).toContain('Platform.OS !== "web"');
  });
});
