import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { AppScreen, ScreenHeading, SectionTitle, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ProgressRing } from "@/components/progress-ring";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { ad, arabicCount } from "@/lib/arabic-digits";
import { QURAN_TOTAL_PAGES } from "@/lib/quran/khatma";
import {
  DEFAULT_KHATMA_REMINDER_TIME,
  KHATMA_DAY_CHOICES,
  createKhatmaPlan,
  khatmaSchedule,
  khatmaStatus,
  portionFullyRead,
} from "@/lib/quran/khatma-plan";
import { isValidClock } from "@/lib/memorize/plan";
import { requestNotificationPermission } from "@/lib/notifications";
import { forwardChevron, rowDir, startAlign, useLanguage } from "@/lib/i18n";

export default function KhatmaScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const plan = store.khatmaPlan;
  const num = (n: number) => (lang === "ar" ? ad(n) : String(n));
  const pagesWord = (n: number) =>
    lang === "ar" ? arabicCount(n, { one: "صفحة", two: "صفحتين", few: "صفحات", many: "صفحة" }) : `${n} ${n === 1 ? "page" : "pages"}`;

  const [days, setDays] = useState<number>(KHATMA_DAY_CHOICES[0]);
  const [time, setTime] = useState(DEFAULT_KHATMA_REMINDER_TIME);
  const [notice, setNotice] = useState("");
  const [confirmCancel, setConfirmCancel] = useState(false);

  const status = useMemo(
    () => (plan ? khatmaStatus(plan, today, store.quranReader.pagesReadByDate) : null),
    [plan, today, store.quranReader.pagesReadByDate],
  );
  const schedule = useMemo(() => (plan ? khatmaSchedule(plan.days) : []), [plan]);

  const setPlan = (next: typeof plan) => updateStore((current) => ({ ...current, khatmaPlan: next }));

  const start = async () => {
    setNotice("");
    if (!isValidClock(time)) { setNotice(t("khatma.invalidTime")); return; }
    const granted = await requestNotificationPermission();
    if (!granted) setNotice(t("khatma.reminderDenied"));
    const created = createKhatmaPlan({ days, startDate: today, reminderTime: time });
    if (!created) return;
    setPlan(granted ? created : { ...created, reminderEnabled: false });
    setConfirmCancel(false);
  };

  const toggleReminder = async () => {
    if (!plan) return;
    if (!plan.reminderEnabled) {
      const granted = await requestNotificationPermission();
      setNotice(granted ? "" : t("khatma.reminderDenied"));
      if (!granted) return;
    }
    setPlan({ ...plan, reminderEnabled: !plan.reminderEnabled });
  };

  const openMushafAtPortion = () => {
    if (!status?.portion) return;
    const fromPage = status.portion.fromPage;
    updateStore((current) => ({ ...current, quranReader: { ...current.quranReader, lastPage: fromPage } }));
    router.push("/quran-reader" as Href);
  };

  return (
    <AppScreen>
      <ScreenHeading showBack title={t("khatma.title")} subtitle={t("khatma.subtitle")} />
      <View style={{ gap: 14 }}>
        {notice ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{notice}</Text> : null}

        {!plan || !status ? (
          <SulyCard style={{ gap: 12 }}>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", fontSize: fs(16) }}>{t("khatma.chooseDays")}</Text>
            <View style={{ flexDirection: rowDir(), gap: 8 }}>
              {KHATMA_DAY_CHOICES.map((n) => (
                <TinyTag key={n} title={t("khatma.days", { n: num(n) })} selected={days === n} onPress={() => setDays(n)} />
              ))}
            </View>
            <SulyInput label={t("khatma.reminderTime")} value={time} onChangeText={setTime} placeholder="18:00" />
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("khatma.reminderHint")}</Text>
            <SulyButton title={t("khatma.start")} onPress={() => void start()} />
          </SulyCard>
        ) : (
          <>
            <SulyCard style={{ gap: 12 }}>
              <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14 }}>
                <ProgressRing size={84} strokeWidth={9} progress={status.read / QURAN_TOTAL_PAGES} color={colors.gold} trackColor={colors.border}>
                  <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(16) }}>{num(status.percent)}{lang === "ar" ? "٪" : "%"}</Text>
                </ProgressRing>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>
                    {t("khatma.dayOf", { day: num(Math.min(status.dayIndex, plan.days)), days: num(plan.days) })}
                  </Text>
                  <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
                    {t("khatma.readSoFar", { read: num(status.read), total: num(QURAN_TOTAL_PAGES) })}
                  </Text>
                  {status.completed ? (
                    <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>{t("khatma.completed")}</Text>
                  ) : status.delta > 0 ? (
                    <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(12) }}>{t("khatma.ahead", { n: num(status.delta) })}</Text>
                  ) : status.delta < 0 ? (
                    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
                      {t("khatma.behind", { n: num(-status.delta), pagesPerDay: num(status.pagesPerDayNeeded ?? 0) })}
                    </Text>
                  ) : (
                    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("khatma.onTrack")}</Text>
                  )}
                </View>
              </View>
            </SulyCard>

            {status.completed ? (
              <SulyButton title={t("khatma.restart")} onPress={() => { setPlan(null); setConfirmCancel(false); }} />
            ) : status.portion ? (
              <SulyCard style={{ gap: 10 }}>
                <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "800", fontSize: fs(15) }}>{t("khatma.todayPortion")}</Text>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(18), fontWeight: "800", fontFamily: "Amiri" }}>
                  {t("khatma.fromTo", { from: num(status.portion.fromPage), to: num(status.portion.toPage) })}
                </Text>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
                  {status.portionDoneToday
                    ? t("khatma.portionDone")
                    : t("khatma.portionProgress", { read: num(status.portionReadToday), total: num(status.portion.pages) })}
                </Text>
                <SulyButton title={t("khatma.openMushaf")} secondary={status.portionDoneToday} onPress={openMushafAtPortion} />
              </SulyCard>
            ) : status.overdue ? (
              <SulyCard style={{ gap: 10 }}>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontFamily: "Amiri", fontSize: fs(15), lineHeight: fs(26) }}>
                  {t("khatma.overdue", { n: num(status.remaining) })}
                </Text>
                <SulyButton title={t("khatma.restart")} onPress={() => { setPlan(null); setConfirmCancel(false); }} />
              </SulyCard>
            ) : null}

            {!status.completed ? (
              <SulyCard style={{ gap: 10 }}>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{t("khatma.reminderTime")}</Text>
                <View style={{ flexDirection: rowDir(), alignItems: "flex-end", gap: 8 }}>
                  <View style={{ flex: 1 }}>
                    <SulyInput label="HH:MM" value={plan.reminderTime} onChangeText={(v) => setPlan({ ...plan, reminderTime: v })} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <SulyButton title={plan.reminderEnabled ? t("khatma.reminderOn") : t("khatma.reminderOff")} secondary onPress={() => void toggleReminder()} />
                  </View>
                </View>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("khatma.reminderHint")}</Text>
              </SulyCard>
            ) : null}

            <SectionTitle>{t("khatma.schedule")}</SectionTitle>
            <SulyCard style={{ gap: 6 }}>
              {schedule.map((portion) => {
                const done = portionFullyRead(portion, store.quranReader.pagesReadByDate, plan.startDate);
                const isToday = status.dayIndex === portion.day && !status.overdue;
                return (
                  <View key={portion.day} style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
                    <MaterialCommunityIcons
                      name={done ? "check-circle" : isToday ? "book-open-page-variant" : "circle-outline"}
                      size={16}
                      color={done || isToday ? colors.gold : colors.muted}
                    />
                    <Text style={{ flex: 1, color: done ? colors.muted : colors.text, textAlign: startAlign(), fontSize: fs(13) }}>
                      {t("khatma.dayRow", { day: num(portion.day), from: num(portion.fromPage), to: num(portion.toPage) })}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: fs(11) }}>{pagesWord(portion.pages)}</Text>
                  </View>
                );
              })}
            </SulyCard>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (confirmCancel) { setPlan(null); setConfirmCancel(false); }
                else setConfirmCancel(true);
              }}
            >
              <Text style={{ color: confirmCancel ? "#b3261e" : colors.muted, textAlign: "center", fontSize: fs(13), paddingVertical: 14 }}>
                {confirmCancel ? t("khatma.confirmCancel") : t("khatma.cancel")}
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </AppScreen>
  );
}
