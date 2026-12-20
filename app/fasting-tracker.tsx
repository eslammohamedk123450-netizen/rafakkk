import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { formatHijriDate, gregorianToHijri, toArabicDigits } from "@/lib/hijri/umalqura";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { requestNotificationPermission } from "@/lib/notifications";
import { FAST_LESSON_REFS, lessonSummary } from "@/lib/fasting/lessons";
import {
  FAST_KINDS, REMINDER_TIMES, SHAWWAL_TARGET, addDays, countGregorianYear, countHijriYear, isFasted, shawwalCount,
  suggestionsOn, toggleFast, upcomingFasts, weekdayOf, type FastKind,
} from "@/lib/fasting/plan";

const WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function FastingTrackerScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const fasting = store.fasting;
  const today = localDateKey();
  const hijriToday = gregorianToHijri(today);
  const [denied, setDenied] = useState(false);

  const num = (n: number) => (lang === "ar" ? toArabicDigits(n) : String(n));
  const dateLabel = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    const day = (lang === "ar" ? WEEKDAYS_AR : WEEKDAYS_EN)[weekdayOf(key)];
    const h = gregorianToHijri(key);
    return day + " " + num(d) + "/" + num(m) + "/" + num(y) + (h ? " (" + formatHijriDate(h) + ")" : "");
  };
  const kindLabel = (k: FastKind) => t(("fasting.kind." + k) as "fasting.kind.monThu");
  const kindsText = (kinds: FastKind[]) => kinds.map(kindLabel).join(t("fasting.notif.join"));

  const todayKinds = suggestionsOn(today);
  const upcoming = useMemo(() => upcomingFasts(addDays(today, 1), 60).slice(0, 10), [today]);
  const recent = Array.from({ length: 7 }, (_, i) => addDays(today, -(i + 1)));
  const shawwalYear = hijriToday ? hijriToday.year : null;

  const toggleDay = (key: string) => updateStore((s) => ({ ...s, fasting: toggleFast(s.fasting, key) }));
  const setReminders = async (enabled: boolean) => {
    if (enabled && Platform.OS !== "web") {
      const granted = await requestNotificationPermission().catch(() => false);
      setDenied(!granted);
      if (!granted) return;
    }
    updateStore((s) => ({ ...s, fasting: { ...s.fasting, reminders: { ...s.fasting.reminders, enabled } } }));
  };

  const card = { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 18, padding: 14, gap: 8 } as const;
  const h2 = { color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" } as const;
  const body = { color: colors.text, fontSize: fs(16), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" } as const;

  return (
    <AppScreen>
      <ScreenHeading title={t("fasting.title")} subtitle={t("fasting.subtitle")} showBack />

      <Text style={h2}>{t("fasting.lessons")}</Text>
      {FAST_KINDS.map((kind) => {
        const ref = FAST_LESSON_REFS[kind];
        const summary = lessonSummary(ref);
        return (
          <View key={kind} style={card}>
            <Text style={{ ...h2, fontSize: fs(16) }}>{kindLabel(kind)}</Text>
            {summary ? <Text style={body}>{summary}</Text> : null}
            <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: ref.route, params: { section: ref.section, topic: ref.topic } } as never)}>
              <Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(15), textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t("fasting.readLesson")}</Text>
            </Pressable>
          </View>
        );
      })}
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>{t("fasting.referral")}</Text>

      <SulyCard>
        <Text style={h2}>{t("fasting.today")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign() }}>{dateLabel(today)}</Text>
        <Text style={body}>{todayKinds.length ? t("fasting.today.suggested", { kinds: kindsText(todayKinds) }) : t("fasting.today.none")}</Text>
        <SulyButton title={isFasted(fasting, today) ? t("fasting.unmarkToday") : t("fasting.markToday")} secondary={isFasted(fasting, today)} onPress={() => toggleDay(today)} />
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("fasting.count.title")}</Text>
        {hijriToday ? <Text style={body}>{t("fasting.count.hijri", { year: num(hijriToday.year) }) + ": " + t("fasting.count.unit", { n: num(countHijriYear(fasting, hijriToday.year)) })}</Text> : null}
        <Text style={body}>{t("fasting.count.greg", { year: num(Number(today.slice(0, 4))) }) + ": " + t("fasting.count.unit", { n: num(countGregorianYear(fasting, Number(today.slice(0, 4)))) })}</Text>
        {shawwalYear !== null && shawwalCount(fasting, shawwalYear) > 0 ? (
          <Text style={body}>{t("fasting.count.shawwal", { done: num(shawwalCount(fasting, shawwalYear)), total: num(SHAWWAL_TARGET) })}</Text>
        ) : null}
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("fasting.upcoming")}</Text>
        {upcoming.length === 0 ? <Text style={body}>{t("fasting.upcoming.none")}</Text> : upcoming.map((u) => (
          <View key={u.dateKey} style={{ gap: 2, paddingVertical: 4 }}>
            <Text style={{ color: colors.text, fontSize: fs(15), fontWeight: "800", textAlign: startAlign() }}>{dateLabel(u.dateKey)}</Text>
            <Text style={{ color: colors.gold, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" }}>{kindsText(u.kinds)}</Text>
          </View>
        ))}
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>{t("fasting.note.skip")}</Text>
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("fasting.recent")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
          {recent.map((key) => (
            <TinyTag key={key} title={dateLabel(key).split(" (")[0]} selected={isFasted(fasting, key)} onPress={() => toggleDay(key)} />
          ))}
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("fasting.reminders")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(22), textAlign: startAlign() }}>{t("fasting.reminders.hint")}</Text>
        <SulyButton title={fasting.reminders.enabled ? t("fasting.reminders.off") : t("fasting.reminders.on")} secondary={fasting.reminders.enabled} onPress={() => setReminders(!fasting.reminders.enabled)} />
        {denied ? <Text style={{ color: colors.muted, fontSize: fs(13), textAlign: startAlign() }}>{t("fasting.reminders.denied")}</Text> : null}
        <Text style={{ color: colors.muted, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>{t("fasting.reminders.kinds")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
          {FAST_KINDS.map((kind) => (
            <TinyTag
              key={kind}
              title={kindLabel(kind)}
              selected={fasting.reminders.kinds[kind]}
              onPress={() => updateStore((s) => ({ ...s, fasting: { ...s.fasting, reminders: { ...s.fasting.reminders, kinds: { ...s.fasting.reminders.kinds, [kind]: !s.fasting.reminders.kinds[kind] } } } }))}
            />
          ))}
        </View>
        <Text style={{ color: colors.muted, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>{t("fasting.reminders.time")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
          {REMINDER_TIMES.map((time) => (
            <TinyTag key={time} title={time} selected={fasting.reminders.time === time} onPress={() => updateStore((s) => ({ ...s, fasting: { ...s.fasting, reminders: { ...s.fasting.reminders, time } } }))} />
          ))}
        </View>
      </SulyCard>
    </AppScreen>
  );
}
