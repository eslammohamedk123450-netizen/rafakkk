import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";

// حارس أمانة الدرس المبسط: الدرس المبسط هو التبسيط الوحيد المسموح بتأليفه في التطبيق،
// ولا يجوز أن يخرج عما في شرح الموضوع نفسه. الاختبار يتحقق أن كل كلمة محتوى في الدرس
// المبسط هي كلمة موجودة في شرح ابن كثير المحفوظ في data/source/family-lessons.json
// (بعد توحيد الحروف وحذف أدوات الوصل)، أو كلمة وظيفية مدرجة في القائمة البيضاء أدناه،
// وقد روجعت الدروس يدويا سطرا سطرا مقابل الشرح قبل إدراجها.

const LESSONS_SOURCE: { lessons: Record<string, { fullText: string; text?: string }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-lessons.json", import.meta.url), "utf8")
);

const hasLatin = /[A-Za-z]/;

function lettersOnly(value: string): string {
  return value
    .replace(/[^ء-ي]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

function stripConjunctions(word: string): string {
  let out = word;
  let changed = true;
  while (changed && out.length > 2) {
    changed = false;
    for (const prefix of ["ف", "و", "ل"]) {
      if (out.startsWith(prefix) && out.length > 2) {
        out = out.slice(1);
        changed = true;
        break;
      }
    }
  }
  return out;
}

// كلمات وظيفية لا تحمل معنى جديدا: حروف جر وعطف وضمائر وأدوات استفهام ونحوها.
const WHITELIST_WORDS =
  "من في على إلى أن إن لا ما لم لن قد ثم أو بل هو هي هم هن أنا نحن أنت الذي التي اللذين هذا هذه ذلك تلك كل بعض غير عند مع قبل بعد بين أي إذا إذ كان كانت يكون ليس ليت لعل كي حتى إما فإن له لها لهم لكم لنا لي به بها بهم بك بهن عن منذ يا ربنا ربك ربه ربهم الله رسول النبي صلى سلم عليه وسلم تعالى سبحانه عز وجل";
const WHITELIST = new Set([...WHITELIST_WORDS.split(" ")].map((word) => stripConjunctions(lettersOnly(word))));

function sourceWords(topicId: string): Set<string> {
  const record = LESSONS_SOURCE.lessons[topicId];
  if (!record) {
    throw new Error("موضوع بلا نص مصدر محفوظ: " + topicId);
  }
  const source = record.text ?? record.fullText;
  const words = new Set<string>();
  for (const raw of source.split(/\s+/)) {
    const normalized = lettersOnly(raw);
    if (normalized) {
      words.add(normalized);
      words.add(stripConjunctions(normalized));
    }
  }
  return words;
}

describe("الدرس المبسط في قسم الأسرة", () => {
  const MIGRATED: { topics: Record<string, unknown> } = JSON.parse(
  readFileSync(new URL("../data/source/family-plain-lessons.json", import.meta.url), "utf8")
);
// المواضيع المحوّلة للدرس الكبير لها حارسها الجديد في family-big-lessons.test.ts
const topics = FAMILY_SECTIONS.flatMap((section) => section.topics ?? []).filter(
  (topic) => !(topic.id in MIGRATED.topics)
);

  it("كل موضوع له درس مبسط غير فارغ وبلا حروف لاتينية", () => {
    expect(topics.length).toBeGreaterThan(0);
    for (const topic of topics) {
      expect(topic.plainLesson.text.trim().length, topic.id).toBeGreaterThan(20);
      expect(hasLatin.test(topic.plainLesson.text), topic.id).toBe(false);
    }
  });

  it("كل كلمة محتوى في الدرس المبسط من كلمات شرح الموضوع نفسه أو من القائمة البيضاء", () => {
    for (const topic of topics) {
      const allowed = sourceWords(topic.id);
      for (const raw of topic.plainLesson.text.split(/\s+/)) {
        const normalized = lettersOnly(raw);
        if (!normalized || normalized.length <= 2) continue;
        const candidates = new Set([normalized, stripConjunctions(normalized)]);
        const inWhitelist = [...candidates].some((word) => WHITELIST.has(word));
        const inSource = [...candidates].some((word) => allowed.has(word));
        expect(inWhitelist || inSource, `${topic.id}: كلمة غير موجودة في الشرح: ${raw}`).toBe(true);
      }
    }
  });
});
