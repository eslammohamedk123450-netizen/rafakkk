import { describe, expect, it } from "vitest";
import { DEFAULT_JOURNAL, addEntry, journalCounts, pickRevisit, removeEntry, reminderDates, toggleAnswered } from "../lib/journal/journal";

const now = new Date("2026-12-02T10:00:00Z");
const add = (state = DEFAULT_JOURNAL, kind: "gratitude" | "dua" = "gratitude", text = "الحمد لله", dateKey = "2026-12-02", id = "a") =>
  addEntry(state, { kind, text, now, dateKey, id });

describe("journal", () => {
  it("adds trimmed entries newest first and ignores empty text", () => {
    const one = add(DEFAULT_JOURNAL, "gratitude", "  نعمة  ", "2026-12-01", "a");
    expect(one.entries[0].text).toBe("نعمة");
    expect(add(one, "dua", "   ", "2026-12-02", "b")).toBe(one);
    expect(add(one, "dua", "دعاء", "2026-12-02", "b").entries.map((e) => e.id)).toEqual(["b", "a"]);
  });
  it("caps very long text", () => {
    expect(add(DEFAULT_JOURNAL, "dua", "ا".repeat(5000)).entries[0].text).toHaveLength(1000);
  });
  it("marks only duas as answered and can undo", () => {
    const s = add(add(DEFAULT_JOURNAL, "gratitude", "x", "2026-12-01", "g"), "dua", "y", "2026-12-01", "d");
    const g = toggleAnswered(s, "g", now);
    expect(g.entries.find((e) => e.id === "g")?.answeredAt).toBeNull();
    const d = toggleAnswered(s, "d", now);
    expect(d.entries.find((e) => e.id === "d")?.answeredAt).toBeTruthy();
    expect(toggleAnswered(d, "d", now).entries.find((e) => e.id === "d")?.answeredAt).toBeNull();
    expect(journalCounts(d.entries)).toEqual({ gratitude: 1, dua: 1, answered: 1 });
  });
  it("removes entries", () => {
    expect(removeEntry(add(), "a").entries).toHaveLength(0);
  });
  it("revisits only entries at least 7 days old, stable within a day, preferring unanswered duas", () => {
    expect(pickRevisit(add().entries, "2026-12-08")).toBeNull();
    const s = add(add(DEFAULT_JOURNAL, "gratitude", "g", "2026-11-01", "g"), "dua", "d", "2026-11-02", "d");
    expect(pickRevisit(s.entries, "2026-12-09")?.id).toBe("d");
    expect(pickRevisit(s.entries, "2026-12-09")?.id).toBe(pickRevisit(s.entries, "2026-12-09")?.id);
    const answered = toggleAnswered(s, "d", now);
    expect(pickRevisit(answered.entries, "2026-12-09")).not.toBeNull();
  });
  it("computes weekly reminder dates", () => {
    // 2026-12-02 is a Wednesday (3). Friday (5) is 2026-12-04.
    expect(reminderDates("2026-12-02", 5, 3)).toEqual(["2026-12-04", "2026-12-11", "2026-12-18"]);
    expect(reminderDates("2026-12-02", 3, 2)).toEqual(["2026-12-02", "2026-12-09"]);
  });
});
