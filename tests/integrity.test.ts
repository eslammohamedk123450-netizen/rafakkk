import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SCREENS, buildSearchEntries, searchAll } from "../lib/search";
import { BEFORE_ACT_SITUATIONS, resolveBeforeActLink } from "../lib/content/before-act-data";
import { buildDailyLessonCatalog } from "../lib/daily-lesson";

// مسح السلامة العام لكل التطبيق: يربط السجلات بعضها ببعض ويثبت أنه لا روابط ميتة
// ولا معرفات مكررة ولا درسًا بلا مصدر ولا عناوين غير عربية. أي إضافة جديدة تكسر
// أحد هذه الثوابت تُوقف هنا قبل أن تصل إلى المستخدم.

const NO_LATIN = /[A-Za-z]|https?:|www\./;

function exploreRoutes(): string[] {
  const source = readFileSync(new URL("../app/(tabs)/explore.tsx", import.meta.url), "utf8");
  return [...source.matchAll(/route: "(\/[^"]+)"/g)].map((m) => m[1]);
}

function routeHasScreenFile(route: string): boolean {
  const name = route.slice(1);
  return ["app/" + name + ".tsx", "app/(tabs)/" + name + ".tsx", "app/" + name + "/index.tsx"].some((p) =>
    existsSync(new URL("../" + p, import.meta.url))
  );
}

function topicHasContent(topic: { lesson?: { text?: string }; lecture?: { chapters?: { paragraphs?: string[] }[] } }): boolean {
  if (topic.lesson?.text?.trim()) return true;
  return (topic.lecture?.chapters ?? []).some((chapter) => (chapter.paragraphs ?? []).some((p) => p.trim()));
}

function topicHasSource(topic: { lesson?: { reference?: string }; lecture?: { sources?: string[] } }): boolean {
  if (topic.lesson?.reference?.trim()) return true;
  return (topic.lecture?.sources ?? []).some((s) => s.trim());
}

describe("توافق المنصات: حزمة أندرويد والويب وPWA من مصدر واحد", () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const read = (p: string) => readFileSync(join(root, p), "utf8");

  function walk(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const rel = dir + "/" + entry.name;
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
        out.push(...walk(rel));
      } else out.push(rel);
    }
    return out;
  }

  it("عامل الخدمة (PWA) لا يخبئ شاشات بأسمائها: لا رابط من سجل الشاشات أو المزيد داخله، وقائمته الثابتة موجودة فعلًا، ونسخة الكاش مرقمة", () => {
    const sw = read("public/sw.js");
    // اسم الكاش مشتق من بصمة البناء التي تمررها شفرة التسجيل، لا رقم ثابت يُنسى تحديثه.
    expect(sw).toContain('searchParams.get("v")');
    expect(sw).toMatch(/const CACHE = "rafeeq-pwa-" \+ BUILD/);
    // طلبات Range للصوت تتخطى عامل الخدمة حتى لا يكسر التشغيل ولا يخبئ استجابة جزئية.
    expect(sw).toContain('req.headers.has("range")');
    const pwa = read("lib/pwa.ts");
    expect(pwa).toContain('"sw.js?v="');
    expect(pwa).toContain("buildSha");
    expect(read("app.config.ts")).toContain("buildSha: process.env.GITHUB_SHA");
    const assetsBlock = sw.slice(sw.indexOf("STATIC_ASSETS"), sw.indexOf("].map"));
    const assets = [...assetsBlock.matchAll(/"([\w./-]+\.(?:webmanifest|ico|png))"/g)].map((m) => m[1]);
    expect(assets.length).toBeGreaterThan(0);
    for (const asset of assets) {
      expect(existsSync(join(root, "public", asset)), "ملف يخبئه عامل الخدمة وغير موجود: " + asset).toBe(true);
    }
    for (const route of [...exploreRoutes(), ...SCREENS.map((s) => s.route)]) {
      expect(sw.includes('"' + route + '"'), "عامل الخدمة يخبئ شاشة باسمها: " + route).toBe(false);
    }
  });

  it("بيان الويب (manifest) متزامن مع إعدادات التطبيق: الاسم والاتجاه والألوان والأيقونات", () => {
    const manifest = JSON.parse(read("public/manifest.webmanifest")) as {
      name: string; short_name: string; lang: string; dir: string;
      theme_color: string; background_color: string; icons: { src: string }[];
    };
    const appConfig = read("app.config.ts");
    expect(manifest.name).toBe("Rafeeq Al-Darb");
    expect(manifest.short_name).toBe("Rafeeq Al-Darb");
    expect(appConfig).toContain('appName: "Rafeeq Al-Darb"');
    expect(manifest.lang).toBe("ar");
    expect(manifest.dir).toBe("rtl");
    expect(appConfig).toContain('"' + manifest.theme_color + '"');
    expect(appConfig).toContain('"' + manifest.background_color + '"');
    for (const icon of manifest.icons) {
      expect(existsSync(join(root, "public", icon.src)), "أيقونة في البيان بلا ملف: " + icon.src).toBe(true);
    }
  });

  it("لا ملفات خاصة بمنصة دون قائمة السماح: أي تفريع web/ios/android جديد يُراجع قبل أن يتباين المحتوى بين المنصات", () => {
    const allowlist = new Set([
      "app/admin.web.tsx", // أداة مراجعة داخلية للمشرف على الويب فقط، لا محتوى فيها.
      "components/ui/icon-symbol.ios.tsx", // بديل أيقونات iOS القياسي من قالب إكسبو، شكل لا محتوى.
    ]);
    const variants = [...walk("app"), ...walk("components")].filter((p) => /\.(ios|android|native|web)\.(tsx|ts)$/.test(p));
    for (const variant of variants) {
      expect(allowlist.has(variant), "ملف خاص بمنصة خارج قائمة السماح: " + variant).toBe(true);
    }
  });

  it("المحتوى مصدر واحد لكل المنصات: لا جلب شبكي ولا تفريع منصة داخل lib/content", () => {
    for (const file of walk("lib/content").filter((p) => p.endsWith(".ts"))) {
      const source = read(file);
      expect(source.includes("fetch("), "جلب شبكي في " + file).toBe(false);
      expect(source.includes("Platform."), "تفريع منصة في " + file).toBe(false);
    }
  });

  it("لا صور بعيدة في الشاشات والمكونات: لا ويكيميديا ولا روابط صور، حتى يعمل التطبيق كاملًا دون اتصال في المنصات الثلاث", () => {
    const remoteImage = /commons\.wikimedia\.org|https?:\/\/[^"'`\s]+\.(?:jpg|jpeg|png|gif|webp|avif)/i;
    for (const file of [...walk("app"), ...walk("components")].filter((p) => /\.(tsx|ts)$/.test(p))) {
      expect(remoteImage.test(read(file)), "صورة بعيدة في " + file).toBe(false);
    }
  });
});

describe("مسح السلامة العام", () => {
  it("سجل المزيد: لا روابط مكررة، وكل رابط له شاشة موجودة، وكل قسم في سجل الشاشات مسجل في المزيد (بيت واحد لكل موضوع)", () => {
    const routes = exploreRoutes();
    expect(routes.length).toBeGreaterThan(0);
    expect(new Set(routes).size).toBe(routes.length);
    for (const route of routes) {
      expect(routeHasScreenFile(route), "رابط المزيد بلا شاشة: " + route).toBe(true);
    }
    const inExplore = new Set(routes);
    for (const screen of SCREENS) {
      expect(inExplore.has(screen.route), "قسم غير مسجل في المزيد: " + screen.route).toBe(true);
      expect(routeHasScreenFile(screen.route), "سجل الشاشات بلا ملف: " + screen.route).toBe(true);
    }
  });

  it("لا معرفات مكررة: القسم داخل شاشته، والموضوع داخل قسمه (فالرابط العميق ثلاثي: شاشة+قسم+موضوع)", () => {
    for (const screen of SCREENS) {
      const sectionIds = screen.sections.map((s) => s.id);
      expect(new Set(sectionIds).size, "أقسام مكررة في " + screen.route).toBe(sectionIds.length);
      for (const section of screen.sections) {
        const topicIds = (section.topics ?? []).map((t) => t.id);
        expect(new Set(topicIds).size, "مواضيع مكررة في " + screen.route + "|" + section.id).toBe(topicIds.length);
      }
    }
  });

  it("كل العناوين عربية خالصة: بلا إنجليزية ولا روابط ولا عناوين فارغة", () => {
    for (const screen of SCREENS) {
      for (const section of screen.sections) {
        expect(section.title.trim().length, screen.route + "|" + section.id).toBeGreaterThan(0);
        expect(section.title, screen.route + "|" + section.id).not.toMatch(NO_LATIN);
        for (const topic of section.topics ?? []) {
          expect(topic.title.trim().length, topic.id).toBeGreaterThan(0);
          expect(topic.title, topic.id).not.toMatch(NO_LATIN);
        }
      }
    }
  });

  it("لا درس بلا محتوى ولا درس بلا سطر مصدر", () => {
    let topics = 0;
    for (const screen of SCREENS) {
      for (const section of screen.sections) {
        for (const topic of section.topics ?? []) {
          topics += 1;
          const key = screen.route + "|" + section.id + "|" + topic.id;
          expect(topic.plainLesson?.text?.trim().length, "بلا درس مبسط: " + key).toBeGreaterThan(0);
          expect(topicHasContent(topic), "بلا محتوى: " + key).toBe(true);
          expect(topicHasSource(topic), "بلا مصدر: " + key).toBe(true);
          for (const chapter of topic.lecture?.chapters ?? []) {
            expect(chapter.title.trim().length, "فصل بلا عنوان: " + key).toBeGreaterThan(0);
          }
        }
      }
    }
    expect(topics).toBeGreaterThan(1000);
  });

  it("الفهارس العابرة لا تحمل روابط ميتة: درس اليوم وقبل أن تقدم", () => {
    for (const lesson of buildDailyLessonCatalog()) {
      const screen = SCREENS.find((s) => s.route === lesson.route);
      const section = screen?.sections.find((s) => s.id === lesson.sectionId);
      const topic = section?.topics?.find((t) => t.id === lesson.topicId);
      expect(topic, "درس اليوم: " + lesson.route + "|" + lesson.sectionId + "|" + lesson.topicId).toBeTruthy();
    }
    for (const situation of BEFORE_ACT_SITUATIONS) {
      for (const link of situation.links) {
        expect(resolveBeforeActLink(link), situation.id + " -> " + link.topicId).toBeTruthy();
      }
    }
  });
});

describe("تفرد نتائج البحث", () => {
  it("كل موضوع يظهر مرة واحدة: لا معرف مكرر ولا رابط عميق مكرر في فهرس البحث", () => {
    const entries = buildSearchEntries();
    const ids = entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    const topicLinks = entries.filter((e) => e.kind === "topic").map((e) => e.route + "|" + e.params?.section + "|" + e.params?.topic);
    expect(new Set(topicLinks).size).toBe(topicLinks.length);
  });

  it("لا عنوان مكرر داخل القسم الواحد، والعنوان المشترك بين قسمين موثق بقائمة سماح لسياقين مختلفي المحتوى", () => {
    for (const screen of SCREENS) {
      for (const section of screen.sections) {
        const titles = (section.topics ?? []).map((topic) => topic.title);
        expect(new Set(titles).size, screen.route + " / " + section.id).toBe(titles.length);
      }
    }
    // أزواج موثقة: العنوان نفسه لكن المحتوى مختلف (سياقان منفصلان). الحذف منها لا يكسر الفحص،
    // وأي زوج جديد خارجها يُوقف هنا ليقرر: بيت واحد أو تمييز عنوان.
    const ALLOWED: string[][] = [
      ["social:s2-needs", "people:qada-haja"],
      ["women-fiqh:w-hijab", "youth-questions:yq-hijab"],
      ["tongue:tongue-guarding", "sch-heart:hifdh-lisan"],
      ["kids-worship:mosque-adab", "adab-mosque:adab-mosque"],
      ["sch-sawm:itikaf", "ram-qiyam:itikaf"],
      ["sch-sawm:laylat-qadr", "ram-qiyam:qadr"],
      ["sch-hajj:talbiya", "s-hajj:talbiya"],
      ["sch-heart:shukr", "hearts:shukr"],
      ["s-funeral:graves", "janaiz:grave-visit"],
      ["s-people:salam", "home-ethics:salam"],
      ["tabiin:said-musayyib", "fuqaha-sabaa:said-musayyib"],
      ["tabiin:al-zuhri", "madina:zuhri"],
      ["tabiin:ata", "makkah:ata"],
      ["idris-affan-luhaya:abdullah-bin-luhaya", "misr:ibn-lahia"],
      ["huffaz-wahb-humaydi:abdullah-bin-wahb", "malikiyya:abdullah-wahb"],
      ["huffaz-ibn-mahdi:abdurrahman-mahdi", "nuqqad:abdurrahman-mahdi"],
      ["people:qada-haja", "social:s2-needs"],
    ];
    const allowed = new Set(ALLOWED.map((pair) => pair.slice().sort().join("|")));
    const byTitle = new Map<string, string[]>();
    for (const entry of buildSearchEntries()) {
      if (entry.kind !== "topic" || !entry.ownTitleKey) continue;
      const key = entry.params?.section + ":" + entry.params?.topic;
      byTitle.set(entry.ownTitleKey, [...(byTitle.get(entry.ownTitleKey) ?? []), key]);
    }
    for (const [title, keys] of byTitle) {
      const sections = new Set(keys.map((k) => k.split(":")[0]));
      if (sections.size < 2) continue;
      for (let i = 0; i < keys.length; i++) {
        for (let j = i + 1; j < keys.length; j++) {
          const pair = [keys[i], keys[j]].sort().join("|");
          expect(allowed.has(pair), title + ": " + pair).toBe(true);
        }
      }
    }
  });

  it("الحالة المبلغ عنها: البحث عن «الصبر» يعيد نتيجة واحدة بهذا العنوان، وبيتها قسم أخلاق القلوب", () => {
    const matches = searchAll("الصبر").filter((e) => e.ownTitleKey === "الصبر");
    expect(matches.length).toBe(1);
    expect(matches[0].id).toBe("topic:heart:sabr");
    // وكل نتيجة موضوع تحمل اسم قسمها لتتميز النتائج المتشابهة العنوان
    for (const entry of searchAll("الحج").filter((e) => e.kind === "topic")) {
      expect(entry.sectionTitle, entry.id).toBeTruthy();
    }
  });
});
