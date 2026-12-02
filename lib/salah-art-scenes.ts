// مشاهد هيئات الصلاة كبيانات نقية بنفس أسلوب رسوم الطهارة: صور رمزية بلا وجوه ولا ملامح،
// مع سجادة وأسهم حركة توضح الانتقال بين الهيئات.
import { panel, arrow, TAHARA_PALETTE, type SceneEl } from "./tahara-art-scenes";

const P = TAHARA_PALETTE;
const FIG = P.cloth;
const FIG_LINE = P.clothLine;
const MAT = "#C9B27C";
const MAT_LINE = "#A68B56";

function mat(): SceneEl[] {
  return [{ t: "rect", x: 24, y: 88, w: 112, h: 9, rx: 4, fill: MAT, stroke: MAT_LINE, sw: 1.5 }];
}

// القيام وتكبيرة الإحرام: رفع اليدين
const QIYAM: SceneEl[] = [
  { t: "circle", cx: 80, cy: 20, r: 8, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  { t: "path", d: "M 80 28 C 72 28 67 34 66 44 L 65 88 L 95 88 L 94 44 C 93 34 88 28 80 28 Z", fill: FIG, stroke: FIG_LINE, sw: 1.8, join: "round" },
  // الذراعان مرفوعتان
  { t: "line", x1: 68, y1: 38, x2: 60, y2: 18, stroke: FIG, sw: 7, cap: "round" },
  { t: "line", x1: 92, y1: 38, x2: 100, y2: 18, stroke: FIG, sw: 7, cap: "round" },
  { t: "circle", cx: 59, cy: 15, r: 4.5, fill: FIG, stroke: FIG_LINE, sw: 1 },
  { t: "circle", cx: 101, cy: 15, r: 4.5, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // سهما الرفع
  ...arrow(50, 30, 52, 16), ...arrow(110, 30, 108, 16),
  ...mat(),
];

// الركوع: الظهر مستوٍ واليدان على الركبتين
const RUKU: SceneEl[] = [
  // الساقان
  { t: "line", x1: 102, y1: 52, x2: 102, y2: 88, stroke: FIG, sw: 11, cap: "round" },
  // الظهر المستوي
  { t: "line", x1: 102, y1: 52, x2: 58, y2: 44, stroke: FIG, sw: 11, cap: "round" },
  { t: "circle", cx: 49, cy: 42, r: 7.5, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  // الذراعان على الركبتين
  { t: "line", x1: 72, y1: 48, x2: 96, y2: 68, stroke: FIG, sw: 6.5, cap: "round" },
  { t: "circle", cx: 97, cy: 69, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // استواء الظهر
  { t: "line", x1: 56, y1: 33, x2: 104, y2: 41, stroke: P.gold, sw: 2, dash: "4 3" },
  // سهم الانحناء
  { t: "path", d: "M 84 18 C 92 22 96 28 98 36", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 98 36 L 91 33 M 98 36 L 93 30", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  ...mat(),
];

// الاعتدال بعد الركوع
const ITIDAL: SceneEl[] = [
  { t: "circle", cx: 80, cy: 20, r: 8, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  { t: "path", d: "M 80 28 C 72 28 67 34 66 44 L 65 88 L 95 88 L 94 44 C 93 34 88 28 80 28 Z", fill: FIG, stroke: FIG_LINE, sw: 1.8, join: "round" },
  // الذراعان معتدلتان
  { t: "line", x1: 68, y1: 38, x2: 70, y2: 62, stroke: FIG, sw: 7, cap: "round" },
  { t: "line", x1: 92, y1: 38, x2: 90, y2: 62, stroke: FIG, sw: 7, cap: "round" },
  { t: "circle", cx: 70, cy: 65, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  { t: "circle", cx: 90, cy: 65, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // سهم الاستقامة للأعلى
  ...arrow(110, 60, 110, 34),
  ...mat(),
];

// السجود: الجبهة والكفان والركبتان وأطراف الأصابع على الأرض
const SUJUD: SceneEl[] = [
  // الظهر منحنيًا والورك مرتفع
  { t: "line", x1: 112, y1: 52, x2: 70, y2: 68, stroke: FIG, sw: 11, cap: "round" },
  { t: "circle", cx: 58, cy: 79, r: 7.5, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  // الفخذ إلى الركبة على الأرض
  { t: "line", x1: 112, y1: 52, x2: 114, y2: 86, stroke: FIG, sw: 11, cap: "round" },
  // الساق والقدم خلفًا وأطراف الأصابع ثابتة
  { t: "line", x1: 114, y1: 86, x2: 130, y2: 86, stroke: FIG, sw: 8, cap: "round" },
  { t: "line", x1: 130, y1: 86, x2: 132, y2: 78, stroke: FIG, sw: 6, cap: "round" },
  // الذراع: العضد ثم الساعد والكف على الأرض
  { t: "line", x1: 74, y1: 72, x2: 62, y2: 85, stroke: FIG, sw: 7, cap: "round" },
  { t: "line", x1: 62, y1: 86, x2: 42, y2: 86, stroke: FIG, sw: 6, cap: "round" },
  { t: "circle", cx: 38, cy: 86, r: 3.5, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // سهم الهبوط
  { t: "path", d: "M 88 26 C 96 30 100 36 102 44", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 102 44 L 95 41 M 102 44 L 97 38", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  ...mat(),
];

// الجلوس بين السجدتين
const JULUS: SceneEl[] = [
  { t: "circle", cx: 84, cy: 22, r: 7.5, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  // الجذع معتدل
  { t: "line", x1: 84, y1: 32, x2: 84, y2: 66, stroke: FIG, sw: 11, cap: "round" },
  // الفخذ إلى الركبة ثم الساق خلفًا
  { t: "line", x1: 84, y1: 66, x2: 84, y2: 86, stroke: FIG, sw: 11, cap: "round" },
  { t: "line", x1: 84, y1: 86, x2: 108, y2: 86, stroke: FIG, sw: 9, cap: "round" },
  // اليدان على الفخذين
  { t: "circle", cx: 76, cy: 60, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  { t: "circle", cx: 92, cy: 60, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // سهم الاعتدال
  ...arrow(112, 56, 112, 34),
  ...mat(),
];

// التشهد: إصبع السبابة مرفوعة
const TASHAHHUD: SceneEl[] = [
  { t: "circle", cx: 84, cy: 22, r: 7.5, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  { t: "line", x1: 84, y1: 32, x2: 84, y2: 66, stroke: FIG, sw: 11, cap: "round" },
  { t: "line", x1: 84, y1: 66, x2: 84, y2: 86, stroke: FIG, sw: 11, cap: "round" },
  { t: "line", x1: 84, y1: 86, x2: 108, y2: 86, stroke: FIG, sw: 9, cap: "round" },
  { t: "circle", cx: 76, cy: 60, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // اليد اليمنى وإصبعها مرفوعة
  { t: "circle", cx: 94, cy: 60, r: 4.5, fill: FIG, stroke: FIG_LINE, sw: 1 },
  { t: "line", x1: 96, y1: 56, x2: 98, y2: 46, stroke: FIG, sw: 3.4, cap: "round" },
  { t: "circle", cx: 98, cy: 44, r: 4.5, fill: "none", stroke: P.gold, sw: 1.8 },
  ...mat(),
];

// التسليم: إدارة الوجه يمينًا ويسارًا
const SALAM: SceneEl[] = [
  { t: "circle", cx: 84, cy: 22, r: 7.5, fill: FIG, stroke: FIG_LINE, sw: 1.6 },
  { t: "line", x1: 84, y1: 32, x2: 84, y2: 66, stroke: FIG, sw: 11, cap: "round" },
  { t: "line", x1: 84, y1: 66, x2: 84, y2: 86, stroke: FIG, sw: 11, cap: "round" },
  { t: "line", x1: 84, y1: 86, x2: 108, y2: 86, stroke: FIG, sw: 9, cap: "round" },
  { t: "circle", cx: 76, cy: 60, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  { t: "circle", cx: 92, cy: 60, r: 4, fill: FIG, stroke: FIG_LINE, sw: 1 },
  // سهما إدارة الوجه
  { t: "path", d: "M 90 16 C 100 14 108 18 112 26", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 112 26 L 104 25 M 112 26 L 107 20", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 78 16 C 68 14 60 18 56 26", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  { t: "path", d: "M 56 26 L 61 20 M 56 26 L 64 25", stroke: P.gold, sw: 2.2, fill: "none", cap: "round" },
  ...mat(),
];

export const SALAH_SCENES: Record<string, SceneEl[]> = {
  qiyam: [...panel(), ...QIYAM],
  ruku: [...panel(), ...RUKU],
  itidal: [...panel(), ...ITIDAL],
  sujud: [...panel(), ...SUJUD],
  julus: [...panel(), ...JULUS],
  tashahhud: [...panel(), ...TASHAHHUD],
  salam: [...panel(), ...SALAM],
};

export type SalahArtKind = "qiyam" | "ruku" | "itidal" | "sujud" | "julus" | "tashahhud" | "salam";
