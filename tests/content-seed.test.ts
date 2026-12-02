import { describe, expect, it } from "vitest";
import { BUILTIN_CONTENT } from "../lib/content/seed";

describe("offline religious content seed", () => {
  it("provides sourced entries for every built-in library category", () => {
    const requiredCategories = ["morning", "evening", "after_prayer", "sleep_wake", "istighfar", "salawat", "quran", "dua"];
    for (const category of requiredCategories) {
      const entries = BUILTIN_CONTENT.filter((entry) => entry.category === category);
      expect(entries.length, `missing built-in category: ${category}`).toBeGreaterThan(0);
      for (const entry of entries) {
        expect(entry.sourceName.trim()).not.toBe("");
        expect(entry.sourceReference.trim()).not.toBe("");
        expect(entry.sourceUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("keeps the original built-in identifiers unchanged", () => {
    // أُزيل builtin-morning-001 عمدًا: كان «اللهم بك أصبحنا» بلفظ المساء (وإليك المصير)
    // ومكررًا مع البطاقة الصحيحة من حصن المسلم، وحذفه يصل إلى الأجهزة مع ترقية الإصدار.
    const legacyIds = [
      "builtin-evening-001", "builtin-after-prayer-001",
      "builtin-sleep-wake-001", "builtin-istighfar-001", "builtin-salawat-001",
      "builtin-dua-quran-001", "builtin-quran-001",
    ];
    expect(BUILTIN_CONTENT.some((entry) => entry.id === "builtin-morning-001")).toBe(false);
    for (const id of legacyIds) {
      expect(BUILTIN_CONTENT.some((entry) => entry.id === id)).toBe(true);
    }
  });

  it("يظهر «اللهم بك أصبحنا» مرة واحدة بلفظ الصباح، ومراده المسائي بلفظ المساء", () => {
    const bare = (v: string) => v.replace(/[\u064B-\u065F\u0670\u0640]/g, "");
    const morning = BUILTIN_CONTENT.filter((e) => e.category === "morning" && e.title === "اللهم بك أصبحنا");
    expect(morning).toHaveLength(1);
    expect(bare(morning[0].body)).toContain("النشور");
    const evening = BUILTIN_CONTENT.filter((e) => e.category === "evening" && e.title === "اللهم بك أمسينا");
    expect(evening).toHaveLength(1);
    expect(bare(evening[0].body)).toContain("المصير");
    expect(bare(evening[0].body)).not.toContain("النشور");
  });

  it("exposes the added home, food, and travel sections with Arabic sourced text", () => {
    for (const prefix of ["builtin-home-", "builtin-food-", "builtin-travel-"]) {
      const entries = BUILTIN_CONTENT.filter((entry) => entry.id.startsWith(prefix));
      expect(entries.length).toBeGreaterThan(0);
      for (const entry of entries) {
        expect(entry.title + entry.body + entry.sourceName + entry.sourceReference).not.toMatch(/[A-Za-z]/);
        expect(entry.sourceReference).toMatch(/؛ (صحيح|حسن(?: غريب)?)$/);
      }
    }
  });

  it("keeps food and drink texts verbatim from the cited Hisn pages", () => {
    expect(BUILTIN_CONTENT.find((entry) => entry.id === "builtin-food-001")?.body).toBe(
      "إِذَا أَكَلَ أَحَدُكُمْ طَعَاماً فَلْيَقُلْ بِسْمِ اللَّهِ، فَإِنْ نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ بسمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ",
    );
    expect(BUILTIN_CONTENT.find((entry) => entry.id === "builtin-food-002")?.body).toBe(
      "مَنْ أَطْعَمَهُ اللَّهُ الطَّعَامَ فَلْيَقُلْ: \"اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْراً مِنْهُ\"،\nوَمَنْ سَقَاهُ اللَّهُ لَبَناً فَلْيَقُلْ \"اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ\"",
    );
  });

  it("preserves the source instruction for returning-from-travel takbir", () => {
    const returnTravel = BUILTIN_CONTENT.find((entry) => entry.id === "builtin-travel-006");
    const travel207 = BUILTIN_CONTENT.find((entry) => entry.id === "builtin-travel-002");
    expect(returnTravel?.repetition).toBe("يُكَبِّرُ عَلَى كُلِّ شَرَفٍ ثَلاَثَ تَكْبِيرَاتٍ ثُمَّ يَقُولُ");
    expect(travel207?.body).toContain(
      "وإذا رَجَعَ قَالَهُنَّ وَزَادَ فِيهِنَّ: \"آيِبُونَ، تائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ\".",
    );
  });

  it("marks the home exit dhikr with its verified sahih grading", () => {
    const leaving = BUILTIN_CONTENT.find((entry) => entry.id === "builtin-home-001");
    expect(leaving?.authenticity).toBe("صحيح");
    expect(leaving?.sourceReference).toContain("صحيح الترمذي");
    expect(leaving?.sourceReference).toMatch(/؛ صحيح$/);
  });

  it("keeps only the two sourced Hisn home-exit adhkar (16 and 17)", () => {
    const leaving = BUILTIN_CONTENT.find((entry) => entry.id === "builtin-home-002");
    expect(leaving?.body).toBe("اللّهُـمَّ إِنِّـي أَعـوذُ بِكَ أَنْ أَضِـلَّ أَوْ أُضَـل ، أَوْ أَزِلَّ أَوْ أُزَل ، أَوْ أَظْلِـمَ أَوْ أَُظْلَـم ، أَوْ أَجْهَلَ أَوْ يُـجْهَلَ عَلَـيّ");
    expect(leaving?.body).not.toContain("بسم الله");
    const homeEntries = BUILTIN_CONTENT.filter((entry) => entry.id.startsWith("builtin-home-"));
    expect(homeEntries).toHaveLength(2);
    expect(homeEntries.map((entry) => entry.sourceUrl)).toEqual([
      "https://sunnah.com/hisn:16",
      "https://sunnah.com/hisn:17",
    ]);
    expect(BUILTIN_CONTENT.some((entry) =>
      entry.title === "السلام عند دخول المنزل" ||
      entry.sourceReference.includes("٢٦٩٨") ||
      entry.sourceUrl === "https://dorar.net/h/UAoY7WAX"
    )).toBe(false);
  });

  it("keeps the Qur'an verse reference and source together", () => {
    const verse = BUILTIN_CONTENT.find((entry) => entry.id === "builtin-quran-001");
    expect(verse?.sourceReference).toBe("سورة الرعد، الآية 28");
    expect(verse?.sourceUrl).toBe("https://quran.com/13/28");
  });
});
