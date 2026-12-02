import { useEffect, useState } from "react";
import { BUILTIN_PACK_REVISIONS, isActiveOn, type PackEntry, type PackFile, type StoriesData } from "./core";
import { clearLoadedPacks, setLoadedPack } from "./registry";
import { packsSupported, readIndex, readPack } from "./store";

const cache = new Map<string, PackFile | null>();
const loading = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
let libraries: PackEntry[] = [];
let librariesLoaded = false;

const emit = () => listeners.forEach((l) => l());
export { packsVersion, packDataSync } from "./registry";

/** يحمّل الحزم مسبقًا ليقرأها الكود غير المرتبط بالواجهة (بحث، درس اليوم، معلومات). */
export async function preloadPacks(ids: string[]) {
  await Promise.all(ids.map((id) => ensureLoaded(id)));
}

/** يحمّل كل الحزم التي نزلت فعلًا على الجهاز (وحدها)، ليقرأها البحث ودرس اليوم. */
export async function preloadInstalled() {
  if (!packsSupported()) return;
  const index = await readIndex();
  await preloadPacks(Object.keys(index.packs));
}

async function ensureLoaded(id: string) {
  if (cache.has(id) || !packsSupported()) return;
  if (!loading.has(id)) {
    loading.set(id, readPack(id).then((p) => { cache.set(id, p); setLoadedPack(id, p); loading.delete(id); emit(); }));
  }
  await loading.get(id);
}

/** بعد مزامنة ناجحة: نمسح الذاكرة المؤقتة ليعاد قراءة الحزم الجديدة. */
export function invalidatePacks() {
  cache.clear();
  clearLoadedPacks();
  librariesLoaded = false;
  emit();
}

/** يعيد رسم الشاشة كلما تغيّرت الحزم المحمّلة. */
export function usePacksTick() { useTick(); }

function useTick() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const l = () => setTick((n) => n + 1);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
}

/** الحزمة المثبّتة إن كانت أحدث من المدمج في هذا التطبيق، وإلا null (فيُستعمل المدمج). */
export function usePackFile(id: string | null): PackFile | null {
  useTick();
  useEffect(() => { if (id) void ensureLoaded(id); }, [id]);
  if (!id) return null;
  const pack = cache.get(id) ?? null;
  return pack && pack.revision > (BUILTIN_PACK_REVISIONS[id] ?? 0) ? pack : null;
}

export function usePackSections<T>(id: string | null, builtin: T[]): T[] {
  const pack = usePackFile(id);
  return pack && pack.kind === "sections" ? (pack.data as T[]) : builtin;
}

export function usePackData<T>(id: string, builtin: T): T {
  const pack = usePackFile(id);
  return pack && pack.kind === "data" ? (pack.data as T) : builtin;
}

export function useStoriesContent<S, G>(id: string, builtinStories: S[], builtinGroups: G[]): { stories: S[]; groups: G[] } {
  const pack = usePackFile(id);
  if (pack && pack.kind === "stories") {
    const d = pack.data as StoriesData;
    return { stories: d.stories as unknown as S[], groups: d.groups as unknown as G[] };
  }
  return { stories: builtinStories, groups: builtinGroups };
}

/** المكتبات الجديدة (بلا نسخة مدمجة) الفعّالة اليوم. */
export function useNewLibraries(dateKey: string): PackEntry[] {
  useTick();
  useEffect(() => {
    if (librariesLoaded || !packsSupported()) return;
    librariesLoaded = true;
    void readIndex().then((i) => { libraries = i.libraries; emit(); });
  }, [libraries.length]);
  return libraries.filter((l) => isActiveOn(l, dateKey));
}

export function packIdFromRoute(pathname: string): string | null {
  const id = pathname.replace(/^\/+/, "").split("/")[0];
  return id && /^[a-z0-9-]+$/.test(id) ? id : null;
}
