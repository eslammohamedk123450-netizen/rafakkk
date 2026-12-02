// تدبر اليوم: آية تتغير كل يوم، مع معناها من التفسير الميسر وسؤال للتدبر وعمل صغير لهذا اليوم.
// نص الآية يُقرأ من بيانات المصحف داخل التطبيق (lib/quran)، والمعنى من التفسير الميسر (lib/quran/tafsir)،
// والسؤال والعمل نصان إرشاديان عامان لا فتوى فيهما.
export type TadabburEntry = {
  id: string;
  surah: number;
  ayah: number;
  question: { ar: string; en: string };
  action: { ar: string; en: string };
};

export const TADABBUR_ENTRIES: TadabburEntry[] = [
  {
    id: "tad-dhikr",
    surah: 13,
    ayah: 28,
    question: {
      ar: "متى شعرت بطمأنينة قلبك آخر مرة؟ وما الذي كان يقربك من الله حينها؟",
      en: "When did your heart last feel at peace? What was bringing you closer to Allah then?",
    },
    action: {
      ar: "اجعل لنفسك اليوم خمس دقائق ذكرًا خالصًا بلا هاتف.",
      en: "Give yourself five minutes of pure dhikr today, away from your phone.",
    },
  },
  {
    id: "tad-shukr",
    surah: 2,
    ayah: 152,
    question: {
      ar: "ما النعمة التي شكرت الله عليها اليوم؟",
      en: "Which blessing have you thanked Allah for today?",
    },
    action: {
      ar: "اكتب ثلاث نعم أنعم الله بها عليك واشكره عليها.",
      en: "Write down three blessings Allah has given you and thank Him for them.",
    },
  },
  {
    id: "tad-rizq",
    surah: 65,
    ayah: 3,
    question: {
      ar: "ما الباب الذي ظننته مغلقًا ففتحه الله لك من حيث لا تحتسب؟",
      en: "Which door did you think was closed, yet Allah opened it for you from where you never expected?",
    },
    action: {
      ar: "ادع الله لمن ضاق عليه أمر، وثق أن لكل ضيق مخرجًا.",
      en: "Pray for someone going through hardship, trusting that every difficulty has a way out.",
    },
  },
  {
    id: "tad-yusr",
    surah: 94,
    ayah: 6,
    question: {
      ar: "ما العسر الذي مررت به ثم رأيت اليسر بعده؟",
      en: "What hardship have you been through, only to see ease follow it?",
    },
    action: {
      ar: "طمئن شخصًا مهمومًا اليوم وذكره بهذه الآية.",
      en: "Comfort someone worried today and remind them of this verse.",
    },
  },
  {
    id: "tad-wus",
    surah: 2,
    ayah: 286,
    question: {
      ar: "ما الحمل الذي تظنه أثقل من طاقتك؟ وكيف تغير هذه الآية نظرتك إليه؟",
      en: "What burden do you think is beyond your capacity? How does this verse change the way you see it?",
    },
    action: {
      ar: "سلم لله اليوم ما لا تقدر عليه، وخفف عن نفسك.",
      en: "Hand over to Allah today what you cannot carry, and go easy on yourself.",
    },
  },
  {
    id: "tad-qanut",
    surah: 39,
    ayah: 53,
    question: {
      ar: "هل يمنعك ذنب قديم من الرجوع إلى الله؟ وماذا تقول لك هذه الآية؟",
      en: "Is an old sin keeping you from returning to Allah? What does this verse say to you?",
    },
    action: {
      ar: "جدد التوبة اليوم من ذنب واحد، وصل ركعتين.",
      en: "Renew your repentance today over one sin, and pray two units of prayer.",
    },
  },
  {
    id: "tad-sabr",
    surah: 2,
    ayah: 45,
    question: {
      ar: "ما الأمر الصعب الذي تحتاج فيه إلى معونة الله اليوم؟",
      en: "What difficult matter do you need Allah's help with today?",
    },
    action: {
      ar: "قبل أن تبدأ أصعب مهمة في يومك، توضأ وصل ركعتين.",
      en: "Before starting the hardest task of your day, make ablution and pray two units of prayer.",
    },
  },
  {
    id: "tad-wahn",
    surah: 3,
    ayah: 139,
    question: {
      ar: "ما الذي يوهن عزيمتك هذه الأيام؟",
      en: "What is weakening your resolve these days?",
    },
    action: {
      ar: "اكتب لنفسك جملة تشجيع كأنك تكتبها لصديق مهموم.",
      en: "Write yourself a sentence of encouragement, as if writing it for a grieving friend.",
    },
  },
  {
    id: "tad-jihad",
    surah: 29,
    ayah: 69,
    question: {
      ar: "ما الخطوة التي تنتظر الهداية التامة قبل أن تخطوها؟",
      en: "Which step are you postponing until you feel perfectly guided?",
    },
    action: {
      ar: "ابدأ اليوم خطوة صغيرة نحو طاعة كنت تؤجلها.",
      en: "Take one small step today toward an act of obedience you have been delaying.",
    },
  },
  {
    id: "tad-ghaya",
    surah: 51,
    ayah: 56,
    question: {
      ar: "كيف يتغير يومك لو تذكرت الغاية التي خلقت لأجلها؟",
      en: "How would your day change if you remembered the purpose you were created for?",
    },
    action: {
      ar: "نوِ اليوم عملًا واحدًا من أعمالك المعتادة ابتغاء وجه الله.",
      en: "Set an intention for Allah in one ordinary task today.",
    },
  },
  {
    id: "tad-taghyir",
    surah: 13,
    ayah: 11,
    question: {
      ar: "ما الخلق الذي لو غيرته في نفسك لتغيرت حالك؟",
      en: "Which trait, if you changed it in yourself, would change your whole situation?",
    },
    action: {
      ar: "اختر عادة واحدة سيئة وابدأ اليوم خطة تركها.",
      en: "Pick one bad habit and start a plan to leave it today.",
    },
  },
  {
    id: "tad-hasanat",
    surah: 11,
    ayah: 114,
    question: {
      ar: "ما الحسنة التي تلحقها بسيئة وقعت منك؟",
      en: "Which good deed can you follow up a slip with?",
    },
    action: {
      ar: "إن أذنبت اليوم فأتبع ذنبك بحسنة فورًا، ولو صدقة صغيرة.",
      en: "If you slip today, follow it right away with a good deed, even a small charity.",
    },
  },
];

function hashDateKey(dateKey: string): number {
  let h = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return h;
}

// نفس اليوم يعطي نفس التدبر دائمًا، ويتغير التدبر مع تغير اليوم.
export function getDailyTadabbur(dateKey: string): TadabburEntry {
  return TADABBUR_ENTRIES[hashDateKey(dateKey) % TADABBUR_ENTRIES.length];
}
