import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { Text, View } from "react-native";
import { AppScreen, ProgressBar, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { CHALLENGES } from "@/lib/content/challenges-data";
import { usePackData } from "@/lib/content-packs/loader";
import { EN } from "@/lib/content/en/challenges-data";
import { ad } from "@/lib/arabic-digits";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { CHALLENGE_LENGTHS, bestStreak, canCheck, completedCount, currentStreak, dayIndex, runStatus, startRun, taskIndex, toggleToday, type ChallengeLength, type ChallengeRun } from "@/lib/challenges/logic";
import { loadRuns, saveRuns } from "@/lib/challenges/store";
import { getQuranVerse } from "@/lib/quran";
import { startAlign, useLanguage } from "@/lib/i18n";
import { localize } from "@/lib/i18n/localize";

// تحديات الطاعة: تحدٍّ لكل عمل صالح بمدة ٧ أو ٣٠ يومًا، وعلامة يومية، وسلسلة. منفصل عن قسم أعمال القلوب.
export default function ChallengesScreen() {
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const { store } = useAppStore();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const challengeList = usePackData("challenges", CHALLENGES);
  const challenges = useMemo(() => localize(challengeList, EN as never), [lang, challengeList]);
  const [runs, setRuns] = useState<Record<string, ChallengeRun>>({});
  const [ready, setReady] = useState(false);
  const num = (n: number) => (lang === "en" ? String(n) : ad(n));

  useEffect(() => {
    void loadRuns().then((saved) => { setRuns(saved); setReady(true); });
  }, []);

  const update = (next: Record<string, ChallengeRun>) => {
    setRuns(next);
    void saveRuns(next);
  };

  if (!ready) return <AppScreen><ScreenHeading showBack title={t("challenges.title")} /></AppScreen>;

  return (
    <AppScreen>
      <ScreenHeading showBack title={t("challenges.title")} subtitle={t("challenges.subtitle")} />
      <View style={{ gap: 12 }}>
        {challenges.map((challenge) => {
          const run = runs[challenge.id];
          const finished = run ? runStatus(run, today) === "finished" : false;
          const checkedToday = run?.checked.includes(today) ?? false;
          return (
            <SulyCard key={challenge.id}>
              <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "800", textAlign: startAlign() }}>{challenge.title}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(21), textAlign: startAlign() }}>{challenge.intro}</Text>
              <View style={{ gap: 4, padding: 10, borderRadius: 12, backgroundColor: colors.card }}>
                <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "700", textAlign: startAlign() }}>{t("challenges.evidence")}</Text>
                {challenge.evidence.map((e) => {
                  const text = e.kind === "quran" && e.quran ? getQuranVerse(e.quran.surah, e.quran.ayah)?.text ?? "" : e.text;
                  return (
                    <View key={e.reference}>
                      <Text style={{ color: colors.text, fontSize: fs(17), lineHeight: fs(30), textAlign: startAlign(), fontFamily: "Amiri" }}>{text}</Text>
                      <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{e.reference}</Text>
                    </View>
                  );
                })}
              </View>
              {!run || finished ? (
                <View style={{ gap: 8 }}>
                  {finished && run ? <Text style={{ color: colors.gold, fontWeight: "700", textAlign: startAlign() }}>{t("challenges.finished", { n: num(completedCount(run)), total: num(run.days) })}</Text> : null}
                  {CHALLENGE_LENGTHS.map((days: ChallengeLength) => (
                    <SulyButton key={days} secondary={days === 30} title={t(days === 7 ? "challenges.start7" : "challenges.start30")} onPress={() => update({ ...runs, [challenge.id]: startRun(challenge.id, days, today) })} />
                  ))}
                </View>
              ) : (
                <View style={{ gap: 8 }}>
                  <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{t("challenges.day", { n: num(Math.max(1, dayIndex(run, today))), total: num(run.days) })}</Text>
                  <ProgressBar value={completedCount(run)} max={run.days} />
                  <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("challenges.streak", { n: num(currentStreak(run, today)) })}  ·  {t("challenges.best", { n: num(bestStreak(run)) })}</Text>
                  <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "700", textAlign: startAlign() }}>{t("challenges.todayTask")}</Text>
                  <Text style={{ color: colors.text, fontSize: fs(15), lineHeight: fs(25), textAlign: startAlign() }}>{challenge.tasks[taskIndex(run, today, challenge.tasks.length)]}</Text>
                  {canCheck(run, today) ? (
                    <SulyButton title={t(checkedToday ? "challenges.uncheck" : "challenges.check")} secondary={checkedToday} onPress={() => update({ ...runs, [challenge.id]: toggleToday(run, today) })} />
                  ) : null}
                  <SulyButton secondary title={t("challenges.stop")} onPress={() => { const { [challenge.id]: _gone, ...rest } = runs; update(rest); }} />
                </View>
              )}
            </SulyCard>
          );
        })}
      </View>
    </AppScreen>
  );
}
