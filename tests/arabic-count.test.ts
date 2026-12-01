import { describe, expect, it } from "vitest";
import { arabicCount } from "../lib/arabic-digits";

const stories = { one: "قصة واحدة", two: "قصتان", few: "قصص", many: "قصة" };

describe("العدد والمعدود", () => {
  it("يطبّق قواعد العربية للمفرد والمثنى والجمع وما بعد العشرة", () => {
    expect(arabicCount(1, stories)).toBe("قصة واحدة");
    expect(arabicCount(2, stories)).toBe("قصتان");
    expect(arabicCount(7, stories)).toBe("٧ قصص");
    expect(arabicCount(10, stories)).toBe("١٠ قصص");
    expect(arabicCount(28, stories)).toBe("٢٨ قصة");
  });
});
