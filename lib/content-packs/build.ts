// يبني حزم المحتوى من بيانات التطبيق نفسها (مصدر واحد)، فلا يختلف المدمج عن المنشور.
// نقي (بلا fs) حتى يستعمله البناء والاختبار.
import { createHash } from "node:crypto";
import { PACK_SCHEMA, type PackEntry, type PackKind } from "./core";
import type { PackSource } from "./sources";

export type Lock = Record<string, { revision: number; key: string }>;
export type NewLibrary = {
  id: string; kind: PackKind; title: string; subtitle?: string; footer?: string;
  activeFrom?: string; activeUntil?: string; data: unknown;
};

export const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

/** بصمة المحتوى نفسه (دون رقم الإصدار) لنعرف هل تغيّر. */
export function contentKey(source: PackSource): string {
  return sha256(JSON.stringify({ kind: source.kind, data: source.data() }));
}

export function packText(id: string, kind: PackKind, revision: number, data: unknown): string {
  return JSON.stringify({ schema: PACK_SCHEMA, id, kind, revision, data });
}

/** يحدّث القفل: مكتبة جديدة = إصدار 1، ومحتوى تغيّر = إصدار + 1. */
export function libKey(l: NewLibrary): string {
  return sha256(JSON.stringify(l));
}

/** مفاتيح القفل للمكتبات الجديدة تبدأ بـ new: وأرقام إصداراتها تُدار تلقائيًا مثل بقية الحزم. */
export function nextLock(sources: PackSource[], lock: Lock, libs: NewLibrary[] = []): Lock {
  const out: Lock = {};
  const items = [
    ...sources.map((s) => ({ id: s.id, key: contentKey(s) })),
    ...libs.map((l) => ({ id: `new:${l.id}`, key: libKey(l) })),
  ];
  for (const { id, key } of items) {
    const prev = lock[id];
    out[id] = !prev ? { revision: 1, key } : prev.key === key ? prev : { revision: prev.revision + 1, key };
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

export function emitPacks(sources: PackSource[], lock: Lock, libs: NewLibrary[]) {
  const files: Record<string, string> = {};
  const packs: PackEntry[] = [];
  const add = (entry: Omit<PackEntry, "file" | "sha256" | "size" | "schema" | "minAppVersionCode">, text: string) => {
    const hash = sha256(text);
    const file = `${entry.id}.${hash.slice(0, 12)}.json`;
    files[file] = text;
    packs.push({ ...entry, file, sha256: hash, size: Buffer.byteLength(text, "utf8"), schema: PACK_SCHEMA, minAppVersionCode: 0 });
  };
  for (const s of sources) {
    const revision = lock[s.id]?.revision;
    if (!revision) throw new Error(`lock missing for ${s.id}`);
    add({ id: s.id, kind: s.kind, revision, builtin: true }, packText(s.id, s.kind, revision, s.data()));
  }
  for (const l of libs) {
    const revision = lock[`new:${l.id}`]?.revision;
    if (!revision) throw new Error(`lock missing for new:${l.id}`);
    const entry: Omit<PackEntry, "file" | "sha256" | "size" | "schema" | "minAppVersionCode"> = {
      id: l.id, kind: l.kind, revision, builtin: false, title: l.title,
      ...(l.subtitle ? { subtitle: l.subtitle } : {}), ...(l.footer ? { footer: l.footer } : {}),
      ...(l.activeFrom ? { activeFrom: l.activeFrom } : {}), ...(l.activeUntil ? { activeUntil: l.activeUntil } : {}),
    };
    add(entry, packText(l.id, l.kind, revision, l.data));
  }
  return { manifest: { schema: PACK_SCHEMA, packs }, files };
}
