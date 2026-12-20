import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  AppScreen,
  ProgressBar,
  ScreenHeading,
  SectionTitle,
  SulyButton,
  SulyCard,
  SulyInput,
  TinyTag,
  useSulyTheme,
} from "@/components/suly-ui";
import { useAppStore, localDateKey } from "@/lib/app-store";
import { ad } from "@/lib/arabic-digits";
import {
  CUSTOM_GOAL_MAX_TARGET,
  DAILY_ADHKAR_GOALS,
  countFor,
  doneGoalsCount,
  incrementCount,
  isGoalDone,
  makeCustomGoal,
  remainingFor,
  resetCount,
  type DhikrGoal,
} from "@/lib/adhkar/counter";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ADHKAR_REMINDER_MAX_TIMES, ADHKAR_REMINDER_PRESETS } from "@/lib/adhkar/reminders";
import { requestNotificationPermission } from "@/lib/notifications";
import { pick } from "@/lib/i18n/localize";

const CUSTOM_CATEGORY = "adhkar-counter-goal";

function GoalCard({ goal, counts, onTap, onReset, onRemove }: {
  goal: DhikrGoal;
  counts: Record<string, number>;
  onTap: () => void;
  onReset: () => void;
  onRemove?: () => void;
}) {
  const { colors } = useSulyTheme();
  const count = countFor(counts, goal.id);
  const done = isGoalDone(counts, goal);
  const remaining = remainingFor(counts, goal);
  const [confirm, setConfirm] = useState<"reset" | "remove" | null>(null);
  return (
    <SulyCard>
      <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign(), flex: 1 }}>{goal.title}</Text>
        {done ? (
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 4 }}>
            <MaterialCommunityIcons name="check-circle" size={18} color={colors.gold} />
            <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800" }}>{pick("تمّ بحمد الله", "Done, praise be to Allah")}</Text>
          </View>
        ) : null}
      </View>
      <Text style={{ color: colors.text, fontSize: fs(19), lineHeight: fs(34), textAlign: startAlign(), fontFamily: "Amiri" }}>{goal.phrase}</Text>
      <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(22), textAlign: startAlign(), fontFamily: "Amiri" }}>{goal.reference}</Text>
      <ProgressBar value={Math.min(count, goal.target)} max={goal.target} color={colors.gold} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={pick("عدّاد ", "Counter: ") + goal.title}
        onPress={onTap}
        style={({ pressed }) => ({
          backgroundColor: done ? colors.gold : colors.card,
          borderColor: colors.gold,
          borderWidth: 1.5,
          borderRadius: 18,
          paddingVertical: 18,
          alignItems: "center",
          gap: 4,
          opacity: pressed ? 0.75 : 1,
        })}
      >
        <Text style={{ color: done ? colors.background : colors.gold, fontSize: fs(30), fontWeight: "900" }}>
          {ad(count)} / {ad(goal.target)}
        </Text>
        <Text style={{ color: done ? colors.background : colors.muted, fontSize: fs(13), fontFamily: "Amiri" }}>
          {done ? pick("أتممت الهدف، ويمكنك الاستمرار", "Goal complete, you can keep going") : pick("المس هنا بعد كل مرة، تبقّى " + ad(remaining), "Tap here after each time, remaining " + remaining)}
        </Text>
      </Pressable>
      <View style={{ flexDirection: rowDir(), gap: 16 }}>
        <Pressable accessibilityRole="button" onPress={() => { if (confirm !== "reset") { setConfirm("reset"); return; } setConfirm(null); onReset(); }}>
          <Text style={{ color: confirm === "reset" ? colors.gold : colors.muted, fontSize: fs(13), fontWeight: "700" }}>{confirm === "reset" ? pick("اضغط مرة أخرى لتأكيد التصفير", "Tap again to confirm reset") : pick("إعادة من الصفر", "Reset to zero")}</Text>
        </Pressable>
        {onRemove ? (
          <Pressable accessibilityRole="button" onPress={() => { if (confirm !== "remove") { setConfirm("remove"); return; } setConfirm(null); onRemove(); }}>
            <Text style={{ color: confirm === "remove" ? colors.gold : colors.muted, fontSize: fs(13), fontWeight: "700" }}>{confirm === "remove" ? pick("اضغط مرة أخرى لتأكيد الحذف", "Tap again to confirm delete") : pick("حذف الهدف", "Delete goal")}</Text>
          </Pressable>
        ) : null}
      </View>
    </SulyCard>
  );
}

export default function AdhkarCounterScreen() {
  const { colors } = useSulyTheme();
  const { store, updateStore } = useAppStore();
  const { t, lang } = useLanguage();
  const [phrase, setPhrase] = useState("");
  const [target, setTarget] = useState("");
  const [addError, setAddError] = useState(false);
  const [reminderDenied, setReminderDenied] = useState(false);
  const today = localDateKey(new Date(), store.location?.timeZone);
  const reminders = store.adhkarReminders;
  const timeLabel = (time: string) => (lang === "ar" ? ad(time) : time);

  const toggleReminders = async (enabled: boolean) => {
    if (enabled && Platform.OS !== "web") {
      const granted = await requestNotificationPermission().catch(() => false);
      setReminderDenied(!granted);
      if (!granted) return;
    }
    updateStore((s) => ({ ...s, adhkarReminders: { ...s.adhkarReminders, enabled } }));
  };

  const toggleReminderTime = (time: string) => updateStore((s) => {
    const current = s.adhkarReminders.times;
    const next = current.includes(time)
      ? current.filter((x) => x !== time)
      : [...current, time].slice(0, ADHKAR_REMINDER_MAX_TIMES);
    return { ...s, adhkarReminders: { ...s.adhkarReminders, times: next.length ? next : current } };
  });

  const customGoals = useMemo<DhikrGoal[]>(() =>
    store.customDhikr
      .filter((item) => item.category === CUSTOM_CATEGORY)
      .map((item) => ({ id: item.id, title: item.title, phrase: item.body, target: item.target, reference: pick("هدف مخصص أضفته بنفسك", "A custom goal you added yourself"), custom: true })),
  [store.customDhikr]);
  const goals = useMemo(() => [...DAILY_ADHKAR_GOALS, ...customGoals], [customGoals]);
  const counts = store.dhikrCounts[today] ?? {};
  const doneCount = doneGoalsCount(counts, goals);

  const writeCounts = (next: Record<string, number>) =>
    updateStore((current) => ({ ...current, dhikrCounts: { ...current.dhikrCounts, [today]: next } }));

  const addCustom = () => {
    const parsedTarget = Number(target.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))));
    const goal = makeCustomGoal(String(Date.now()), phrase, parsedTarget);
    if (!goal) { setAddError(true); return; }
    setAddError(false);
    updateStore((current) => ({
      ...current,
      customDhikr: [...current.customDhikr, { id: goal.id, title: goal.title, body: goal.phrase, target: goal.target, category: CUSTOM_CATEGORY }],
    }));
    setPhrase("");
    setTarget("");
  };

  return (
    <AppScreen>
      <ScreenHeading
        title={pick("عدّاد الأذكار اليومي", "Daily adhkar counter")}
        subtitle={pick("أهداف يومية من السنة الصحيحة بعدّاد يلمسه إصبعك، ويصفَّر كل يوم من تلقاء نفسه.", "Daily goals from the authentic Sunnah with a counter you tap, reset automatically every day.")}
        showBack
      />
      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri" }}>
          {pick(`أتممت اليوم ${ad(doneCount)} من ${ad(goals.length)} أهداف`, `You completed ${doneCount} of ${goals.length} goals today`)}
        </Text>
        <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(24), textAlign: startAlign(), fontFamily: "Amiri" }}>
          {pick("الأعداد مأخوذة من أحاديث صحيحة مذكورة مراجعها تحت كل ذكر، والزيادة على الهدف مستحبة ولا تُحسب نقصًا.", "The counts come from authentic hadith whose references are listed under each dhikr. Going beyond the goal is recommended and is never counted as a shortfall.")}
        </Text>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t("dhikrReminders.title")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(22), textAlign: startAlign() }}>{t("dhikrReminders.hint")}</Text>
        {Platform.OS !== "web" ? (
        <SulyButton
          title={reminders.enabled ? t("dhikrReminders.off") : t("dhikrReminders.on")}
          secondary={reminders.enabled}
          onPress={() => void toggleReminders(!reminders.enabled)}
        />
        ) : (
          <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(22), textAlign: startAlign() }}>{pick("التذكيرات تعمل في تطبيق أندرويد فقط.", "Reminders work in the Android app only.")}</Text>
        )}
        {reminderDenied ? <Text style={{ color: colors.muted, fontSize: fs(13), textAlign: startAlign() }}>{t("dhikrReminders.denied")}</Text> : null}
        {reminders.enabled && Platform.OS !== "web" ? (
          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.muted, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>
              {t("dhikrReminders.times", { n: lang === "ar" ? ad(ADHKAR_REMINDER_MAX_TIMES) : String(ADHKAR_REMINDER_MAX_TIMES) })}
            </Text>
            <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
              {ADHKAR_REMINDER_PRESETS.map((time) => (
                <TinyTag key={time} title={timeLabel(time)} selected={reminders.times.includes(time)} onPress={() => toggleReminderTime(time)} />
              ))}
            </View>
          </View>
        ) : null}
      </SulyCard>

      <SectionTitle>{pick("أهداف اليوم", "Today's goals")}</SectionTitle>
      {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          counts={counts}
          onTap={() => writeCounts(incrementCount(counts, goal.id))}
          onReset={() => writeCounts(resetCount(counts, goal.id))}
          onRemove={goal.custom ? () => updateStore((current) => ({
            ...current,
            customDhikr: current.customDhikr.filter((item) => item.id !== goal.id),
          })) : undefined}
        />
      ))}

      <SectionTitle>{pick("هدف مخصص", "Custom goal")}</SectionTitle>
      <SulyCard>
        <SulyInput label={pick("نص الذكر", "Dhikr text")} value={phrase} onChangeText={setPhrase} placeholder={pick("مثال: اللهم صلِّ على محمد", "Example: O Allah, send blessings upon Muhammad")} />
        <SulyInput label={pick("الهدف اليومي (من ١ إلى " + ad(CUSTOM_GOAL_MAX_TARGET) + ")", "Daily goal (1 to " + CUSTOM_GOAL_MAX_TARGET + ")")} value={target} onChangeText={setTarget} placeholder={pick("مثال: ١٠٠", "Example: 100")} keyboardType="number-pad" />
        <SulyButton title={pick("أضِف الهدف", "Add goal")} onPress={addCustom} disabled={!phrase.trim() || !target.trim()} />
        {addError ? <Text style={{ color: colors.gold, fontSize: fs(13), textAlign: startAlign() }}>{pick("اكتب نصًا وهدفًا رقمه من ١ إلى " + ad(CUSTOM_GOAL_MAX_TARGET) + ".", "Enter text and a whole-number goal from 1 to " + CUSTOM_GOAL_MAX_TARGET + ".")}</Text> : null}
        <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(22), textAlign: startAlign(), fontFamily: "Amiri" }}>
          {pick("الهدف المخصص نصٌّ تضيفه بنفسك ولم تتم مراجعته كمصدر ديني.", "A custom goal is text you add yourself and it has not been reviewed as a religious source.")}
        </Text>
      </SulyCard>
    </AppScreen>
  );
}
