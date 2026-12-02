import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

const root = new URL("../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const search = read("lib/search/index.ts");
const explore = read("app/(tabs)/explore.tsx");

const screens = readdirSync(new URL("app/", root)).filter((f) => f.endsWith(".tsx") && !f.includes("+") && !f.startsWith("_"));

describe("تغطية البحث والاستكشاف", () => {
  it("كل شاشة تعرض أقسامًا عبر SectionBrowser موجودة في البحث بنفس الأقسام", () => {
    const missing: string[] = [];
    for (const file of screens) {
      const source = read("app/" + file);
      const match = source.match(/<SectionBrowser[\s\S]*?sections=\{([A-Z0-9_]+)\}/);
      if (!match) continue;
      const route = "/" + file.replace(/\.tsx$/, "");
      const entry = new RegExp(`route: "${route}", sections: ${match[1]}\\b`);
      if (!entry.test(search)) missing.push(`${route} (${match[1]})`);
    }
    expect(missing, "شاشات بلا فهرسة في البحث").toEqual([]);
  });

  it("كل مسار في صفحة الاستكشاف له شاشة", () => {
    const routes = [...explore.matchAll(/route: "(\/[a-z0-9-]+)"/g)].map((m) => m[1]);
    expect(routes.length).toBeGreaterThan(20);
    const broken = routes.filter((r) => !existsSync(new URL(`app${r}.tsx`, root)) && !existsSync(new URL(`app${r}/index.tsx`, root)));
    expect(broken).toEqual([]);
  });

  it("كل شاشة أقسام موجودة في صفحة الاستكشاف", () => {
    const orphans: string[] = [];
    for (const file of screens) {
      if (!/<SectionBrowser/.test(read("app/" + file))) continue;
      // «المكتبات الجديدة» تصل من حزم المحتوى وتُفتح من بطاقة الصفحة الرئيسية، لا من الاستكشاف.
      if (file === "library.tsx") continue;
      const route = "/" + file.replace(/\.tsx$/, "");
      if (!explore.includes(`route: "${route}"`)) orphans.push(route);
    }
    expect(orphans, "شاشات لا يصل إليها المستخدم من الاستكشاف").toEqual([]);
  });
});
