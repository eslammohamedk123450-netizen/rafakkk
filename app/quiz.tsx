import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ad } from "@/lib/arabic-digits";
import { usePackData } from "@/lib/content-packs/loader";
import { MAX_PLAYERS, POINTS_PER_CORRECT, buildSession, levelFor, playerForQuestion, scoreAnswer, winners, type QuizFilter } from "@/lib/quiz/logic";
import { loadTotalPoints, saveTotalPoints } from "@/lib/quiz/store";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import type { UiKey } from "@/lib/i18n/ui-ar";

const COUNT = 10;
const CHIPS: { id: QuizFilter; key: UiKey; icon: IconChip["icon"] }[] = [
  { id: "all", key: "quiz.cat.all", icon: "view-grid-outline" },
  { id: "quran", key: "quiz.cat.quran", icon: "book-open-page-variant-outline" },
  { id: "seerah", key: "quiz.cat.seerah", icon: "mosque" },
  { id: "fiqh", key: "quiz.cat.fiqh", icon: "scale-balance" },
];

// اختبار العائلة: لاعب واحد أو حتى أربعة يتناوبون على الجهاز، ونقاط تتجمع في مستويات.
export default function QuizScreen() {
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "en" ? String(n) : ad(n));
  const [filter, setFilter] = useState<QuizFilter>("all");
  const [players, setPlayers] = useState(1);
  const [seed, setSeed] = useState(1);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [scores, setScores] = useState<number[]>([0]);
  const [total, setTotal] = useState(0);

  useEffect(() => { void loadTotalPoints().then(setTotal); }, []);
  const quizPack = usePackData("quiz", null as unknown);
  const session = useMemo(() => buildSession(filter, COUNT, seed), [filter, seed, quizPack]);
  const done = started && index >= session.length;
  const level = levelFor(total);
  const playerName = (i: number) => t("quiz.player", { n: num(i + 1) });

  const begin = () => { setSeed((s) => s + 1); setIndex(0); setChosen(null); setScores(Array(players).fill(0)); setStarted(true); };
  const answer = (i: number) => {
    const item = session[index];
    const correct = i === item.correctIndex;
    setChosen(i);
    setScores((s) => scoreAnswer(s, playerForQuestion(index, players), correct));
    if (correct) { const next = total + POINTS_PER_CORRECT; setTotal(next); void saveTotalPoints(next); }
  };

  const header = (
    <SulyCard>
      <Text style={{ color: colors.gold, fontWeight: "800", textAlign: startAlign() }}>{t("quiz.level", { l: t(`quiz.level.${level.index}` as UiKey) })}</Text>
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
        {t("quiz.totalPoints", { n: num(total) })}{level.next ? "  ·  " + t("quiz.toNext", { n: num(level.next - total) }) : ""}
      </Text>
    </SulyCard>
  );

  return (
    <AppScreen>
      <ScreenHeading showBack title={t("quiz.title")} subtitle={t("quiz.subtitle")} />
      <View style={{ gap: 12 }}>
        {header}
        {!started ? (
          <>
            <IconChipGrid items={CHIPS.map((c) => ({ id: c.id, label: t(c.key), icon: c.icon }))} selected={filter} onSelect={(id) => setFilter(id as QuizFilter)} />
            <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("quiz.players")}</Text>
            <View style={{ flexDirection: rowDir(), gap: 8 }}>
              {Array.from({ length: MAX_PLAYERS }, (_, i) => i + 1).map((n) => (
                <TinyTag key={n} title={num(n)} selected={players === n} onPress={() => setPlayers(n)} />
              ))}
            </View>
            <SulyButton title={t("quiz.start")} onPress={begin} />
          </>
        ) : done ? (
          <SulyCard>
            {scores.map((s, i) => (
              <Text key={i} style={{ color: colors.text, fontSize: fs(16), textAlign: startAlign() }}>{t("quiz.score", { name: playerName(i), n: num(s) })}</Text>
            ))}
            {players > 1 ? (
              <Text style={{ color: colors.gold, fontWeight: "800", textAlign: startAlign() }}>
                {winners(scores).length > 1 ? t("quiz.tie") : t("quiz.winner", { name: playerName(winners(scores)[0]) })}
              </Text>
            ) : null}
            <SulyButton title={t("quiz.again")} onPress={() => setStarted(false)} />
          </SulyCard>
        ) : (
          <SulyCard>
            <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>
              {t("quiz.question", { n: num(index + 1), total: num(session.length) })}{players > 1 ? "  ·  " + t("quiz.turn", { name: playerName(playerForQuestion(index, players)) }) : ""}
            </Text>
            <Text style={{ color: colors.text, fontSize: fs(18), lineHeight: fs(32), textAlign: startAlign(), fontFamily: "Amiri", marginTop: 6 }}>{session[index].question.question}</Text>
            <View style={{ gap: 8, marginTop: 10 }}>
              {session[index].options.map((option, i) => {
                const right = chosen !== null && i === session[index].correctIndex;
                const wrong = chosen === i && i !== session[index].correctIndex;
                return (
                  <Pressable key={option} accessibilityRole="button" disabled={chosen !== null} onPress={() => answer(i)}
                    style={{ borderWidth: 1, borderRadius: 14, padding: 12, borderColor: right ? colors.gold : wrong ? "#b3261e" : colors.border, backgroundColor: right ? colors.card : "transparent" }}>
                    <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(15) }}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>
            {chosen !== null ? (
              <View style={{ marginTop: 10, gap: 6 }}>
                <Text style={{ color: colors.gold, fontWeight: "700", textAlign: startAlign() }}>
                  {chosen === session[index].correctIndex ? t("quiz.correct") : t("quiz.wrong", { a: session[index].question.answer })}
                </Text>
                <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{session[index].question.source}</Text>
                <SulyButton title={index + 1 < session.length ? t("quiz.next") : t("quiz.finish")} onPress={() => { setIndex((n) => n + 1); setChosen(null); }} />
              </View>
            ) : null}
          </SulyCard>
        )}
      </View>
    </AppScreen>
  );
}
