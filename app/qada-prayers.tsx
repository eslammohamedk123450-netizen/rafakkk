import { fs } from "@/lib/typography";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen, ProgressBar, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { formatHijriDate, gregorianToHijri, toArabicDigits } from "@/lib/hijri/umalqura";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { QADA_LESSON_REF, lessonAnswer } from "@/lib/fasting/lessons";
import {
  PACE_CHOICES, QADA_PRAYERS, clampCount, daysToFinish, decrement, expectedFinish, setCounts, setPace, totalDone, totalInitial, totalRemaining, undo,
  type QadaPrayer,
} from "@/lib/qada/plan";

export default function QadaPrayersScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const { store, hydrated, updateStore } = useAppStore();
  const qada = store.qada;
  const today = localDateKey();
  const [draft, setDraft] = useState<Record<QadaPrayer, string>>(() => {
    const init = {} as Record<QadaPrayer, string>;
    for (const p of QADA_PRAYERS) init[p] = qada.initial[p] ? String(qada.initial[p]) : "";
    return init;
  });
  const [all, setAll] = useState("");
  // الحالة المحفوظة تصل بعد أول رسم، فنملأ الحقول منها مرة واحدة عند اكتمال التحميل.
  useEffect(() => {
    if (!hydrated) return;
    const next = {} as Record<QadaPrayer, string>;
    for (const p of QADA_PRAYERS) next[p] = store.qada.initial[p] ? String(store.qada.initial[p]) : "";
    setDraft(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const num = (n: number) => (lang === "ar" ? toArabicDigits(n) : String(n));
  const prayerLabel = (p: QadaPrayer) => t(("qada.prayer." + p) as "qada.prayer.fajr");
  const digitsOnly = (v: string) => v.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "").slice(0, 5);

  const total = totalInitial(qada);
  const left = totalRemaining(qada);
  const finish = expectedFinish(qada, today);
  const finishLabel = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    const h = gregorianToHijri(key);
    return num(d) + "/" + num(m) + "/" + num(y) + (h ? " (" + formatHijriDate(h) + ")" : "");
  };
  const answer = lessonAnswer(QADA_LESSON_REF);

  const card = { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 18, padding: 14, gap: 8 } as const;
  const h2 = { color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" } as const;
  const body = { color: colors.text, fontSize: fs(16), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" } as const;

  return (
    <AppScreen>
      <ScreenHeading title={t("qada.title")} subtitle={t("qada.subtitle")} showBack />

      <View style={card}>
        <Text style={h2}>{t("qada.lesson")}</Text>
        {answer.text ? <Text style={body}>{answer.text}</Text> : null}
        {answer.reference ? <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{answer.reference}</Text> : null}
        <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: QADA_LESSON_REF.route, params: { section: QADA_LESSON_REF.section, topic: QADA_LESSON_REF.topic } } as never)}>
          <Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(15), textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{t("qada.readLesson")}</Text>
        </Pressable>
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>{t("qada.referral")}</Text>
      </View>

      {total > 0 ? (
        <SulyCard>
          <View style={{ flexDirection: rowDir(), justifyContent: "space-between" }}>
            <Text style={h2}>{t("qada.remaining")}: {num(left)}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(14) }}>{t("qada.done")}: {num(totalDone(qada))} / {t("qada.total")}: {num(total)}</Text>
          </View>
          <ProgressBar value={totalDone(qada)} max={total} />
          {left === 0 ? (
            <Text style={body}>{t("qada.finished")}</Text>
          ) : (
            <>
              <Text style={{ color: colors.text, fontSize: fs(15), fontWeight: "800", textAlign: startAlign() }}>{t("qada.finish")}: {finish ? finishLabel(finish) : ""}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("qada.daysLeft", { n: num(daysToFinish(qada)) })} · {t("qada.finish.hint")}</Text>
            </>
          )}
          {QADA_PRAYERS.map((p) => (
            <View key={p} style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 8, paddingVertical: 4 }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{prayerLabel(p)}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign() }}>{num(qada.remaining[p])} / {num(qada.initial[p])}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("qada.minus") + " " + prayerLabel(p)}
                disabled={qada.remaining[p] === 0}
                onPress={() => updateStore((s) => ({ ...s, qada: decrement(s.qada, p) }))}
                style={{ borderRadius: 12, borderWidth: 1, borderColor: colors.gold, paddingVertical: 9, paddingHorizontal: 14, opacity: qada.remaining[p] === 0 ? 0.4 : 1 }}
              >
                <Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(15), fontFamily: "Amiri-Bold" }}>{t("qada.minus")}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("qada.plus") + " " + prayerLabel(p)}
                disabled={qada.remaining[p] >= qada.initial[p]}
                onPress={() => updateStore((s) => ({ ...s, qada: undo(s.qada, p) }))}
                style={{ borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingVertical: 9, paddingHorizontal: 12, opacity: qada.remaining[p] >= qada.initial[p] ? 0.4 : 1 }}
              >
                <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(14), fontFamily: "Amiri" }}>{t("qada.plus")}</Text>
              </Pressable>
            </View>
          ))}
          <Text style={{ color: colors.muted, fontSize: fs(13), fontWeight: "800", textAlign: startAlign() }}>{t("qada.pace")}</Text>
          <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
            {PACE_CHOICES.map((n) => (
              <TinyTag key={n} title={num(n)} selected={qada.perDay === n} onPress={() => updateStore((s) => ({ ...s, qada: setPace(s.qada, n) }))} />
            ))}
          </View>
        </SulyCard>
      ) : (
        <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign() }}>{t("qada.empty")}</Text>
      )}

      <SulyCard>
        <Text style={h2}>{t("qada.setup")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(22), textAlign: startAlign() }}>{t("qada.setup.hint")}</Text>
        <SulyInput label={t("qada.setup.all")} value={all} keyboardType="number-pad" onChangeText={(v) => setAll(digitsOnly(v))} placeholder="0" />
        <SulyButton
          title={t("qada.setup.applyAll")}
          secondary
          onPress={() => {
            const v = all === "" ? "" : String(clampCount(all));
            setDraft({ fajr: v, dhuhr: v, asr: v, maghrib: v, isha: v });
          }}
        />
        {QADA_PRAYERS.map((p) => (
          <SulyInput key={p} label={prayerLabel(p)} value={draft[p]} keyboardType="number-pad" onChangeText={(v) => setDraft((d) => ({ ...d, [p]: digitsOnly(v) }))} placeholder="0" />
        ))}
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("qada.save.warn")}</Text>
        <SulyButton
          title={t("qada.save")}
          onPress={() => {
            const counts = {} as Record<QadaPrayer, number>;
            for (const p of QADA_PRAYERS) counts[p] = clampCount(draft[p]);
            updateStore((s) => ({ ...s, qada: setCounts(s.qada, counts, localDateKey()) }));
          }}
        />
      </SulyCard>
    </AppScreen>
  );
}
