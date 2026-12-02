import { describe, expect, it } from "vitest";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";
import { translate } from "../lib/i18n/core";
import { localize, localizeItem, pick } from "../lib/i18n/localize";

type Item = { id: string; title: string; points: { id: string; text: string }[]; tags: string[]; n: number };
const AR: Item[] = [
  { id: "a", title: "عنوان", points: [{ id: "p1", text: "نص ١" }, { id: "p2", text: "نص ٢" }], tags: ["س", "ص"], n: 1 },
  { id: "b", title: "ثان", points: [], tags: [], n: 2 },
];

describe("i18n", () => {
  it("English UI strings cover every Arabic key and are non-empty", () => {
    for (const key of Object.keys(uiAr)) expect((uiEn as Record<string, string>)[key], key).toBeTruthy();
    expect(Object.keys(uiEn).sort()).toEqual(Object.keys(uiAr).sort());
  });
  it("translate switches language and fills params", () => {
    expect(translate("en", "tab.home")).toBe("Home");
    expect(translate("ar", "tab.home")).toBe("الرئيسية");
  });
  it("localize overlays English by id and falls back to Arabic", () => {
    const en = { a: { title: "Title", points: [{ text: "Point 1" }, { text: "" }], tags: ["x"] } };
    const out = localize(AR, en, "en");
    expect(out[0].title).toBe("Title");
    expect(out[0].points[0]).toEqual({ id: "p1", text: "Point 1" });
    expect(out[0].points[1].text).toBe("نص ٢"); // empty English falls back
    expect(out[0].tags).toEqual(["س", "ص"]); // wrong array length falls back
    expect(out[1]).toEqual(AR[1]); // missing item falls back
    expect(localize(AR, en, "ar")).toBe(AR);
    expect(localizeItem(AR[0], undefined, "en")).toBe(AR[0]);
  });
  it("pick falls back to Arabic when English is empty", () => {
    expect(pick("ع", "E", "en")).toBe("E");
    expect(pick("ع", "", "en")).toBe("ع");
    expect(pick("ع", "E", "ar")).toBe("ع");
  });
});
