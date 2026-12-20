import { applyAutomaticPrayerAlerts } from "@/lib/notifications/enable-all";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { initializeLocalDatabase, installBuiltinContent, readLocalState, writeLocalState } from "@/lib/local-db";
import { BUILTIN_CONTENT_VERSION } from "@/lib/content/seed";
import { effectiveAdhkar } from "@/lib/content/adhkar-pack";
import { preloadPacks } from "@/lib/content-packs/loader";
import type { QuranPlanMode } from "@/lib/quran/progress";
import { DEFAULT_MEMORIZE_STATE, type MemorizeState } from "@/lib/memorize/plan";
import { DEFAULT_FASTING_STATE, sanitizeFasting, type FastingState } from "@/lib/fasting/plan";
import { DEFAULT_QADA_STATE, sanitizeQada, type QadaState } from "@/lib/qada/plan";
import { DEFAULT_PATHS_STATE, sanitizePaths, type PathsState } from "./paths/progress";
import { DEFAULT_ROUTINE_STATE, sanitizeRoutine, type RoutineState } from "./routine/plan";
import { DEFAULT_ADHKAR_REMINDERS, sanitizeAdhkarReminders, type AdhkarReminderPrefs } from "./adhkar/reminders";
import { LEARNING_PATHS } from "./paths/data";
import { DEFAULT_PRAYER_OFFSETS, normalizePrayerOffsets, type PrayerOffsets } from "@/lib/prayer/calculations";

const PATH_LENGTHS_BY_ID: Record<string, number> = Object.fromEntries(LEARNING_PATHS.map((p) => [p.id, p.steps.length]));
import type { KhatmaPlan } from "@/lib/quran/khatma-plan";
import { DEFAULT_JOURNAL, type JournalState } from "@/lib/journal/journal";
import { EMPTY_GROWTH, sanitizeGrowth, type GrowthState } from "@/lib/growth/state";

export type ThemeChoice = "system" | "light" | "dark";
export type PrayerId = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";
export type PrayerStatus = "completed" | "noted";
export type AdhanSoundId = "adhan_1" | "adhan_2" | "adhan_3";

export type AppStore = {
  theme: ThemeChoice;
  location: { name: string; latitude: number; longitude: number; timeZone?: string; source?: "device" | "manual" } | null;
  calculationMethod: string;
  asrSchool: "shafi" | "hanafi";
  /** ضبط يدوي بالدقائق لكل صلاة لمطابقة أذان المسجد أو الإذاعة؛ صفر يعني بلا تغيير. */
  prayerOffsets: Record<PrayerId, number>;
  prayerLogs: Record<string, Partial<Record<PrayerId, PrayerStatus>>>;
  naflLogs: Record<string, string[]>;
  quranPlan: {
    mode: QuranPlanMode;
    target: number;
    completed: number;
    sessionsPerDay: number;
    sessionTimes: string[];
    surahName?: string;
    passage?: string;
    targetEndDate?: string;
    khatmaStartDate?: string;
    khatmasCompleted?: number;
  };
  quranHistory: Record<string, number>;
  quranHistoryModes: Record<string, QuranPlanMode>;
  quranReader: {
    lastPage: number;
    bookmarkPage: number | null;
    pagesReadByDate: Record<string, number[]>;
  };
  dhikrCounts: Record<string, Record<string, number>>;
  tasbeehCounts: Record<string, number>;
  dailyLesson: { lastDate: string | null; streak: number; best: number };
  favorites: string[];
  customDhikr: {
    id: string;
    title: string;
    body: string;
    target: number;
    category: string;
  }[];
  dhikrGoal: number | null;
  tasbeehGoal: number | null;
  notificationPrefsVersion: number;
  notificationPrefs: {
    enabled: boolean;
    beforeMinutes?: number;
    adhanMode?: "adhan" | "silent";
    adhanSound?: AdhanSoundId;
    adhanLoud?: boolean;
    prayers: Record<PrayerId, { enabled: boolean; atTime: boolean; beforeMinutes: number; followupMinutes: number; silent: boolean }>;
    gentleMessages: boolean;
    messageCategories: Record<"prayer" | "repentance" | "istighfar" | "quran" | "dhikr" | "encouragement", boolean>;
    messageTimes: string[];
    dailyLimit: number;
    quietStart: string;
    quietEnd: string;
  };
  scoreEnabled: boolean;
  memorize: MemorizeState;
  fasting: FastingState;
  qada: QadaState;
  paths: PathsState;
  khatmaPlan: KhatmaPlan | null;
  /** دفتر الشكر والدعاء: على الجهاز فقط. */
  journal: JournalState;
  growth: GrowthState;
  routine: RoutineState;
  adhkarReminders: AdhkarReminderPrefs;
}

const defaultStore: AppStore = {
  theme: "system",
  location: null,
  calculationMethod: "Egyptian",
  asrSchool: "shafi",
  prayerOffsets: { ...DEFAULT_PRAYER_OFFSETS },
  prayerLogs: {},
  naflLogs: {},
  quranPlan: {
    mode: "pages",
    target: 5,
    completed: 0,
    sessionsPerDay: 1,
    sessionTimes: ["18:00"],
    surahName: "",
    passage: "",
  },
  quranHistory: {},
  quranHistoryModes: {},
  quranReader: { lastPage: 1, bookmarkPage: null, pagesReadByDate: {} },
  dhikrCounts: {},
  tasbeehCounts: {},
  dailyLesson: { lastDate: null, streak: 0, best: 0 },
  favorites: [],
  customDhikr: [],
  dhikrGoal: null,
  tasbeehGoal: null,
  notificationPrefsVersion: 0,
  notificationPrefs: {
    enabled: false,
    prayers: {
      fajr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
      dhuhr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
      asr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
      maghrib: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
      isha: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false },
    },
    gentleMessages: false,
    messageCategories: { prayer: false, repentance: false, istighfar: false, quran: false, dhikr: false, encouragement: false },
    messageTimes: ["09:00", "14:00", "19:00"],
    dailyLimit: 3,
    quietStart: "22:00",
    quietEnd: "07:00",
  },
  scoreEnabled: false,
  memorize: DEFAULT_MEMORIZE_STATE,
  fasting: DEFAULT_FASTING_STATE,
  qada: DEFAULT_QADA_STATE,
  paths: DEFAULT_PATHS_STATE,
  khatmaPlan: null,
  journal: DEFAULT_JOURNAL,
  growth: EMPTY_GROWTH,
  routine: DEFAULT_ROUTINE_STATE,
  adhkarReminders: DEFAULT_ADHKAR_REMINDERS,
};

const StoreContext = createContext<{
  store: AppStore;
  hydrated: boolean;
  updateStore: (update: Partial<AppStore> | ((current: AppStore) => AppStore)) => void;
} | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<AppStore>(defaultStore);
  const [hydrated, setHydrated] = useState(false);
  const currentRef = useRef(store);
  const saveQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    initializeLocalDatabase()
      .then(() => preloadPacks(["adhkar"]).catch(() => undefined))
      .then(() => installBuiltinContent(effectiveAdhkar(), BUILTIN_CONTENT_VERSION))
      .then(() => readLocalState<AppStore>("app", defaultStore))
      .then((saved) => {
        if (!active) return;
        const savedPrefs = saved.notificationPrefs ?? defaultStore.notificationPrefs;
        const merged: AppStore = {
          ...defaultStore,
          ...saved,
          memorize: { plans: Array.isArray(saved.memorize?.plans) ? saved.memorize.plans : [], reminders: { ...DEFAULT_MEMORIZE_STATE.reminders, ...saved.memorize?.reminders } },
          fasting: sanitizeFasting(saved.fasting),
          qada: sanitizeQada(saved.qada),
          paths: sanitizePaths(saved.paths, PATH_LENGTHS_BY_ID),
          khatmaPlan: saved.khatmaPlan ?? null,
          journal: { entries: Array.isArray(saved.journal?.entries) ? saved.journal.entries : [], reminder: { ...DEFAULT_JOURNAL.reminder, ...saved.journal?.reminder } },
          growth: sanitizeGrowth(saved.growth),
          routine: sanitizeRoutine(saved.routine),
          adhkarReminders: sanitizeAdhkarReminders(saved.adhkarReminders),
          prayerOffsets: normalizePrayerOffsets(saved.prayerOffsets as PrayerOffsets | undefined),
          notificationPrefsVersion: saved.notificationPrefsVersion ?? 0,
          notificationPrefs: {
            ...defaultStore.notificationPrefs,
            ...savedPrefs,
            prayers: { ...defaultStore.notificationPrefs.prayers, ...savedPrefs.prayers },
            messageCategories: { ...defaultStore.notificationPrefs.messageCategories, ...savedPrefs.messageCategories },
          },
        };
        const loaded = applyAutomaticPrayerAlerts(merged);
        currentRef.current = loaded;
        setStore(loaded);
      })
      .catch((error) => {
        console.warn("Unable to initialize local Suly data", error);
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateStore = useCallback((update: Partial<AppStore> | ((current: AppStore) => AppStore)) => {
    const next = typeof update === "function" ? update(currentRef.current) : { ...currentRef.current, ...update };
    currentRef.current = next;
    setStore(next);
    saveQueue.current = saveQueue.current.then(() => writeLocalState("app", next)).catch((error) => {
      console.warn("Unable to save local Suly data", error);
    });
  }, []);

  const value = useMemo(() => ({ store, hydrated, updateStore }), [store, hydrated, updateStore]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useAppStore must be used inside AppStoreProvider");
  return context;
}

export function localDateKey(date = new Date(), timeZone?: string) {
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(date);
      const part = Object.fromEntries(parts.map((entry) => [entry.type, entry.value]));
      return `${part.year}-${part.month}-${part.day}`;
    } catch {
      // Fall back to the device's current calendar if the saved timezone is invalid.
    }
  }
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isLegacyPrayerNotificationsUnchanged(preferences: AppStore["notificationPrefs"]) {
  return !preferences.enabled && Object.values(preferences.prayers).every((item) =>
    !item.enabled && item.atTime && item.beforeMinutes === 0 && item.followupMinutes === 0 && !item.silent
  );
}

export function activatePrayerNotifications(current: AppStore): AppStore {
  const prayerPrefs = current.notificationPrefs.prayers;
  const allPrayersDisabled = Object.values(prayerPrefs).every((item) => !item.enabled);
  const hasNewGlobalSettings = current.notificationPrefs.beforeMinutes !== undefined
    || current.notificationPrefs.adhanMode !== undefined;
  const shouldApplyNewDefaults = current.notificationPrefsVersion < 2
    && !current.notificationPrefs.enabled
    && allPrayersDisabled
    && (isLegacyPrayerNotificationsUnchanged(current.notificationPrefs) || hasNewGlobalSettings);
  if (!shouldApplyNewDefaults) {
    return {
      ...current,
      notificationPrefsVersion: 2,
      notificationPrefs: { ...current.notificationPrefs, enabled: true },
    };
  }
  const allBeforeValuesAreDefault = Object.values(prayerPrefs).every((item) => item.beforeMinutes === 0);
  const allSilentValuesAreDefault = Object.values(prayerPrefs).every((item) => !item.silent);
  // افتراضي واضح: تذكير «اقتربت الصلاة» ١٥ دقيقة قبل الصلاة (الصلاة نفسها في وقتها بالظبط).
  const beforeMinutes = current.notificationPrefs.beforeMinutes ?? (allBeforeValuesAreDefault ? 15 : undefined);
  const adhanMode = current.notificationPrefs.adhanMode ?? (allSilentValuesAreDefault ? "adhan" : undefined);
  const prayers = Object.fromEntries(
    (Object.keys(prayerPrefs) as PrayerId[]).map((id) => [
      id,
      {
        ...prayerPrefs[id],
        enabled: true,
        beforeMinutes: beforeMinutes ?? prayerPrefs[id].beforeMinutes,
        silent: adhanMode ? adhanMode === "silent" : prayerPrefs[id].silent,
      },
    ]),
  ) as AppStore["notificationPrefs"]["prayers"];
  return {
    ...current,
    notificationPrefsVersion: 2,
    notificationPrefs: {
      ...current.notificationPrefs,
      enabled: true,
      beforeMinutes,
      adhanMode,
      adhanSound: current.notificationPrefs.adhanSound ?? "adhan_1",
      prayers,
    },
  };
}

export { defaultStore };
