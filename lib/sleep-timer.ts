// مؤقت نوم القرآن الصوتي: خيارات المؤقت وحساب الوقت المتبقي. دوال نقية.

export const SLEEP_TIMER_OPTIONS = [15, 30, 45, 60] as const;
export const SLEEP_TIMER_MIN_MS = 60_000;

/** وقت انتهاء المؤقت (طابع زمني ms) ابتداءً من now. */
export function sleepDeadline(now: number, minutes: number): number {
  return now + Math.max(1, Math.floor(minutes)) * SLEEP_TIMER_MIN_MS;
}

/** الدقائق المتبقية حتى انتهاء المؤقت (تقريب للأعلى، لا تقل عن صفر). */
export function remainingMinutes(sleepAt: number, now: number): number {
  return Math.max(0, Math.ceil((sleepAt - now) / SLEEP_TIMER_MIN_MS));
}
