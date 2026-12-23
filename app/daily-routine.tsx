import { fs } from "@/lib/typography";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { formatHijriDate, gregorianToHijri, toArabicDigits } from "@/lib/hijri/umalqura";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ROUTINE_EVIDENCE } from "@/lib/routine/lesson";
import { EN as ROUTINE_EVIDENCE_EN } from "@/lib/content/en/routine-lesson";
import {
  ROUTINE_ITEMS, completeStreakEndingAt, doneCount, doneOn, isDone, lastNDays, toggleItem, type RoutineItemId,
} from "@/lib/routine/plan";
import type { UiKey } from "@/lib/i18n/ui-ar";

// روابط الأدوات الموجودة التي تخدم كل عادة (الفتح اختياري، والتعليم على العادة يدوي).
const ITEM_LINKS: Partial<Record<RoutineItemId, string>> = {
  prayers: "/(tabs)/prayer",
  morningAdhkar: "/(tabs)/adhkar",
  eveningAdhkar: "/(tabs)/adhkar",
  sleepAdhkar: "/(tabs)/adhkar",
  quranWird: "/(tabs)/quran",
  salawat: "/adhkar-counter",
  istighfar: "/adhkar-counter",
};

const WEEKDAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function weekdayOf(dateKey: string): number {
  return new Date(dateKey + "T00:00:00Z").getUTCDay();
}

export default function DailyRoutineScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const routine = store.routine;
  const today = localDateKey();

  const num = (n: number) => (lang === "ar" ? toArabicDigits(n) : String(n));
  const dateLabel = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    const day = (lang === "ar" ? WEEKDAYS_AR : WEEKDAYS_EN)[weekdayOf(key)];
    const h = gregorianToHijri(key);
    return day + " " + num(d) + "/" + num(m) + "/" + num(y) + (h ? " (" + formatHijriDate(h) + ")" : "");
  };

  const total = ROUTINE_ITEMS.length;
  const doneToday = doneCount(routine, today);
  const week = lastNDays(today, 7);
  const streak = completeStreakEndingAt(routine, today);

  const h2 = { color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" } as const;
  const body = { color: colors.text, fontSize: fs(16), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" } as const;
  const muted = { color: colors.muted, fontSize: fs(13), lineHeight: fs(21), textAlign: startAlign() } as const;

  return (
    <AppScreen>
      <ScreenHeading title={t("routine.title")} subtitle={t("routine.subtitle")} showBack />

      <Text style={h2}>{t("routine.lessons")}</Text>
      <Text style={muted}>{t("routine.lessons.hint")}</Text>
      {ROUTINE_EVIDENCE.map((ev) => {
        const en = ROUTINE_EVIDENCE_EN[ev.id];
        return (
          <SulyCard key={ev.id}>
            <Text style={body}>{ev.text}</Text>
            {lang === "en" && en?.text ? <Text style={{ ...muted, fontSize: fs(14) }}>{en.text}</Text> : null}
            <Text style={muted}>{ev.reference}</Text>
            {lang === "en" && en?.reference ? <Text style={muted}>{en.reference}</Text> : null}
          </SulyCard>
        );
      })}

      <SulyCard>
        <Text style={h2}>{t("routine.today")}</Text>
        <Text style={muted}>{dateLabel(today)}</Text>
        <Text style={body}>{t("routine.progress", { done: num(doneToday), total: num(total) })}</Text>
        {doneToday === total ? <Text style={{ ...body, color: colors.gold }}>{t("routine.done.all")}</Text> : null}
        {ROUTINE_ITEMS.map((id) => {
          const done = isDone(routine, today, id);
          const link = ITEM_LINKS[id];
          return (
            <View key={id} style={{ flexDirection: rowDir(), alignItems: "flex-start", gap: 10, paddingVertical: 6 }}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t(("routine.item." + id + ".label") as UiKey)}
                onPress={() => updateStore((s) => ({ ...s, routine: toggleItem(s.routine, today, id) }))}
                style={{ marginTop: 2 }}
              >
                <MaterialCommunityIcons
                  name={done ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
                  size={26}
                  color={done ? colors.gold : colors.muted}
                />
              </Pressable>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ ...body, fontWeight: "800", fontSize: fs(16) }}>{t(("routine.item." + id + ".label") as UiKey)}</Text>
                <Text style={muted}>{t(("routine.item." + id + ".hint") as UiKey)}</Text>
              </View>
              {link ? (
                <Pressable accessibilityRole="button" onPress={() => router.push(link as never)} style={{ marginTop: 4 }}>
                  <Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(14), fontFamily: "Amiri-Bold" }}>{t("routine.openTool")}</Text>
                </Pressable>
              ) : null}
            </View>
          );
        })}
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("routine.week")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
          {week.map((key) => {
            const c = doneCount(routine, key);
            const full = c === total;
            return (
              <View
                key={key}
                style={{
                  alignItems: "center",
                  gap: 2,
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: full ? colors.gold : colors.border,
                  backgroundColor: full ? colors.card : colors.surface,
                }}
              >
                <Text style={{ color: colors.muted, fontSize: fs(12) }}>{dateLabel(key).split(" (")[0].split(" ")[0]}</Text>
                <Text style={{ color: full ? colors.gold : colors.text, fontSize: fs(15), fontWeight: "900" }}>{num(c) + "/" + num(total)}</Text>
              </View>
            );
          })}
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={h2}>{t("routine.streak")}</Text>
        <Text style={body}>{num(streak)}</Text>
        <Text style={muted}>{t("routine.streak.hint")}</Text>
      </SulyCard>
    </AppScreen>
  );
}
