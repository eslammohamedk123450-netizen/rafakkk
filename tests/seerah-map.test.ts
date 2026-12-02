import { describe, expect, it } from "vitest";
import { SEERAH_MAP_EVENTS } from "../lib/content/seerah-map";
import { SEERAH_TIMELINE } from "../lib/content/seerah-timeline";
import { clipParagraph, projectStops, stepIndex, stopChapters } from "../lib/seerah-map/map";

describe("seerah map", () => {
  it("every stop's chapters exist in the lesson data", () => {
    for (const e of SEERAH_MAP_EVENTS) for (const s of e.stops) {
      expect(stopChapters(s).map((c) => c.title), e.id + "/" + s.id).toEqual(s.chapters);
    }
  });
  it("coordinates are inside western Arabia", () => {
    for (const e of SEERAH_MAP_EVENTS) for (const s of e.stops) {
      expect(s.lat).toBeGreaterThan(21); expect(s.lat).toBeLessThan(25);
      expect(s.lon).toBeGreaterThan(38); expect(s.lon).toBeLessThan(40.5);
    }
  });
  it("events are in historical order and dates match the timeline", () => {
    expect(SEERAH_MAP_EVENTS.map((e) => e.id)).toEqual(["hijrah", "badr", "uhud", "khandaq", "fath"]);
    for (const e of SEERAH_MAP_EVENTS) expect(SEERAH_TIMELINE.find((t) => t.id === "tl-" + e.id)?.date).toBe(e.date);
  });
  it("projects inside the box and keeps north up", () => {
    const pts = projectStops(SEERAH_MAP_EVENTS[0].stops, 400, 300);
    for (const p of pts) { expect(p.x).toBeGreaterThanOrEqual(0); expect(p.x).toBeLessThanOrEqual(400); expect(p.y).toBeGreaterThanOrEqual(0); expect(p.y).toBeLessThanOrEqual(300); }
    expect(pts[3].y).toBeLessThan(pts[0].y);
    expect(projectStops([{ lat: 24, lon: 39 }], 400, 300)).toEqual([{ x: 200, y: 150 }]);
  });
  it("clips and steps safely", () => {
    expect(clipParagraph("a b c", 100)).toBe("a b c");
    expect(clipParagraph("كلمة ".repeat(200), 100).endsWith("…")).toBe(true);
    expect(stepIndex(0, -1, 3)).toBe(0); expect(stepIndex(2, 1, 3)).toBe(2); expect(stepIndex(1, 1, 3)).toBe(2);
  });
});

import { setCurrentLang } from "../lib/i18n/core";
describe("seerah map English", () => {
  it("shows English chapters with the same counts", () => {
    setCurrentLang("ar");
    const ar = SEERAH_MAP_EVENTS.flatMap((e) => e.stops.map((s) => stopChapters(s)));
    setCurrentLang("en");
    const en = SEERAH_MAP_EVENTS.flatMap((e) => e.stops.map((s) => stopChapters(s)));
    setCurrentLang("ar");
    expect(en.length).toBe(ar.length);
    en.forEach((chs, i) => chs.forEach((c, j) => {
      expect(c.paragraphs.length).toBe(ar[i][j].paragraphs.length);
      expect(/[ء-ي]/.test(c.title)).toBe(false);
    }));
  });
});
