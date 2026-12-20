import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { AppState, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LiveClock } from "@/components/live-clock";
import { AppScreen, SectionTitle, SulyButton, SulyCard, SulyThemeProvider, ProgressBar } from "@/components/suly-ui";
import { NIGHT, NIGHT_PALETTE, NightSky } from "@/components/night-theme";
import { ProgressRing } from "@/components/progress-ring";
import { localDateKey, useAppStore, type PrayerId } from "@/lib/app-store";
import { NewLibrariesCard } from "@/components/new-libraries-card";
import { WeatherStrip } from "@/components/weather-strip";
import { calculatePrayerTimes, formatPrayerCountdown, formatPrayerTime, getNextPrayer, PRAYER_LABELS } from "@/lib/prayer/calculations";
import { dateFromKey, shiftDateKey } from "@/lib/prayer/dates";
import { calculateQuranDayProgress } from "@/lib/quran/progress";
import { formatHijriDate, gregorianToHijri } from "@/lib/hijri/umalqura";
import { ad } from "@/lib/arabic-digits";
import { usePacksTick } from "@/lib/content-packs/loader";
import { currentDailyStreak, dailyLessonDone, getDailyLesson, markDailyLessonRead } from "@/lib/daily-lesson";
import { forwardChevron, getLang, rowDir, startAlign, startItems, useLanguage } from "@/lib/i18n";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { NameOfTheDayCard } from "@/components/name-of-the-day-card";
import { pick } from "@/lib/i18n/localize";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export default function HomeScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const colors = NIGHT;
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

  const orderedPrayers = prayerTimes ? (Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => ({ id, time: prayerTimes[id] })) : [];
  const previousPrayerMs = orderedPrayers.filter((item) => item.time.getTime() <= now.getTime()).map((item) => item.time.getTime()).pop();
  const nextPrayerMs = nextPrayer ? nextPrayer.time.getTime() : null;
  const countdownProgress =
    previousPrayerMs && nextPrayerMs ? Math.min(1, Math.max(0, (now.getTime() - previousPrayerMs) / Math.max(1, nextPrayerMs - previousPrayerMs))) : 0;

  return (
    <SulyThemeProvider palette={NIGHT_PALETTE}>
      <AppScreen>
        {/* هيدر المسجد: سماء ليلية ونجوم وهلال وظل مسجد */}
        <View style={{ marginHorizontal: -18, marginTop: -8, height: 208, overflow: "hidden", borderBottomLeftRadius: 26, borderBottomRightRadius: 26 }}>
          <NightSky height={208} />
          <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "flex-start", gap: 10, paddingHorizontal: 18, paddingTop: 12 }}>
            <View style={{ flex: 1, minWidth: 0, alignItems: startItems() }}>
              <Text style={{ color: NIGHT.text, fontSize: fs(23), fontWeight: "800", fontFamily: "Amiri-Bold", textAlign: startAlign() }}>{pick("يوم جديد، فرصة جديدة", "A new day, a new chance")}</Text>
              <Text style={{ color: NIGHT.muted, fontSize: fs(12), marginTop: 3, textAlign: startAlign() }}>{pageTitle}</Text>
              <Text style={{ color: NIGHT.gold, fontSize: fs(12), fontWeight: "700", marginTop: 3, textAlign: startAlign() }}>{hijriTodayLabel}</Text>
            </View>
            <Pressable
              onPress={() => router.push("/settings")}
              accessibilityRole="button"
              accessibilityLabel={pick("الإعدادات", "Settings")}
              style={{ width: 42, height: 42, borderRadius: 15, backgroundColor: "rgba(232,200,122,0.10)", borderWidth: 1, borderColor: "rgba(232,200,122,0.28)", alignItems: "center", justifyContent: "center" }}
            >
              <MaterialCommunityIcons name="cog-outline" size={22} color={NIGHT.gold} />
            </Pressable>
          </View>
        </View>

        <SulyCard style={{ backgroundColor: colors.card, borderColor: colors.border, paddingVertical: 16 }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: NIGHT.goldSoft, fontSize: fs(15), fontWeight: "700", fontFamily: "Amiri-Bold", textAlign: startAlign() }}>{pick("رفيقك نحو الالتزام", "Your companion on the path of commitment")}</Text>
            <MaterialCommunityIcons name="weather-night" size={20} color={colors.gold} />
          </View>
          <LiveClock timeZone={store.location?.timeZone} placeName={store.location?.name} />
          {prayerTimes ? (
            <>
              <View style={{ borderRadius: 20, borderWidth: 1, borderColor: "rgba(232,200,122,0.28)", backgroundColor: "rgba(232,200,122,0.06)", paddingVertical: 14, paddingHorizontal: 14, gap: 12 }}>
                <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={{ color: colors.muted, fontSize: fs(12) }}>{pick("الصلاة القادمة", "Next prayer")}</Text>
                  <Text style={{ color: colors.muted, fontSize: fs(11) }}>{store.location?.name}</Text>
                </View>
                <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14 }}>
                  <View style={{ flex: 1, minWidth: 0, alignItems: startItems(), gap: 1 }}>
                    <MaterialCommunityIcons name={nextPrayerIcon} size={22} color={colors.gold} />
                    <Text style={{ color: colors.gold, fontSize: fs(25), fontWeight: "900", fontFamily: "Amiri-Bold", textAlign: startAlign() }}>{nextPrayerLabel}</Text>
                    <Text style={{ color: colors.text, fontSize: fs(29), fontWeight: "900", fontVariant: ["tabular-nums"], textAlign: startAlign() }}>{nextPrayer ? formatPrayerTime(nextPrayer.time, store.location?.timeZone) : "--:--"}</Text>
                    {remainingTimeLabel ? null : <Text style={{ color: colors.muted, fontSize: fs(11) }}>{pick("جارٍ تحديث الصلاة القادمة", "Updating the next prayer")}</Text>}
                  </View>
                  <ProgressRing size={88} strokeWidth={5} progress={countdownProgress} color={NIGHT.gold} trackColor={NIGHT.ringTrack}>
                    <View style={{ alignItems: "center", gap: 1 }}>
                      <Text style={{ color: NIGHT.goldSoft, fontSize: fs(12), fontWeight: "800", fontVariant: ["tabular-nums"] }}>{remainingTimeLabel ?? "--:--:--"}</Text>
                      <Text style={{ color: colors.muted, fontSize: fs(9) }}>{pick("متبقي", "Remaining")}</Text>
                    </View>
                  </ProgressRing>
                </View>
                <View style={{ height: 1, backgroundColor: NIGHT.divider }} />
                <View style={{ flexDirection: rowDir(), gap: 5 }}>
                  {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
                    const active = nextPrayer?.id === id;
                    return (
                      <View
                        key={id}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          borderRadius: 12,
                          paddingVertical: 8,
                          paddingHorizontal: 2,
                          alignItems: "center",
                          gap: 3,
                          backgroundColor: active ? "rgba(232,200,122,0.14)" : "transparent",
                          borderWidth: active ? 1 : 0,
                          borderColor: "rgba(232,200,122,0.35)",
                        }}
                      >
                        <Text numberOfLines={1} style={{ color: active ? NIGHT.goldSoft : colors.muted, fontSize: fs(10) }}>{PRAYER_LABELS[id]}</Text>
                        <Text numberOfLines={1} style={{ color: active ? colors.gold : colors.text, fontSize: fs(11), fontWeight: "700" }}>{formatPrayerTime(prayerTimes[id], store.location?.timeZone)}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            </>
          ) : (
            <View style={{ gap: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 13, marginTop: 6 }}>
              <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("حدّد مدينتك لعرض المواقيت المحسوبة على جهازك.", "Choose your city to see prayer times calculated on your device.")}</Text>
              <SulyButton title={pick("إعداد مواقيت الصلاة", "Set up prayer times")} secondary onPress={() => router.push("/settings")} />
            </View>
          )}
        </SulyCard>

        {/* الطقس: في منتصف الشاشة تحت كارت الصلاة مباشرة (Open-Meteo مجاني بدون مفتاح) */}
        {store.location ? (
          <WeatherStrip
            latitude={store.location.latitude}
            longitude={store.location.longitude}
            timeZone={store.location.timeZone}
            placeName={store.location.name}
          />
        ) : null}

        <Pressable
          onPress={() => router.push("/(tabs)/prayer")}
          accessibilityRole="button"
          accessibilityLabel={pick(`${ad(completedPrayers)} من ٥ مسجلة، افتح الصلاة`, `${completedPrayers} of 5 logged, open Prayer`)}
          style={{ minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16 }}
        >
          <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(15) }}>{pick(`${ad(completedPrayers)} من ٥ مسجلة`, `${completedPrayers} of 5 logged`)}</Text>
          <MaterialCommunityIcons name="chevron-left" size={22} color={colors.gold} />
        </Pressable>

        <Pressable
          onPress={openDailyLesson}
          accessibilityRole="button"
          accessibilityLabel={t("daily.a11y", { title: dailyLesson.title, section: dailyLesson.sectionTitle })}
          style={{ borderRadius: 20, borderWidth: 1, borderColor: "rgba(232,200,122,0.35)", backgroundColor: colors.card, padding: 15, gap: 8 }}
        >
          <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
              <MaterialCommunityIcons name={safeIcon(dailyLesson.icon)} size={22} color={colors.gold} />
              <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "800" }}>{t("daily.title")}</Text>
            </View>
            <Text style={{ color: colors.muted, fontSize: fs(11) }}>{t("daily.time")}</Text>
          </View>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(17), textAlign: startAlign() }}>{dailyLesson.title}</Text>
          <Text numberOfLines={4} style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(21), textAlign: startAlign() }}>{dailyLesson.snippet}</Text>
          <Text numberOfLines={1} style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{t("daily.from", { section: dailyLesson.sectionTitle })}</Text>
          <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <Text style={{ color: lessonStreak > 0 ? colors.gold : colors.muted, fontSize: fs(12), fontWeight: "700" }}>
              {lessonDone ? "✓ " + t("daily.done") + " · " : ""}{lessonStreak > 0 ? t("daily.streak", { n: getLang() === "ar" ? ad(lessonStreak) : lessonStreak }) : t("daily.streak.none")}
            </Text>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 2 }}>
              <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "700" }}>{t("daily.open")}</Text>
              <MaterialCommunityIcons name={forwardChevron()} size={20} color={colors.gold} />
            </View>
          </View>
        </Pressable>

        <NameOfTheDayCard dateKey={today} />

        <SectionTitle>{pick("التسجيل السريع للصلوات", "Quick prayer log")}</SectionTitle>
        <SulyCard style={{ padding: 12, backgroundColor: colors.card }}>
          <View style={{ flexDirection: rowDir(), gap: 6 }}>
            {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
              const done = todayLog[id] === "completed";
              return (
                <Pressable key={id} onPress={() => togglePrayer(id)} accessibilityRole="button" accessibilityLabel={`${PRAYER_LABELS[id]} ${done ? pick("مسجلة", "logged") : pick("غير مسجلة", "not logged")}`} style={{ flex: 1, minHeight: 66, borderRadius: 14, backgroundColor: done ? colors.gold : "rgba(232,200,122,0.06)", borderWidth: done ? 0 : 1, borderColor: colors.border, alignItems: "center", justifyContent: "center", gap: 4 }}>
                  <MaterialCommunityIcons name={done ? "check-circle" : "circle-outline"} size={18} color={done ? NIGHT.onGold : colors.muted} />
                  <Text style={{ color: done ? NIGHT.onGold : colors.text, fontSize: fs(11), fontWeight: "600" }}>{PRAYER_LABELS[id]}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("غير المسجلة هنا لا تعني بالضرورة أنك لم تصلِّ؛ عدّل السجل متى احتجت.", "Unlogged here does not necessarily mean you did not pray; edit the log whenever you need.")}</Text>
        </SulyCard>

        <SulyCard style={{ backgroundColor: colors.card }}>
          <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}><MaterialCommunityIcons name="book-open-page-variant-outline" size={22} color={colors.gold} /><Text style={{ color: colors.text, fontWeight: "700" }}>{pick("الورد اليومي", "Daily wird")}</Text></View>
          <Text style={{ color: colors.text, fontSize: fs(22), fontWeight: "800", textAlign: startAlign() }}>{ad(quranDone)} / {ad(store.quranPlan.target)} {store.quranPlan.mode === "pages" ? pick("صفحة", "page") : store.quranPlan.mode === "juz" ? pick("جزء", "juz") : store.quranPlan.mode === "minutes" ? pick("دقيقة", "minute") : pick("مقطع", "passage")}</Text>
          <ProgressBar value={quranDone} max={store.quranPlan.target} color={NIGHT.gold} />
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("متبقي", "Remaining")} {num(Math.max(0, store.quranPlan.target - quranDone))}</Text>
          <SulyButton title={pick("متابعة الورد", "Continue your wird")} secondary onPress={() => router.push("/(tabs)/quran")} />
        </SulyCard>

        <Pressable onPress={() => router.push("/khatma")} accessibilityRole="button" accessibilityLabel={t("home.khatma.title")}>
          <SulyCard style={{ backgroundColor: colors.card }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14 }}>
              <ProgressRing size={64} strokeWidth={7} progress={khatmaInfo ? khatmaInfo.read / QURAN_TOTAL_PAGES : 0} color={colors.gold} trackColor={NIGHT.ringTrack}>
                <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(13) }}>{khatmaInfo ? `${num(khatmaInfo.percent)}${lang === "ar" ? "٪" : "%"}` : ""}</Text>
              </ProgressRing>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(15), textAlign: startAlign() }}>{t("home.khatma.title")}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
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

        <SulyCard style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 12, backgroundColor: colors.card }}>
          <Pressable onPress={() => updateStore((current) => ({ ...current, tasbeehCounts: { ...current.tasbeehCounts, [today]: (current.tasbeehCounts[today] ?? 0) + 1 } }))} accessibilityRole="button" accessibilityLabel={pick("زيادة عداد التسبيح", "Add to the tasbih counter")} style={{ width: 58, height: 58, borderRadius: 20, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name="plus" size={26} color={NIGHT.onGold} />
          </Pressable>
          <View style={{ flex: 1, alignItems: "flex-end", gap: 4 }}>
            <Text style={{ color: colors.muted, fontSize: fs(13) }}>{pick("إجمالي الأذكار اليوم", "Total adhkar today")}</Text>
            <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(24) }}>{ad(totalDhikr)} {pick("مرة", "times")}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(12) }}>{pick("عداد التسبيح", "Tasbih counter")}: {ad(tasbeehCount)} {pick("مرة", "times")}</Text>
            <SulyButton title={pick("افتح الأذكار", "Open adhkar")} secondary onPress={() => router.push("/(tabs)/adhkar")} />
          </View>
          <MaterialCommunityIcons name="hand-heart-outline" size={25} color={colors.gold} />
        </SulyCard>

        <SulyCard style={{ backgroundColor: colors.card }}>
          <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "700", textAlign: startAlign() }}>{pick("خطوة صغيرة اليوم تكفي", "One small step today is enough")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(22) }}>{pick("اختر هدفًا واحدًا يناسب وقتك، وتذكّر أن التطبيق يسجل ما تختار إدخاله فقط.", "Pick one goal that fits your time, and remember the app records only what you choose to enter.")}</Text>
        </SulyCard>

        {/* كارت شرطي يظهر فقط عند وصول محتوى جديد، فمكانه آخر الشاشة */}
        <NewLibrariesCard />
      </AppScreen>
    </SulyThemeProvider>
  );
}

