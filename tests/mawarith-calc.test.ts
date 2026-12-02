import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { calculateMawarith, heirName, type MawarithInput } from "../lib/mawarith/calc";

function base(partial: Partial<MawarithInput>): MawarithInput {
  return { husband: false, wife: false, father: false, mother: false, sons: 0, daughters: 0, ...partial };
}

function frac(result: ReturnType<typeof calculateMawarith>, heir: string): string {
  const share = result.shares.find((s) => s.heir === heir);
  if (!share) return "none";
  return share.numerator + "/" + share.denominator;
}

describe("حاسبة المواريث المبسطة", () => {
  it("زوجة وأب وأم وابن: الثمن والسدس والسدس والباقي تعصيبًا", () => {
    const r = calculateMawarith(base({ wife: true, father: true, mother: true, sons: 1 }));
    expect(r.ok).toBe(true);
    expect(frac(r, "wife")).toBe("1/8");
    expect(frac(r, "father")).toBe("1/6");
    expect(frac(r, "mother")).toBe("1/6");
    expect(frac(r, "son")).toBe("13/24");
  });

  it("العمريتان: زوج وأم وأب", () => {
    const r = calculateMawarith(base({ husband: true, mother: true, father: true }));
    expect(r.umariyya).toBe(true);
    expect(frac(r, "husband")).toBe("1/2");
    expect(frac(r, "mother")).toBe("1/6");
    expect(frac(r, "father")).toBe("1/3");
  });

  it("العمريتان: زوجة وأم وأب", () => {
    const r = calculateMawarith(base({ wife: true, mother: true, father: true }));
    expect(frac(r, "wife")).toBe("1/4");
    expect(frac(r, "mother")).toBe("1/4");
    expect(frac(r, "father")).toBe("1/2");
  });

  it("بنت واحدة فقط: النصف ثم الرد فتأخذ الكل", () => {
    const r = calculateMawarith(base({ daughters: 1 }));
    expect(r.radd).toBe(true);
    expect(frac(r, "daughter")).toBe("1/1");
  });

  it("أم فقط: الثلث ثم الرد فتأخذ الكل", () => {
    const r = calculateMawarith(base({ mother: true }));
    expect(r.radd).toBe(true);
    expect(frac(r, "mother")).toBe("1/1");
  });

  it("زوج فقط: النصف والباقي لبيت المال عند الجمهور", () => {
    const r = calculateMawarith(base({ husband: true }));
    expect(r.baytAlMal).toBe(true);
    expect(frac(r, "husband")).toBe("1/2");
  });

  it("العول: زوج وأب وأم وبنتان", () => {
    const r = calculateMawarith(base({ husband: true, father: true, mother: true, daughters: 2 }));
    expect(r.awl).toBe(true);
    expect(frac(r, "husband")).toBe("1/5");
    expect(frac(r, "father")).toBe("2/15");
    expect(frac(r, "mother")).toBe("2/15");
    expect(frac(r, "daughter")).toBe("8/15");
    const total = r.shares.reduce((acc, s) => acc + s.numerator / s.denominator, 0);
    expect(Math.round(total * 1000) / 1000).toBe(1);
  });

  it("ابن وبنت مع الأم: تعصيب للذكر مثل حظ الأنثيين", () => {
    const r = calculateMawarith(base({ mother: true, sons: 1, daughters: 1 }));
    expect(frac(r, "mother")).toBe("1/6");
    const son = r.shares.find((s) => s.heir === "son")!;
    const daughter = r.shares.find((s) => s.heir === "daughter")!;
    expect(son.numerator / son.denominator).toBeCloseTo(2 * (daughter.numerator / daughter.denominator), 10);
    const mother = r.shares.find((s) => s.heir === "mother")!;
    const total = (son.numerator / son.denominator) + (daughter.numerator / daughter.denominator) + (mother.numerator / mother.denominator);
    expect(Math.round(total * 1000) / 1000).toBe(1);
  });

  it("يرفض المدخلات الفاسدة", () => {
    expect(calculateMawarith(base({})).ok).toBe(false);
    expect(calculateMawarith(base({ husband: true, wife: true })).ok).toBe(false);
    expect(calculateMawarith(base({ sons: -1 })).ok).toBe(false);
    expect(calculateMawarith(base({ sons: 2.5 })).ok).toBe(false);
  });

  it("أسماء الورثة عربية", () => {
    expect(heirName("husband")).toBe("الزوج");
    expect(heirName("daughter")).toBe("البنت");
  });

  it("مسجلة في صفحة المزيد", () => {
    const explore = readFileSync("app/(tabs)/explore.tsx", "utf8");
    expect(explore).toContain("/mawarith-calc");
  });
});
