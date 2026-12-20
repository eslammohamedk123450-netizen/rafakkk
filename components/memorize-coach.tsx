import { fs } from "@/lib/typography";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import { SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { ayahAudioUrl } from "@/lib/memorize/content";
import { AYAH_REPEAT_TARGET, ayahsOfUnit, maskWords, type MaskMode } from "@/lib/memorize/coach";
import { arabicDigits, type Plan, type Unit } from "@/lib/memorize/plan";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";

/** مدرب تكرار الآيات: يعرض آيات الوحدة آية آية مع تشغيل منفصل وعدّاد تكرار لكل آية. */
export function AyahRepeatCoach({ plan, unit }: { plan: Plan; unit: Unit }) {
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "ar" ? arabicDigits(n) : String(n));
  const player = useAudioPlayer(null);
  const [playingAyah, setPlayingAyah] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [reps, setReps] = useState<Record<string, number>>({});

  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: "doNotMix" }).catch(() => undefined);
    return () => { try { player.pause(); } catch { /* المشغل غير جاهز */ } };
  }, [player]);

  const ayahs = ayahsOfUnit(plan, unit);
  if (!ayahs || ayahs.length === 0) return null;

  const playAyah = (surah: number, ayah: number) => {
    setError("");
    try {
      player.replace(ayahAudioUrl(plan.reciter, surah, ayah));
      player.play();
      setPlayingAyah(`${surah}:${ayah}`);
    } catch {
      setError(t("coach.repeat.audioError"));
      setPlayingAyah(null);
    }
  };
  const stop = () => {
    try { player.pause(); } catch { /* المشغل غير جاهز */ }
    setPlayingAyah(null);
  };

  return (
    <SulyCard style={{ gap: 10 }}>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", fontSize: fs(16) }}>{t("coach.title")}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), lineHeight: fs(20) }}>{t("coach.repeat.hint")}</Text>
      {error ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{error}</Text> : null}
      {ayahs.map((a) => {
        const k = `${a.surah}:${a.ayah}`;
        const count = reps[k] ?? 0;
        const reached = count >= AYAH_REPEAT_TARGET;
        return (
          <View key={k} style={{ gap: 6, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border }}>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(20), lineHeight: fs(38), fontFamily: "Amiri" }}>
              {a.text} <Text style={{ color: colors.gold, fontSize: fs(15) }}>﴿{num(a.ayah)}﴾</Text>
            </Text>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <Pressable
                accessibilityRole="button"
                onPress={() => (playingAyah === k ? stop() : playAyah(a.surah, a.ayah))}
                style={{ flexDirection: rowDir(), alignItems: "center", gap: 4, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.surface }}
              >
                <MaterialCommunityIcons name={playingAyah === k ? "stop" : "play"} size={16} color={colors.gold} />
                <Text style={{ color: colors.text, fontSize: fs(12) }}>{t("coach.repeat.play")}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("coach.repeat.count", { n: num(count) })}
                onPress={() => setReps((current) => ({ ...current, [k]: (current[k] ?? 0) + 1 }))}
                style={{ flexDirection: rowDir(), alignItems: "center", gap: 4, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: reached ? colors.gold : colors.surface }}
              >
                <MaterialCommunityIcons name={reached ? "check" : "plus"} size={16} color={reached ? colors.card : colors.gold} />
                <Text style={{ color: reached ? colors.card : colors.text, fontSize: fs(12) }}>{t("coach.repeat.count", { n: num(count) })}</Text>
              </Pressable>
              {count > 0 ? (
                <Pressable accessibilityRole="button" onPress={() => setReps((current) => ({ ...current, [k]: 0 }))} style={{ padding: 6 }}>
                  <Text style={{ color: colors.muted, fontSize: fs(12) }}>{t("coach.repeat.reset")}</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        );
      })}
    </SulyCard>
  );
}

/** اختبار الحفظ بإخفاء الكلمات: يقرأ المستخدم من حفظه ثم يضغط الكلمة المخفية ليتأكد. */
export function HideTextTest({ text }: { text: string }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<MaskMode>("all");
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  useEffect(() => { setRevealed(new Set()); }, [text, mode, enabled]);

  if (!text.trim()) return null;
  const masked = maskWords(text, mode);

  return (
    <SulyCard style={{ gap: 10 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", fontSize: fs(16) }}>{t("coach.test.title")}</Text>
        <TinyTag title={enabled ? t("coach.test.show") : t("coach.test.title")} selected={enabled} onPress={() => setEnabled((v) => !v)} />
      </View>
      {enabled ? (
        <>
          <View style={{ flexDirection: rowDir(), gap: 8 }}>
            <TinyTag title={t("coach.test.all")} selected={mode === "all"} onPress={() => setMode("all")} />
            <TinyTag title={t("coach.test.alternate")} selected={mode === "alternate"} onPress={() => setMode("alternate")} />
          </View>
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("coach.test.hint")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(22), lineHeight: fs(42), fontFamily: "Amiri" }}>
            {masked.map((item, index) => {
              const shown = !item.hidden || revealed.has(index);
              return (
                <Text
                  key={index}
                  onPress={item.hidden ? () => setRevealed((current) => new Set(current).add(index)) : undefined}
                  style={shown ? undefined : { color: colors.border, backgroundColor: colors.border, borderRadius: 6 }}
                >
                  {shown ? item.word : "ـــــ"}{" "}
                </Text>
              );
            })}
          </Text>
          <SulyButton secondary title={t("coach.test.hide")} onPress={() => setRevealed(new Set())} />
        </>
      ) : null}
    </SulyCard>
  );
}
