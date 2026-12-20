// بطاقة مشاركة آية أو حديث: صورة نرسمها بأنفسنا (ألوان وزخارف هندسية بسيطة) بلا صور مرخّصة ولا وجوه.
// المقاس ١٠٨٠×١٣٥٠ (نسبة ٤:٥) يناسب واتساب وانستغرام. هذا الملف يخلو من أي استيراد لواجهة المنصة ليُختبر مباشرة.

export const CARD_W = 1080;
export const CARD_H = 1350;
// أطول نص يُعرض في البطاقة؛ ما فوقه يبقى للنسخ فقط حتى لا يُقتطع نص ديني.
export const CARD_MAX_CHARS = 480;
// سطر التذييل. اسم التطبيق فقط حتى يُحدَّد سطر الإحالة المعتمد.
// عنوان التطبيق على الإنترنت، يُطبع تحت اسم التطبيق في كل بطاقة.
export const SHARE_CARD_DOMAIN = "rafeeq.suly.cloud";
export const SHARE_CARD_FOOTER = "تطبيق Rafeeq Al-Darb";

export type ShareCardKind = "ayah" | "hadith" | "lesson" | "story";
export type ShareCardData = {
  kind: ShareCardKind;
  text: string;
  // سطر المرجع، مثل: سورة البقرة · الآية ٢٥٥
  reference: string;
  // سطر ثانٍ اختياري، مثل: الراوي: أبو هريرة
  subline?: string;
  // عنوان صغير أعلى البطاقة، مثل: آية كريمة
  heading: string;
};

export type ShareCardTheme = { id: string; label: string; bg: string; panel: string; text: string; gold: string; muted: string };

export const SHARE_CARD_THEMES: ShareCardTheme[] = [
  { id: "green", label: "أخضر", bg: "#0F3D33", panel: "#145045", text: "#F8F3E3", gold: "#E3C16F", muted: "#B9CBC4" },
  { id: "night", label: "ليلي", bg: "#0B1B3A", panel: "#12295A", text: "#F4F1E6", gold: "#E8C77B", muted: "#AEB9D3" },
  { id: "cream", label: "عاجي", bg: "#FBF6E9", panel: "#F3EAD2", text: "#1F3D36", gold: "#A8812F", muted: "#6B7F77" },
];

export function getShareCardTheme(id: string): ShareCardTheme {
  return SHARE_CARD_THEMES.find((theme) => theme.id === id) ?? SHARE_CARD_THEMES[0];
}

export function canShareAsCard(text: string): boolean {
  const flat = text.trim();
  return flat.length > 0 && flat.length <= CARD_MAX_CHARS;
}

/** حجم الخط بوحدات البطاقة (١٠٨٠ عرضًا) بحسب طول النص. */
export function cardFontSize(length: number): number {
  if (length <= 60) return 78;
  if (length <= 120) return 66;
  if (length <= 200) return 56;
  if (length <= 300) return 48;
  if (length <= 400) return 42;
  return 34;
}

/** رأسا مربعين متراكبين (أحدهما مدوَّر ٤٥°) يكوّنان نجمة ثمانية. تُرجع نقاط المضلعين. */
export function starPolygons(cx: number, cy: number, r: number): [number, number][][] {
  const square = (rot: number) =>
    [0, 1, 2, 3].map((i) => {
      const a = rot + (Math.PI / 2) * i;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number];
    });
  return [square(Math.PI / 4), square(0)];
}

export function pointsAttr(points: [number, number][]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/** مواضع الزخارف ثابتة لتتطابق البطاقة المعروضة مع الصورة المرسومة على الويب. */
export const CARD_LAYOUT = {
  outer: 36,
  inner: 62,
  cornerStarR: 30,
  headingY: 170,
  dividerY: 250,
  textTop: 300,
  textBottom: 1030,
  textSide: 140,
  refY: 1085,
  sublineY: 1136,
  footerLineY: 1204,
  footerY: 1234,
  domainY: 1274,
} as const;

/** يقسم النص إلى أسطر بحسب قياس العرض (تُمرَّر دالة القياس من اللوحة). */
export function wrapWords(text: string, maxWidth: number, measure: (s: string) => number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (line && measure(next) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** يقصّ سطرًا طويلًا (عنوان درس أو قصة) ليبقى في سطر واحد على البطاقة. */
export function clipLine(text: string, max = 40): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= max ? flat : flat.slice(0, max - 1).replace(/\s\S*$/, "") + "…";
}

/** حجم خط السطر القصير (العنوان أو المرجع) يصغر قليلًا إذا طال حتى لا يخرج من الإطار. */
export function lineFontSize(base: number, text: string): number {
  const limit = 26;
  if (text.length <= limit) return base;
  return Math.max(Math.round(base * 0.68), Math.round((base * limit) / text.length));
}

/** النص العادي للمشاركة: المتن ثم المرجع ثم اسم التطبيق. لا يضيف شيئًا من خارج المحتوى. */
export function shareCardPlainText(card: ShareCardData): string {
  const body = card.kind === "ayah" ? `﴿ ${card.text.trim()} ﴾` : card.text.trim();
  return [body, card.reference, card.subline ?? "", SHARE_CARD_FOOTER].filter((part) => part.length > 0).join("\n");
}
