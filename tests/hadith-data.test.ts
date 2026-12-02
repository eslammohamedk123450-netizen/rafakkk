import { describe, expect, it } from "vitest";
import {
  HADITHS,
  HADITH_CATEGORIES,
  filterHadithsByCategory,
  formatHadithReference,
} from "../lib/content/hadith-data";

const hasLatin = /[A-Za-z]/;
const hasLink = /(?:https?:[/][/]|www[.])/i;

describe("مكتبة الأحاديث الموثقة", () => {
  it("تحتوي على أربعين حديثًا على الأقل", () => {
    expect(HADITHS.length).toBeGreaterThanOrEqual(46);
  });

  it("يثبّت تصحيحات الألفاظ والرواة المطلوبة", () => {
    const find = (book: "البخاري" | "مسلم", number: number | string) =>
      HADITHS.find((hadith) => hadith.book === book && String(hadith.number) === String(number));

    expect(find("البخاري", 5971)?.text).toBe(
      "يَا رَسُولَ اللَّهِ مَنْ أَحَقُّ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أَبُوكَ",
    );
    expect(find("مسلم", 223)?.text).toContain("تَمْلآنِ - أَوْ تَمْلأُ - مَا");
    expect(find("مسلم", 1009)?.text).toBe(
      "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ وَكُلُّ خَطْوَةٍ تَمْشِيهَا إِلَى الصَّلاَةِ صَدَقَةٌ وَتُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ",
    );
    expect(find("مسلم", "٢٦٩٩أ")?.text).toBe(
      "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    );
    expect(find("البخاري", 527)?.text).toBe(
      "أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: الصَّلَاةُ عَلَى وَقْتِهَا",
    );
    expect(find("مسلم", 667)?.text).toBe(
      "أَرَأَيْتُمْ لَوْ أَنَّ نَهْرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ مِنْهُ كُلَّ يَوْمٍ خَمْسَ مَرَّاتٍ هَلْ يَبْقَى مِنْ دَرَنِهِ شَىْءٌ؟ قَالُوا لاَ يَبْقَى مِنْ دَرَنِهِ شَىْءٌ. قَالَ فَذَلِكَ مَثَلُ الصَّلَوَاتِ الْخَمْسِ يَمْحُو اللَّهُ بِهِنَّ الْخَطَايَا",
    );
    expect(find("البخاري", 6168)?.narrator).toBe("عبدالله بن مسعود");
    expect(find("البخاري", 574)?.narrator).toBe("أبو موسى الأشعري");
    expect(find("البخاري", 6035)?.narrator).toBe("عبدالله بن عمرو");
  });

  it("يضيف حديثين موثقين على الأقل لكل من العلم والصلاة والأسرة", () => {
    const expected = [
      ["البخاري-٣٤٦١", "العلم"],
      ["مسلم-٢٦٩٩أ", "العلم"],
      ["البخاري-٥٢٧", "الصلاة"],
      ["مسلم-٦٦٧", "الصلاة"],
      ["البخاري-٥١٨٥-٥١٨٦", "الأسرة"],
      ["مسلم-١٤٦٨ب", "الأسرة"],
    ] as const;

    for (const [id, category] of expected) {
      const hadith = HADITHS.find((item) => item.id === id);
      expect(hadith, id).toBeDefined();
      expect(hadith?.category).toBe(category);
      expect(hadith?.grade).toBe("صحيح");
      expect(hadith?.book === "البخاري" || hadith?.book === "مسلم").toBe(true);
    }
    for (const category of ["العلم", "الصلاة", "الأسرة"] as const) {
      expect(HADITHS.filter((hadith) => hadith.category === category).length).toBeGreaterThanOrEqual(5);
    }
  });

  it("يحتوي كل حديث على بيانات التخريج والدرجة المطلوبة", () => {
    for (const hadith of HADITHS) {
      expect(hadith.id.trim()).not.toBe("");
      expect(hadith.text.trim()).not.toBe("");
      expect(hadith.narrator.trim()).not.toBe("");
      expect(["البخاري", "مسلم", "أبو داود", "الترمذي", "النسائي", "ابن ماجه"]).toContain(hadith.book);
      expect(String(hadith.number).trim()).not.toBe("");
      if (hadith.grade) expect(["صحيح", "حسن", "حسن صحيح"]).toContain(hadith.grade);
      expect(HADITH_CATEGORIES).toContain(hadith.category);
    }
  });

  it("لا يحتوي على تكرار في المعرّفات أو المتون أو أرقام التخريج", () => {
    expect(new Set(HADITHS.map((hadith) => hadith.id)).size).toBe(HADITHS.length);
    expect(new Set(HADITHS.map((hadith) => hadith.text)).size).toBe(HADITHS.length);
    expect(new Set(HADITHS.map((hadith) => `${hadith.book}:${hadith.number}`)).size).toBe(HADITHS.length);
  });

  it("يغطي كل التصنيفات ويعمل ترشيح كل تصنيف", () => {
    expect(HADITH_CATEGORIES.length).toBeGreaterThanOrEqual(7);
    for (const category of HADITH_CATEGORIES) {
      const matches = filterHadithsByCategory(category);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.every((hadith) => (category === "الأربعون النووية" ? Boolean(hadith.nawawi) : hadith.category === category))).toBe(true);
    }
    expect(filterHadithsByCategory("الكل")).toHaveLength(HADITHS.length);
  });

  it("لا يحتوي أي نص أو مرجع معروض على حروف لاتينية أو روابط", () => {
    for (const hadith of HADITHS) {
      for (const value of [hadith.id, hadith.text, hadith.narrator, hadith.book, String(hadith.number), hadith.grade ?? "", hadith.category]) {
        expect(value).not.toMatch(hasLatin);
        expect(value).not.toMatch(hasLink);
      }
      const reference = formatHadithReference(hadith);
      expect(reference).not.toMatch(hasLatin);
      expect(reference).not.toMatch(hasLink);
    }
  });
});
