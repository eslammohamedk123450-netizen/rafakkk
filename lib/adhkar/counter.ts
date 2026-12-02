// عدّاد الأذكار اليومي: أهداف يومية مأخوذة من أحاديث صحيحة مذكورة مراجعها،
// مع أهداف مخصصة يضيفها المستخدم. المنطق خالص بلا واجهة حتى يُختبر وحده.

export type DhikrGoal = {
  id: string;
  /** نص الذكر كما يُقال. */
  phrase: string;
  /** وصف قصير يظهر فوق الذكر. */
  title: string;
  target: number;
  /** مرجع الحديث الذي جاء منه العدد، أو "هدف مخصص". */
  reference: string;
  custom?: boolean;
};

export const DAILY_ADHKAR_GOALS: DhikrGoal[] = [
  {
    id: "subhanallah-wabihamdih-100",
    title: "سبحان الله وبحمده",
    phrase: "سُبْحَانَ اللهِ وَبِحَمْدِهِ",
    target: 100,
    reference: "صحيح البخاري ٦٤٠٥ وصحيح مسلم ٢٦٩١: مَن قالها في يوم مائة مرة حُطَّت خطاياه وإن كانت مثل زبد البحر",
  },
  {
    id: "tahlil-100",
    title: "لا إله إلا الله وحده لا شريك له",
    phrase: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    target: 100,
    reference: "صحيح البخاري ٣٢٩٣ وصحيح مسلم ٢٦٩١: مَن قالها في يوم مائة مرة كانت له عدل عشر رقاب وكُتبت له مائة حسنة",
  },
  {
    id: "istighfar-70",
    title: "الاستغفار",
    phrase: "أَسْتَغْفِرُ اللهَ وَأَتُوبُ إِلَيْهِ",
    target: 70,
    reference: "صحيح البخاري ٦٣٠٧: قال النبي ﷺ: «وَاللهِ إِنِّي لَأَسْتَغْفِرُ اللهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً»",
  },
  {
    id: "sleep-subhan-33",
    title: "تسبيح النوم: سبحان الله",
    phrase: "سُبْحَانَ اللهِ",
    target: 33,
    reference: "صحيح البخاري ٣١١٣ وصحيح مسلم ٢٧٢٧: وصية النبي ﷺ لعلي وفاطمة رضي الله عنهما عند مضجعهما",
  },
  {
    id: "sleep-hamd-33",
    title: "تسبيح النوم: الحمد لله",
    phrase: "الْحَمْدُ لِلَّهِ",
    target: 33,
    reference: "صحيح البخاري ٣١١٣ وصحيح مسلم ٢٧٢٧",
  },
  {
    id: "sleep-takbir-34",
    title: "تسبيح النوم: الله أكبر",
    phrase: "اللهُ أَكْبَرُ",
    target: 34,
    reference: "صحيح البخاري ٣١١٣ وصحيح مسلم ٢٧٢٧",
  },
];

/** عدد مرات ذكرٍ ما في سجلّ اليوم. */
export function countFor(counts: Record<string, number>, id: string): number {
  const value = counts[id];
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

/** يزيد العدّاد واحدًا ويرجع سجلًّا جديدًا دون تعديل القديم. */
export function incrementCount(counts: Record<string, number>, id: string): Record<string, number> {
  return { ...counts, [id]: countFor(counts, id) + 1 };
}

/** يصفر عدّاد ذكر واحد ويرجع سجلًّا جديدًا. */
export function resetCount(counts: Record<string, number>, id: string): Record<string, number> {
  const next = { ...counts };
  delete next[id];
  return next;
}

/** الباقي حتى إتمام الهدف، لا ينزل عن صفر. */
export function remainingFor(counts: Record<string, number>, goal: DhikrGoal): number {
  return Math.max(0, goal.target - countFor(counts, goal.id));
}

/** نسبة الإنجاز بين ٠ و١، وتقف عند ١ مهما زاد العدّاد. */
export function progressFor(counts: Record<string, number>, goal: DhikrGoal): number {
  if (goal.target <= 0) return 0;
  return Math.min(1, countFor(counts, goal.id) / goal.target);
}

export function isGoalDone(counts: Record<string, number>, goal: DhikrGoal): boolean {
  return countFor(counts, goal.id) >= goal.target && goal.target > 0;
}

/** كم هدفًا أُتمّ من قائمة أهداف. */
export function doneGoalsCount(counts: Record<string, number>, goals: DhikrGoal[]): number {
  return goals.filter((goal) => isGoalDone(counts, goal)).length;
}

export const CUSTOM_GOAL_MAX_TARGET = 100000;

/**
 * يصنع هدفًا مخصصًا بعد التحقق من النص والعدد.
 * يرجع null إن كان النص فارغًا أو العدد خارج الحدود.
 */
export function makeCustomGoal(id: string, phrase: string, target: number): DhikrGoal | null {
  const clean = phrase.trim();
  if (!id || !clean) return null;
  if (!Number.isInteger(target) || target < 1 || target > CUSTOM_GOAL_MAX_TARGET) return null;
  return { id: "custom-" + id, title: clean, phrase: clean, target, reference: "هدف مخصص أضفته بنفسك", custom: true };
}
