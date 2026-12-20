import { cleanName } from "./state";

export const INVITE_SITE = "https://rafeeq.suly.cloud/";

/** رابط دعوة شخصي. البيانات داخل الرابط نفسه (رمز واسم اختياري)، فلا حاجة لخادم. */
export function buildInviteUrl(code: string, name = "", site = INVITE_SITE): string {
  const params = [`ref=${encodeURIComponent(code)}`];
  const n = cleanName(name);
  if (n) params.push(`n=${encodeURIComponent(n)}`);
  return `${site}?${params.join("&")}`;
}

export type InviteParams = { code: string; name: string };

/** يقرأ ?ref=...&n=... من نص البحث في الرابط. يرجع null إن لم يكن الرمز سليمًا. */
export function parseInviteSearch(search: string): InviteParams | null {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const map = new Map<string, string>();
  for (const part of query.split("&")) {
    const [k, v = ""] = part.split("=");
    if (!k) continue;
    try { map.set(k, decodeURIComponent(v.replace(/\+/g, " "))); } catch { /* تجاهل القيمة التالفة */ }
  }
  const code = map.get("ref") ?? "";
  if (!/^[A-Za-z0-9]{4,12}$/.test(code)) return null;
  return { code, name: cleanName(map.get("n")) };
}

/** نص الدعوة المرسَل مع الرابط. */
export function inviteMessage(url: string, name = ""): string {
  const who = cleanName(name);
  const head = who ? `${who} يدعوك لتطبيق Rafeeq Al-Darb` : "أدعوك لتطبيق Rafeeq Al-Darb";
  return `${head}: القرآن والأذكار والصلاة والسنة في مكان واحد.\n${url}`;
}
