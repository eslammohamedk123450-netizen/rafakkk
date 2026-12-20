import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { AppScreen, ScreenHeading, SulyCard, TinyTag, useSulyTheme, ProgressBar, SulyInput, SulyButton } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { shiftDateKey } from "@/lib/prayer/dates";
import { calculateAchievementSummary } from "@/lib/achievement-metrics";
import { getQuranProgressHistory } from "@/lib/quran/progress";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

const PERIOD_EN: Record<string, string> = { day: "Today", week: "Last 7 days", month: "Last 30 days" };
const periods = [
  { id: "day", label: "اليوم", days: 1 },
  { id: "week", label: "آخر ٧ أيام", days: 7 },
  { id: "month", label: "آخر ٣٠ يومًا", days: 30 },
] as const;

export default function AchievementsScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const [period, setPeriod] = useState<(typeof periods)[number]["id"]>("day");
  const [dhikrGoalDraft, setDhikrGoalDraft] = useState(store.dhikrGoal ? `${store.dhikrGoal}` : "");
  const [tasbeehGoalDraft, setTasbeehGoalDraft] = useState(store.tasbeehGoal ? `${store.tasbeehGoal}` : "");
  const [goalsSaved, setGoalsSaved] = useState(false);
  const range = periods.find((item) => item.id === period) ?? periods[0];
  const days = Array.from({ length: range.days }, (_, index) => shiftDateKey(today, -index));
  const quranHistory = useMemo(() => getQuranProgressHistory(
    store.quranPlan.mode,
    store.quranHistory,
    store.quranHistoryModes,
    store.quranReader.pagesReadByDate,
  ), [store.quranPlan.mode, store.quranHistory, store.quranHistoryModes, store.quranReader.pagesReadByDate]);

  const summary = useMemo(() => calculateAchievementSummary({
    days,
    prayerLogs: store.prayerLogs,
    quranHistory,
    tasbeehCounts: store.tasbeehCounts,
    dhikrCounts: store.dhikrCounts,
    quranTarget: store.quranPlan.target,
    dhikrGoal: store.dhikrGoal,
    tasbeehGoal: store.tasbeehGoal,
  }), [days, store.prayerLogs, quranHistory, store.tasbeehCounts, store.dhikrCounts, store.quranPlan.target, store.dhikrGoal, store.tasbeehGoal]);

  const saveGoals = () => {
    const dhikrGoal = Number.parseInt(dhikrGoalDraft, 10);
    const tasbeehGoal = Number.parseInt(tasbeehGoalDraft, 10);
    updateStore((current) => ({ ...current, dhikrGoal: Number.isFinite(dhikrGoal) && dhikrGoal > 0 ? dhikrGoal : null, tasbeehGoal: Number.isFinite(tasbeehGoal) && tasbeehGoal > 0 ? tasbeehGoal : null }));
    setGoalsSaved(true);
  };

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title={pick("إنجازاتي", "My achievements")} subtitle={pick("نظرة على ما اخترت تسجيله", "A look at what you chose to log")} showBack />
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>{periods.map((item) => <TinyTag key={item.id} title={pick(item.label, PERIOD_EN[item.id])} selected={period === item.id} onPress={() => setPeriod(item.id)} />)}</View>
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick(range.label, PERIOD_EN[range.id])}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 10 }}>
          <View style={{ flex: 1, minWidth: 130, padding: 12, borderRadius: 16, backgroundColor: colors.surface }}><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("صلوات أُكملت حسب السجل", "Prayers completed per the log")}</Text><Text style={{ color: colors.text, fontSize: fs(22), fontWeight: "800", textAlign: startAlign() }}>{summary.prayerComplete}</Text></View>
          <View style={{ flex: 1, minWidth: 130, padding: 12, borderRadius: 16, backgroundColor: colors.surface }}><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("وحدات الورد", "Wird units")}</Text><Text style={{ color: colors.text, fontSize: fs(22), fontWeight: "800", textAlign: startAlign() }}>{summary.quranComplete}</Text></View>
          <View style={{ flex: 1, minWidth: 130, padding: 12, borderRadius: 16, backgroundColor: colors.surface }}><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("التسبيح المسجل", "Tasbih logged")}</Text><Text style={{ color: colors.text, fontSize: fs(22), fontWeight: "800", textAlign: startAlign() }}>{summary.tasbeeh}</Text></View>
          <View style={{ flex: 1, minWidth: 130, padding: 12, borderRadius: 16, backgroundColor: colors.surface }}><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("الأذكار المسجلة", "Adhkar logged")}</Text><Text style={{ color: colors.text, fontSize: fs(22), fontWeight: "800", textAlign: startAlign() }}>{summary.dhikr}</Text></View>
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700", fontSize: fs(18) }}>{pick("نسب الأهداف", "Goal rates")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("نحسب الصلاة من الخانات التي سجلت حالتها فقط، والورد من أيام القراءة المسجلة. ويُحسب الذكر والتسبيح على الأيام التي يوجد لها سجل عند تحديد هدف اختياري. اليوم أو الخانة غير المسجلة لا تُعامل على أنها إخفاق.", "Prayer is counted only from slots whose status you logged, and wird from logged reading days. Dhikr and tasbih are counted on days that have a record when you set an optional goal. An unlogged day or slot is never treated as a failure.")}</Text>
        <View style={{ gap: 7 }}><Text style={{ color: colors.text, textAlign: startAlign() }}>{pick("الصلاة المسجلة", "Prayers logged")} {summary.prayerRate === null ? pick("— لا توجد سجلات", "— no records") : `${ad(summary.prayerRate)}%`}</Text>{summary.prayerRate !== null ? <ProgressBar value={summary.prayerRate} max={100} /> : null}</View>
        <View style={{ gap: 7 }}><Text style={{ color: colors.text, textAlign: startAlign() }}>{pick("الورد القرآني", "Quran wird")} {summary.quranRate === null ? pick("— لا يوجد تقدم مسجل", "— no progress logged") : `${ad(summary.quranRate)}%`}</Text>{summary.quranRate !== null ? <ProgressBar value={summary.quranRate} max={100} color={colors.gold} /> : null}</View>
        <View style={{ gap: 7 }}><Text style={{ color: colors.text, textAlign: startAlign() }}>{pick("الأذكار", "Adhkar")} {summary.dhikrRate === null ? pick("— حدّد هدفًا اختياريًا", "— set an optional goal") : `${ad(summary.dhikrRate)}%`}</Text>{summary.dhikrRate !== null ? <ProgressBar value={summary.dhikrRate} max={100} color={colors.gold} /> : null}</View>
        <View style={{ gap: 7 }}><Text style={{ color: colors.text, textAlign: startAlign() }}>{pick("التسبيح", "Tasbih")} {summary.tasbeehRate === null ? pick("— حدّد هدفًا اختياريًا", "— set an optional goal") : `${ad(summary.tasbeehRate)}%`}</Text>{summary.tasbeehRate !== null ? <ProgressBar value={summary.tasbeehRate} max={100} color={colors.gold} /> : null}</View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign(), fontSize: fs(17) }}>{pick("أهدافك الاختيارية", "Your optional goals")}</Text>
        <SulyInput label={pick("هدف الأذكار اليومي (اتركه فارغًا لإلغائه)", "Daily adhkar goal (leave empty to remove)")} value={dhikrGoalDraft} onChangeText={setDhikrGoalDraft} keyboardType="number-pad" placeholder={pick("مثال: ٣٠", "Example: 30")} />
        <SulyInput label={pick("هدف التسبيح اليومي (اتركه فارغًا لإلغائه)", "Daily tasbih goal (leave empty to remove)")} value={tasbeehGoalDraft} onChangeText={setTasbeehGoalDraft} keyboardType="number-pad" placeholder={pick("مثال: ٣٣", "Example: 33")} />
        <SulyButton title={pick("حفظ الأهداف", "Save goals")} onPress={saveGoals} />
        {goalsSaved ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{pick("حُفظت الأهداف على هذا الجهاز.", "Goals saved on this device.")}</Text> : null}
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><Text style={{ color: colors.gold, fontSize: fs(22), fontWeight: "800" }}>{store.scoreEnabled && summary.score !== null ? `${ad(summary.score)} / ${ad(10)}` : "—"}</Text><Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{pick("مؤشر شخصي اختياري", "Optional personal indicator")}</Text></View>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("هذا متوسط تقريبي لنسب الأهداف المسجلة فقط، وليس تقييمًا دينيًا ولا حكمًا على قبول العبادة.", "This is a rough average of logged goal rates only. It is not a religious assessment or a judgment on whether worship is accepted.")}</Text>
        <SulyButton title={store.scoreEnabled ? pick("إيقاف المؤشر", "Turn off indicator") : pick("تشغيل المؤشر", "Turn on indicator")} secondary onPress={() => updateStore({ scoreEnabled: !store.scoreEnabled })} />
      </SulyCard>
    </AppScreen>
  );
}
