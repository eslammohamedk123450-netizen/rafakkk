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
  it("خدمة العمل تحفظ ملف الوصف والأيقونات مسبقًا لتعمل بلا إنترنت", () => {
    const sw = rd("public/sw.js");
    expect(sw).toContain("manifest.webmanifest");
    expect(sw).toContain("icons/icon-192.png");
    expect(sw).toContain("icons/icon-512.png");
    expect(sw).toContain("icons/apple-touch-icon.png");
    expect(sw).toContain("favicon.ico");
  });
  it("وسوم تثبيت آيفون تجعل الإضافة إلى الشاشة الرئيسية تعمل كتطبيق مستقل", () => {
    const src = rd("lib/pwa.ts");
    expect(src).toContain('name: "mobile-web-app-capable", content: "yes"');
    expect(src).toContain('name: "apple-mobile-web-app-capable", content: "yes"');
    expect(src).toContain('name: "apple-mobile-web-app-title", content: "Rafeeq Al-Darb"');
    expect(src).toContain("apple-mobile-web-app-status-bar-style");
  });
  it("ملف الوصف يثبّت الاتجاه الطولي مثل التطبيق", () => {
    expect(manifest.orientation).toBe("portrait");
  });
  it("زر التثبيت بنص عربي بلا إنجليزي", () => {
    const src = rd("lib/i18n/ui-ar.ts");
    const texts = [...src.matchAll(/"pwa\.(?:install|iosHint)": "([^"]*)"/g)].map((m) => m[1]).join(" ");
    expect(texts.replace(/Rafeeq Al-Darb/g, "")).not.toMatch(/[A-Za-z]/);
    expect(texts).toContain("إلى الشاشة الرئيسية");
    expect(rd("components/pwa-install-button.tsx")).not.toMatch(/[ء-ي]/);
  });
});
