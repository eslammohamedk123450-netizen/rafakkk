// حزم المحتوى التي تُنزَّل عند الطلب: تُفتح الشاشة أول مرة فتُنزَّل حزمتها وحدها،
// ثم تعمل بلا اتصال. لا شيء من محتواها مضمّن في الحزمة، فحجم التنزيل أصغر.
import * as Crypto from "expo-crypto";
import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { parseManifest, validatePackFile, type PackEntry } from "./core";
import { invalidatePacks } from "./loader";
import { CONTENT_PACKS_BASE_URL, fetchText } from "./run";
import { packFileExists, readPack, writePack } from "./store";

export type PackState = "idle" | "downloading" | "ready" | "error";

/** الويب بلا نظام ملفات: نحتفظ بالحزمة في الذاكرة لنفس الجلسة. */
const webCache = new Map<string, unknown>();
const knownEntries = new Map<string, PackEntry>();
let manifestRequest: Promise<Map<string, PackEntry> | null> | null = null;

async function manifestEntries(): Promise<Map<string, PackEntry> | null> {
  if (!manifestRequest) {
    manifestRequest = fetchText(`${CONTENT_PACKS_BASE_URL}/manifest.json`)
      .then((raw) => {
        const manifest = parseManifest(JSON.parse(raw));
        if (!manifest) return null;
        for (const entry of manifest.packs) knownEntries.set(entry.id, entry);
        return new Map(manifest.packs.map((entry) => [entry.id, entry]));
      })
      .catch(() => {
        manifestRequest = null;
        return null;
      });
  }
  return manifestRequest;
}

/** حجم الحزمة بالبايت إن عُرف من البيان. */
export async function packBytes(id: string): Promise<number | null> {
  const entries = await manifestEntries();
  return entries?.get(id)?.size ?? null;
}

export async function isPackInstalled(id: string): Promise<boolean> {
  if (Platform.OS === "web") return webCache.has(id);
  try {
    return await packFileExists(id);
  } catch {
    return false;
  }
}

/** ينزّل حزمة واحدة ويتحقق من بصمتها. يعيد النجاح فقط بعد كتابتها كاملة. */
export async function downloadPack(id: string): Promise<boolean> {
  try {
    const entries = await manifestEntries();
    const entry = entries?.get(id);
    if (!entry) return false;
    const text = await fetchText(`${CONTENT_PACKS_BASE_URL}/${entry.file}`);
    const parsed = validatePackFile(JSON.parse(text));
    if (!parsed || parsed.id !== id) return false;
    if (Platform.OS === "web") {
      webCache.set(id, parsed.data);
      return true;
    }
    if ((await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text)) !== entry.sha256) return false;
    await writePack(entry, text);
    invalidatePacks();
    return true;
  } catch {
    return false;
  }
}

export type OnDemandSections<T> = {
  sections: T[];
  state: PackState;
  bytes: number | null;
  start: () => void;
};

/**
 * أقسام شاشة تُحمَّل حزمتها عند أول فتح. حتى تُنزَّل لا توجد أقسام، فتعرض الشاشة
 * بطاقة التنزيل بحجمها بدل محتوى ناقص.
 */
export function useOnDemandSections<T>(id: string | null): OnDemandSections<T> {
  const [sections, setSections] = useState<T[]>([]);
  const [state, setState] = useState<PackState>("idle");
  const [bytes, setBytes] = useState<number | null>(null);

  const load = async (): Promise<void> => {
    if (!id) return;
    if (Platform.OS === "web") {
      const cached = (webCache.get(id) as T[]) ?? [];
      setSections(cached);
      if (cached.length) setState("ready");
      return;
    }
    const pack = await readPack(id);
    if (pack && pack.kind === "sections") {
      setSections(pack.data as T[]);
      setState("ready");
    }
  };

  useEffect(() => {
    if (!id) return;
    let alive = true;
    void (async () => {
      const size = await packBytes(id);
      if (alive && size) setBytes(size);
      const installed = await isPackInstalled(id);
      if (!alive || !installed) return;
      await load();
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const start = () => {
    if (!id || state === "downloading") return;
    setState("downloading");
    void downloadPack(id).then(async (ok) => {
      if (!ok) {
        setState("error");
        return;
      }
      await load();
    });
  };

  return { sections, state, bytes, start };
}
