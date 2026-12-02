import { describe, expect, it } from "vitest";
import { canShareAsCard, CARD_H, CARD_LAYOUT as L, CARD_MAX_CHARS, cardFontSize, getShareCardTheme, SHARE_CARD_DOMAIN, SHARE_CARD_THEMES, wrapWords } from "../lib/share-card";

describe("بطاقة المشاركة", () => {
  it("لا تُعرض البطاقة لنص فارغ أو أطول من الحد", () => {
    expect(canShareAsCard("")).toBe(false);
    expect(canShareAsCard("ا".repeat(CARD_MAX_CHARS))).toBe(true);
    expect(canShareAsCard("ا".repeat(CARD_MAX_CHARS + 1))).toBe(false);
  });
  it("الخط يصغر كلما طال النص ولا ينزل عن حد القراءة", () => {
    let prev = Infinity;
    for (const n of [10, 80, 150, 250, 350, 480]) {
      const size = cardFontSize(n);
      expect(size).toBeLessThanOrEqual(prev);
      expect(size).toBeGreaterThanOrEqual(34);
      prev = size;
    }
  });
  it("أطول نص مسموح يتسع في منطقة النص بتقدير متوسط لعرض الحرف العربي", () => {
    const size = cardFontSize(CARD_MAX_CHARS);
    const charW = size * 0.42;
    const perLine = Math.floor((1080 - 2 * L.textSide) / charW);
    const lines = Math.ceil(CARD_MAX_CHARS / perLine) + 1;
    expect(lines * size * 1.8).toBeLessThanOrEqual(L.textBottom - L.textTop);
  });
  it("المواضع مرتبة من أعلى إلى أسفل داخل البطاقة", () => {
    const order = [L.inner, L.headingY, L.dividerY, L.textTop, L.textBottom, L.refY, L.sublineY, L.footerLineY, L.footerY, L.domainY, CARD_H - L.inner];
    for (let i = 1; i < order.length; i++) expect(order[i]).toBeGreaterThan(order[i - 1]);
  });
  it("الألوان كاملة والمجهول يرجع للأخضر", () => {
    for (const t of SHARE_CARD_THEMES) for (const c of [t.bg, t.panel, t.text, t.gold, t.muted]) expect(c).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(getShareCardTheme("x").id).toBe("green");
  });
  it("تقسيم الأسطر لا يتجاوز العرض ولا يفقد كلمات", () => {
    const text = "كلمة ".repeat(40).trim();
    const lines = wrapWords(text, 100, (s) => s.length * 10);
    expect(lines.join(" ")).toBe(text);
    for (const l of lines) expect(l.length * 10).toBeLessThanOrEqual(100);
  });
  it("البطاقة تطبع النطاق rafeeq.suly.cloud تحت اسم التطبيق", () => {
    expect(SHARE_CARD_DOMAIN).toBe("rafeeq.suly.cloud");
    expect(L.domainY).toBeGreaterThan(L.footerY);
    expect(L.domainY).toBeLessThan(CARD_H - L.inner);
  });
});

import { clipLine, lineFontSize, shareCardPlainText, SHARE_CARD_FOOTER } from "../lib/share-card";

describe("بطاقة المشاركة: الدروس والقصص", () => {
  it("النص العادي يحوي المتن والمرجع والتذييل فقط", () => {
    const text = shareCardPlainText({ kind: "story", heading: "x", text: "متن القصة", reference: "قصة يوسف", subline: "الصفحة الأولى" });
    expect(text).toBe(["متن القصة", "قصة يوسف", "الصفحة الأولى", SHARE_CARD_FOOTER].join("\n"));
    expect(shareCardPlainText({ kind: "ayah", heading: "x", text: "آية", reference: "سورة ص" })).toContain("﴿ آية ﴾");
  });
  it("العناوين الطويلة تُقص وتصغر ولا تفقد بدايتها", () => {
    const long = "عنوان طويل جدا جدا جدا جدا جدا جدا جدا جدا جدا جدا جدا";
    const clipped = clipLine(long, 20);
    expect(clipped.length).toBeLessThanOrEqual(20);
    expect(long.startsWith(clipped.replace("…", ""))).toBe(true);
    expect(lineFontSize(44, "قصير")).toBe(44);
    expect(lineFontSize(44, long)).toBeLessThan(44);
    expect(lineFontSize(44, long)).toBeGreaterThanOrEqual(30);
  });
});
