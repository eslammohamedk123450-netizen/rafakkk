// سجل متزامن لحزم "data" المحمّلة. نقي (بلا react-native) حتى يقرأه كود المحتوى والفهارس والاختبارات.
import { BUILTIN_PACK_REVISIONS, type PackFile } from "./core";

const loaded = new Map<string, PackFile>();
let version = 0;

/** يزيد كلما تغيّرت الحزم المحمّلة، لتعيد الفهارس المخزّنة بناء نفسها. */
export const packsVersion = () => version;

export function setLoadedPack(id: string, pack: PackFile | null) {
  if (pack) loaded.set(id, pack); else loaded.delete(id);
  version += 1;
}
export function clearLoadedPacks() {
  loaded.clear();
  version += 1;
}

/** الحزمة المحمّلة إن كانت أحدث من المدمج، وإلا المدمج. */
export function packDataSync<T>(id: string, builtin: T): T {
  const pack = loaded.get(id);
  return pack && pack.kind === "data" && pack.revision > (BUILTIN_PACK_REVISIONS[id] ?? 0) ? (pack.data as T) : builtin;
}

/** أقسام شاشة من حزمة مثبّتة أحدث من المدمج، وإلا المدمج. */
export function packSectionsSync<T>(id: string, builtin: T[]): T[] {
  const pack = loaded.get(id);
  return pack && pack.kind === "sections" && pack.revision > (BUILTIN_PACK_REVISIONS[id] ?? 0) ? (pack.data as T[]) : builtin;
}

/** قصص من حزمة مثبّتة أحدث من المدمج، وإلا المدمج. */
export function packStoriesSync<S>(id: string, builtin: S[]): S[] {
  const pack = loaded.get(id);
  return pack && pack.kind === "stories" && pack.revision > (BUILTIN_PACK_REVISIONS[id] ?? 0) ? ((pack.data as { stories: S[] }).stories) : builtin;
}
