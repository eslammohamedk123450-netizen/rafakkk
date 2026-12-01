import { BUILTIN_CONTENT } from "./seed";
import { HADITHS, formatHadithReference } from "./hadith-data";

export type ReminderSlot = "morning" | "midday" | "evening" | "night" | "anytime";

export type ReminderEntry = {
  id: string;
  kind: "dhikr" | "hadith";
  slot: ReminderSlot;
  sourceId: string;
  title: string;
  text: string;
  reference: string;
  grade?: string;
  repetition?: string;
};

type ReminderSpec = { sourceId: string; slot: ReminderSlot; excerpt?: string };

// كل المواصفات تشير إلى مواد موجودة بالفعل في المصدرين المعتمدين.
const REMINDER_SPECS: ReminderSpec[] = [
  // الصباح
  { sourceId: "builtin-morning-002", slot: "morning", excerpt: "أَصْبَـحْـنا وَأَصْبَـحَ المُـلكُ للهِ رَبِّ العـالَمـين" },
  { sourceId: "builtin-morning-004", slot: "morning", excerpt: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ" },
  { sourceId: "builtin-morning-005", slot: "morning" },
  { sourceId: "builtin-morning-007", slot: "morning" },
  { sourceId: "builtin-morning-008", slot: "morning", excerpt: "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري" },
  { sourceId: "builtin-morning-009", slot: "morning" },
  { sourceId: "builtin-morning-010", slot: "morning" },
  { sourceId: "builtin-morning-011", slot: "morning" },

  // المساء
  { sourceId: "builtin-evening-002", slot: "evening", excerpt: "أَصْبَـحْـنا وَأَصْبَـحَ المُـلكُ للهِ رَبِّ العـالَمـين" },
  { sourceId: "builtin-evening-004", slot: "evening", excerpt: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ" },
  { sourceId: "builtin-evening-005", slot: "evening" },
  { sourceId: "builtin-evening-007", slot: "evening" },
  { sourceId: "builtin-evening-008", slot: "evening", excerpt: "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري" },
  { sourceId: "builtin-evening-009", slot: "evening" },
  { sourceId: "builtin-evening-010", slot: "evening" },
  { sourceId: "builtin-evening-011", slot: "evening" },

  // الليل
  { sourceId: "builtin-sleep-wake-001", slot: "night" },
  { sourceId: "builtin-sleep_wake-002", slot: "night" },
  { sourceId: "builtin-sleep_wake-004", slot: "night" },
  { sourceId: "builtin-sleep_wake-005", slot: "night" },
  { sourceId: "builtin-istighfar-001", slot: "night" },
  { sourceId: "builtin-istighfar-002", slot: "night" },
  { sourceId: "builtin-istighfar-003", slot: "night", excerpt: "اللّهـمَّ أَنْتَ رَبِّـي لا إلهَ إلاّ أَنْتَ" },
  { sourceId: "builtin-istighfar-004", slot: "night", excerpt: "أَسْتَغْفِرُ اللَّهَ الْعَظيمَ الَّذِي لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ القَيّوُمُ وَأَتُوبُ إِلَيهِ" },

  // منتصف اليوم: أحاديث قصيرة عامة
  { sourceId: "البخاري-١٠", slot: "midday" },
  { sourceId: "البخاري-١٣", slot: "midday" },
  { sourceId: "البخاري-١٥", slot: "midday" },
  { sourceId: "البخاري-٦٩", slot: "midday" },
  { sourceId: "البخاري-٥٠٢٧", slot: "midday" },
  { sourceId: "البخاري-٥٩٩٧", slot: "midday" },
  { sourceId: "البخاري-٦٠٠٥", slot: "midday" },
  { sourceId: "البخاري-٦٠٣٥", slot: "midday" },
  { sourceId: "البخاري-٦١١٤", slot: "midday" },
  { sourceId: "البخاري-٦١١٦", slot: "midday" },

  // في أي وقت
  { sourceId: "builtin-after-prayer-001", slot: "anytime" },
  { sourceId: "builtin-salawat-001", slot: "anytime" },
  { sourceId: "البخاري-١", slot: "anytime" },
  { sourceId: "البخاري-٥٩٧١", slot: "anytime" },
  { sourceId: "البخاري-٥٩٩١", slot: "anytime" },
  { sourceId: "البخاري-٦٠١١", slot: "anytime" },
  { sourceId: "البخاري-٦٠٢٦", slot: "anytime" },
  { sourceId: "البخاري-٦١٦٨", slot: "anytime" },
  { sourceId: "البخاري-٦٤١٢", slot: "anytime" },
  { sourceId: "البخاري-٦٤٦٤", slot: "anytime" },
  { sourceId: "مسلم-٤٦", slot: "anytime" },
  { sourceId: "مسلم-٥٥أ", slot: "anytime" },
  { sourceId: "مسلم-١٠١", slot: "anytime" },
  { sourceId: "مسلم-٤٨٢", slot: "anytime" },
  { sourceId: "مسلم-١٠٠٩", slot: "anytime" },
  { sourceId: "مسلم-١٦٣١", slot: "anytime" },
  { sourceId: "مسلم-٢٥٥٣أ", slot: "anytime" },
  { sourceId: "مسلم-٢٥٦٣ج", slot: "anytime" },
  { sourceId: "مسلم-٢٥٨٨", slot: "anytime" },
  { sourceId: "مسلم-٢٥٩٣", slot: "anytime" },
  { sourceId: "مسلم-٢٥٩٤أ", slot: "anytime" },
  { sourceId: "مسلم-٢٥٦٤ج", slot: "anytime" },
  { sourceId: "مسلم-٢٦٢٦", slot: "anytime" },
  { sourceId: "البخاري-٣٤٦١", slot: "anytime" },
  { sourceId: "مسلم-٢٦٩٩أ", slot: "anytime" },
  { sourceId: "مسلم-١٤٦٨ب", slot: "anytime" },
];

const builtinById = new Map(BUILTIN_CONTENT.map((item) => [item.id, item]));
const hadithById = new Map(HADITHS.map((item) => [item.id, item]));

export const REMINDERS: ReminderEntry[] = REMINDER_SPECS.map((spec, index) => {
  const id = `rem-${String(index + 1).padStart(3, "0")}`;
  const builtin = builtinById.get(spec.sourceId);

  if (builtin) {
    return {
      id,
      kind: "dhikr",
      slot: spec.slot,
      sourceId: spec.sourceId,
      title: builtin.title,
      text: spec.excerpt ?? builtin.body,
      reference: builtin.sourceReference,
      ...(builtin.authenticity ? { grade: builtin.authenticity } : {}),
      ...(builtin.repetition ? { repetition: builtin.repetition } : {}),
    };
  }

  const hadith = hadithById.get(spec.sourceId);
  if (!hadith) {
    throw new Error(`مصدر التذكير غير موجود في المحتوى المعتمد: ${spec.sourceId}`);
  }

  return {
    id,
    kind: "hadith",
    slot: spec.slot,
    sourceId: spec.sourceId,
    title: hadith.category,
    text: spec.excerpt ?? hadith.text,
    reference: formatHadithReference(hadith),
    grade: hadith.grade,
  };
});

export function remindersForSlot(slot: ReminderSlot): ReminderEntry[] {
  return REMINDERS.filter((reminder) => reminder.slot === slot);
}
