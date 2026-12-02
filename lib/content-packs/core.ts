// حزم المحتوى: منطق نقي بلا react-native حتى يُختبر مباشرة.
// المحتوى المدمج في التطبيق هو الأساس دائمًا. إذا نُشرت نسخة أحدث من حزمة (revision أكبر) ينزّل التطبيق
// تلك الحزمة وحدها (وليس التطبيق كله) بعد التحقق من البصمة والبنية. مكتبة جديدة كليًا تصل أيضًا كحزمة.
import LOCK from "./lock.json";
import { HADITH_CATEGORIES } from "../content/hadith-data";

export const PACK_SCHEMA = 2;
export const MAX_PACK_BYTES = 8 * 1024 * 1024;
/** على شبكة غير معروفة النوع لا نحمّل إلا الحزم الصغيرة. */
export const UNKNOWN_NET_MAX_BYTES = 300_000;

export type PackKind = "sections" | "stories" | "data";
export type PackEntry = {
  id: string;
  kind: PackKind;
  revision: number;
  file: string;
  sha256: string;
  size: number;
  minAppVersionCode: number;
  schema: number;
  /** false = مكتبة جديدة لا نسخة مدمجة لها في التطبيق. */
  builtin: boolean;
  title?: string;
  subtitle?: string;
  footer?: string;
  /** حزم موسمية: تظهر المكتبة الجديدة بين هذين التاريخين فقط (YYYY-MM-DD). */
  activeFrom?: string;
  activeUntil?: string;
};
export type Manifest = { schema: number; packs: PackEntry[] };
export type NetState = "wifi" | "cellular" | "offline" | "unknown";

/** أرقام إصدارات الحزم المدمجة في هذا التطبيق (من lib/content-packs/lock.json). */
export const BUILTIN_PACK_REVISIONS: Record<string, number> = Object.fromEntries(
  Object.entries(LOCK as Record<string, { revision: number }>)
    .filter(([id]) => !id.startsWith("new:"))
    .map(([id, v]) => [id, v.revision]),
);

const FILE_RE = /^[a-z0-9][a-z0-9._-]*\.json$/;
const SHA_RE = /^[a-f0-9]{64}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const optStr = (v: unknown) => v === undefined || (typeof v === "string" && v.length <= 400);

export function parseManifest(raw: unknown): Manifest | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as { schema?: unknown; packs?: unknown };
  if (m.schema !== PACK_SCHEMA || !Array.isArray(m.packs)) return null;
  const packs: PackEntry[] = [];
  for (const p of m.packs) {
    if (!p || typeof p !== "object") continue;
    const e = p as Record<string, unknown>;
    if (
      typeof e.id === "string" && /^[a-z0-9-]+$/.test(e.id) &&
      (e.kind === "sections" || e.kind === "stories" || e.kind === "data") &&
      Number.isInteger(e.revision) && (e.revision as number) > 0 &&
      typeof e.file === "string" && FILE_RE.test(e.file) &&
      typeof e.sha256 === "string" && SHA_RE.test(e.sha256) &&
      Number.isInteger(e.size) && (e.size as number) > 0 && (e.size as number) <= MAX_PACK_BYTES &&
      Number.isInteger(e.minAppVersionCode) && (e.minAppVersionCode as number) >= 0 &&
      e.schema === PACK_SCHEMA && typeof e.builtin === "boolean" &&
      optStr(e.title) && optStr(e.subtitle) && optStr(e.footer) &&
      (e.activeFrom === undefined || (typeof e.activeFrom === "string" && DATE_RE.test(e.activeFrom))) &&
      (e.activeUntil === undefined || (typeof e.activeUntil === "string" && DATE_RE.test(e.activeUntil)))
    ) {
      packs.push(e as unknown as PackEntry);
    }
  }
  return { schema: PACK_SCHEMA, packs };
}

export function netAllows(net: NetState, allowCellular: boolean, size: number) {
  if (net === "offline") return false;
  if (net === "wifi") return true;
  if (net === "cellular") return allowCellular;
  return allowCellular || size <= UNKNOWN_NET_MAX_BYTES;
}

/**
 * الحزم التي يجب تنزيلها: أحدث من المدمج والمثبّت، ومتوافقة مع نسخة التطبيق، والشبكة تسمح.
 * حزمة لها نسخة مدمجة (builtin) يجب أن تكون معروفة في هذا التطبيق، وإلا تُهمل؛ والمكتبة الجديدة (builtin=false) مقبولة.
 */
export function planDownloads(
  manifest: Manifest,
  have: Record<string, number>,
  builtin: Record<string, number>,
  appVersionCode: number,
  net: NetState,
  allowCellular: boolean,
): PackEntry[] {
  return manifest.packs.filter((p) =>
    (p.builtin ? p.id in builtin : true) &&
    // نوع data لمعرّف لا يعرفه هذا الإصدار (تطبيق أقدم من الحزمة): لا فائدة من تنزيله، يُتجاهل بصمت.
    (p.kind !== "data" || (p.builtin && !!DATA_VALIDATORS[p.id])) &&
    // المانيفست هو المرجع: إن عاد إلى إصدار أقدم من المثبّت (تراجع عن نشر) ننزّل ما فيه، لا نبقى على المعطوب.
    p.revision > (builtin[p.id] ?? 0) && p.revision !== (have[p.id] ?? 0) &&
    p.minAppVersionCode <= appVersionCode &&
    netAllows(net, allowCellular, p.size));
}

/** حزم مثبّتة صار المدمج في التطبيق بمستواها أو أحدث (أو تراجع المانيفست إلى المدمج): تُحذف فيُستعمل المدمج. */
export function planRemovals(manifest: Manifest, have: Record<string, number>, builtin: Record<string, number>): string[] {
  return manifest.packs
    .filter((p) => p.builtin && (have[p.id] ?? 0) > 0 && p.revision <= (builtin[p.id] ?? 0))
    .map((p) => p.id);
}

/** الفهرس قد يدّعي حزمة ملفها ضاع (انقطاع أثناء الكتابة أو مسح تخزين). نعدّها غير مثبّتة فتُنزَّل من جديد. */
export async function verifyInstalled(have: Record<string, number>, fileOk: (id: string) => Promise<boolean>): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  for (const [id, rev] of Object.entries(have)) {
    let ok = false;
    try { ok = await fileOk(id); } catch { ok = false; }
    if (ok) out[id] = rev;
  }
  return out;
}

/** هل الحزمة الموسمية فعّالة اليوم؟ (dateKey بصيغة YYYY-MM-DD). */
export function isActiveOn(entry: Pick<PackEntry, "activeFrom" | "activeUntil">, dateKey: string) {
  if (entry.activeFrom && dateKey < entry.activeFrom) return false;
  if (entry.activeUntil && dateKey > entry.activeUntil) return false;
  return true;
}

// ---------- التحقق من البنية ----------
const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** كل القيم JSON عادية: لا دوال ولا undefined. */
function jsonSafe(v: unknown, depth = 0): boolean {
  if (depth > 40) return false;
  if (v === null || typeof v === "string" || typeof v === "boolean") return true;
  if (typeof v === "number") return Number.isFinite(v);
  if (Array.isArray(v)) return v.every((x) => jsonSafe(x, depth + 1));
  if (isObj(v)) return Object.values(v).every((x) => jsonSafe(x, depth + 1));
  return false;
}

export type PackStoryGroup = { id: string; title: string; icon: string };
export type PackStory = {
  id: string; title: string; reference: string; group: string; icon?: string;
  pages: { title?: string; text: string; ayah?: { text: string; reference: string } }[];
  lessons?: { text: string; application: string }[];
};
export type StoriesData = { groups: PackStoryGroup[]; stories: PackStory[] };

export function validateStoriesData(d: unknown): StoriesData | null {
  if (!isObj(d) || !Array.isArray(d.groups) || !Array.isArray(d.stories) || d.stories.length === 0) return null;
  const groupIds = new Set<string>();
  for (const g of d.groups) {
    if (!isObj(g) || !isStr(g.id) || !isStr(g.title) || !isStr(g.icon) || groupIds.has(g.id)) return null;
    groupIds.add(g.id);
  }
  const storyIds = new Set<string>();
  for (const s of d.stories) {
    if (!isObj(s) || !isStr(s.id) || !isStr(s.title) || !isStr(s.reference) || !isStr(s.group)) return null;
    if (storyIds.has(s.id) || !groupIds.has(s.group)) return null;
    storyIds.add(s.id);
    if (!Array.isArray(s.pages) || s.pages.length === 0) return null;
    for (const page of s.pages) {
      if (!isObj(page) || !isStr(page.text)) return null;
      if (page.title !== undefined && typeof page.title !== "string") return null;
      if (page.ayah !== undefined && (!isObj(page.ayah) || !isStr(page.ayah.text) || !isStr(page.ayah.reference))) return null;
    }
    if (s.lessons !== undefined) {
      if (!Array.isArray(s.lessons)) return null;
      for (const l of s.lessons) if (!isObj(l) || !isStr(l.text) || !isStr(l.application)) return null;
    }
  }
  return d as unknown as StoriesData;
}

/** بنية FamilySection[] التي يعرضها SectionBrowser. */
export function validateSectionsData(d: unknown): unknown[] | null {
  if (!Array.isArray(d) || d.length === 0 || !jsonSafe(d)) return null;
  const ids = new Set<string>();
  for (const s of d) {
    if (!isObj(s) || !isStr(s.id) || !isStr(s.title) || typeof s.description !== "string" || ids.has(s.id)) return null;
    ids.add(s.id);
    if (s.topics === undefined) continue;
    if (!Array.isArray(s.topics)) return null;
    const topicIds = new Set<string>();
    for (const t of s.topics) {
      if (!isObj(t) || !isStr(t.id) || !isStr(t.title) || typeof t.icon !== "string" || topicIds.has(t.id)) return null;
      topicIds.add(t.id);
      if (!isObj(t.plainLesson) || typeof t.plainLesson.text !== "string") return null;
      if (!isObj(t.lesson) || typeof t.lesson.text !== "string" || typeof t.lesson.reference !== "string") return null;
      if (!Array.isArray(t.items)) return null;
    }
  }
  return d;
}

// حزم "data": بيانات عامة لكل معرّف مدقّق خاص به. معرّف بلا مدقّق يُرفض، فلا يدخل التطبيق شيء لا نعرف شكله.
const arrOf = (v: unknown, ok: (x: Record<string, unknown>) => boolean): boolean =>
  Array.isArray(v) && v.length > 0 && v.every((x) => isObj(x) && ok(x));
const strArr = (v: unknown): boolean => Array.isArray(v) && v.every((x) => typeof x === "string");

export const DATA_VALIDATORS: Record<string, (data: unknown) => boolean> = {
  challenges: (d) => arrOf(d, (c) =>
    isStr(c.id) && isStr(c.title) && isStr(c.icon) && isStr(c.intro) && strArr(c.tasks) && (c.tasks as string[]).length > 0 &&
    Array.isArray(c.evidence) && (c.evidence as unknown[]).every((e) => isObj(e) && (e.kind === "quran" || e.kind === "hadith") && typeof e.text === "string" && typeof e.reference === "string")),
};

const FACT_CATS = ["quran-verses", "quran-pages", "quran-totals", "adhkar-counts", "arkan", "salah", "sawm", "zakat", "akhlaq"];
DATA_VALIDATORS.facts = (d) => arrOf(d, (f) =>
  isStr(f.id) && isStr(f.question) && isStr(f.answer) && isStr(f.source) && FACT_CATS.includes(f.category as string));

const MOTIVATION_CATS = ["prayer", "repentance", "istighfar", "quran", "dhikr", "encouragement"];
DATA_VALIDATORS.motivation = (d) =>
  isObj(d) && MOTIVATION_CATS.every((k) => Array.isArray(d[k]) && (d[k] as unknown[]).length > 0 && strArr(d[k]) && (d[k] as string[]).every((m) => m.trim().length > 0 && m.length <= 200));
DATA_VALIDATORS["hijri-occasions"] = (d) => arrOf(d, (o) =>
  Number.isInteger(o.month) && (o.month as number) >= 1 && (o.month as number) <= 12 &&
  Number.isInteger(o.day) && (o.day as number) >= 1 && (o.day as number) <= 30 &&
  (o.endDay === undefined || o.endDay === "end" || (Number.isInteger(o.endDay) && (o.endDay as number) >= (o.day as number) && (o.endDay as number) <= 30)) &&
  isStr(o.ar) && isStr(o.en));

DATA_VALIDATORS.adhkar = (d) => arrOf(d, (r) =>
  isStr(r.id) && isStr(r.category) && isStr(r.title) && isStr(r.body) && isStr(r.sourceName) && isStr(r.sourceReference) && typeof r.sourceUrl === "string" &&
  (r.repetition === undefined || r.repetition === null || typeof r.repetition === "string") &&
  (r.authenticity === undefined || r.authenticity === null || typeof r.authenticity === "string"));

DATA_VALIDATORS.quiz = (d) => arrOf(d, (q) =>
  isStr(q.id) && ["quran", "seerah", "fiqh"].includes(q.category as string) && isStr(q.question) && isStr(q.answer) && isStr(q.source) &&
  Array.isArray(q.wrong) && q.wrong.length === 3 && strArr(q.wrong) && (q.wrong as string[]).every((w) => w.trim().length > 0 && w !== q.answer) &&
  new Set([q.answer, ...(q.wrong as string[])]).size === 4);

const HADITH_BOOKS = ["البخاري", "مسلم", "أبو داود", "الترمذي", "النسائي", "ابن ماجه"];
DATA_VALIDATORS.hadith = (d) => {
  if (!arrOf(d, (h) =>
    isStr(h.id) && isStr(h.text) && isStr(h.narrator) && HADITH_BOOKS.includes(h.book as string) &&
    (typeof h.number === "number" || isStr(h.number)) &&
    (h.grade === undefined || h.grade === "صحيح" || h.grade === "حسن") &&
    (HADITH_CATEGORIES as string[]).includes(h.category as string) &&
    (h.nawawi === undefined || (Number.isInteger(h.nawawi) && (h.nawawi as number) >= 1 && (h.nawawi as number) <= 42)) &&
    (h.source === undefined || typeof h.source === "string"))) return false;
  const rows = d as { id: string; text: string }[];
  return new Set(rows.map((h) => h.id)).size === rows.length && new Set(rows.map((h) => h.text)).size === rows.length;
};

/** معرّفات حزم data التي تُحمَّل مسبقًا عند التشغيل لأن كودها غير مرتبط بالواجهة. */
export const DATA_PACK_IDS = Object.keys(DATA_VALIDATORS);

export type PackFile = { schema: number; id: string; kind: PackKind; revision: number; data: unknown };

export function validatePackFile(raw: unknown): PackFile | null {
  if (!isObj(raw) || raw.schema !== PACK_SCHEMA || !isStr(raw.id) || !Number.isInteger(raw.revision)) return null;
  if (raw.kind === "stories") return validateStoriesData(raw.data) ? (raw as unknown as PackFile) : null;
  if (raw.kind === "data") return DATA_VALIDATORS[raw.id]?.(raw.data) ? (raw as unknown as PackFile) : null;
  if (raw.kind === "sections") return validateSectionsData(raw.data) ? (raw as unknown as PackFile) : null;
  return null;
}

// ---------- المزامنة ----------
export type SyncDeps = {
  baseUrl: string;
  fetchText: (url: string) => Promise<string>;
  sha256: (text: string) => Promise<string>;
  installedRevisions: () => Promise<Record<string, number>>;
  builtinRevisions: Record<string, number>;
  writePack: (entry: PackEntry, text: string) => Promise<void>;
  removePack?: (id: string) => Promise<void>;
  appVersionCode: number;
  net: NetState;
  allowCellular: boolean;
  /** يُحفظ فهرس المكتبات الجديدة (وصفها) ليعرضها التطبيق دون اتصال. */
  saveIndex?: (entries: PackEntry[]) => Promise<void>;
};
export type SyncReport = { checked: boolean; updated: string[]; failed: string[]; removed?: string[]; reason?: string };

export async function syncPacks(deps: SyncDeps): Promise<SyncReport> {
  const report: SyncReport = { checked: false, updated: [], failed: [] };
  if (deps.net === "offline") return { ...report, reason: "offline" };
  let manifest: Manifest | null;
  try {
    manifest = parseManifest(JSON.parse(await deps.fetchText(`${deps.baseUrl}/manifest.json`)));
  } catch {
    return { ...report, reason: "manifest-unreachable" };
  }
  if (!manifest) return { ...report, reason: "manifest-invalid" };
  report.checked = true;
  const have = await deps.installedRevisions();
  const todo = planDownloads(manifest, have, deps.builtinRevisions, deps.appVersionCode, deps.net, deps.allowCellular);
  const installedNow = new Set<string>();
  if (deps.removePack) {
    for (const id of planRemovals(manifest, have, deps.builtinRevisions)) {
      try { await deps.removePack(id); (report.removed ??= []).push(id); } catch { report.failed.push(id); }
    }
  }
  for (const entry of todo) {
    try {
      const text = await deps.fetchText(`${deps.baseUrl}/${entry.file}`);
      if ((await deps.sha256(text)) !== entry.sha256) throw new Error("sha");
      const parsed = validatePackFile(JSON.parse(text));
      if (!parsed || parsed.id !== entry.id || parsed.kind !== entry.kind || parsed.revision !== entry.revision) throw new Error("schema");
      await deps.writePack(entry, text);
      report.updated.push(entry.id);
      installedNow.add(entry.id);
    } catch {
      report.failed.push(entry.id);
    }
  }
  if (deps.saveIndex) {
    const known = manifest.packs.filter((p) => !p.builtin && ((have[p.id] ?? 0) >= p.revision || installedNow.has(p.id)));
    try { await deps.saveIndex(known); } catch { /* الفهرس اختياري */ }
  }
  return report;
}
