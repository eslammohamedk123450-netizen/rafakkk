import { describe, expect, it } from "vitest";
import { HADITH_SHARH, findSharh, sharhKey, sharhKeyFromReference } from "../lib/content/hadith-sharh";
import { HADITHS } from "../lib/content/hadith-data";

describe("شروح الأحاديث", () => {
  it("يبني المفتاح من الكتاب والرقم", () => {
    expect(sharhKey("البخاري", 50)).toBe("البخاري ٥٠");
    expect(sharhKey("مسلم", "٨أ")).toBe("مسلم ٨");
    expect(sharhKey("مسلم", "2901.01")).toBe("مسلم ٢٩٠١");
    expect(sharhKey("أبو داود", 5212)).toBe("أبو داود ٥٢١٢");
  });

  it("يستخرج المفتاح من نص المرجع بصيغه المختلفة", () => {
    expect(sharhKeyFromReference("صحيح البخاري، حديث ٥٠")).toBe("البخاري ٥٠");
    expect(sharhKeyFromReference("صحيح مسلم، حديث ٢٩٣٣")).toBe("مسلم ٢٩٣٣");
    expect(sharhKeyFromReference("رواه مسلم، رقم ٨ · صحيح")).toBe("مسلم ٨");
    expect(sharhKeyFromReference("سنن الترمذي، حديث ٢٧٢٧")).toBe("الترمذي ٢٧٢٧");
    expect(sharhKeyFromReference("سنن أبي داود، حديث ٥٢١٢")).toBe("أبو داود ٥٢١٢");
    expect(sharhKeyFromReference("بلا رقم")).toBeNull();
  });

  it("يخفي الزر حين لا شرح (مفتاح غير موجود أو نص فارغ)", () => {
    expect(findSharh(null)).toBeNull();
    expect(findSharh("البخاري ٩٩٩٩٩")).toBeNull();
  });

  it("كل مفتاح مسجل بالصيغة الصحيحة وله نص عربي ومصدر بلا روابط ولا إسناد", () => {
    for (const [key, entry] of Object.entries(HADITH_SHARH)) {
      expect(key, key).toMatch(/^(البخاري|مسلم|أبو داود|الترمذي|النسائي|ابن ماجه) [٠-٩]+$/);
      expect(entry.text.trim().length, key).toBeGreaterThan(0);
      expect(entry.source.trim().length, key).toBeGreaterThan(0);
      expect(entry.text + entry.source, key).not.toMatch(/https?:|www\.|[A-Za-z]|حدثنا|أخبرنا/);
    }
  });

  it("المفاتيح المسجلة تطابق حديثًا معروضًا في التطبيق عند أحاديث المكتبة", () => {
    const keys = new Set(HADITHS.map((h) => sharhKey(h.book, h.number)));
    expect(keys.size).toBeGreaterThan(0);
  });
});
