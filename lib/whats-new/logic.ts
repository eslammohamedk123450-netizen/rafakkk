// منطق ظهور «ما الجديد»: نقي بلا اعتماد على React Native حتى يُختبر مباشرة.
export const WHATS_NEW_KEY = "rafeeq.whatsnew.seen";

export type WhatsNewDecision = { show: boolean; markSeen: boolean };

/**
 * stored: آخر معرّف إصدار رآه المستخدم (أو null).
 * existingUser: هل سبق للمستخدم تشغيل التطبيق (مثلًا مرّ على دليل الأذونات)؟
 * التثبيت الجديد لا يرى الحوار (يُسجَّل الإصدار فقط)، والمستخدم القديم يراه مرة واحدة.
 * على الويب لا يظهر.
 */
export function decideWhatsNew(input: { stored: string | null; current: string; existingUser: boolean; platform: string }): WhatsNewDecision {
  if (input.platform === "web") return { show: false, markSeen: false };
  if (input.stored === input.current) return { show: false, markSeen: false };
  if (input.stored === null && !input.existingUser) return { show: false, markSeen: true };
  return { show: true, markSeen: true };
}
