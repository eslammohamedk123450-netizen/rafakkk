// حاسبة مواريث مبسطة للاسترشاد: الورثة المدعومون فقط هم الزوج والزوجة والأب والأم والأبناء والبنات.
// الحالات المركبة (جدّ، إخوة، حجب متعدد الطبقات، وصية، دَين) تحتاج عالمًا، والشاشة تقول ذلك صراحة.
// الحساب بكسور صحيحة: بسط ومقام، مع العَوْل والردّ عند الجمهور.

export type HeirId = "husband" | "wife" | "father" | "mother" | "son" | "daughter";

export type MawarithInput = {
  husband: boolean;
  wife: boolean;
  father: boolean;
  mother: boolean;
  sons: number;
  daughters: number;
};

export type Share = {
  heir: HeirId;
  count: number;
  numerator: number;
  denominator: number;
  reason: string;
};

export type MawarithResult = {
  ok: boolean;
  error?: string;
  shares: Share[];
  awl: boolean;
  radd: boolean;
  umariyya: boolean;
  baytAlMal: boolean;
  notes: string[];
};

const HEIR_NAMES: Record<HeirId, string> = {
  husband: "الزوج",
  wife: "الزوجة",
  father: "الأب",
  mother: "الأم",
  son: "الابن",
  daughter: "البنت",
};

export function heirName(heir: HeirId): string {
  return HEIR_NAMES[heir];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y > 0) { const t = x % y; x = y; y = t; }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b;
}

const MAX_CHILDREN = 50;

export function validateMawarithInput(input: MawarithInput): string | null {
  if (input.husband && input.wife) return "لا يجتمع زوج وزوجة للمتوفى الواحد.";
  for (const n of [input.sons, input.daughters]) {
    if (!Number.isInteger(n) || n < 0 || n > MAX_CHILDREN) return "عدد الأبناء أو البنات خارج الحدود.";
  }
  const any = input.husband || input.wife || input.father || input.mother || input.sons > 0 || input.daughters > 0;
  if (!any) return "اختر وارثًا واحدًا على الأقل.";
  return null;
}

export function calculateMawarith(input: MawarithInput): MawarithResult {
  const invalid = validateMawarithInput(input);
  const empty: MawarithResult = { ok: false, error: invalid ?? undefined, shares: [], awl: false, radd: false, umariyya: false, baytAlMal: false, notes: [] };
  if (invalid) return empty;

  const hasChildren = input.sons > 0 || input.daughters > 0;
  const spouse: HeirId | null = input.husband ? "husband" : input.wife ? "wife" : null;
  const notes: string[] = [];

  // العمريتان: زوجان وأبوان بلا فرع وارث، فللأم ثلث الباقي عند جمهور الفقهاء.
  if (spouse && input.father && input.mother && !hasChildren) {
    const spouseDen = spouse === "husband" ? 2 : 4;
    const D = lcm(3, spouseDen);
    const spouseNum = D / spouseDen;
    const motherNum = (D - spouseNum) / 3;
    const fatherNum = D - spouseNum - motherNum;
    notes.push("هذه إحدى العمريتين: جعل جمهور الفقهاء للأم ثلث الباقي لا ثلث المال كله.");
    const raw: Share[] = [
      { heir: spouse, count: 1, numerator: spouseNum, denominator: D, reason: spouse === "husband" ? "فرض النصف لعدم وجود الفرع الوارث" : "فرض الربع لعدم وجود الفرع الوارث" },
      { heir: "mother", count: 1, numerator: motherNum, denominator: D, reason: "ثلث الباقي في إحدى العمريتين" },
      { heir: "father", count: 1, numerator: fatherNum, denominator: D, reason: "الباقي تعصيبًا" },
    ];
    return {
      ok: true,
      shares: raw.map((s) => { const g = gcd(s.numerator, s.denominator); return { ...s, numerator: s.numerator / g, denominator: s.denominator / g }; }),
      awl: false, radd: false, umariyya: true, baytAlMal: false, notes,
    };
  }

  // الحصص المفروضة بمقاماتها.
  type Slot = { heir: HeirId; count: number; num: number; den: number; reason: string };
  const fixed: Slot[] = [];
  if (input.husband) fixed.push({ heir: "husband", count: 1, num: 1, den: hasChildren ? 4 : 2, reason: hasChildren ? "فرض الربع لوجود الفرع الوارث" : "فرض النصف لعدم وجود الفرع الوارث" });
  if (input.wife) fixed.push({ heir: "wife", count: 1, num: 1, den: hasChildren ? 8 : 4, reason: hasChildren ? "فرض الثمن لوجود الفرع الوارث" : "فرض الربع لعدم وجود الفرع الوارث" });
  if (input.mother) fixed.push({ heir: "mother", count: 1, num: 1, den: hasChildren ? 6 : 3, reason: hasChildren ? "فرض السدس لوجود الفرع الوارث" : "فرض الثلث لعدم وجود الفرع الوارث" });
  if (input.father && hasChildren) fixed.push({ heir: "father", count: 1, num: 1, den: 6, reason: input.sons > 0 ? "فرض السدس لوجود الابن" : "السدس فرضًا وما بقي تعصيبًا" });
  if (input.sons === 0 && input.daughters > 0) {
    fixed.push({ heir: "daughter", count: input.daughters, num: input.daughters === 1 ? 1 : 2, den: input.daughters === 1 ? 2 : 3, reason: input.daughters === 1 ? "فرض النصف للبنت الواحدة" : "فرض الثلثين للبنتين فأكثر" });
  }

  let D = fixed.reduce((acc, slot) => lcm(acc, slot.den), 1);
  const units = new Map<HeirId, { count: number; num: number; reason: string }>();
  let sumFixed = 0;
  for (const slot of fixed) {
    const u = (D / slot.den) * slot.num;
    sumFixed += u;
    units.set(slot.heir, { count: slot.count, num: u, reason: slot.reason });
  }

  let awl = false;
  let radd = false;
  let baytAlMal = false;

  const childrenResiduary = input.sons > 0;
  const fatherResiduary = !childrenResiduary && input.father && !hasChildren;
  const fatherPlusResiduary = !childrenResiduary && input.father && hasChildren; // بنات فقط
  const remainder = D - sumFixed;

  if (sumFixed > D) {
    // العول: المقام يصبح مجموع السهام.
    awl = true;
    notes.push("عالت الفريضة لزيادة الفروض على التركة، فقُسّمت على مجموع السهام.");
    D = sumFixed;
  } else if (childrenResiduary && remainder > 0) {
    const parts = input.sons * 2 + input.daughters;
    if (remainder % parts !== 0) {
      const factor = parts / gcd(remainder, parts);
      D *= factor;
      sumFixed *= factor;
      for (const value of units.values()) value.num *= factor;
    }
    const perPart = (D - sumFixed) / parts;
    units.set("son", { count: input.sons, num: perPart * 2 * input.sons, reason: "تعصيبًا مع إخوته، للذكر مثل حظ الأنثيين" });
    if (input.daughters > 0) units.set("daughter", { count: input.daughters, num: perPart * input.daughters, reason: "تعصيبًا مع إخوتها، للذكر مثل حظ الأنثيين" });
  } else if ((fatherResiduary || fatherPlusResiduary) && remainder > 0) {
    const prev = units.get("father");
    units.set("father", { count: 1, num: (prev?.num ?? 0) + remainder, reason: prev ? prev.reason : "الباقي تعصيبًا لعدم وجود الفرع الوارث" });
  } else if (remainder > 0) {
    // لا عاصب: الرد على ذوي الفروض عدا الزوجين عند الجمهور.
    const recipients = [...units.entries()].filter(([heir]) => heir !== "husband" && heir !== "wife");
    const sumRecipients = recipients.reduce((acc, [, v]) => acc + v.num, 0);
    if (recipients.length > 0 && sumRecipients > 0) {
      radd = true;
      notes.push("بقي فاضل ولا عاصب، فرددناه على ذوي الفروض عدا الزوجين عند جمهور الفقهاء؛ وبعض أهل العلم يردّ على الزوجين أيضًا، وبعضهم يجعل الباقي لبيت مال المسلمين.");
      const spouseUnits = sumFixed - sumRecipients;
      const redistributable = D - spouseUnits;
      // كل وارث من أصحاب الرد يأخذ بنسبة فرضه: num * redistributable / sumRecipients، ونوسّع المقام حتى تنقسم بلا كسور.
      const factor = sumRecipients / gcd(sumRecipients, redistributable);
      D *= factor;
      const perUnit = (redistributable * factor) / sumRecipients;
      const next = new Map<HeirId, { count: number; num: number; reason: string }>();
      for (const [heir, value] of units) {
        const isSpouse = heir === "husband" || heir === "wife";
        next.set(heir, { ...value, num: isSpouse ? value.num * factor : value.num * perUnit });
      }
      units.clear();
      for (const [heir, value] of next) units.set(heir, value);
    } else {
      baytAlMal = true;
      notes.push("بقي فاضل ولا وارث له عند الجمهور إلا بيت مال المسلمين، والمسألة تحتاج مفتيًا.");
    }
  }

  const shares: Share[] = [...units.entries()]
    .filter(([, v]) => v.num > 0)
    .map(([heir, v]) => ({ heir, count: v.count, numerator: v.num, denominator: D, reason: v.reason }));

  // تبسيط كل نصيب على حدة ليظهر للمستخدم بأبسط صورة.
  const simplified = shares.map((s) => {
    const g = gcd(s.numerator, s.denominator);
    return { ...s, numerator: s.numerator / g, denominator: s.denominator / g };
  });

  return { ok: true, shares: simplified, awl, radd, umariyya: false, baytAlMal, notes };
}
