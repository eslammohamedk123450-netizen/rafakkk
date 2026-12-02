import { useEffect } from "react";
import { Platform } from "react-native";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { newInviteCode } from "@/lib/growth/state";
import { newlyEarned, type BadgeInput } from "@/lib/growth/badges";
import { parseInviteSearch } from "@/lib/growth/invite";

/** يعمل بصمت: يولّد رمز الدعوة مرة، ويلتقط ?ref= من رابط الويب، ويمنح الشارات الجديدة. كله على الجهاز. */
export function GrowthSync() {
  const { store, hydrated, updateStore } = useAppStore();

  useEffect(() => {
    if (!hydrated || store.growth.inviteCode) return;
    updateStore((cur) => (cur.growth.inviteCode ? cur : { ...cur, growth: { ...cur.growth, inviteCode: newInviteCode() } }));
  }, [hydrated, store.growth.inviteCode, updateStore]);

  useEffect(() => {
    if (!hydrated || Platform.OS !== "web" || typeof window === "undefined") return;
    const invite = parseInviteSearch(window.location.search);
    if (!invite) return;
    updateStore((cur) => {
      if (cur.growth.invitedBy || invite.code === cur.growth.inviteCode) return cur;
      return { ...cur, growth: { ...cur.growth, invitedBy: invite.code, invitedByName: invite.name } };
    });
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("ref");
      url.searchParams.delete("n");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch { /* لا يضر بقاء الرابط */ }
  }, [hydrated, updateStore]);

  useEffect(() => {
    if (!hydrated) return;
    const input: BadgeInput = {
      prayerLogs: store.prayerLogs,
      dailyBest: store.dailyLesson.best,
      pagesReadByDate: store.quranReader.pagesReadByDate,
      tasbeehCounts: store.tasbeehCounts,
      dhikrCounts: store.dhikrCounts,
      hasKhatmaPlan: !!store.khatmaPlan,
      fastingDays: store.fasting.days.length,
      favorites: store.favorites.length,
      invitesShared: store.growth.invitesShared,
    };
    const fresh = newlyEarned(input, store.growth.badges);
    if (!fresh.length) return;
    const today = localDateKey(new Date(), store.location?.timeZone);
    updateStore((cur) => ({ ...cur, growth: { ...cur.growth, badges: { ...cur.growth.badges, ...Object.fromEntries(fresh.filter((id) => !(id in cur.growth.badges)).map((id) => [id, today])) } } }));
  }, [hydrated, store.prayerLogs, store.dailyLesson.best, store.quranReader.pagesReadByDate, store.tasbeehCounts, store.dhikrCounts, store.khatmaPlan, store.fasting.days.length, store.favorites.length, store.growth.invitesShared, store.growth.badges, store.location?.timeZone, updateStore]);

  return null;
}
