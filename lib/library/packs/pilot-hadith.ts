import { HADITHS, formatHadithReference } from "../../content/hadith-data";
import type { BookPack } from "../types";

export const pilotHadithPack: BookPack = {
  schemaVersion: 1,
  id: "pilot-hadith",
  title: "أحاديث مختارة",
  author: "من صحيح البخاري وصحيح مسلم",
  sourceNote: "المحتوى مأخوذ من lib/content/hadith-data.ts، وهو ملف سبق التحقق من مصادره عبر sunnah.com.",
  entries: HADITHS.filter((hadith) => hadith.grade).map((hadith) => ({
    id: hadith.id,
    text: hadith.text,
    narrator: hadith.narrator,
    reference: formatHadithReference(hadith),
    grade: hadith.grade,
    chapter: hadith.category,
  })),
};
