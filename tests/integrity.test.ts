import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SCREENS } from "../lib/search";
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
