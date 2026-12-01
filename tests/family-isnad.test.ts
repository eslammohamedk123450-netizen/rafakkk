import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PARENT_TOPICS } from "../lib/content/family-parents-data";
import { CHILDREN_TOPICS, SPOUSES_TOPICS } from "../lib/content/family-life-data";

const CUTS: {
  topics: Record<string, { source: string; cuts: { kind: string; removed: string }[] }>;
} = JSON.parse(readFileSync(new URL("../data/source/family-isnad-cuts.json", import.meta.url), "utf8"));

const LESSONS: { source: { lessons: Record<string, { fullText: string }> } } = {
  source: JSON.parse(readFileSync(new URL("../data/source/family-lessons.json", import.meta.url), "utf8")),
};

const ALL_TOPICS = [...PARENT_TOPICS, ...SPOUSES_TOPICS, ...CHILDREN_TOPICS];
const hasLatin = /[A-Za-z]/;
const CHAIN_VERB = /(حدثنا|أخبرنا|أخبرني|حدثني|أنبأنا|حدثتهم)/;
const KEPT_SINGLE_LINKS = ["أخبرني عطاء أن"];

function lettersOnly(value: string): string {
  return value.replace(/[^ء-ي]/g, "");
}

describe("إزالة الأسانيد من دروس الأسرة مع بقاء المتن حرفيًا", () => {
  it("النص المعروض = النص المصدري بعد حذف المقاطع الموثقة فقط", () => {
    for (const topic of ALL_TOPICS) {
      const record = CUTS.topics[topic.id];
      if (!record) continue;
      let reconstructed = record.source;
      for (const cut of record.cuts) {
        const at = reconstructed.indexOf(cut.removed);
        expect(at, topic.id + ": " + cut.removed.slice(0, 40)).toBeGreaterThanOrEqual(0);
        reconstructed = reconstructed.slice(0, at) + reconstructed.slice(at + cut.removed.length);
      }
      expect(reconstructed, topic.id).toBe(topic.lesson.text);
    }
  });

  it("كل مقطع محذوف من نوع إسناد يحوي فعل رواية، والنص المصدري من تفسير ابن كثير المحفوظ", () => {
    for (const [topicId, record] of Object.entries(CUTS.topics)) {
      const full = LESSONS.source.lessons[topicId];
      expect(full, topicId).toBeTruthy();
      expect(lettersOnly(full.fullText)).toContain(lettersOnly(record.source));
      for (const cut of record.cuts) {
        if (cut.kind === "isnad") {
          expect(cut.removed, topicId).toMatch(CHAIN_VERB);
        }
        expect(cut.removed.trim().length).toBeGreaterThan(3);
      }
    }
  });

  it("لا يبقى في النصوص المعروضة أي سند أو لاتيني", () => {
    for (const topic of ALL_TOPICS) {
      let text = topic.lesson.text;
      for (const kept of KEPT_SINGLE_LINKS) text = text.replace(kept, "");
      expect(text, topic.id).not.toMatch(CHAIN_VERB);
      expect(topic.lesson.text).not.toMatch(hasLatin);
      for (const item of topic.items) {
        expect(item.reference).not.toMatch(hasLatin);
        expect(item.reference).not.toMatch(/https?:/);
      }
    }
  });
});
