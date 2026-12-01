import { describe, expect, it } from "vitest";
import { BUILTIN_CONTENT } from "../lib/content/seed";
import { HADITHS } from "../lib/content/hadith-data";
import { REMINDERS, remindersForSlot, type ReminderSlot } from "../lib/content/reminders-data";

const ALLOWED_BUILTIN_CATEGORIES = [
  "morning",
  "evening",
  "after_prayer",
  "sleep_wake",
  "istighfar",
  "salawat",
  "quran",
  "dua",
] as const;

const ALLOWED_HADITH_CATEGORIES = [
  "الإخلاص والنية",
  "الأخلاق",
  "الرحمة والرفق",
  "الصلاة",
  "العلم",
  "الأسرة",
  "الصدق والأمانة",
] as const;

const EXCLUDED_SOURCE_PREFIXES = [
  "builtin-prayer-",
  "builtin-wudu-",
  "builtin-mosque-",
  "builtin-home-",
  "builtin-food-",
  "builtin-travel-",
] as const;

const builtinById = new Map(BUILTIN_CONTENT.map((item) => [item.id, item]));
const hadithById = new Map(HADITHS.map((item) => [item.id, item]));
const LATIN_LETTERS = /[A-Za-z]/;

describe("بيانات التذكيرات الدورية", () => {
  it("تحتوي على عدد مضبوط ومعرّفات فريدة بالصيغة المطلوبة", () => {
    expect(REMINDERS.length).toBeGreaterThanOrEqual(60);
    expect(REMINDERS.length).toBeLessThanOrEqual(66);
    expect(new Set(REMINDERS.map((item) => item.id)).size).toBe(REMINDERS.length);
    for (const [index, reminder] of REMINDERS.entries()) {
      expect(reminder.id).toBe(`rem-${String(index + 1).padStart(3, "0")}`);
    }
  });

  it("يسحب كل نص ومرجع وعنوان ودرجة من مصدره حرفيًا", () => {
    for (const reminder of REMINDERS) {
      const builtin = builtinById.get(reminder.sourceId);
      if (builtin) {
        expect(reminder.kind).toBe("dhikr");
        expect(reminder.title).toBe(builtin.title);
        expect(reminder.reference).toBe(builtin.sourceReference);
        expect(reminder.grade).toBe(builtin.authenticity || undefined);
        expect(reminder.repetition).toBe(builtin.repetition || undefined);
        expect(builtin.body.includes(reminder.text)).toBe(true);
      } else {
        const hadith = hadithById.get(reminder.sourceId);
        expect(hadith).toBeDefined();
        expect(reminder.kind).toBe("hadith");
        expect(reminder.title).toBe(hadith!.category);
        expect(reminder.reference).toBe(`رواه ${hadith!.book}، رقم ${String(hadith!.number).replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} · ${hadith!.grade}`);
        expect(reminder.grade).toBe(hadith!.grade);
        expect(hadith!.text.includes(reminder.text)).toBe(true);
      }
    }
  });

  it("لا يكرر المصادر ولا يستخدم فئات أو أحوالًا مستبعدة", () => {
    expect(new Set(REMINDERS.map((item) => item.sourceId)).size).toBe(REMINDERS.length);

    for (const reminder of REMINDERS) {
      for (const prefix of EXCLUDED_SOURCE_PREFIXES) {
        expect(reminder.sourceId.startsWith(prefix)).toBe(false);
      }

      const builtin = builtinById.get(reminder.sourceId);
      if (builtin) {
        expect((ALLOWED_BUILTIN_CATEGORIES as readonly string[]).includes(builtin.category)).toBe(true);
      } else {
        const hadith = hadithById.get(reminder.sourceId);
        expect(hadith).toBeDefined();
        expect((ALLOWED_HADITH_CATEGORIES as readonly string[]).includes(hadith!.category)).toBe(true);
      }
    }
  });

  it("يلتزم بطول النصوص والعربية وعدم البدء بواو العطف", () => {
    for (const reminder of REMINDERS) {
      expect(reminder.text.length).toBeLessThanOrEqual(220);
      expect(reminder.text.startsWith("و")).toBe(false);
      expect(LATIN_LETTERS.test(reminder.title)).toBe(false);
      expect(LATIN_LETTERS.test(reminder.text)).toBe(false);
      expect(LATIN_LETTERS.test(reminder.reference)).toBe(false);
      expect(reminder.text.toLowerCase()).not.toContain("http");
      expect(reminder.title.toLowerCase()).not.toContain("http");
      expect(reminder.reference.toLowerCase()).not.toContain("http");
      if (reminder.grade !== undefined) {
        expect(["صحيح", "حسن"]).toContain(reminder.grade);
      }
    }
  });

  it("يوزع التذكيرات على الفتحات بالحد الأدنى ويحافظ على الترتيب", () => {
    const minimums: Record<ReminderSlot, number> = {
      morning: 8,
      evening: 8,
      night: 8,
      midday: 10,
      anytime: 0,
    };

    for (const slot of Object.keys(minimums) as ReminderSlot[]) {
      const filtered = remindersForSlot(slot);
      expect(filtered.length).toBeGreaterThanOrEqual(minimums[slot]);
      expect(filtered).toEqual(REMINDERS.filter((item) => item.slot === slot));
    }
  });
});
