// مصادر حزم المحتوى: كل مكتبة تُعرض عبر SectionBrowser تُنشر كحزمة معرّفها اسم مسارها.
// يُستخدم هذا الملف في البناء والاختبارات فقط، ولا يستورده التطبيق (فلا يزيد حجم الحزمة).
// مكتبة جديدة: أضف بيانتها إلى lib/content ثم سطرًا هنا، وشغّل: npx tsx scripts/build-content-packs.ts
import { STORIES, STORY_GROUPS } from "../content/stories-data";
import { IMAM_MISTAKES_SECTIONS as S_IM } from "../content/imam-mistakes-data";
import { ADAB_SECTIONS as S0 } from "../content/adab-sections";
import { AFTERLIFE_SECTIONS as S1 } from "../content/afterlife-sections";
import { AIMAN_SECTIONS as S2 } from "../content/aiman-sections";
import { AKHIRA_SECTIONS as S3 } from "../content/akhira-sections";
import { ARBAEEN_SECTIONS as S4 } from "../content/arbaeen-sections";
import { ARKAN_SECTIONS as S5 } from "../content/arkan-sections";
import { BATTLES_SECTIONS as S6 } from "../content/battles-sections";
import { CHILDCARE_SECTIONS as S7 } from "../content/childcare-sections";
import { CIV_SECTIONS as S8 } from "../content/civ-sections";
import { CULTURES_SECTIONS as S9 } from "../content/cultures-sections";
import { DIVORCE_SECTIONS as S10 } from "../content/divorce-sections";
import { EXCUSES_SECTIONS as S11 } from "../content/excuses-sections";
import { FAMILY_SECTIONS as S12 } from "../content/family-data";
import { FIGURES_SECTIONS as S13 } from "../content/figures-sections";
import { HAJJQ_SECTIONS as S14 } from "../content/hajj-quran-data";
import { HAJJ_SECTIONS as S15 } from "../content/hajj-sections";
import { HALAL_SECTIONS as S16 } from "../content/halal-sections";
import { HEALTH_SECTIONS as S17 } from "../content/health-sections";
import { HEART_SECTIONS as S18 } from "../content/heart-sections";
import { HOME_ETHICS_SECTIONS as S19 } from "../content/home-ethics-sections";
import { KIDS_STORIES_SECTIONS as S20 } from "../content/kids-stories-sections";
import { KIDS_WORSHIP_SECTIONS as S21 } from "../content/kids-worship-sections";
import { MARRIAGE_SECTIONS as S22 } from "../content/marriage-sections";
import { MAWARITH_SECTIONS as S23 } from "../content/mawarith-sections";
import { MERCY_SECTIONS as S24 } from "../content/mercy-sections";
import { MODERN_MONEY_SECTIONS as S25 } from "../content/modern-money-sections";
import { MUASARA_SECTIONS as S26 } from "../content/muasara-sections";
import { MUSTALAH_SECTIONS as S27 } from "../content/mustalah-sections";
import { NEW_MUSLIM_SECTIONS as S28 } from "../content/new-muslim-sections";
import { NEWBORN_SECTIONS as S29 } from "../content/newborn-sections";
import { PEOPLE_SECTIONS as S30 } from "../content/people-sections";
import { PERSONALITIES_SECTIONS as S31 } from "../content/personalities-sections";
import { PRAYER_DETAIL_SECTIONS as S32 } from "../content/prayer-detail-sections";
import { PROBLEMS_SECTIONS as S33 } from "../content/problems-sections";
import { PROPHETS_DUAS_SECTIONS as S34 } from "../content/prophets-duas-sections";
import { QAWAID_SECTIONS as S35 } from "../content/qawaid-sections";
import { QQ_SECTIONS as S36 } from "../content/qisas-quran-data";
import { QUESTIONS_SECTIONS as S37 } from "../content/questions-sections";
import { QURAN_SCIENCES_SECTIONS as S38 } from "../content/quran-sciences-sections";
import { RAMADAN_SECTIONS as S39 } from "../content/ramadan-sections";
import { RELIGIONS_SECTIONS as S40 } from "../content/religions-sections";
import { RUQYA_SECTIONS as S41 } from "../content/ruqya-sections";
import { SAHABIYAT_SECTIONS as S42 } from "../content/sahabiyat-sections";
import { SCHOOL_SECTIONS as S43 } from "../content/school-sections";
import { SCIENCE_SECTIONS as S44 } from "../content/science-sections";
import { SCIENTISTS_SECTIONS as S45 } from "../content/scientists-sections";
import { SEASONS_SECTIONS as S46 } from "../content/seasons-sections";
import { SEERAH_SECTIONS as S47 } from "../content/seerah-sections";
import { SHAMAIL_SECTIONS as S48 } from "../content/shamail-sections";
import { SIGNS_SECTIONS as S49 } from "../content/signs-sections";
import { SITUATIONS_SECTIONS as S50 } from "../content/situations-data";
import { SIYAM_SECTIONS as S51 } from "../content/siyam-data";
import { STATES_SECTIONS as S52 } from "../content/states-sections";
import { STORIES_REAL_SECTIONS as S53 } from "../content/stories-real-sections";
import { SURAH_INTROS_SECTIONS as S54 } from "../content/surah-intros-sections";
import { TAHARA_SECTIONS as S55 } from "../content/tahara-sections";
import { TECH_SECTIONS as S56 } from "../content/tech-sections";
import { TONGUE_SECTIONS as S57 } from "../content/tongue-sections";
import { TRAVEL_SECTIONS as S58 } from "../content/travel-sections";
import { WASAYA_SECTIONS as S59 } from "../content/wasaya-sections";
import { YOUTH_SECTIONS as S60 } from "../content/youth-sections";
import { ZAKATQ_SECTIONS as S61 } from "../content/zakat-quran-data";
import { ZAKAT_SECTIONS as S62 } from "../content/zakat-sections";

export type PackSource = { id: string; kind: "sections" | "stories" | "data"; data: () => unknown };

import { FACTS } from "../content/facts-data";
import { HIJRI_OCCASIONS } from "../content/hijri-occasions";
import { MOTIVATION_MESSAGES } from "../content/motivation-messages";
import { BUILTIN_CONTENT } from "../content/seed";
import { QUIZ_QUESTIONS } from "../content/quiz-data";
import { HADITHS } from "../content/hadith-data";
import { ASMA_SECTIONS } from "../content/asma-sections";
import { KIDS_TRACK_DUA_SECTIONS, KIDS_TRACK_MANNERS_SECTIONS } from "../content/kids-track-sections";
import { CHALLENGES } from "../content/challenges-data";

export const PACK_SOURCES: PackSource[] = [
  { id: "motivation", kind: "data", data: () => MOTIVATION_MESSAGES },
  { id: "hijri-occasions", kind: "data", data: () => HIJRI_OCCASIONS },
  { id: "adhkar", kind: "data", data: () => BUILTIN_CONTENT },
  { id: "quiz", kind: "data", data: () => QUIZ_QUESTIONS },
  { id: "hadith", kind: "data", data: () => HADITHS },
  { id: "facts", kind: "data", data: () => FACTS },
  { id: "challenges", kind: "data", data: () => CHALLENGES },
  { id: "islamic-stories", kind: "stories", data: () => ({ groups: STORY_GROUPS, stories: STORIES }) },
  { id: "asma", kind: "sections", data: () => ASMA_SECTIONS },
  { id: "kids-track-duas", kind: "sections", data: () => KIDS_TRACK_DUA_SECTIONS },
  { id: "kids-track-manners", kind: "sections", data: () => KIDS_TRACK_MANNERS_SECTIONS },
  { id: "adab", kind: "sections", data: () => S0 },
  { id: "afterlife", kind: "sections", data: () => S1 },
  { id: "aiman", kind: "sections", data: () => S2 },
  { id: "akhira", kind: "sections", data: () => S3 },
  { id: "arbaeen", kind: "sections", data: () => S4 },
  { id: "arkan", kind: "sections", data: () => S5 },
  { id: "battles", kind: "sections", data: () => S6 },
  { id: "childcare", kind: "sections", data: () => S7 },
  { id: "civilizations", kind: "sections", data: () => S8 },
  { id: "cultures", kind: "sections", data: () => S9 },
  { id: "divorce", kind: "sections", data: () => S10 },
  { id: "excuses", kind: "sections", data: () => S11 },
  { id: "family", kind: "sections", data: () => S12 },
  { id: "figures", kind: "sections", data: () => S13 },
  { id: "hajj-quran", kind: "sections", data: () => S14 },
  { id: "hajj", kind: "sections", data: () => S15 },
  { id: "halal", kind: "sections", data: () => S16 },
  { id: "health", kind: "sections", data: () => S17 },
  { id: "heart", kind: "sections", data: () => S18 },
  { id: "home-ethics", kind: "sections", data: () => S19 },
  { id: "kids-stories", kind: "sections", data: () => S20 },
  { id: "kids-worship", kind: "sections", data: () => S21 },
  { id: "marriage", kind: "sections", data: () => S22 },
  { id: "mawarith", kind: "sections", data: () => S23 },
  { id: "mercy", kind: "sections", data: () => S24 },
  { id: "modern-money", kind: "sections", data: () => S25 },
  { id: "muasara", kind: "sections", data: () => S26 },
  { id: "mustalah", kind: "sections", data: () => S27 },
  { id: "new-muslim", kind: "sections", data: () => S28 },
  { id: "newborn", kind: "sections", data: () => S29 },
  { id: "people", kind: "sections", data: () => S30 },
  { id: "personalities", kind: "sections", data: () => S31 },
  { id: "prayer-detail", kind: "sections", data: () => S32 },
  { id: "problems", kind: "sections", data: () => S33 },
  { id: "prophets-duas", kind: "sections", data: () => S34 },
  { id: "qawaid", kind: "sections", data: () => S35 },
  { id: "qisas-quran", kind: "sections", data: () => S36 },
  { id: "questions", kind: "sections", data: () => S37 },
  { id: "quran-sciences", kind: "sections", data: () => S38 },
  { id: "ramadan", kind: "sections", data: () => S39 },
  { id: "religions", kind: "sections", data: () => S40 },
  { id: "ruqya", kind: "sections", data: () => S41 },
  { id: "sahabiyat", kind: "sections", data: () => S42 },
  { id: "school", kind: "sections", data: () => S43 },
  { id: "science", kind: "sections", data: () => S44 },
  { id: "scientists", kind: "sections", data: () => S45 },
  { id: "seasons", kind: "sections", data: () => S46 },
  { id: "seerah", kind: "sections", data: () => S47 },
  { id: "shamail", kind: "sections", data: () => S48 },
  { id: "signs", kind: "sections", data: () => S49 },
  { id: "situations", kind: "sections", data: () => S50 },
  { id: "siyam", kind: "sections", data: () => S51 },
  { id: "states", kind: "sections", data: () => S52 },
  { id: "stories-real", kind: "sections", data: () => S53 },
  { id: "surah-intros", kind: "sections", data: () => S54 },
  { id: "tahara", kind: "sections", data: () => S55 },
  { id: "tech", kind: "sections", data: () => S56 },
  { id: "tongue", kind: "sections", data: () => S57 },
  { id: "travel", kind: "sections", data: () => S58 },
  { id: "wasaya", kind: "sections", data: () => S59 },
  { id: "youth", kind: "sections", data: () => S60 },
  { id: "zakat-quran", kind: "sections", data: () => S61 },
  { id: "zakat", kind: "sections", data: () => S62 },
  { id: "imam-mistakes", kind: "sections", data: () => S_IM },
];
