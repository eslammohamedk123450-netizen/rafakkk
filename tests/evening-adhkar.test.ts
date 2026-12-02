import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUILTIN_CONTENT } from "../lib/content/seed";

const byId = (id: string) => {
  const item = BUILTIN_CONTENT.find((entry) => entry.id === id);
  expect(item, `missing built-in item: ${id}`).toBeDefined();
  return item!;
};

const normalizeArabic = (value: string) =>
  value.replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/\s+/g, " ").trim();

function fnv1a32(value: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function sourceBlockHash(source: string, marker: string): string {
  const start = source.indexOf(marker);
  expect(start, `source marker not found: ${marker}`).toBeGreaterThanOrEqual(0);
  const end = source.indexOf("\n];", start);
  expect(end, `source block did not close: ${marker}`).toBeGreaterThan(start);
  return fnv1a32(source.slice(start, end + 3));
}

describe("evening adhkar source data", () => {
  const evening = BUILTIN_CONTENT.filter(
    (item) => item.category === "evening" && item.id.startsWith("builtin-evening-"),
  );

  it("keeps the original evening IDs and removes only evening-007", () => {
    expect(evening.map((item) => item.id)).toEqual([
      "builtin-evening-001",
      "builtin-evening-002",
      "builtin-evening-003",
      "builtin-evening-004",
      "builtin-evening-005",
      "builtin-evening-006",
      "builtin-evening-008",
      "builtin-evening-009",
      "builtin-evening-010",
      "builtin-evening-011",
    ]);
    expect(BUILTIN_CONTENT.some((item) => item.id === "builtin-evening-007")).toBe(false);
  });

  it("uses the exact evening wording for Hisn al-Muslim 89", () => {
    const item = byId("builtin-evening-002");
    expect(item.title.startsWith("أمسينا")).toBe(true);
    const text = normalizeArabic(item.body);
    expect(text).toContain("هذه الليلة");
    expect(text).not.toContain("أصبحنا وأصبح");
    expect(text).not.toContain("هذا اليوم");
    expect(item.repetition).toBe("مرة مساءً");
  });

  it("matches Sahih Muslim 2723 verbatim and keeps its grading and reference", () => {
    const item = byId("builtin-evening-004");
    expect(item.title).toBe("أمسينا وأمسى الملك لله");
    expect(item.body).toBe(
      "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ اللّهُمَّ أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ وَأَعُوذُ بِكَ مِنْ شَرِّ هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا اللّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ اللّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    );
    expect(item.authenticity).toBe("صحيح");
    expect(item.sourceName).toBe("صحيح مسلم");
    expect(item.sourceReference).toBe("صحيح مسلم، حديث ٢٧٢٣؛ عن عبد الله بن مسعود");
    expect(item.sourceUrl).toBe("https://sunnah.com/muslim:2723");
  });

  it("uses only the evening sentence for Hisn al-Muslim 78", () => {
    expect(byId("builtin-evening-005").body.trim()).toBe(
      "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير",
    );
  });

  it("leaves the remaining evening entries identical to their morning source entries", () => {
    for (const sequence of ["003", "006", "008", "009", "010", "011"]) {
      const morning = byId(`builtin-morning-${sequence}`);
      const eveningItem = byId(`builtin-evening-${sequence}`);
      expect(eveningItem).toMatchObject({
        title: morning.title,
        body: morning.body,
        repetition: morning.repetition,
        sourceName: morning.sourceName,
        sourceReference: morning.sourceReference,
        sourceUrl: morning.sourceUrl,
        authenticity: morning.authenticity,
      });
    }
  });

  it("preserves every original morning source definition and legacy seed block", () => {
    const source = readFileSync(new URL("../lib/content/seed.ts", import.meta.url), "utf8");
    // تغيرت بصمة الكتلة القديمة عمدًا: حُذفت بطاقة builtin-morning-001 (لفظ مساء خاطئ ومكررة).
    expect(sourceBlockHash(source, "const LEGACY_BUILTIN_CONTENT")).toBe("cb0dd851");
    expect(sourceBlockHash(source, "const MORNING_EVENING: HisnSource[] = [")).toBe("7e639590");
    expect(BUILTIN_CONTENT.filter((item) => item.category === "morning")).toHaveLength(17);
  });

  it("keeps evening URLs secure and all displayed evening text Arabic-only", () => {
    for (const item of evening) {
      expect(item.sourceUrl).toMatch(/^https:\/\//);
      expect(
        [item.title, item.body, item.repetition, item.sourceName, item.sourceReference].join(" "),
      ).not.toMatch(/[A-Za-z]/);
    }
  });
});
