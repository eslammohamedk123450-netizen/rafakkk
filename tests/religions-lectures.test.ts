import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { RELIGIONS_LECTURES as L1 } from "../lib/content/religions-lectures";
import { RELIGIONS_LECTURES_2 } from "../lib/content/religions-lectures-2";
import { RELIGIONS_LECTURES_3 } from "../lib/content/religions-lectures-3";
import { RELIGIONS_LECTURES_4 } from "../lib/content/religions-lectures-4";
import { RELIGIONS_LECTURES_5 } from "../lib/content/religions-lectures-5";
import { RELIGIONS_LECTURES_6 } from "../lib/content/religions-lectures-6";
import { RELIGIONS_LECTURES_7 } from "../lib/content/religions-lectures-7";
const RELIGIONS_LECTURES = [...L1, ...RELIGIONS_LECTURES_2, ...RELIGIONS_LECTURES_3, ...RELIGIONS_LECTURES_4, ...RELIGIONS_LECTURES_5, ...RELIGIONS_LECTURES_6, ...RELIGIONS_LECTURES_7];

// كل فقرة في دروس الأديان مقتطف حرفي متصل من نص الشهرستاني المؤرشف.
const SOURCES: Record<string, string> = JSON.parse(readFileSync(new URL("../data/source/religions-lecture-sources.json", import.meta.url), "utf8"));
const letters = (v: string) => v.replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/[^ء-ي]/g, "").replace(/[ءأإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
const norm = (v: string) => v.split(/\s+/).map(letters).filter(Boolean).join(" ");
const ARCHIVE = norm(Object.values(SOURCES).join("\n"));

describe("دروس الأديان: الفقرات حرفية من المصدر", () => {
  it("كل فقرة موجودة كما هي في الأرشيف", () => {
    for (const t of RELIGIONS_LECTURES) {
      for (const c of t.lecture!.chapters) {
        for (const p of c.paragraphs) expect(ARCHIVE.includes(norm(p)), `${t.id}/${c.title}: ${p.slice(0, 40)}`).toBe(true);
      }
    }
  });
  it("بلا ترجيح من عندنا: لا ألفاظ حكم في العناوين", () => {
    for (const t of RELIGIONS_LECTURES) {
      for (const c of t.lecture!.chapters) expect(c.title).not.toMatch(/(باطل|كفر|ضلال|الصحيح|الحق)/);
    }
  });
});
