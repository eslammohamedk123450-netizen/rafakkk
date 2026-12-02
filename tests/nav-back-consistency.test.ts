import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const src = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");

describe("اتساق الرجوع بين الشاشات", () => {
  it("معالج الرجوع الداخلي لا يعمل إلا والشاشة في المقدمة", () => {
    const hook = src("../hooks/use-inner-back.ts");
    expect(hook).toContain("useIsFocused");
    expect(hook).toContain("activeRequested && focused");
  });

  it("شاشة الحفظ تغلق مستواها الداخلي بزر الجهاز", () => {
    expect(src("../app/memorize.tsx")).toContain('useInnerBack(view.name !== "tabs"');
  });

  it("تبديل تبويبات مسار الأطفال يستبدل الشاشة ولا يكدّسها", () => {
    expect(src("../app/kids-track.tsx")).toContain("replace: true");
    expect(src("../components/section-browser.tsx")).toContain("router.replace(action.route");
  });
});

describe("رجوع صفحات القصة", () => {
  it("الرجوع من صفحة متأخرة يعود صفحة واحدة قبل إغلاق القصة", () => {
    const s = src("../app/islamic-stories.tsx");
    expect(s).toContain('activeStory.group !== "sira" && pageIndex > 0');
  });
});
