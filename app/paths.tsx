import { fs } from "@/lib/typography";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AppScreen, ProgressBar, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { useInnerBack } from "@/hooks/use-inner-back";
import { LEARNING_PATHS, PATH_LENGTHS, PATH_THEMES, getPath, type LearningPath } from "@/lib/paths/data";
import { currentDay, doneCount, isComplete, resetPath, startPath, toggleDay } from "@/lib/paths/progress";
import { lessonTitle } from "@/lib/paths/titles";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export default function PathsScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const paths = store.paths;
  const path = openId ? getPath(openId) : undefined;
  useInnerBack(Boolean(path), () => setOpenId(null));

  const stepTitle = (step: LearningPath["steps"][number]) => (lang === "en" ? step.en : lessonTitle(step) ?? step.en);

  if (path) {
    const total = path.steps.length;
    const started = Boolean(paths.active[path.id]);
    const done = doneCount(paths, path.id);
    const today = started ? currentDay(paths, path.id, total) : 1;
    const finished = started && isComplete(paths, path.id, total);
    const theme = PATH_THEMES.find((x) => x.id === path.theme)!;
    return (
      <AppScreen>
        <ScreenHeading title={t(theme.titleKey)} subtitle={t(("paths.len." + path.days) as "paths.len.7")} showBack onBack={() => setOpenId(null)} />
        <SulyCard>
          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: rowDir(), justifyContent: "space-between" }}>
              <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", fontFamily: "Amiri-Bold" }}>{finished ? t("paths.complete") : t("paths.done.count", { done, total })}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(14), fontFamily: "Amiri" }}>{Math.round((done / total) * 100)}%</Text>
            </View>
            <ProgressBar value={done} max={total} />
          </View>
        </SulyCard>
        {!started ? (
          <SulyButton title={t("paths.start")} onPress={() => updateStore((s) => ({ ...s, paths: startPath(s.paths, path.id, localDateKey()) }))} />
        ) : null}
        {finished ? (
          <SulyCard>
            <Text style={{ color: colors.gold, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t("paths.finished.title")}</Text>
            <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" }}>{t("paths.finished.body")}</Text>
          </SulyCard>
        ) : null}
        {path.steps.map((step, index) => {
          const day = index + 1;
          const isDone = paths.active[path.id]?.done.includes(day) ?? false;
          const isToday = started && today === day;
          return (
            <View key={path.id + ":" + step.route + ":" + step.topic} style={{ backgroundColor: colors.surface, borderColor: isToday ? colors.gold : colors.border, borderWidth: isToday ? 2 : 1, borderRadius: 18, padding: 14, gap: 10 }}>
              <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10 }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: isDone ? colors.accent : colors.card, alignItems: "center", justifyContent: "center" }}>
                  {isDone ? <MaterialCommunityIcons name="check" size={22} color="#fff" /> : <Text style={{ color: colors.gold, fontWeight: "900", fontSize: fs(16) }}>{lang === "ar" ? String(day).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]) : day}</Text>}
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ color: colors.muted, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>{isToday ? t("paths.today", { n: day }) : t("paths.day", { n: day })}</Text>
                  <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "800", lineHeight: fs(26), textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{stepTitle(step)}</Text>
                </View>
              </View>
              <View style={{ flexDirection: rowDir(), gap: 10, flexWrap: "wrap" }}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push({ pathname: step.route, params: { section: step.section, topic: step.topic } } as never)}
                  style={{ borderRadius: 12, borderWidth: 1, borderColor: colors.gold, paddingVertical: 8, paddingHorizontal: 14 }}
                >
                  <Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(15), fontFamily: "Amiri-Bold" }}>{t("paths.open")}</Text>
                </Pressable>
                {started ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => updateStore((s) => ({ ...s, paths: toggleDay(s.paths, path.id, day, total) }))}
                    style={{ borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingVertical: 8, paddingHorizontal: 14 }}
                  >
                    <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(15), fontFamily: "Amiri" }}>{isDone ? t("paths.unmark") : t("paths.mark")}</Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          );
        })}
        {started ? <SulyButton title={t("paths.reset")} secondary onPress={() => updateStore((s) => ({ ...s, paths: resetPath(s.paths, path.id) }))} /> : null}
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>{t("paths.footer")}</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <ScreenHeading title={t("paths.title")} subtitle={t("paths.subtitle")} showBack />
      {PATH_THEMES.map((theme) => (
        <SulyCard key={theme.id}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10 }}>
            <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
              <MaterialCommunityIcons name={safeIcon(theme.icon)} size={24} color={colors.gold} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t(theme.titleKey)}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(22), textAlign: startAlign(), fontFamily: "Amiri" }}>{t(theme.hintKey)}</Text>
            </View>
          </View>
          {PATH_LENGTHS.map((days) => {
            const p = LEARNING_PATHS.find((x) => x.theme === theme.id && x.days === days)!;
            const started = Boolean(paths.active[p.id]);
            const done = doneCount(paths, p.id);
            return (
              <Pressable key={p.id} accessibilityRole="button" onPress={() => setOpenId(p.id)} style={{ borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 12, gap: 8 }}>
                <View style={{ flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}>
                  <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", fontFamily: "Amiri-Bold" }}>{t(("paths.len." + days) as "paths.len.7")}</Text>
                  <Text style={{ color: colors.gold, fontSize: fs(14), fontWeight: "800" }}>{started ? (isComplete(paths, p.id, p.steps.length) ? t("paths.complete") : t("paths.continue")) : t("paths.start")}</Text>
                </View>
                {started ? (
                  <>
                    <ProgressBar value={done} max={p.steps.length} />
                    <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("paths.done.count", { done, total: p.steps.length })}</Text>
                  </>
                ) : null}
              </Pressable>
            );
          })}
        </SulyCard>
      ))}
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>{t("paths.footer")}</Text>
    </AppScreen>
  );
}
