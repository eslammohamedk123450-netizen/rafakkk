import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const rd = (p: string) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
describe("تثبيت التطبيق على الويب", () => {
  const manifest = JSON.parse(rd("public/manifest.webmanifest"));
  it("ملف الوصف كامل داخل مسار الموقع", () => {
    expect(manifest.display).toBe("standalone");
    expect(manifest.id).toBe("/");
    expect(manifest.start_url).toBe("/");
    expect(manifest.scope).toBe("/");
    expect(manifest.lang).toBe("ar");
    const sizes = manifest.icons.map((i: { sizes: string }) => i.sizes);
    expect(sizes).toContain("192x192");
    expect(sizes).toContain("512x512");
    expect(manifest.icons.some((i: { purpose: string }) => i.purpose === "maskable")).toBe(true);
  });
  it("الأيقونات موجودة", () => {
    for (const i of manifest.icons) expect(() => readFileSync(new URL("../public/" + i.src, import.meta.url))).not.toThrow();
  });
  it("خدمة العمل تحفظ الصفحة وتعيدها عند انقطاع الاتصال", () => {
    const sw = rd("public/sw.js");
    expect(sw).toContain("caches.match(BASE)");
    expect(sw).toContain('req.mode === "navigate"');
  });
  it("زر التثبيت بنص عربي بلا إنجليزي", () => {
    const src = rd("components/pwa-install-button.tsx");
    const texts = [...src.matchAll(/"([^"]*[ء-ي][^"]*)"/g)].map((m) => m[1]).join(" ");
    expect(texts).not.toMatch(/[A-Za-z]/);
    expect(texts).toContain("ثبّت التطبيق");
  });
});
