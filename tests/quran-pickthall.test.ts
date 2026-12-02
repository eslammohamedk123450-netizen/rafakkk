import { describe, expect, it } from "vitest";
import { PICKTHALL } from "../lib/content/en/quran-pickthall";
import { QURAN_SURAHS } from "../lib/quran";

describe("English Qur'an (Pickthall)", () => {
  it("has a translation for every verse of every surah", () => {
    expect(PICKTHALL.length).toBe(114);
    for (const s of QURAN_SURAHS) {
      expect(PICKTHALL[s.id - 1].length, "surah " + s.id).toBe(s.verseCount);
      for (const v of PICKTHALL[s.id - 1]) expect(v.trim().length).toBeGreaterThan(2);
    }
    expect(PICKTHALL[1][254]).toContain("Allah! There is no deity save Him");
  });
});
