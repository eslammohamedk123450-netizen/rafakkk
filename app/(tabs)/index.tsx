import { useEffect, useMemo, useState } from "react";
import { AppState, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LiveClock } from "@/components/live-clock";
import { WebAppNotice } from "@/components/web-app-notice";
import { AppScreen, ScreenHeading, SectionTitle, SulyButton, SulyCard, useSulyTheme, ProgressBar } from "@/components/suly-ui";
import { ProgressRing } from "@/components/progress-ring";
import { localDateKey, useAppStore, type PrayerId } from "@/lib/app-store";
import { NewLibrariesCard } from "@/components/new-libraries-card";
import { calculatePrayerTimes, formatPrayerCountdown, formatPrayerTime, getNextPrayer, PRAYER_LABELS } from "@/lib/prayer/calculations";
import { dateFromKey, shiftDateKey } from "@/lib/prayer/dates";
import { calculateQuranDayProgress } from "@/lib/quran/progress";
import { formatHijriDate, gregorianToHijri } from "@/lib/hijri/umalqura";
import { ad } from "@/lib/arabic-digits";
import { usePacksTick } from "@/lib/content-packs/loader";
import { currentDailyStreak, dailyLessonDone, getDailyLesson, markDailyLessonRead } from "@/lib/daily-lesson";
import { forwardChevron, getLang, rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { NameOfTheDayCard } from "@/components/name-of-the-day-card";
import { pick } from "@/lib/i18n/localize";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export default function HomeScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "ar" ? ad(n) : String(n));
  const today = localDateKey(new Date(), store.location?.timeZone);
  const khatmaInfo = useMemo(
    () => (store.khatmaPlan ? khatmaStatus(store.khatmaPlan, today, store.quranReader.pagesReadByDate) : null),
    [store.khatmaPlan, today, store.quranReader.pagesReadByDate],
  );
  usePacksTick();
  const dailyLesson = getDailyLesson(today);
  const lessonStreak = currentDailyStreak(store.dailyLesson, today);
  const lessonDone = dailyLessonDone(store.dailyLesson, today);
  const openDailyLesson = () => {
    updateStore((current) => ({ ...current, dailyLesson: markDailyLessonRead(current.dailyLesson, today) }));
    router.push({ pathname: dailyLesson.route, params: { section: dailyLesson.sectionId, topic: dailyLesson.topicId } } as never);
  };
  const hijriToday = gregorianToHijri(today);
  const hijriTodayLabel = hijriToday ? formatHijriDate(hijriToday) : pick("التاريخ خارج النطاق المدعوم", "Date outside the supported range");
  const todayLog = store.prayerLogs[today] ?? {};
  const completedPrayers = Object.values(todayLog).filter((status) => status === "completed").length;
  const quranDone = calculateQuranDayProgress({
    mode: store.quranPlan.mode,
    savedProgress: store.quranHistory[today],
    savedMode: store.quranHistoryModes[today],
    pagesReadToday: store.quranReader.pagesReadByDate[today]?.length ?? 0,
  });
  const tasbeehCount = store.tasbeehCounts[today] ?? 0;
  const dhikrCount = Object.values(store.dhikrCounts[today] ?? {}).reduce((sum, count) => sum + count, 0);
  const totalDhikr = tasbeehCount + dhikrCount;
  const prayerTimes = store.location
    ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(today), store.calculationMethod, store.asrSchool, store.prayerOffsets)
    : null;
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const refreshNow = () => setNow(new Date());
    const timer = setInterval(refreshNow, 1000);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refreshNow();
    });
    refreshNow();
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);
  const nextPrayerToday = prayerTimes ? getNextPrayer(prayerTimes, now) : null;
  const tomorrowTimes = store.location ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(shiftDateKey(today, 1)), store.calculationMethod, store.asrSchool, store.prayerOffsets) : null;
  const nextPrayer = nextPrayerToday ?? (tomorrowTimes ? { id: "fajr" as const, name: PRAYER_LABELS.fajr, time: tomorrowTimes.fajr } : null);
  const nextPrayerLabel = nextPrayer && !nextPrayerToday && nextPrayer.id === "fajr" ? pick("فجر بكرة", "Tomorrow's Fajr") : nextPrayer?.name;
  const remainingTimeLabel = nextPrayer ? formatPrayerCountdown(nextPrayer.time, now) : null;
  const nextPrayerIcon = nextPrayer?.id === "maghrib" ? "weather-sunset" : nextPrayer?.id === "dhuhr" || nextPrayer?.id === "asr" ? "white-balance-sunny" : "weather-night";
  const pageTitle = new Intl.DateTimeFormat(getLang() === "en" ? "en-US" : "ar-EG-u-nu-arab", {
    weekday: "long", day: "numeric", month: "long", timeZone: store.location?.timeZone,
  }).format(now);

  const togglePrayer = (id: PrayerId) => {
    const next = { ...todayLog };
    if (next[id] === "completed") delete next[id];
    else next[id] = "completed";
    updateStore((current) => ({ ...current, prayerLogs: { ...current.prayerLogs, [today]: next } }));
  };

  return (
    <AppScreen>
      <ScreenHeading
        title={pick("يوم جديد، فرصة جديدة", "A new day, a new chance")}
        subtitle={pageTitle}
        action={<Pressable onPress={() => router.push("/settings")} accessibilityLabel={pick("الإعدادات", "Settings")} style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}><MaterialCommunityIcons name="cog-outline" size={23} color={colors.gold} /></Pressable>}
      />
      <WebAppNotice />

      <SulyCard style={{ backgroundColor: colors.card, borderColor: colors.card, paddingVertical: 18 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View style={{ alignItems: "flex-end", flex: 1 }}>
            <Text style={{ color: colors.text, fontSize: 21, fontWeight: "700", marginTop: 4, textAlign: startAlign() }}>{pick("رفيقك نحو الالتزام", "Your companion on the path of commitment")}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{pageTitle}</Text>
            <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "700", marginTop: 3 }}>{hijriTodayLabel}</Text>
          </View>
          <MaterialCommunityIcons name="weather-night" size={30} color={colors.gold} />
        </View>
        <LiveClock timeZone={store.location?.timeZone} placeName={store.location?.name} />
        {prayerTimes ? (
          <>
            <View style={{ backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", padding: 16, alignItems: "center", gap: 4 }}>
              <Text style={{ color: colors.muted, fontSize: 13 }}>{pick("الصلاة القادمة", "Next prayer")}</Text>
              <MaterialCommunityIcons name={nextPrayerIcon} size={28} color={colors.gold} />
              <Text style={{ color: colors.text, fontSize: 26, fontWeight: "900" }}>{nextPrayerLabel}</Text>
              <Text style={{ color: colors.text, fontSize: 32, fontWeight: "900" }}>{nextPrayer ? formatPrayerTime(nextPrayer.time, store.location?.timeZone) : "--:--"}</Text>
              <Text style={{ color: colors.gold, fontSize: 15, fontWeight: "800", fontVariant: ["tabular-nums"] }}>{remainingTimeLabel ? `${pick("متبقي", "Remaining")} ${remainingTimeLabel}` : pick("جارٍ تحديث الصلاة القادمة", "Updating the next prayer")}</Text>
              <Text style={{ color: colors.muted, fontSize: 11 }}>{store.location?.name}</Text>
            </View>
            <View style={{ flexDirection: rowDir(), gap: 5 }}>
              {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => (
                <View key={id} style={{ flex: 1, minWidth: 0, backgroundColor: colors.surface, borderRadius: 12, paddingVertical: 9, paddingHorizontal: 2, alignItems: "center", gap: 4 }}>
                  <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 10 }}>{PRAYER_LABELS[id]}</Text>
                  <Text numberOfLines={1} style={{ color: colors.text, fontSize: 11, fontWeight: "700" }}>{formatPrayerTime(prayerTimes[id], store.location?.timeZone)}</Text>
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={{ gap: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 13, marginTop: 6 }}>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("حدّد مدينتك لعرض المواقيت المحسوبة على جهازك.", "Choose your city to see prayer times calculated on your device.")}</Text>
            <SulyButton title={pick("إعداد مواقيت الصلاة", "Set up prayer times")} secondary onPress={() => router.push("/settings")} />
          </View>
        )}
      </SulyCard>

      <NewLibrariesCard />

      <Pressable
        onPress={() => router.push("/(tabs)/prayer")}
        accessibilityRole="button"
        accessibilityLabel={pick(`${ad(completedPrayers)} من ٥ مسجلة، افتح الصلاة`, `${completedPrayers} of 5 logged, open Prayer`)}
        style={{ minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16 }}
      >
        <Text style={{ color: colors.text, fontWeight: "700", fontSize: 15 }}>{pick(`${ad(completedPrayers)} من ٥ مسجلة`, `${completedPrayers} of 5 logged`)}</Text>
        <MaterialCommunityIcons name="chevron-left" size={22} color={colors.gold} />
      </Pressable>

      <Pressable
        onPress={openDailyLesson}
        accessibilityRole="button"
        accessibilityLabel={t("daily.a11y", { title: dailyLesson.title, section: dailyLesson.sectionTitle })}
        style={{ borderRadius: 16, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, padding: 14, gap: 8 }}
      >
        <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name={safeIcon(dailyLesson.icon)} size={22} color={colors.gold} />
            <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "800" }}>{t("daily.title")}</Text>
          </View>
          <Text style={{ color: colors.muted, fontSize: 11 }}>{t("daily.time")}</Text>
        </View>
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: 16, textAlign: startAlign() }}>{dailyLesson.title}</Text>
        <Text numberOfLines={4} style={{ color: colors.muted, fontSize: 13, lineHeight: 21, textAlign: startAlign() }}>{dailyLesson.snippet}</Text>
        <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 11, textAlign: startAlign() }}>{t("daily.from", { section: dailyLesson.sectionTitle })}</Text>
        <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <Text style={{ color: lessonStreak > 0 ? colors.gold : colors.muted, fontSize: 12, fontWeight: "700" }}>
            {lessonDone ? "✓ " + t("daily.done") + " · " : ""}{lessonStreak > 0 ? t("daily.streak", { n: getLang() === "ar" ? ad(lessonStreak) : lessonStreak }) : t("daily.streak.none")}
          </Text>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 2 }}>
            <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "700" }}>{t("daily.open")}</Text>
            <MaterialCommunityIcons name={forwardChevron()} size={20} color={colors.gold} />
          </View>
        </View>
      </Pressable>

      <NameOfTheDayCard dateKey={today} />

      <SectionTitle>{pick("التسجيل السريع للصلوات", "Quick prayer log")}</SectionTitle>
      <SulyCard style={{ padding: 12 }}>
        <View style={{ flexDirection: rowDir(), gap: 6 }}>
          {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
            const done = todayLog[id] === "completed";
            return (
              <Pressable key={id} onPress={() => togglePrayer(id)} accessibilityRole="button" accessibilityLabel={`${PRAYER_LABELS[id]} ${done ? pick("مسجلة", "logged") : pick("غير مسجلة", "not logged")}`} style={{ flex: 1, minHeight: 66, borderRadius: 14, backgroundColor: done ? colors.gold : colors.card, alignItems: "center", justifyContent: "center", gap: 4 }}>
                <MaterialCommunityIcons name={done ? "check-circle" : "circle-outline"} size={18} color={done ? "#17392F" : colors.muted} />
                <Text style={{ color: done ? "#17392F" : colors.text, fontSize: 11, fontWeight: "600" }}>{PRAYER_LABELS[id]}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>{pick("غير المسجلة هنا لا تعني بالضرورة أنك لم تصلِّ؛ عدّل السجل متى احتجت.", "Unlogged here does not necessarily mean you did not pray; edit the log whenever you need.")}</Text>
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><MaterialCommunityIcons name="book-open-page-variant-outline" size={22} color={colors.gold} /><Text style={{ color: colors.text, fontWeight: "700" }}>{pick("الورد اليومي", "Daily wird")}</Text></View>
        <Text style={{ color: colors.text, fontSize: 22, fontWeight: "800", textAlign: startAlign() }}>{ad(quranDone)} / {ad(store.quranPlan.target)} {store.quranPlan.mode === "pages" ? pick("صفحة", "page") : store.quranPlan.mode === "juz" ? pick("جزء", "juz") : store.quranPlan.mode === "minutes" ? pick("دقيقة", "minute") : pick("مقطع", "passage")}</Text>
        <ProgressBar value={quranDone} max={store.quranPlan.target} />
        <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>{pick("متبقي", "Remaining")} {num(Math.max(0, store.quranPlan.target - quranDone))}</Text>
        <SulyButton title={pick("متابعة الورد", "Continue your wird")} secondary onPress={() => router.push("/(tabs)/quran")} />
      </SulyCard>

      <Pressable onPress={() => router.push("/khatma")} accessibilityRole="button" accessibilityLabel={t("home.khatma.title")}>
        <SulyCard style={{ backgroundColor: colors.card }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14 }}>
            <ProgressRing size={64} strokeWidth={7} progress={khatmaInfo ? khatmaInfo.read / QURAN_TOTAL_PAGES : 0} color={colors.gold} trackColor={colors.border}>
              <Text style={{ color: colors.text, fontWeight: "900", fontSize: 13 }}>{khatmaInfo ? `${num(khatmaInfo.percent)}${lang === "ar" ? "٪" : "%"}` : ""}</Text>
            </ProgressRing>
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={{ color: colors.text, fontWeight: "700", fontSize: 15, textAlign: startAlign() }}>{t("home.khatma.title")}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>
                {!khatmaInfo
                  ? t("home.khatma.cta")
                  : khatmaInfo.completed
                    ? t("home.khatma.completed")
                    : khatmaInfo.portion
                      ? t("home.khatma.portion", { from: num(khatmaInfo.portion.fromPage), to: num(khatmaInfo.portion.toPage) })
                      : t("home.khatma.cta")}
              </Text>
            </View>
            <MaterialCommunityIcons name={forwardChevron()} size={22} color={colors.gold} />
          </View>
        </SulyCard>
      </Pressable>

      <SulyCard style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <Pressable onPress={() => updateStore((current) => ({ ...current, tasbeehCounts: { ...current.tasbeehCounts, [today]: (current.tasbeehCounts[today] ?? 0) + 1 } }))} accessibilityRole="button" accessibilityLabel={pick("زيادة عداد التسبيح", "Add to the tasbih counter")} style={{ width: 58, height: 58, borderRadius: 20, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name="plus" size={26} color="#17392F" />
        </Pressable>
        <View style={{ flex: 1, alignItems: "flex-end", gap: 4 }}>
          <Text style={{ color: colors.muted, fontSize: 13 }}>{pick("إجمالي الأذكار اليوم", "Total adhkar today")}</Text>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: 24 }}>{ad(totalDhikr)} {pick("مرة", "times")}</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{pick("عداد التسبيح", "Tasbih counter")}: {ad(tasbeehCount)} {pick("مرة", "times")}</Text>
          <SulyButton title={pick("افتح الأذكار", "Open adhkar")} secondary onPress={() => router.push("/(tabs)/adhkar")} />
        </View>
        <MaterialCommunityIcons name="hand-heart-outline" size={25} color={colors.gold} />
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700", textAlign: startAlign() }}>{pick("خطوة صغيرة اليوم تكفي", "One small step today is enough")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 22 }}>{pick("اختر هدفًا واحدًا يناسب وقتك، وتذكّر أن التطبيق يسجل ما تختار إدخاله فقط.", "Pick one goal that fits your time, and remember the app records only what you choose to enter.")}</Text>
      </SulyCard>
    </AppScreen>
  );
}
