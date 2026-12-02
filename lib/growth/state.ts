// حالة النمو والمشاركة: الاسم المحلي ورمز الدعوة والشارات. كلها على الجهاز، لا خادم.
export type GrowthState = {
  /** اسم يختاره المستخدم ويظهر في رابط الدعوة وبطاقات المشاركة. اختياري. */
  name: string;
  /** رمز عشوائي ثابت لهذا الجهاز، يُضاف إلى رابط الدعوة. لا يدل على هوية. */
  inviteCode: string;
  /** رمز الشخص الذي دعاك إن فتحت التطبيق من رابطه. */
  invitedBy: string | null;
  invitedByName: string;
  /** شارة ← تاريخ كسبها. */
  badges: Record<string, string>;
  /** عدد مرات ضغط المستخدم على مشاركة الدعوة (من جهازه فقط، لا نعرف من ثبّت). */
  invitesShared: number;
};

export const EMPTY_GROWTH: GrowthState = { name: "", inviteCode: "", invitedBy: null, invitedByName: "", badges: {}, invitesShared: 0 };

const CODE_RE = /^[A-Za-z0-9]{4,12}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export function newInviteCode(random: () => number = Math.random): string {
  let out = "";
  for (let i = 0; i < 7; i++) out += ALPHABET[Math.floor(random() * ALPHABET.length)];
  return out;
}

export function cleanName(raw: unknown): string {
  return typeof raw === "string" ? raw.replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24) : "";
}

export function sanitizeGrowth(raw: unknown): GrowthState {
  const v = (raw ?? {}) as Partial<GrowthState>;
  const badges: Record<string, string> = {};
  if (v.badges && typeof v.badges === "object" && !Array.isArray(v.badges)) {
    for (const [id, date] of Object.entries(v.badges)) if (typeof date === "string" && DATE_RE.test(date)) badges[id] = date;
  }
  return {
    name: cleanName(v.name),
    inviteCode: typeof v.inviteCode === "string" && CODE_RE.test(v.inviteCode) ? v.inviteCode : "",
    invitedBy: typeof v.invitedBy === "string" && CODE_RE.test(v.invitedBy) ? v.invitedBy : null,
    invitedByName: cleanName(v.invitedByName),
    badges,
    invitesShared: Number.isFinite(v.invitesShared) && (v.invitesShared as number) > 0 ? Math.floor(v.invitesShared as number) : 0,
  };
}
