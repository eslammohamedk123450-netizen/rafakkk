// قسم تعريف بسور القرآن: كل السور المئة والأربع عشرة درسًا في فصول (اسمها ونزولها، موضوعها، فضلها إن ثبت).
// النصوص من مصادر قرأتُها وراجعتُها: مقدمات السور في تفسير ابن كثير، وقوائم المكي والمدني في الإتقان في علوم القرآن،
// وأحاديث الفضل من صحيح البخاري وصحيح مسلم فقط. المصادر تُكتب في أسفل كل درس بخط صغير، لا داخل المتن.
import type { FamilyTopic } from "./family-parents-data";
import { SURAH_INTROS_1 } from "./surah-intros-1";
import { SURAH_INTROS_2 } from "./surah-intros-2";
import { SURAH_INTROS_3 } from "./surah-intros-3";
import { SURAH_INTROS_4 } from "./surah-intros-4";
import { SURAH_INTROS_5 } from "./surah-intros-5";

export const SURAH_INTROS: FamilyTopic[] = [
  ...SURAH_INTROS_1,
  ...SURAH_INTROS_2,
  ...SURAH_INTROS_3,
  ...SURAH_INTROS_4,
  ...SURAH_INTROS_5,
];
