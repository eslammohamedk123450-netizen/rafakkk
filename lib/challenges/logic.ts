// منطق تحديات الطاعة: تحدٍّ لمدة ٧ أو ٣٠ يومًا، علامة يومية، وسلسلة أيام متتالية.
// التواريخ مفاتيح نصية yyyy-mm-dd بحسب منطقة المستخدم الزمنية، والحساب عليها بلا ساعات صيفية.
export type ChallengeLength = 7 | 30;
export const CHALLENGE_LENGTHS: ChallengeLength[] = [7, 30];

export type ChallengeRun = {
  challengeId: string;
  days: ChallengeLength;
  startKey: string;
  checked: string[]; // مفاتيح الأيام التي أُنجزت
};

export function dayNumber(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

export function addDays(key: string, n: number): string {
  return new Date((dayNumber(key) + n) * 86400000).toISOString().slice(0, 10);
}

export function startRun(challengeId: string, days: ChallengeLength, todayKey: string): ChallengeRun {
  return { challengeId, days, startKey: todayKey, checked: [] };
}

/** رقم اليوم داخل التحدي من ١، أو 0 قبل البداية، أو أكبر من المدة بعد النهاية. */
export function dayIndex(run: ChallengeRun, todayKey: string): number {
  return dayNumber(todayKey) - dayNumber(run.startKey) + 1;
}

export function runDays(run: ChallengeRun): string[] {
  return Array.from({ length: run.days }, (_, i) => addDays(run.startKey, i));
}

function validChecked(run: ChallengeRun): Set<string> {
  const days = new Set(runDays(run));
  return new Set(run.checked.filter((k) => days.has(k)));
}

export function completedCount(run: ChallengeRun): number {
  return validChecked(run).size;
}

/** العلامة مسموحة لليوم الحالي فقط، داخل مدة التحدي. */
export function canCheck(run: ChallengeRun, todayKey: string): boolean {
  const i = dayIndex(run, todayKey);
  return i >= 1 && i <= run.days;
}

export function toggleToday(run: ChallengeRun, todayKey: string): ChallengeRun {
  if (!canCheck(run, todayKey)) return run;
  const has = run.checked.includes(todayKey);
  return { ...run, checked: has ? run.checked.filter((k) => k !== todayKey) : [...run.checked, todayKey] };
}

/** السلسلة الحالية: أيام متتالية منجزة تنتهي اليوم، أو أمس إن لم يُنجز اليوم بعد (فلا تنقطع قبل انتهاء اليوم). */
export function currentStreak(run: ChallengeRun, todayKey: string): number {
  const done = validChecked(run);
  let cursor = todayKey;
  if (!done.has(cursor)) cursor = addDays(cursor, -1);
  let streak = 0;
  while (done.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function bestStreak(run: ChallengeRun): number {
  let best = 0;
  let current = 0;
  const done = validChecked(run);
  for (const key of runDays(run)) {
    current = done.has(key) ? current + 1 : 0;
    best = Math.max(best, current);
  }
  return best;
}

export type RunStatus = "active" | "finished";
export function runStatus(run: ChallengeRun, todayKey: string): RunStatus {
  return dayIndex(run, todayKey) > run.days ? "finished" : "active";
}

/** اليوم الذي تُعرض مهمته: يدور على المهام المقترحة. */
export function taskIndex(run: ChallengeRun, todayKey: string, taskCount: number): number {
  const i = Math.min(Math.max(dayIndex(run, todayKey), 1), run.days);
  return (i - 1) % taskCount;
}
