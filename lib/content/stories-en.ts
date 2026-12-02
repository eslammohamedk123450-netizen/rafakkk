// English overlays for the stories screen, merged by story id.
// Each overlay lives in lib/content/en/<file>.ts.
//
// Hadith rule (Suly, 2 Dec 2026): English hadith text is shown only when it comes from a reliable source
// that was actually read (sunnah.com, numbered hadith). Anything unnumbered or unreadable stays Arabic-only.
// - companions-stories-data and sahabiyat-stories-data (Ibn Kathir / Siyar biographies with unnumbered hadith)
//   are written but NOT merged here until their sources are read.
// - Two Ibn Hisham narratives in the hadith group have no readable source: held.
// - Prophets stories: pages that quote an unnumbered hadith or report are held (Arabic shows on those pages).
import type { DeepPartial } from "../i18n/localize";
import { STORIES, type QuranStory } from "./stories-data";
import { EN as EN_BASE } from "./en/stories-data";
import { EN as EN_PROPHETS } from "./en/prophets-stories-data";
import { EN as EN_HADITH } from "./en/hadith-stories-data";
import { EN as EN_SIRA } from "./en/story-sira";

export const HELD_STORIES = new Set(["islam-umar", "islam-salman"]);

/** Prophets pages (0-based index) that carry an unnumbered hadith or report. Kept Arabic-only. */
export const HELD_PAGES: Record<string, number[]> = {
  ibrahim: [16, 26],
  "dhul-qarnayn": [17],
  yunus: [10],
  dhulkifl: [20, 21],
  dawud: [12, 17, 19, 20],
  salih: [9],
  idris: [6],
  ishaq: [18],
  ayyub: [17],
  harun: [18],
};

const RAW: Record<string, DeepPartial<QuranStory>> = { ...EN_BASE, ...EN_PROPHETS, ...EN_HADITH, ...EN_SIRA };

// A page with no verse in the Arabic keeps no verse in English (same content, same structure).
const ARABIC = new Map(STORIES.map((s) => [s.id, s]));
export const STORIES_EN: Record<string, DeepPartial<QuranStory>> = Object.fromEntries(
  Object.entries(RAW)
    .filter(([id]) => ARABIC.has(id) && !HELD_STORIES.has(id))
    .map(([id, en]) => {
      const ar = ARABIC.get(id)!;
      if (!en.pages) return [id, en];
      const held = new Set(HELD_PAGES[id] ?? []);
      return [id, { ...en, pages: en.pages.map((p, i) => (held.has(i) ? {} : p && p.ayah && !ar.pages[i]?.ayah ? { ...p, ayah: undefined } : p)) }];
    }),
);
