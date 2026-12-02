// يؤجل تنفيذ مهمة ويدمج الاستدعاءات المتتابعة في واحدة، حتى لا تُعاد جدولة الإشعارات مع كل نقرة (سبحة، تقدم قراءة...).
export function scheduleCoalesced(task: () => void, delayMs: number): () => void {
  const timer = setTimeout(task, delayMs);
  return () => clearTimeout(timer);
}

export const RESCHEDULE_DEBOUNCE_MS = 1500;
