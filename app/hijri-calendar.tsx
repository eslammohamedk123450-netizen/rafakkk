import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { FloatingBackButton, ScreenHeading, SulyCard, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import {
  formatHijriDate,
  getHijriMonth,
  gregorianToHijri,
  hijriToGregorian,
  toArabicDigits,
  UMM_AL_QURA_MONTHS,
} from "@/lib/hijri/umalqura";
import { getLang, rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

const WEEK_DAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
const WEEK_DAYS_EN = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const DAY_MS = 86_400_000;

type Occasion = {
  day: number;
  endDay?: number;
  title: string;
};

function getMonthOccasions(month: number, daysInMonth: number): Occasion[] {
  switch (month) {
    case 1:
      return [
        { day: 1, title: pick("رأس السنة الهجرية", "Islamic New Year") },
        { day: 10, title: pick("عاشوراء", "Ashura") },
      ];
    case 3:
      return [{ day: 12, title: pick("المولد النبوي", "The Prophet's birthday") }];
    case 7:
      return [{ day: 27, title: pick("الإسراء والمعراج", "Isra and Miraj") }];
    case 9:
      return [
        { day: 1, title: pick("أول رمضان", "First of Ramadan") },
        { day: 21, endDay: daysInMonth, title: pick("ليلة القدر في العشر الأواخر", "Laylat al-Qadr in the last ten nights") },
      ];
    case 10:
      return [{ day: 1, title: pick("عيد الفطر", "Eid al-Fitr") }];
    case 12:
      return [
        { day: 9, title: pick("يوم عرفة", "Day of Arafah") },
        { day: 10, title: pick("عيد الأضحى", "Eid al-Adha") },
      ];
    default:
      return [];
  }
}

function gregorianShortDate(dateKey: string): string {
  const [, month, day] = dateKey.split("-");
  return toArabicDigits(day + "/" + month);
}

export default function HijriCalendarScreen() {
  const { store } = useAppStore();
  const floating = useFloatingBack();
  const { colors } = useSulyTheme();
  const [now, setNow] = useState(() => new Date());
  const [selectedMonth, setSelectedMonth] = useState<{ year: number; month: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const todayKey = localDateKey(now, store.location?.timeZone);
  const todayHijri = gregorianToHijri(todayKey);
  const visibleMonth = selectedMonth ?? (
    todayHijri ? { year: todayHijri.year, month: todayHijri.month } : null
  );
  const month = visibleMonth ? getHijriMonth(visibleMonth.year, visibleMonth.month) : null;
  const monthIndex = visibleMonth
    ? UMM_AL_QURA_MONTHS.findIndex((entry) => entry.year === visibleMonth.year && entry.month === visibleMonth.month)
    : -1;
  const canGoPrevious = monthIndex > 0;
  const canGoNext = monthIndex >= 0 && monthIndex < UMM_AL_QURA_MONTHS.length - 1;
  const occasions = month ? getMonthOccasions(month.month, month.days) : [];

  const calendarWeeks = useMemo(() => {
    if (!month) return [];
    const weekday = new Date(month.startEpochDay * DAY_MS).getUTCDay();
    const firstColumn = (weekday + 1) % 7;
    const cells: (number | null)[] = [
      ...Array.from({ length: firstColumn }, () => null),
      ...Array.from({ length: month.days }, (_, index) => index + 1),
    ];
    return Array.from({ length: Math.ceil(cells.length / 7) }, (_, index) =>
      cells.slice(index * 7, index * 7 + 7),
    );
  }, [month]);

  const moveMonth = (offset: number) => {
    const next = UMM_AL_QURA_MONTHS[monthIndex + offset];
    if (next) setSelectedMonth({ year: next.year, month: next.month });
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView onScroll={floating.onScroll} scrollEventThrottle={16} contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 20, gap: 14 }}>
        <ScreenHeading title={pick("التقويم الهجري", "Hijri calendar")} subtitle={pick("تقويم أم القرى", "Umm al-Qura calendar")} showBack />

        {month ? (
          <>
            <SulyCard style={{ backgroundColor: colors.card, gap: 12 }}>
              <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
                <Pressable
                  onPress={() => moveMonth(-1)}
                  disabled={!canGoPrevious}
                  accessibilityRole="button"
                  accessibilityLabel={pick("الشهر السابق", "Previous month")}
                  style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", opacity: canGoPrevious ? 1 : 0.35 }}
                >
                  <MaterialCommunityIcons name={getLang() === "en" ? "chevron-left" : "chevron-right"} size={25} color={colors.text} />
                </Pressable>
                <View style={{ flex: 1, alignItems: "center" }}>
                  <Text style={{ color: colors.text, fontSize: 23, fontWeight: "900", textAlign: "center" }}>
                    {month.monthName} {toArabicDigits(month.year)} {pick("هـ", "AH")}
                  </Text>
                  <Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>
                    {toArabicDigits(month.days)} {pick("يومًا", "days")}
                  </Text>
                </View>
                <Pressable
                  onPress={() => moveMonth(1)}
                  disabled={!canGoNext}
                  accessibilityRole="button"
                  accessibilityLabel={pick("الشهر التالي", "Next month")}
                  style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", opacity: canGoNext ? 1 : 0.35 }}
                >
                  <MaterialCommunityIcons name={getLang() === "en" ? "chevron-right" : "chevron-left"} size={25} color={colors.text} />
                </Pressable>
              </View>
              <Pressable
                onPress={() => setSelectedMonth(null)}
                accessibilityRole="button"
                style={{ alignSelf: "center", borderRadius: 14, borderWidth: 1, borderColor: colors.gold, paddingHorizontal: 20, paddingVertical: 8 }}
              >
                <Text style={{ color: colors.gold, fontWeight: "800" }}>{pick("اليوم", "Today")}</Text>
              </Pressable>
            </SulyCard>

            <SulyCard style={{ padding: 10, gap: 8 }}>
              <View style={{ flexDirection: rowDir(), gap: 4 }}>
                {WEEK_DAYS.map((day, dayIndex) => (
                  <View key={day} style={{ flex: 1, minWidth: 0, alignItems: "center", paddingVertical: 6 }}>
                    <Text style={{ color: colors.muted, fontSize: 10, fontWeight: "800" }}>{pick(day, WEEK_DAYS_EN[dayIndex])}</Text>
                  </View>
                ))}
              </View>

              {calendarWeeks.map((week, weekIndex) => (
                <View key={"week-" + weekIndex} style={{ flexDirection: rowDir(), gap: 4 }}>
                  {week.map((day, columnIndex) => {
                    if (day === null) {
                      return <View key={"empty-" + weekIndex + "-" + columnIndex} style={{ flex: 1, minWidth: 0, minHeight: 76 }} />;
                    }

                    const gregorianDate = hijriToGregorian(month.year, month.month, day);
                    const isToday = gregorianDate === todayKey;
                    const marked = occasions.some((item) => day >= item.day && day <= (item.endDay ?? item.day));

                    return (
                      <View
                        key={day}
                        style={{
                          flex: 1,
                          minWidth: 0,
                          minHeight: 76,
                          paddingVertical: 6,
                          paddingHorizontal: 1,
                          borderRadius: 11,
                          borderWidth: 1,
                          borderColor: isToday ? colors.gold : marked ? colors.gold + "88" : colors.border,
                          backgroundColor: isToday ? colors.gold : marked ? colors.card : colors.surface,
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 3,
                        }}
                      >
                        <Text style={{ color: isToday ? "#17392F" : colors.text, fontSize: 15, fontWeight: "900" }}>
                          {toArabicDigits(day)}
                        </Text>
                        <Text style={{ color: isToday ? "#17392F" : colors.muted, fontSize: 8 }}>
                          {gregorianDate ? gregorianShortDate(gregorianDate) : ""}
                        </Text>
                        {marked ? (
                          <View style={{ width: 5, height: 5, borderRadius: 4, backgroundColor: isToday ? "#17392F" : colors.gold }} />
                        ) : null}
                      </View>
                    );
                  })}
                </View>
              ))}
            </SulyCard>

            {occasions.length > 0 ? (
              <SulyCard style={{ gap: 0 }}>
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: startAlign(), marginBottom: 8 }}>
                  {pick("مناسبات الشهر", "Occasions this month")}
                </Text>
                {occasions.map((occasion, index) => (
                  <View
                    key={occasion.title}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderTopWidth: index === 0 ? 0 : 1,
                      borderTopColor: colors.border,
                      paddingVertical: 11,
                    }}
                  >
                    <View style={{ alignItems: "flex-start", gap: 3 }}>
                      <Text style={{ color: colors.text, fontSize: 13, fontWeight: "700" }}>
                        {occasion.title}
                      </Text>
                      <Text style={{ color: colors.gold, fontSize: 11, fontWeight: "700" }}>{pick("تقريبي", "Approximate")}</Text>
                    </View>
                    <Text style={{ color: colors.muted, fontSize: 13 }}>
                      {occasion.endDay
                        ? pick("من ", "From ") + toArabicDigits(occasion.day) + pick(" إلى ", " to ") + toArabicDigits(occasion.endDay)
                        : toArabicDigits(occasion.day)}
                    </Text>
                  </View>
                ))}
              </SulyCard>
            ) : null}
          </>
        ) : (
          <SulyCard style={{ alignItems: "center", paddingVertical: 28 }}>
            <MaterialCommunityIcons name="calendar-alert-outline" size={38} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: 17, fontWeight: "800", textAlign: "center", marginTop: 10 }}>
              {pick("التاريخ خارج النطاق المدعوم", "Date outside the supported range")}
            </Text>
          </SulyCard>
        )}

        {todayHijri ? (
          <Text style={{ color: colors.muted, textAlign: "center", fontSize: 12 }}>
            {pick("تاريخ اليوم", "Today's date")}: {formatHijriDate(todayHijri)}
          </Text>
        ) : null}
      </ScrollView>
      <FloatingBackButton visible={floating.visible} />

      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background }}>
        <Text style={{ color: colors.muted, fontSize: 11, textAlign: "center", lineHeight: 18 }}>
          {pick("الحساب على تقويم أم القرى، وقد يختلف يومًا عن الرؤية في بلدك", "Calculated on the Umm al-Qura calendar; it may differ by a day from moon sighting in your country")}
        </Text>
      </View>
    </SafeAreaView>
  );
}
