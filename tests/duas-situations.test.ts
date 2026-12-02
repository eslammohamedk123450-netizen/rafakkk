import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DUA_GROUPS } from "../lib/content/duas-situations";
import { EN } from "../lib/content/en/duas-situations";
import { getQuranVerse } from "../lib/quran";

// حارس أدعية المواقف: كل دعاء حديثي مقتطع من نص الحديث المؤرشف، وكل آية مطابقة للمصحف، ولكل دعاء حكم منقول، وللإنجليزية مقابل لكل عنصر.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const HADITH: Record<string, { hadithnumber: number; fullText: string }> = read("duas-hadith.json");
const PICKTHALL: Record<string, string> = read("duas-pickthall.json");

function letters(value: string): string {
  return value
    .replace(/ٰ/g, "ا").replace(/[ً-ْ]/g, "").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const arDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const duas = DUA_GROUPS.flatMap((g) => g.duas);

describe("أدعية المواقف", () => {
  it("ثمانية أقسام وستة وثلاثون دعاءً بمعرّفات فريدة، والطبي يحمل التنبيه", () => {
    expect(DUA_GROUPS.length).toBe(8);
    expect(duas.length).toBe(36);
    expect(new Set(duas.map((d) => d.id)).size).toBe(36);
    expect(DUA_GROUPS.find((g) => g.id === "illness")?.medical).toBe(true);
  });

  it("نص الدعاء الحديثي موجود في الحديث المؤرشف ورقمه في المرجع ومعه حكم", () => {
    for (const dua of duas.filter((d) => d.kind === "hadith")) {
      const entry = HADITH[dua.reference];
      expect(entry, dua.reference).toBeDefined();
      expect(arDigits(dua.reference)).toContain(String(entry.hadithnumber));
      expect(letters(entry.fullText).includes(letters(dua.text)), dua.id).toBe(true);
      expect(dua.grade && dua.gradeBy, dua.id).toBeTruthy();
    }
  });

  it("نص الآيات مطابق للمصحف", () => {
    for (const dua of duas.filter((d) => d.kind === "quran")) {
      const q = dua.quran!;
      const joined = q.ayahs.map((a) => getQuranVerse(q.surah, a)!.text).join(" ");
      expect(letters(joined).includes(letters(dua.text)), dua.id).toBe(true);
    }
  });

  it("النص العربي بلا حروف لاتينية", () => {
    for (const g of DUA_GROUPS) {
      expect(g.title + g.intro).not.toMatch(/[A-Za-z0-9]/);
      for (const d of g.duas) expect(d.title + d.text + d.note).not.toMatch(/[A-Za-z0-9]/);
    }
  });

  it("للإنجليزية مقابل لكل قسم ودعاء، وآيات الإنجليزية من ترجمة بكثهول", () => {
    const all = Object.values(PICKTHALL).join(" ");
    for (const g of DUA_GROUPS) expect(EN[g.id]?.title, g.id).toBeTruthy();
    for (const d of duas) {
      expect(EN[d.id]?.text, d.id).toBeTruthy();
      if (d.kind === "quran") expect(all.includes(EN[d.id]!.text!), d.id).toBe(true);
    }
  });
});
