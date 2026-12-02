import { describe, expect, it } from "vitest";
import { BADGES, earnedBadgeIds, newlyEarned, type BadgeInput } from "../lib/growth/badges";
import { buildInviteUrl, inviteMessage, parseInviteSearch } from "../lib/growth/invite";
import { newInviteCode, sanitizeGrowth } from "../lib/growth/state";
import { qrMatrix } from "../lib/growth/qr";

const base: BadgeInput = { prayerLogs: {}, dailyBest: 0, pagesReadByDate: {}, tasbeehCounts: {}, dhikrCounts: {}, hasKhatmaPlan: false, fastingDays: 0, favorites: 0, invitesShared: 0 };

describe("growth: invite", () => {
  it("builds and parses a link with the data inside it", () => {
    const url = buildInviteUrl("abc234k", "سولي");
    expect(url.startsWith("https://rafeeq.suly.cloud/?ref=abc234k&n=")).toBe(true);
    expect(parseInviteSearch(url.slice(url.indexOf("?")))).toEqual({ code: "abc234k", name: "سولي" });
    expect(inviteMessage(url, "سولي")).toContain(url);
  });
  it("rejects bad codes and cleans names", () => {
    expect(parseInviteSearch("?ref=<script>")).toBeNull();
    expect(parseInviteSearch("?x=1")).toBeNull();
    expect(parseInviteSearch("?ref=abcd&n=" + encodeURIComponent("<b>x</b>"))?.name).toBe("bx/b");
  });
  it("makes 7-character codes", () => {
    expect(newInviteCode(() => 0.5)).toMatch(/^[a-z0-9]{7}$/);
  });
  it("sanitizes saved state", () => {
    const s = sanitizeGrowth({ name: "  a  b ", inviteCode: "bad code!", invitedBy: "okcode1", badges: { x: "2026-12-01", y: "no" }, invitesShared: -3 });
    expect(s).toEqual({ name: "a b", inviteCode: "", invitedBy: "okcode1", invitedByName: "", badges: { x: "2026-12-01" }, invitesShared: 0 });
  });
  it("draws a QR matrix", () => {
    const m = qrMatrix("https://rafeeq.suly.cloud/?ref=abc234k");
    expect(m.length).toBeGreaterThan(20);
    expect(m.every((row) => row.length === m.length)).toBe(true);
  });
});

describe("growth: badges", () => {
  it("has unique ids with Arabic and English text", () => {
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length);
    for (const b of BADGES) expect(b.ar && b.en && b.hintAr && b.hintEn).toBeTruthy();
  });
  it("awards from logs and never takes one back", () => {
    expect(earnedBadgeIds(base)).toEqual([]);
    const input = { ...base, prayerLogs: { "2026-12-01": { fajr: "completed" as const, dhuhr: "noted" as const } }, dailyBest: 7, hasKhatmaPlan: true };
    expect(earnedBadgeIds(input).sort()).toEqual(["first-prayer", "khatma-plan", "lesson-7"]);
    expect(newlyEarned(input, { "first-prayer": "2026-12-01" }).sort()).toEqual(["khatma-plan", "lesson-7"]);
    expect(newlyEarned(base, { "first-prayer": "2026-12-01" })).toEqual([]);
  });
  it("counts unique Quran pages, not repeats", () => {
    const pages = { a: [1, 2, 3], b: [2, 3, 4] };
    expect(earnedBadgeIds({ ...base, pagesReadByDate: pages })).not.toContain("pages-100");
    const many = { a: Array.from({ length: 100 }, (_, i) => i + 1) };
    expect(earnedBadgeIds({ ...base, pagesReadByDate: many })).toContain("pages-100");
  });
});
