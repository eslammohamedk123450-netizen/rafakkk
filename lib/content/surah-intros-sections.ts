import type { FamilySection } from "./family-data";
import { SURAH_INTROS } from "./surah-intros-data";

const range = (from: number, to: number) =>
  SURAH_INTROS.filter((t) => {
    const n = Number(t.id.slice(3));
    return n >= from && n <= to;
  });

export const SURAH_INTROS_SECTIONS: FamilySection[] = [
  { id: "si-g1", title: "من الفاتحة إلى التوبة", description: "تعريف بأول تسع سور من المصحف: نزول كل سورة وموضوعها وفضلها إن ثبت.", topics: range(1, 9) },
  { id: "si-g2", title: "من يونس إلى العنكبوت", description: "تعريف بالسور من يونس إلى العنكبوت.", topics: range(10, 29) },
  { id: "si-g3", title: "من الروم إلى ق", description: "تعريف بالسور من الروم إلى سورة ق.", topics: range(30, 50) },
  { id: "si-g4", title: "من الذاريات إلى الجن", description: "تعريف بالسور من الذاريات إلى الجن.", topics: range(51, 72) },
  { id: "si-g5", title: "من المزمل إلى الناس", description: "تعريف بسور المفصل من المزمل إلى خاتمة المصحف.", topics: range(73, 114) },
];
