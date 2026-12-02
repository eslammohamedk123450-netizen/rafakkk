import type { AppStore } from "../app-store";
import { sanitizeGrowth } from "../growth/state";
import { sanitizeFasting } from "../fasting/plan";
import { sanitizeQada } from "../qada/plan";
import { sanitizePaths } from "../paths/progress";
import { LEARNING_PATHS } from "../paths/data";
import { DEFAULT_MEMORIZE_STATE } from "../memorize/plan";
import { sanitizeRoutine } from "../routine/plan";
import { sanitizeAdhkarReminders } from "../adhkar/reminders";

/** Backup format. Plain JSON text, so it can be shared as text, saved to a file, and pasted back. No server involved. */
export const BACKUP_APP = "rafeeq";
export const BACKUP_VERSION = 1;

export type BackupEnvelope = {
  app: typeof BACKUP_APP;
  version: number;
  createdAt: string;
  checksum: string;
  data: Record<string, unknown>;
};

export type RestoreResult =
  | { ok: true; store: AppStore; createdAt: string; keys: number }
  | { ok: false; reason: "empty" | "not-json" | "not-rafeeq" | "newer-version" | "corrupt" };

const PATH_LENGTHS: Record<string, number> = Object.fromEntries(LEARNING_PATHS.map((p) => [p.id, p.steps.length]));

/** Small stable hash (FNV-1a) to detect truncated or edited text. Not security. */
export function checksumOf(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

// Stable key order so the same data always gives the same checksum.
function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, stable(v)]));
  }
  return value;
}

/** Everything that lives in the app store: progress, plans, logs, favorites, settings. Device location is left out on purpose. */
export function createBackup(store: AppStore, now = new Date()): string {
  const data = stable({ ...store, location: null }) as Record<string, unknown>;
  const envelope: BackupEnvelope = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    createdAt: now.toISOString(),
    checksum: checksumOf(JSON.stringify(data)),
    data,
  };
  return JSON.stringify(envelope);
}

export function backupFileName(now = new Date()): string {
  return `rafeeq-backup-${now.toISOString().slice(0, 10)}.json`;
}

// Keep a restored value only when it has the same basic shape as the default for that key.
function sameShape(value: unknown, fallback: unknown): boolean {
  if (fallback === null || fallback === undefined) return true;
  if (Array.isArray(fallback)) return Array.isArray(value);
  if (typeof fallback === "object") return !!value && typeof value === "object" && !Array.isArray(value);
  return typeof value === typeof fallback;
}

function extract(text: string): string {
  const trimmed = text.trim().replace(/^\uFEFF/, "");
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  return start >= 0 && end > start ? trimmed.slice(start, end + 1) : trimmed;
}

/** `defaults` is the app's defaultStore: it fills any key the backup does not have. */
export function restoreBackup(text: string, current: AppStore, defaults: AppStore): RestoreResult {
  if (!text || !text.trim()) return { ok: false, reason: "empty" };
  let parsed: unknown;
  try {
    parsed = JSON.parse(extract(text));
  } catch {
    return { ok: false, reason: "not-json" };
  }
  const env = parsed as Partial<BackupEnvelope> | null;
  if (!env || typeof env !== "object" || env.app !== BACKUP_APP || typeof env.data !== "object" || env.data === null) {
    return { ok: false, reason: "not-rafeeq" };
  }
  if (typeof env.version !== "number" || env.version > BACKUP_VERSION) return { ok: false, reason: "newer-version" };
  if (env.checksum !== checksumOf(JSON.stringify(stable(env.data)))) return { ok: false, reason: "corrupt" };

  const saved = env.data as Record<string, unknown>;
  const next: Record<string, unknown> = { ...defaults };
  let keys = 0;
  for (const key of Object.keys(defaults) as (keyof AppStore)[]) {
    if (key === "location" || !(key in saved)) continue;
    if (!sameShape(saved[key], defaults[key])) continue;
    next[key] = saved[key];
    keys++;
  }
  const savedPrefs = (next.notificationPrefs ?? defaults.notificationPrefs) as AppStore["notificationPrefs"];
  const journal = next.journal as Partial<AppStore["journal"]> | undefined;
  const memorize = next.memorize as Partial<AppStore["memorize"]> | undefined;
  const restored: AppStore = {
    ...(next as AppStore),
    location: current.location,
    memorize: {
      plans: Array.isArray(memorize?.plans) ? memorize!.plans : [],
      reminders: { ...DEFAULT_MEMORIZE_STATE.reminders, ...memorize?.reminders },
    },
    fasting: sanitizeFasting(next.fasting),
    qada: sanitizeQada(next.qada),
    paths: sanitizePaths(next.paths, PATH_LENGTHS),
    khatmaPlan: (next.khatmaPlan as AppStore["khatmaPlan"]) ?? null,
    growth: sanitizeGrowth(next.growth),
    routine: sanitizeRoutine(next.routine),
    adhkarReminders: sanitizeAdhkarReminders(next.adhkarReminders),
    journal: {
      entries: Array.isArray(journal?.entries) ? journal!.entries : [],
      reminder: { ...defaults.journal?.reminder, ...journal?.reminder },
    },
    notificationPrefs: {
      ...defaults.notificationPrefs,
      ...savedPrefs,
      prayers: { ...defaults.notificationPrefs.prayers, ...savedPrefs.prayers },
      messageCategories: { ...defaults.notificationPrefs.messageCategories, ...savedPrefs.messageCategories },
    },
  };
  return { ok: true, store: restored, createdAt: typeof env.createdAt === "string" ? env.createdAt : "", keys };
}

/** Short human summary of what a backup holds, shown before the user confirms a restore. */
export function summarizeStore(store: AppStore) {
  return {
    prayerDays: Object.keys(store.prayerLogs).length,
    quranPages: Object.values(store.quranReader.pagesReadByDate).reduce((n, p) => n + p.length, 0),
    favorites: store.favorites.length,
    dailyStreakBest: store.dailyLesson.best,
    plans: store.memorize.plans.length + (store.khatmaPlan ? 1 : 0),
  };
}
