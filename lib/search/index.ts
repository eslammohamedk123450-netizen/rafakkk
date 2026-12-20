import { HADITHS, formatHadithReference } from "../content/hadith-data";
import { activeHadiths } from "../content/hadith-active";
import { BEFORE_ACT_SITUATIONS } from "../content/before-act-data";
import { FACT_CATEGORIES } from "../content/facts-data";
import { SABR_STORY_GROUPS } from "../content/sabr-stories-data";
import { TADABBUR_ENTRIES } from "../content/tadabbur-data";
import { packSectionsSync, packStoriesSync, packsVersion } from "../content-packs/registry";
import { FAMILY_SECTIONS, type FamilySection } from "../content/family-data";
import { MARRIAGE_SECTIONS } from "../content/marriage-sections";
import { STORIES } from "../content/stories-data";
import { TAHARA_SECTIONS } from "../content/tahara-sections";
import { IMAM_MISTAKES_SECTIONS } from "../content/imam-mistakes-data";
import { TONGUE_SECTIONS } from "../content/tongue-sections";
import { QQ_SECTIONS } from "../content/qisas-quran-data";
import { HAJJQ_SECTIONS } from "../content/hajj-quran-data";
import { ZAKATQ_SECTIONS } from "../content/zakat-quran-data";
import { SIYAM_SECTIONS } from "../content/siyam-data";
import { WASAYA_SECTIONS } from "../content/wasaya-sections";
import { PROPHETS_DUAS_SECTIONS } from "../content/prophets-duas-sections";
import { SCIENCE_SECTIONS } from "../content/science-sections";
import { CULTURES_SECTIONS } from "../content/cultures-sections";
import { STATES_SECTIONS } from "../content/states-sections";
import { BATTLES_SECTIONS } from "../content/battles-sections";
import { HOME_ETHICS_SECTIONS } from "../content/home-ethics-sections";
import { RELIGIONS_SECTIONS } from "../content/religions-sections";
import { KIDS_TRACK_DUA_SECTIONS, KIDS_TRACK_MANNERS_SECTIONS } from "../content/kids-track-sections";
import { YOUTH_SECTIONS } from "../content/youth-sections";
import { MUSTALAH_SECTIONS } from "../content/mustalah-sections";
import { STORIES_REAL_SECTIONS } from "../content/stories-real-sections";
import { EXCUSES_SECTIONS } from "../content/excuses-sections";
import { HALAL_SECTIONS } from "../content/halal-sections";
import { HEALTH_SECTIONS } from "../content/health-sections";
import { ASMA_SECTIONS } from "../content/asma-sections";
import { CHILDCARE_SECTIONS } from "../content/childcare-sections";
import { NEWBORN_SECTIONS } from "../content/newborn-sections";
import { HAJJ_SECTIONS } from "../content/hajj-sections";
import { RUQYA_SECTIONS } from "../content/ruqya-sections";
import { QURAN_SCIENCES_SECTIONS } from "../content/quran-sciences-sections";
import { SURAH_INTROS_SECTIONS } from "../content/surah-intros-sections";
import { PEOPLE_SECTIONS } from "../content/people-sections";
import { KIDS_WORSHIP_SECTIONS } from "../content/kids-worship-sections";
import { DIVORCE_SECTIONS } from "../content/divorce-sections";
import { AFTERLIFE_SECTIONS } from "../content/afterlife-sections";
import { AKHIRA_SECTIONS } from "../content/akhira-sections";
import { ARBAEEN_SECTIONS } from "../content/arbaeen-sections";
import { MERCY_SECTIONS } from "../content/mercy-sections";
import { SAHABIYAT_SECTIONS } from "../content/sahabiyat-sections";
import { ARKAN_SECTIONS } from "../content/arkan-sections";
import { SIGNS_SECTIONS } from "../content/signs-sections";
import { ZAKAT_SECTIONS } from "../content/zakat-sections";
import { MAWARITH_SECTIONS } from "../content/mawarith-sections";
import { AIMAN_SECTIONS } from "../content/aiman-sections";
import { QAWAID_SECTIONS } from "../content/qawaid-sections";
import { KIDS_STORIES_SECTIONS } from "../content/kids-stories-sections";
import { MUASARA_SECTIONS } from "../content/muasara-sections";
import { TECH_SECTIONS } from "../content/tech-sections";
import { MODERN_MONEY_SECTIONS } from "../content/modern-money-sections";
import { HEART_SECTIONS } from "../content/heart-sections";
import { TRAVEL_SECTIONS } from "../content/travel-sections";
import { QUESTIONS_SECTIONS } from "../content/questions-sections";
import { PROBLEMS_SECTIONS } from "../content/problems-sections";
import { PERSONALITIES_SECTIONS } from "../content/personalities-sections";
import { SEERAH_SECTIONS } from "../content/seerah-sections";
import { SCHOOL_SECTIONS } from "../content/school-sections";
import { ADAB_SECTIONS } from "../content/adab-sections";
import { RAMADAN_SECTIONS } from "../content/ramadan-sections";
import { SEASONS_SECTIONS } from "../content/seasons-sections";
import { SHAMAIL_SECTIONS } from "../content/shamail-sections";
import { CIV_SECTIONS } from "../content/civ-sections";
import { SCIENTISTS_SECTIONS } from "../content/scientists-sections";
import { FIGURES_SECTIONS } from "../content/figures-sections";
import { NEW_MUSLIM_SECTIONS } from "../content/new-muslim-sections";
import { SITUATIONS_SECTIONS } from "../content/situations-data";
import { PRAYER_DETAIL_SECTIONS } from "../content/prayer-detail-sections";
import { PRAYER_GUIDE_SECTIONS } from "../content/prayer-guide";
import { normalizeArabic } from "../library/normalize";

export type SearchKind = "topic" | "hadith" | "story" | "tool";

export type SearchEntry = {
  id: string;
  kind: SearchKind;
  title: string;
  sectionTitle?: string;
  snippet: string;
  route: string;
  params?: Record<string, string>;
  haystack: string;
  titleKey: string;
  ownTitleKey?: string;
};

export const SCREENS: { route: string; sections: FamilySection[] }[] = [
  { route: "/family", sections: FAMILY_SECTIONS },
  { route: "/tahara", sections: TAHARA_SECTIONS },
  { route: "/marriage", sections: MARRIAGE_SECTIONS },
  { route: "/tongue", sections: TONGUE_SECTIONS },
  { route: "/qisas-quran", sections: QQ_SECTIONS },
  { route: "/hajj-quran", sections: HAJJQ_SECTIONS },
  { route: "/zakat-quran", sections: ZAKATQ_SECTIONS },
  { route: "/siyam", sections: SIYAM_SECTIONS },
  { route: "/wasaya", sections: WASAYA_SECTIONS },
  { route: "/prophets-duas", sections: PROPHETS_DUAS_SECTIONS },
  { route: "/people", sections: PEOPLE_SECTIONS },
  { route: "/kids-worship", sections: KIDS_WORSHIP_SECTIONS },
  { route: "/divorce", sections: DIVORCE_SECTIONS },
  { route: "/school", sections: SCHOOL_SECTIONS },
  { route: "/adab", sections: ADAB_SECTIONS },
  { route: "/situations", sections: SITUATIONS_SECTIONS },
  { route: "/religions", sections: RELIGIONS_SECTIONS },
  { route: "/youth", sections: YOUTH_SECTIONS },
  { route: "/kids-track", sections: [...KIDS_TRACK_DUA_SECTIONS, ...KIDS_TRACK_MANNERS_SECTIONS] },
  { route: "/mustalah", sections: MUSTALAH_SECTIONS },
  { route: "/stories-real", sections: STORIES_REAL_SECTIONS },
  { route: "/cultures", sections: CULTURES_SECTIONS },
  { route: "/states", sections: STATES_SECTIONS },
  { route: "/battles", sections: BATTLES_SECTIONS },
  { route: "/science", sections: SCIENCE_SECTIONS },
  { route: "/home-ethics", sections: HOME_ETHICS_SECTIONS },
  { route: "/prayer-detail", sections: PRAYER_DETAIL_SECTIONS },
  { route: "/imam-mistakes", sections: IMAM_MISTAKES_SECTIONS },
  { route: "/excuses", sections: EXCUSES_SECTIONS },
  { route: "/halal", sections: HALAL_SECTIONS },
  { route: "/health", sections: HEALTH_SECTIONS },
  { route: "/asma", sections: ASMA_SECTIONS },
  { route: "/childcare", sections: CHILDCARE_SECTIONS },
  { route: "/newborn", sections: NEWBORN_SECTIONS },
  { route: "/ruqya", sections: RUQYA_SECTIONS },
  { route: "/quran-sciences", sections: QURAN_SCIENCES_SECTIONS },
  { route: "/surah-intros", sections: SURAH_INTROS_SECTIONS },
  { route: "/ramadan", sections: RAMADAN_SECTIONS },
  { route: "/seasons", sections: SEASONS_SECTIONS },
  { route: "/shamail", sections: SHAMAIL_SECTIONS },
  { route: "/civilizations", sections: CIV_SECTIONS },
  { route: "/scientists", sections: SCIENTISTS_SECTIONS },
  { route: "/figures", sections: FIGURES_SECTIONS },
  { route: "/new-muslim", sections: NEW_MUSLIM_SECTIONS },
  { route: "/hajj", sections: HAJJ_SECTIONS },
  { route: "/afterlife", sections: AFTERLIFE_SECTIONS },
  { route: "/akhira", sections: AKHIRA_SECTIONS },
  { route: "/mercy", sections: MERCY_SECTIONS },
  { route: "/sahabiyat", sections: SAHABIYAT_SECTIONS },
  { route: "/arkan", sections: ARKAN_SECTIONS },
  { route: "/arbaeen", sections: ARBAEEN_SECTIONS },
  { route: "/signs", sections: SIGNS_SECTIONS },
  { route: "/zakat", sections: ZAKAT_SECTIONS },
  { route: "/mawarith", sections: MAWARITH_SECTIONS },
  { route: "/aiman", sections: AIMAN_SECTIONS },
  { route: "/qawaid", sections: QAWAID_SECTIONS },
  { route: "/kids-stories", sections: KIDS_STORIES_SECTIONS },
  { route: "/muasara", sections: MUASARA_SECTIONS },
  { route: "/tech", sections: TECH_SECTIONS },
  { route: "/modern-money", sections: MODERN_MONEY_SECTIONS },
  { route: "/heart", sections: HEART_SECTIONS },
  { route: "/travel", sections: TRAVEL_SECTIONS },
  { route: "/questions", sections: QUESTIONS_SECTIONS },
  { route: "/problems", sections: PROBLEMS_SECTIONS },
  { route: "/personalities", sections: PERSONALITIES_SECTIONS },
  { route: "/seerah", sections: SEERAH_SECTIONS },
];

function firstSentences(text: string, limit = 150): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= limit ? flat : flat.slice(0, limit).replace(/\s\S*$/, "") + "…";
}

/** الشاشات بأحدث محتوى: حزمة منزَّلة أحدث من المدمج تحلّ محله، وإلا يبقى المدمج. */
export function effectiveScreens(): { route: string; sections: FamilySection[] }[] {
  return SCREENS.map((s) => {
    if (s.route === "/kids-track") {
      // شاشة واحدة بحزمتين: الأدعية والآداب.
      const duas = packSectionsSync<FamilySection>("kids-track-duas", KIDS_TRACK_DUA_SECTIONS);
      const manners = packSectionsSync<FamilySection>("kids-track-manners", KIDS_TRACK_MANNERS_SECTIONS);
      return duas === KIDS_TRACK_DUA_SECTIONS && manners === KIDS_TRACK_MANNERS_SECTIONS ? s : { route: s.route, sections: [...duas, ...manners] };
    }
    const id = s.route.replace(/^\//, "");
    const sections = packSectionsSync<FamilySection>(id, s.sections);
    return sections === s.sections ? s : { route: s.route, sections };
  });
}

let cache: SearchEntry[] | null = null;
let cacheVersion = -1;

export function buildSearchEntries(): SearchEntry[] {
  if (cache && cacheVersion === packsVersion()) return cache;
  const entries: SearchEntry[] = [];
  for (const screen of effectiveScreens()) {
    for (const section of screen.sections) {
      for (const topic of section.topics ?? []) {
        const body = [topic.plainLesson.text, topic.lesson.text, ...topic.items.map((item) => item.text), ...(topic.lecture ? [topic.lecture.intro ?? "", ...topic.lecture.chapters.flatMap((c) => [c.title, ...c.paragraphs])] : [])].join(" ");
        entries.push({
          id: "topic:" + section.id + ":" + topic.id,
          kind: "topic",
          title: topic.title,
          sectionTitle: section.title,
          snippet: firstSentences(topic.plainLesson.text),
          route: screen.route,
          params: { section: section.id, topic: topic.id },
          haystack: normalizeArabic(topic.title + " " + section.title + " " + body),
          titleKey: normalizeArabic(topic.title + " " + section.title),
          ownTitleKey: normalizeArabic(topic.title),
        });
      }
    }
  }
  for (const section of PRAYER_GUIDE_SECTIONS) {
    section.items.forEach((item, index) => {
      entries.push({
        id: "topic:prayer-guide:" + section.id + ":" + (index + 1),
        kind: "topic",
        title: item.title,
        sectionTitle: section.title,
        snippet: firstSentences(item.body),
        route: "/prayer-guide",
        params: { section: section.id, topic: String(index + 1) },
        haystack: normalizeArabic(item.title + " " + section.title + " " + (section.intro ?? "") + " " + item.body),
        titleKey: normalizeArabic(item.title + " " + section.title),
        ownTitleKey: normalizeArabic(item.title),
      });
    });
  }
  // شاشات الأدوات ذات النص الخاص: لا أقسام فيها، فنفهرسها بمدخل لكل موضوع يفتح الشاشة نفسها.
  const toolEntry = (id: string, route: string, title: string, sectionTitle: string, text: string) =>
    entries.push({
      id: "tool:" + id,
      kind: "tool",
      title,
      sectionTitle,
      snippet: firstSentences(text),
      route,
      haystack: normalizeArabic(title + " " + sectionTitle + " " + text),
      titleKey: normalizeArabic(title + " " + sectionTitle),
      ownTitleKey: normalizeArabic(title),
    });
  for (const situation of BEFORE_ACT_SITUATIONS) toolEntry("before-act:" + situation.id, "/before-act", situation.title, "قبل أن تقدم", situation.intro);
  for (const group of SABR_STORY_GROUPS) toolEntry("sabr:" + group.id, "/sabr-stories", group.title.ar, "قصص الصبر", group.hint.ar);
  for (const category of FACT_CATEGORIES) toolEntry("facts:" + category.id, "/facts", category.title, "معلومات سريعة", category.sourceNote);
  toolEntry(
    "tadabbur",
    "/tadabbur",
    "تدبر اليوم",
    "تدبر",
    TADABBUR_ENTRIES.map((entry) => entry.question.ar + " " + entry.action.ar).join(" "),
  );
  for (const hadith of activeHadiths()) {
    entries.push({
      id: "hadith:" + hadith.id,
      kind: "hadith",
      title: hadith.category + " · " + formatHadithReference(hadith),
      snippet: firstSentences(hadith.text),
      route: "/hadith",
      params: { id: hadith.id },
      haystack: normalizeArabic(hadith.text + " " + hadith.category + " " + hadith.narrator),
      titleKey: normalizeArabic(hadith.category),
    });
  }
  for (const story of packStoriesSync<(typeof STORIES)[number]>("islamic-stories", STORIES)) {
    const body = story.pages.map((page) => page.text).join(" ");
    entries.push({
      id: "story:" + story.id,
      kind: "story",
      title: story.title,
      snippet: firstSentences(body),
      route: "/islamic-stories",
      params: { story: story.id },
      haystack: normalizeArabic(story.title + " " + body),
      titleKey: normalizeArabic(story.title),
    });
  }
  cache = entries;
  cacheVersion = packsVersion();
  return entries;
}

export function searchAll(query: string, limit = 40): SearchEntry[] {
  const words = normalizeArabic(query).split(" ").filter(Boolean);
  if (words.length === 0) return [];
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of buildSearchEntries()) {
    if (!words.every((word) => entry.haystack.includes(word))) continue;
    const inTitle = words.filter((word) => entry.titleKey.includes(word)).length;
    // عنوان الموضوع نفسه أولى من عنوان القسم الذي يحويه.
    const inOwnTitle = entry.ownTitleKey ? words.filter((word) => entry.ownTitleKey!.includes(word)).length : 0;
    scored.push({ entry, score: inOwnTitle * 20 + inTitle * 10 + (entry.kind === "topic" ? 2 : 0) });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.entry);
}
