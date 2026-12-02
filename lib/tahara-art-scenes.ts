// مشاهد رسوم الطهارة كبيانات نقية (بلا اعتماد على react-native-svg) حتى تعرض في التطبيق وتصدّر للمراجعة بنفس الهندسة.
// رسومات أصلية مرسومة بالكود خصيصًا لهذا التطبيق (بلا صور خارجية ولا حقوق نشر).
// بلا وجوه ولا ملامح أشخاص: أيدٍ وأقدام ورؤوس مجردة، مع ماء وأسهم حركة وحدود الغسل (المرفق والكعب) وعدد المرات.

export type SceneEl =
  | { t: "path"; d: string; fill?: string; stroke?: string; sw?: number; opacity?: number; cap?: "round" | "butt"; join?: "round" | "miter"; dash?: string }
  | { t: "circle"; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number; opacity?: number; dash?: string }
  | { t: "ellipse"; cx: number; cy: number; rx: number; ry: number; rot?: number; fill?: string; stroke?: string; sw?: number; opacity?: number; dash?: string }
  | { t: "rect"; x: number; y: number; w: number; h: number; rx?: number; rot?: number; fill?: string; stroke?: string; sw?: number; opacity?: number; dash?: string }
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; stroke: string; sw?: number; cap?: "round" | "butt"; dash?: string; opacity?: number }
  | { t: "text"; x: number; y: number; size: number; value: string; fill: string; anchor?: "start" | "middle" | "end" }
  | { t: "grad"; id: string; x1: number; y1: number; x2: number; y2: number; stops: [number, string, number?][] };

export const TAHARA_PALETTE = {
  outline: "#7A4E2D",
  skin: "#F2C9A0",
  skinShade: "#DFA97B",
  skinLine: "#B97F52",
  water: "#2E9BDD",
  waterLight: "#9ED8F5",
  waterDeep: "#1F7FBF",
  gold: "#B98A1F",
  hair: "#4A3428",
  cloth: "#93A6BB",
  clothLine: "#64788E",
  clay: "#C98B5E",
  clayLine: "#9A6338",
  bgTop: "#FFFDF7",
  bgBottom: "#F5EEDB",
  bgBorder: "#E4D7BA",
  ground: "#D9CCAA",
};

const P = TAHARA_PALETTE;

export function drop(x: number, y: number, s = 1, fill = P.water): SceneEl {
  return { t: "path", d: `M ${x} ${y - 8 * s} C ${x + 6 * s} ${y} ${x + 6 * s} ${y + 6 * s} ${x} ${y + 6 * s} C ${x - 6 * s} ${y + 6 * s} ${x - 6 * s} ${y} ${x} ${y - 8 * s} Z`, fill, opacity: 0.9 };
}

export function arrow(x1: number, y1: number, x2: number, y2: number, color = P.gold, sw = 2.5): SceneEl[] {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 6;
  const p1x = x2 - h * Math.cos(a - 0.5), p1y = y2 - h * Math.sin(a - 0.5);
  const p2x = x2 - h * Math.cos(a + 0.5), p2y = y2 - h * Math.sin(a + 0.5);
  return [
    { t: "line", x1, y1, x2, y2, stroke: color, sw, cap: "round" },
    { t: "path", d: `M ${x2} ${y2} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} M ${x2} ${y2} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}`, stroke: color, sw, cap: "round" },
  ];
}

// شارة عدد المرات
export function badge(x: number, y: number, value: string): SceneEl[] {
  return [
    { t: "circle", cx: x, cy: y, r: 9, fill: P.gold, stroke: "#8A6410", sw: 1 },
    { t: "text", x, y: y + 4, size: 11, value, fill: "#FFFFFF", anchor: "middle" },
  ];
}

export function panel(): SceneEl[] {
  return [
    { t: "grad", id: "bg", x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, P.bgTop], [1, P.bgBottom]] },
    { t: "rect", x: 2, y: 2, w: 156, h: 106, rx: 14, fill: "url(#bg)", stroke: P.bgBorder, sw: 1.5 },
    { t: "grad", id: "waterG", x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, P.waterLight], [1, P.water]] },
    { t: "grad", id: "skinG", x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, P.skin], [1, P.skinShade]] },
    { t: "grad", id: "heartG", x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, "#E28282"], [1, "#B34444"]] },
  ];
}

// غسل الكفين: إبريق يصب في كفين مرفوعين مبسوطين (صورة أمامية واضحة)
const HANDS: SceneEl[] = [
  // إبريق أعلى الوسط
  { t: "path", d: "M 72 4 C 64 8 64 18 72 22 L 92 22 C 100 18 100 8 92 4 Z", fill: P.clay, stroke: P.clayLine, sw: 2, join: "round" },
  { t: "path", d: "M 72 16 L 60 24 L 63 29 L 75 21 Z", fill: P.clay, stroke: P.clayLine, sw: 1.8, join: "round" },
  { t: "path", d: "M 92 8 C 99 10 99 17 92 19", stroke: P.clayLine, sw: 2.2, fill: "none", cap: "round" },
  // خيط الماء إلى الكفين
  { t: "path", d: "M 62 27 C 64 36 68 44 74 50", stroke: P.water, sw: 4, fill: "none", cap: "round" },
  { t: "path", d: "M 62 27 C 64 36 68 44 74 50", stroke: P.waterLight, sw: 1.6, fill: "none", cap: "round" },
  // اليد اليسرى (كف مبسوط للأعلى، الأصابع مائلة لليسار)
  { t: "ellipse", cx: 58, cy: 76, rx: 12, ry: 14, rot: 15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 50, cy: 54, rx: 3.4, ry: 9, rot: 25, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 57, cy: 50, rx: 3.4, ry: 10, rot: 12, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 64, cy: 50, rx: 3.4, ry: 9.5, rot: 2, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 71, cy: 54, rx: 3.2, ry: 8, rot: -8, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 44, cy: 76, rx: 3.4, ry: 7, rot: 55, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  // اليد اليمنى (كف مبسوط للأعلى، الأصابع مائلة لليمين)
  { t: "ellipse", cx: 102, cy: 76, rx: 12, ry: 14, rot: -15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 110, cy: 54, rx: 3.4, ry: 9, rot: -25, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 103, cy: 50, rx: 3.4, ry: 10, rot: -12, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 96, cy: 50, rx: 3.4, ry: 9.5, rot: -2, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 89, cy: 54, rx: 3.2, ry: 8, rot: 8, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  { t: "ellipse", cx: 116, cy: 76, rx: 3.4, ry: 7, rot: -55, fill: P.skin, stroke: P.skinLine, sw: 1.3 },
  // الساعدان
  { t: "rect", x: 44, y: 90, w: 22, h: 16, rx: 6, rot: -8, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "rect", x: 94, y: 90, w: 22, h: 16, rx: 6, rot: 8, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  // الماء المتجمع في الكفين
  { t: "ellipse", cx: 57, cy: 72, rx: 7.5, ry: 3, fill: "url(#waterG)" },
  { t: "ellipse", cx: 103, cy: 72, rx: 7.5, ry: 3, fill: "url(#waterG)" },
  // رذاذ
  drop(76, 44, 0.7), drop(84, 46, 0.6), drop(70, 52, 0.6),
  drop(128, 34, 0.8), drop(32, 34, 0.8),
  // سهما الدعك بين الكفين
  { t: "path", d: "M 30 88 C 24 76 26 62 34 54", stroke: P.gold, sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 34 54 L 27 58 M 34 54 L 32 62", stroke: P.gold, sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 130 88 C 136 76 134 62 126 54", stroke: P.gold, sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 126 54 L 128 62 M 126 54 L 133 58", stroke: P.gold, sw: 2.4, fill: "none", cap: "round" },
  ...badge(143, 15, "٣"),
];

// المضمضة والاستنشاق: كف ترفع الماء إلى الفم والأنف
const RINSE: SceneEl[] = [
  // رأس مجرد بروفايل بلا ملامح (يمين)
  { t: "path", d: "M 140 14 C 129 23 126 31 130 36 C 123 39 122 45 129 46 C 131 48 130 50 128 51 C 131 52 132 54 131 56 C 133 57 134 59 133 61 C 132 68 134 76 140 80 Z", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8, join: "round", opacity: 0.95 },
  // كف مجسمة تحمل الماء
  { t: "path", d: "M 84 84 C 76 78 74 66 80 58 C 82 55 86 55 88 58 C 90 50 96 46 102 48 C 106 50 106 56 104 60 C 108 64 106 72 100 78 C 94 84 88 86 84 84 Z", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8, join: "round" },
  { t: "path", d: "M 92 52 C 96 52 100 54 102 57 M 90 60 C 94 60 98 62 100 64", stroke: P.skinLine, sw: 1.2, fill: "none", cap: "round" },
  { t: "ellipse", cx: 94, cy: 60, rx: 8, ry: 3.2, fill: "url(#waterG)" },
  // سهم للفم وسهم للأنف
  ...arrow(104, 60, 124, 52), ...arrow(106, 54, 126, 40),
  // إناء الماء أسفل يسار
  { t: "path", d: "M 16 84 L 54 84 L 49 100 L 21 100 Z", fill: P.clay, stroke: P.clayLine, sw: 2, join: "round" },
  { t: "ellipse", cx: 35, cy: 84, rx: 17, ry: 3.4, fill: "url(#waterG)" },
  drop(60, 60, 0.9), drop(68, 72, 0.7), drop(52, 54, 0.7),
];

// غسل الوجه: حدود الوجه من منبت الشعر إلى الذقن وما بين الأذنين
const FACE: SceneEl[] = [
  // حدود الوجه الشرعية (متقطع ذهبي)
  { t: "ellipse", cx: 80, cy: 56, rx: 30, ry: 38, fill: "none", stroke: P.gold, sw: 2, dash: "5 4" },
  // الوجه بلا ملامح
  { t: "ellipse", cx: 80, cy: 56, rx: 25, ry: 33, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  // الشعر
  { t: "path", d: "M 55 44 C 56 22 104 22 105 44 C 96 32 64 32 55 44 Z", fill: P.hair },
  // الأذنان
  { t: "ellipse", cx: 55, cy: 56, rx: 4, ry: 7, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 105, cy: 56, rx: 4, ry: 7, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  // كفان تغسلان الوجه من أسفل
  { t: "ellipse", cx: 60, cy: 82, rx: 10, ry: 6.5, rot: 30, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.4 },
  { t: "ellipse", cx: 100, cy: 82, rx: 10, ry: 6.5, rot: -30, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.4 },
  // ماء ينساب من أعلى الوجه
  { t: "path", d: "M 68 34 C 70 44 68 54 66 62", stroke: P.water, sw: 3, fill: "none", cap: "round", opacity: 0.85 },
  { t: "path", d: "M 80 30 C 80 42 80 56 80 70", stroke: P.water, sw: 3, fill: "none", cap: "round", opacity: 0.85 },
  { t: "path", d: "M 92 34 C 90 44 92 54 94 62", stroke: P.water, sw: 3, fill: "none", cap: "round", opacity: 0.85 },
  drop(70, 68, 0.8), drop(80, 76, 0.9), drop(92, 68, 0.8),
  // أسهم اتجاه الغسل من أعلى لأسفل
  ...arrow(64, 24, 62, 38), ...arrow(96, 24, 98, 38),
  ...badge(143, 15, "٣"),
];

// غسل اليدين إلى المرفقين: من أطراف الأصابع إلى المرفق
const ARMS: SceneEl[] = [
  // الساعد (أعرض عند المرفق)
  { t: "path", d: "M 42 46 C 62 44 84 45 100 50 L 100 75 C 84 80 62 81 42 78 Z", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8, join: "round" },
  // المرفق
  { t: "ellipse", cx: 40, cy: 62, rx: 9, ry: 15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  // حد المرفق
  { t: "line", x1: 31, y1: 40, x2: 31, y2: 84, stroke: P.gold, sw: 2, dash: "4 3" },
  { t: "text", x: 31, y: 96, size: 9, value: "المرفق", fill: P.gold, anchor: "middle" },
  // الكف والأصابع للأسفل
  { t: "ellipse", cx: 112, cy: 63, rx: 10, ry: 12, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.5 },
  { t: "ellipse", cx: 124, cy: 52, rx: 3.4, ry: 7.5, rot: 65, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 129, cy: 59, rx: 3.4, ry: 8, rot: 80, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 130, cy: 67, rx: 3.4, ry: 7.5, rot: 95, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 127, cy: 74, rx: 3.2, ry: 6.5, rot: 110, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 103, cy: 74, rx: 3.4, ry: 6.5, rot: -45, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "path", d: "M 103 53 C 105 60 105 67 103 74", stroke: P.skinLine, sw: 1.2, fill: "none", cap: "round" },
  // ماء يسيل على الذراع
  { t: "path", d: "M 48 55 C 66 53 86 53 102 57", stroke: P.water, sw: 2.6, fill: "none", cap: "round", opacity: 0.85 },
  { t: "path", d: "M 48 68 C 66 71 86 71 102 68", stroke: P.water, sw: 2.6, fill: "none", cap: "round", opacity: 0.85 },
  drop(58, 40, 0.9), drop(80, 36, 1), drop(100, 42, 0.8),
  // سهم من الأصابع إلى المرفق
  ...arrow(104, 90, 46, 90),
  ...badge(143, 15, "٣"),
];

// مسح الرأس: من مقدم الرأس إلى مؤخره ثم رجوع، مرة واحدة
const HEAD: SceneEl[] = [
  // الرأس من أعلى (الجبهة أسفل)
  { t: "ellipse", cx: 80, cy: 56, rx: 30, ry: 27, fill: P.hair, stroke: "#2E2018", sw: 1.8 },
  { t: "ellipse", cx: 49, cy: 56, rx: 5, ry: 8, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 111, cy: 56, rx: 5, ry: 8, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  // اليدان مبللتان عند الجبهة
  { t: "ellipse", cx: 64, cy: 82, rx: 9, ry: 6, rot: 25, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.5 },
  { t: "ellipse", cx: 96, cy: 82, rx: 9, ry: 6, rot: -25, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.5 },
  // المسح من الجبهة إلى المؤخر (متصل)
  { t: "path", d: "M 64 76 C 56 56 60 40 80 34", stroke: "#D9A92C", sw: 3, fill: "none", cap: "round" },
  { t: "path", d: "M 80 34 L 73 39 M 80 34 L 73 31", stroke: "#D9A92C", sw: 3, fill: "none", cap: "round" },
  { t: "path", d: "M 96 76 C 104 56 100 40 80 34", stroke: "#D9A92C", sw: 3, fill: "none", cap: "round" },
  { t: "path", d: "M 80 34 L 87 39 M 80 34 L 87 31", stroke: "#D9A92C", sw: 3, fill: "none", cap: "round" },
  // والرجوع إلى المقدم (متقطع)
  { t: "path", d: "M 80 34 C 72 48 72 62 78 74", stroke: "#D9A92C", sw: 2, fill: "none", cap: "round", dash: "3 3" },
  { t: "path", d: "M 78 74 L 72 69 M 78 74 L 74 66", stroke: "#D9A92C", sw: 2, fill: "none", cap: "round" },
  // بلل الماء
  drop(72, 50, 0.8, P.waterLight), drop(88, 54, 0.7, P.waterLight), drop(80, 64, 0.7, P.waterLight),
  ...badge(143, 15, "١"),
];

// مسح الأذنين: السباحة في باطن الأذن والإبهام على ظاهرها
const EARS: SceneEl[] = [
  // الأذن
  { t: "path", d: "M 64 16 C 44 14 32 30 36 50 C 39 66 48 80 61 85 C 69 88 77 84 79 75 C 80 68 78 62 79 55 C 81 44 84 36 81 28 C 78 20 72 16 64 16 Z", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8, join: "round" },
  // الصيوان الداخلي
  { t: "path", d: "M 60 28 C 50 31 47 44 52 56", stroke: P.skinLine, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 61 62 C 66 57 66 49 62 44", stroke: P.skinLine, sw: 2.2, fill: "none", cap: "round" },
  { t: "ellipse", cx: 70, cy: 58, rx: 3, ry: 4, fill: P.skinShade, stroke: P.skinLine, sw: 1 },
  // الإبهام خلف الأذن
  { t: "ellipse", cx: 37, cy: 50, rx: 4.5, ry: 8, rot: 12, fill: P.skinShade, stroke: P.skinLine, sw: 1.2 },
  // إصبع السباحة تدخل صماخ الأذن
  { t: "rect", x: 82, y: 50, w: 46, h: 11, rx: 5.5, rot: -6, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.4 },
  { t: "ellipse", cx: 82, cy: 55, rx: 6.5, ry: 6, fill: P.skin, stroke: P.skinLine, sw: 1.4 },
  // سهم حول الأذن
  { t: "path", d: "M 104 22 C 118 40 116 68 100 84", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 94 82 L 93 73 M 94 82 L 100 77", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  drop(108, 30, 0.9), drop(116, 66, 0.8), drop(124, 46, 0.7),
  ...badge(143, 15, "١"),
];

// غسل الرجلين إلى الكعبين
const FEET: SceneEl[] = [
  // أرضية
  { t: "line", x1: 26, y1: 97, x2: 142, y2: 97, stroke: P.ground, sw: 2, cap: "round" },
  // الساق
  { t: "rect", x: 44, y: 12, w: 17, h: 46, rx: 7, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  // القدم بروفايل (الأصابع يمينًا)
  { t: "path", d: "M 46 54 C 44 68 48 82 58 86 L 100 90 C 112 92 124 89 124 81 C 124 73 112 67 97 65 C 82 63 66 58 60 54 Z", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8, join: "round" },
  // الأصابع
  { t: "circle", cx: 122, cy: 78, r: 4.4, fill: P.skin, stroke: P.skinLine, sw: 1 },
  { t: "circle", cx: 117, cy: 85, r: 4, fill: P.skin, stroke: P.skinLine, sw: 1 },
  { t: "circle", cx: 111, cy: 89, r: 3.4, fill: P.skin, stroke: P.skinLine, sw: 1 },
  // الكعب (العظم الناتئ) محدد بالذهبي
  { t: "circle", cx: 56, cy: 56, r: 7, fill: "none", stroke: P.gold, sw: 2, dash: "3 2.5" },
  { t: "text", x: 56, y: 40, size: 9, value: "الكعب", fill: P.gold, anchor: "middle" },
  // كف تغسل أعلى القدم
  { t: "ellipse", cx: 88, cy: 56, rx: 9, ry: 6, rot: -15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.5 },
  { t: "ellipse", cx: 96, cy: 51, rx: 3.4, ry: 2.4, rot: -20, fill: P.skin, stroke: P.skinLine, sw: 1 },
  { t: "ellipse", cx: 98, cy: 57, rx: 3.4, ry: 2.4, fill: P.skin, stroke: P.skinLine, sw: 1 },
  { t: "ellipse", cx: 96, cy: 62, rx: 3.2, ry: 2.2, rot: 15, fill: P.skin, stroke: P.skinLine, sw: 1 },
  // ماء
  drop(76, 72, 0.9), drop(96, 74, 0.8), drop(110, 80, 0.7), drop(88, 42, 0.8),
  // سهم من الأصابع إلى الكعب
  ...arrow(126, 100, 60, 100),
  ...badge(143, 15, "٣"),
];

// النية في القلب
const INTENTION: SceneEl[] = [
  { t: "path", d: "M 80 90 C 44 62 50 30 68 30 C 76 30 80 37 80 44 C 80 37 84 30 92 30 C 110 30 116 62 80 90 Z", fill: "url(#heartG)", stroke: "#8A3A3A", sw: 2, join: "round" },
  { t: "path", d: "M 62 42 C 58 48 58 56 62 62", stroke: "#F5C9C9", sw: 3, fill: "none", cap: "round", opacity: 0.9 },
  // أشعة
  { t: "line", x1: 80, y1: 8, x2: 80, y2: 18, stroke: P.gold, sw: 3, cap: "round" },
  { t: "line", x1: 46, y1: 14, x2: 52, y2: 22, stroke: P.gold, sw: 3, cap: "round" },
  { t: "line", x1: 114, y1: 14, x2: 108, y2: 22, stroke: P.gold, sw: 3, cap: "round" },
  { t: "line", x1: 28, y1: 34, x2: 38, y2: 38, stroke: P.gold, sw: 3, cap: "round" },
  { t: "line", x1: 132, y1: 34, x2: 122, y2: 38, stroke: P.gold, sw: 3, cap: "round" },
  // كفان مرفوعتان
  { t: "ellipse", cx: 58, cy: 94, rx: 8, ry: 5, rot: 30, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.4 },
  { t: "ellipse", cx: 102, cy: 94, rx: 8, ry: 5, rot: -30, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.4 },
];

// غسل الرأس في الغسل: ثلاث غرف تصب على الرأس
const POUR: SceneEl[] = [
  // الرأس بلا ملامح مع الكتفين
  { t: "path", d: "M 56 108 C 62 96 98 96 104 108", fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 80, cy: 72, rx: 23, ry: 28, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "path", d: "M 59 62 C 62 44 98 44 101 62 C 94 52 66 52 59 62 Z", fill: P.hair },
  // الإبريق من أعلى
  { t: "path", d: "M 68 3 C 60 7 60 17 68 21 L 92 21 C 100 17 100 7 92 3 Z", fill: P.clay, stroke: P.clayLine, sw: 2, join: "round" },
  { t: "path", d: "M 68 15 L 54 22 L 57 27 L 71 20 Z", fill: P.clay, stroke: P.clayLine, sw: 1.8, join: "round" },
  { t: "path", d: "M 90 7 C 97 9 97 16 90 18", stroke: P.clayLine, sw: 2.2, fill: "none", cap: "round" },
  // ثلاث غرفات (ثلاث خيوط ماء)
  { t: "path", d: "M 58 26 C 54 36 56 44 62 50", stroke: P.water, sw: 3.4, fill: "none", cap: "round" },
  { t: "path", d: "M 68 24 C 66 34 66 42 70 48", stroke: P.water, sw: 3.4, fill: "none", cap: "round" },
  { t: "path", d: "M 78 24 C 80 34 80 42 78 48", stroke: P.water, sw: 3.4, fill: "none", cap: "round" },
  // الماء يعم شعر الرأس
  { t: "path", d: "M 61 60 C 68 52 92 52 99 60", stroke: P.waterLight, sw: 4, fill: "none", cap: "round", opacity: 0.9 },
  drop(54, 52, 0.8), drop(100, 52, 0.8), drop(66, 42, 0.7), drop(94, 42, 0.7), drop(46, 34, 0.7), drop(110, 28, 0.7),
  ...badge(143, 15, "٣"),
];

// الشق الأيمن ثم الأيسر
const SIDES: SceneEl[] = [
  // جذع مجرد (رأس دائرة بلا ملامح)
  { t: "circle", cx: 80, cy: 15, r: 9, fill: P.cloth, stroke: P.clothLine, sw: 1.6 },
  { t: "path", d: "M 58 26 C 50 29 44 36 43 46 C 41 58 43 74 45 92 L 115 92 C 117 74 119 58 117 46 C 116 36 110 29 102 26 C 94 31 66 31 58 26 Z", fill: P.cloth, stroke: P.clothLine, sw: 1.8, join: "round" },
  // النصف الأيمن (عن يسار المشاهد) عمّه الماء
  { t: "path", d: "M 58 26 C 50 29 44 36 43 46 C 41 58 43 74 45 92 L 80 92 L 80 30 C 70 30 62 29 58 26 Z", fill: P.water, opacity: 0.35 },
  // خط المنتصف
  { t: "line", x1: 80, y1: 28, x2: 80, y2: 92, stroke: P.gold, sw: 2, dash: "4 3" },
  // قطرات على النصف الأيمن
  drop(60, 50, 0.8), drop(68, 66, 0.7), drop(56, 78, 0.7),
  // الترتيب: أيمن أولًا ثم أيسر
  { t: "circle", cx: 62, cy: 40, r: 8, fill: P.gold, stroke: "#8A6410", sw: 1 },
  { t: "text", x: 62, y: 44, size: 10, value: "١", fill: "#FFFFFF", anchor: "middle" },
  { t: "circle", cx: 100, cy: 40, r: 8, fill: P.clothLine },
  { t: "text", x: 100, y: 44, size: 10, value: "٢", fill: "#FFFFFF", anchor: "middle" },
  ...arrow(74, 102, 96, 102),
];

// إفاضة الماء على الجسد كله
const WASH: SceneEl[] = [
  // دش من أعلى
  { t: "rect", x: 70, y: 6, w: 20, h: 7, rx: 3, fill: "#8B98A6", stroke: "#5F6B78", sw: 1.4 },
  { t: "path", d: "M 66 15 L 94 15 L 90 22 L 70 22 Z", fill: "#8B98A6", stroke: "#5F6B78", sw: 1.4, join: "round" },
  // رشاش الماء
  { t: "line", x1: 72, y1: 24, x2: 60, y2: 40, stroke: P.water, sw: 2.4, cap: "round" },
  { t: "line", x1: 80, y1: 24, x2: 80, y2: 38, stroke: P.water, sw: 2.4, cap: "round" },
  { t: "line", x1: 88, y1: 24, x2: 100, y2: 40, stroke: P.water, sw: 2.4, cap: "round" },
  { t: "line", x1: 76, y1: 24, x2: 70, y2: 39, stroke: P.waterLight, sw: 1.8, cap: "round" },
  { t: "line", x1: 84, y1: 24, x2: 90, y2: 39, stroke: P.waterLight, sw: 1.8, cap: "round" },
  // جسم مجرد بلا ملامح
  { t: "circle", cx: 80, cy: 48, r: 8.5, fill: P.cloth, stroke: P.clothLine, sw: 1.6 },
  { t: "path", d: "M 80 57 C 71 57 65 63 64 74 L 63 82 C 63 86 65 88 68 88 L 69 100 C 69 103 72 104 75 104 L 76 86 L 84 86 L 85 104 C 85 104 91 104 91 100 L 92 88 C 95 88 97 86 97 82 L 96 74 C 95 63 89 57 80 57 Z", fill: P.cloth, stroke: P.clothLine, sw: 1.8, join: "round" },
  // الماء يعم الجسم كله
  { t: "path", d: "M 80 57 C 71 57 65 63 64 74 L 63 82 C 63 86 65 88 68 88 L 69 100 C 69 103 72 104 75 104 L 76 86 L 84 86 L 85 104 C 85 104 91 104 91 100 L 92 88 C 95 88 97 86 97 82 L 96 74 C 95 63 89 57 80 57 Z", fill: P.water, opacity: 0.3 },
  { t: "line", x1: 72, y1: 62, x2: 71, y2: 96, stroke: P.water, sw: 2, cap: "round", opacity: 0.7 },
  { t: "line", x1: 80, y1: 60, x2: 80, y2: 84, stroke: P.water, sw: 2, cap: "round", opacity: 0.7 },
  { t: "line", x1: 88, y1: 62, x2: 89, y2: 96, stroke: P.water, sw: 2, cap: "round", opacity: 0.7 },
  drop(52, 50, 0.8), drop(108, 50, 0.8), drop(48, 76, 0.7), drop(112, 76, 0.7),
];


// التيمم: ضرب الأرض بالكفين
const EARTH: SceneEl[] = [
  { t: "path", d: "M 14 92 C 42 66 68 62 80 68 C 100 62 128 70 146 92 Z", fill: "#D9C08A", stroke: "#B09459", sw: 2, join: "round" },
  // كفان مبسوطتان تضغطان على الصعيد
  { t: "rect", x: 47, y: 14, w: 17, h: 28, rx: 7, rot: -8, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 54, cy: 52, rx: 10, ry: 12, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 46, cy: 66, rx: 3, ry: 7.5, rot: 12, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 52, cy: 69, rx: 3, ry: 7.5, rot: 2, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 58, cy: 69, rx: 3, ry: 7.5, rot: -4, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 64, cy: 66, rx: 3, ry: 7, rot: -12, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "rect", x: 96, y: 14, w: 17, h: 28, rx: 7, rot: 8, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 106, cy: 52, rx: 10, ry: 12, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 96, cy: 66, rx: 3, ry: 7, rot: 12, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 102, cy: 69, rx: 3, ry: 7.5, rot: 4, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 108, cy: 69, rx: 3, ry: 7.5, rot: -2, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 114, cy: 66, rx: 3, ry: 7.5, rot: -12, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  // غبار يتصاعد
  { t: "circle", cx: 36, cy: 64, r: 2.6, fill: "#B09459", opacity: 0.7 },
  { t: "circle", cx: 74, cy: 70, r: 2, fill: "#B09459", opacity: 0.7 },
  { t: "circle", cx: 88, cy: 68, r: 2, fill: "#B09459", opacity: 0.7 },
  { t: "circle", cx: 126, cy: 64, r: 2.6, fill: "#B09459", opacity: 0.7 },
  { t: "circle", cx: 30, cy: 56, r: 1.4, fill: "#B09459", opacity: 0.6 },
  { t: "circle", cx: 132, cy: 56, r: 1.4, fill: "#B09459", opacity: 0.6 },
  // سهما الضرب للأسفل
  ...arrow(34, 34, 42, 48), ...arrow(126, 34, 118, 48),
  ...badge(143, 15, "١"),
];

// التيمم: النفخ في الكفين
const BLOW: SceneEl[] = [
  // كفان مرفوعتان مجسمتان
  { t: "ellipse", cx: 64, cy: 68, rx: 11, ry: 13, rot: 15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 56, cy: 47, rx: 3.2, ry: 8, rot: 18, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 63, cy: 43, rx: 3.2, ry: 8.5, rot: 6, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 70, cy: 45, rx: 3.2, ry: 8, rot: -6, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 51, cy: 68, rx: 3, ry: 6, rot: 60, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 96, cy: 68, rx: 11, ry: 13, rot: -15, fill: "url(#skinG)", stroke: P.skinLine, sw: 1.8 },
  { t: "ellipse", cx: 90, cy: 45, rx: 3.2, ry: 8, rot: 6, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 97, cy: 43, rx: 3.2, ry: 8.5, rot: -6, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 104, cy: 47, rx: 3.2, ry: 8, rot: -18, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  { t: "ellipse", cx: 109, cy: 68, rx: 3, ry: 6, rot: -60, fill: P.skin, stroke: P.skinLine, sw: 1.2 },
  // النفخ إلى داخل الكفين
  { t: "path", d: "M 70 14 C 73 22 69 28 72 36", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 72 36 L 66 32 M 72 36 L 67 38", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 80 12 C 80 20 80 26 80 34", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 80 34 L 75 29 M 80 34 L 85 29", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 90 14 C 87 22 91 28 88 36", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  { t: "path", d: "M 88 36 L 93 38 M 88 36 L 94 32", stroke: "#8FA9BC", sw: 2.4, fill: "none", cap: "round" },
  // غبار متطاير من الكفين
  { t: "circle", cx: 58, cy: 56, r: 2, fill: "#B09459", opacity: 0.8 },
  { t: "circle", cx: 74, cy: 54, r: 1.5, fill: "#B09459", opacity: 0.8 },
  { t: "circle", cx: 86, cy: 54, r: 1.5, fill: "#B09459", opacity: 0.8 },
  { t: "circle", cx: 102, cy: 56, r: 2, fill: "#B09459", opacity: 0.8 },
  ...badge(143, 15, "١"),
];

// الوضع الافتراضي: سجادة عليها محراب وهلال
const PRAY: SceneEl[] = [
  { t: "rect", x: 52, y: 26, w: 56, h: 72, rx: 8, fill: "#C9B27C", stroke: "#A68B56", sw: 2 },
  { t: "rect", x: 58, y: 32, w: 44, h: 60, rx: 5, fill: "none", stroke: P.gold, sw: 1.5 },
  { t: "path", d: "M 66 92 L 66 56 C 66 42 94 42 94 56 L 94 92", stroke: P.gold, sw: 2.5, fill: "none", join: "round" },
  { t: "circle", cx: 80, cy: 62, r: 3, fill: P.gold },
  { t: "circle", cx: 80, cy: 16, r: 7, fill: P.gold },
  { t: "circle", cx: 83, cy: 14, r: 5.8, fill: "#FDF9EE" },
  { t: "line", x1: 40, y1: 100, x2: 120, y2: 100, stroke: P.ground, sw: 2, cap: "round" },
];

export const TAHARA_SCENES: Record<string, SceneEl[]> = {
  hands: [...panel(), ...HANDS],
  rinse: [...panel(), ...RINSE],
  face: [...panel(), ...FACE],
  arms: [...panel(), ...ARMS],
  head: [...panel(), ...HEAD],
  ears: [...panel(), ...EARS],
  feet: [...panel(), ...FEET],
  intention: [...panel(), ...INTENTION],
  pour: [...panel(), ...POUR],
  sides: [...panel(), ...SIDES],
  wash: [...panel(), ...WASH],
  earth: [...panel(), ...EARTH],
  blow: [...panel(), ...BLOW],
  pray: [...panel(), ...PRAY],
};

export type TaharaArtKind =
  | "hands" | "rinse" | "face" | "arms" | "head" | "ears" | "feet"
  | "pour" | "wash" | "earth" | "blow" | "pray" | "intention" | "sides";
