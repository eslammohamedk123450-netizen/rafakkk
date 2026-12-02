import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme, ProgressBar } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { calculateQuranDayProgress } from "@/lib/quran/progress";
import { ad } from "@/lib/arabic-digits";
import { summarizeKhatma } from "@/lib/quran/khatma";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { dailyGoalResumePage, khatmaResumePage, sessionResumePage } from "@/lib/quran/reading-position";
import { suggestWird, WIRD_EVIDENCE } from "@/lib/quran/wird";
import { EN as WIRD_EVIDENCE_EN } from "@/lib/content/en/quran-wird";

const modes = [
  { id: "pages", label: "صفحات", unit: "صفحة" },
  { id: "juz", label: "أجزاء", unit: "جزء" },
  { id: "minutes", label: "دقائق", unit: "دقيقة" },
  { id: "surah", label: "مقاطع/سور", unit: "مقطع" },
] as const;

export default function QuranScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const num = (n: number) => (lang === "ar" ? ad(n) : String(n));
  const pagesReadToday = store.quranReader.pagesReadByDate[today]?.length ?? 0;
  const progress = calculateQuranDayProgress({
    mode: store.quranPlan.mode,
    savedProgress: store.quranHistory[today],
    savedMode: store.quranHistoryModes[today],
    pagesReadToday,
  });
  const lastPage = store.quranReader.lastPage || 1;
  const [mode, setMode] = useState(store.quranPlan.mode);
  const [target, setTarget] = useState(`${store.quranPlan.target}`);
  const [sessions, setSessions] = useState(`${store.quranPlan.sessionsPerDay}`);
  const [times, setTimes] = useState(store.quranPlan.sessionTimes.join("، "));
  const [surahName, setSurahName] = useState(store.quranPlan.surahName ?? "");
  const [passage, setPassage] = useState(store.quranPlan.passage ?? "");
  const [endDate, setEndDate] = useState(store.quranPlan.targetEndDate ?? "");
  const [notice, setNotice] = useState("");
  const selectedMode = modes.find((item) => item.id === mode) ?? modes[0];
  const remaining = Math.max(0, Number(target) - progress);
  const endDateDays = store.quranPlan.targetEndDate ? Math.ceil((Date.parse(`${store.quranPlan.targetEndDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000) : null;

  const khatma = summarizeKhatma({ pagesReadByDate: store.quranReader.pagesReadByDate, startDate: store.quranPlan.khatmaStartDate, mode: store.quranPlan.mode, target: store.quranPlan.target, daysLeftToEndDate: endDateDays });
  const startNewKhatma = () => updateStore((current) => ({ ...current, quranPlan: { ...current.quranPlan, khatmaStartDate: today, khatmasCompleted: (current.quranPlan.khatmasCompleted ?? 0) + (khatma.completed ? 1 : 0) } }));

  const openReaderAt = (page: number) => {
    updateStore((current) => ({ ...current, quranReader: { ...current.quranReader, lastPage: page } }));
    router.push("/quran-reader" as Href);
  };
  const openDailyGoal = () => {
    const portion = store.khatmaPlan ? khatmaStatus(store.khatmaPlan, today, store.quranReader.pagesReadByDate).portion : null;
    openReaderAt(dailyGoalResumePage(portion, store.quranReader.pagesReadByDate[today] ?? [], lastPage));
  };
  const openKhatma = () => openReaderAt(khatmaResumePage(store.quranReader.pagesReadByDate, store.quranPlan.khatmaStartDate, lastPage));
  const openSession = () => openReaderAt(sessionResumePage(lastPage));
  const savePlan = () => {
    setNotice("");
    const numericTarget = Math.max(1, Number.parseInt(target, 10) || 1);
    const sessionCount = Math.max(1, Math.min(12, Number.parseInt(sessions, 10) || 1));
    const enteredTimes = times.split(/[،,]/).map((value) => value.trim()).filter(Boolean);
    const sessionTimes = enteredTimes.filter((value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value)).slice(0, 12);
    if (sessionTimes.length !== enteredTimes.length) { setNotice("اكتب مواعيد الجلسات بصيغة ٢٤ ساعة مثل 08:00."); return; }
    if (sessionTimes.length > 0 && sessionTimes.length !== sessionCount) { setNotice("عدد المواعيد يجب أن يساوي عدد الجلسات، أو اترك خانة المواعيد فارغة."); return; }
    const cleanEndDate = endDate.trim();
    if (cleanEndDate && (!/^\d{4}-\d{2}-\d{2}$/.test(cleanEndDate) || Number.isNaN(Date.parse(`${cleanEndDate}T00:00:00Z`)) || new Date(`${cleanEndDate}T00:00:00Z`).toISOString().slice(0, 10) !== cleanEndDate)) { setNotice("أدخل تاريخًا صحيحًا بصيغة السنة-الشهر-اليوم."); return; }
    updateStore((current) => ({ ...current, quranPlan: { ...current.quranPlan, mode, target: numericTarget, sessionsPerDay: sessionCount, sessionTimes, surahName: surahName.trim(), passage: passage.trim(), targetEndDate: cleanEndDate || undefined } }));
    setTarget(`${numericTarget}`);
    setSessions(`${sessionCount}`);
  };
  const addProgress = (delta: number) => {
    updateStore((current) => {
      const currentMode = current.quranPlan.mode;
      const currentProgress = calculateQuranDayProgress({
        mode: currentMode,
        savedProgress: current.quranHistory[today],
        savedMode: current.quranHistoryModes[today],
        pagesReadToday: current.quranReader.pagesReadByDate[today]?.length ?? 0,
      });
      const next = Math.max(0, currentProgress + delta);
      return {
        ...current,
        quranHistory: { ...current.quranHistory, [today]: next },
        quranHistoryModes: { ...current.quranHistoryModes, [today]: currentMode },
      };
    });
  };
  const goalCaption = store.quranPlan.mode === "surah" ? `${store.quranPlan.surahName || "المقطع المحدد"}${store.quranPlan.passage ? ` · ${store.quranPlan.passage}` : ""}` : `هدفك اليومي ${ad(store.quranPlan.target)} ${selectedMode.unit}`;
  const wird = suggestWird({ lastPage: store.quranReader.lastPage, dailyTarget: store.quranPlan.target, pagesReadToday: store.quranReader.pagesReadByDate[today] ?? [] });
  const wirdEvidence = WIRD_EVIDENCE[0];
  const wirdEvidenceEn = WIRD_EVIDENCE_EN[wirdEvidence.id];
  const startWird = () => {
    updateStore((current) => ({ ...current, quranReader: { ...current.quranReader, lastPage: wird.startPage } }));
    router.push("/quran-reader" as Href);
  };

  return (
    <AppScreen>
      <ScreenHeading title="القرآن" subtitle="وردك اليومي وخيارات القراءة والاستماع" action={<Pressable onPress={() => router.push("/settings")}><Text style={{ color: colors.gold, fontWeight: "700" }}>الإعدادات</Text></Pressable>} />
      <View style={{ flexDirection: rowDir(), gap: 10 }}>
        <Pressable onPress={() => router.push("/quran-reader" as Href)} accessibilityRole="button" style={{ flex: 1, minHeight: 104, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, padding: 14, justifyContent: "center", gap: 8 }}>
          <MaterialCommunityIcons name="book-open-variant" size={24} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: startAlign() }}>افتح المصحف</Text>
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>آخر صفحة: {lastPage}</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/audio")} accessibilityRole="button" style={{ flex: 1, minHeight: 104, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, padding: 14, justifyContent: "center", alignItems: "flex-end", gap: 8 }}>
          <MaterialCommunityIcons name="headphones" size={24} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: "800", textAlign: startAlign() }}>التلاوات والإذاعة</Text>
          <Text style={{ color: colors.muted, fontSize: 12, textAlign: startAlign() }}>القراء والمحطات</Text>
        </Pressable>
      </View>
      <Pressable onPress={openDailyGoal} accessibilityRole="button" accessibilityLabel={t("wird.goal.open")}>
      <SulyCard style={{ backgroundColor: colors.card, gap: 14 }}>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>ورد اليوم</Text>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 19, fontWeight: "700" }}>{goalCaption}</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ color: colors.muted }}>متبقي {ad(remaining)} {selectedMode.unit}</Text><Text style={{ color: colors.text, fontSize: 27, fontWeight: "800" }}>{ad(progress)} / {ad(store.quranPlan.target)}</Text></View>
        <ProgressBar value={progress} max={store.quranPlan.target} color={colors.gold} />
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>الصفحات التي سجّلت قراءتها اليوم: {ad(pagesReadToday)}</Text>
        {store.quranPlan.mode === "pages" ? (
          <View style={{ gap: 6, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 14, lineHeight: 24, fontFamily: "Amiri" }}>{wirdEvidence.text}</Text>
            {lang === "en" && wirdEvidenceEn?.text ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13, lineHeight: 20 }}>{wirdEvidenceEn.text}</Text> : null}
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 11 }}>{wirdEvidence.reference}{lang === "en" && wirdEvidenceEn?.reference ? ` · ${wirdEvidenceEn.reference}` : ""}</Text>
            {wird.done ? (
              <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 14, fontWeight: "800", fontFamily: "Amiri-Bold" }}>{t("wird.done", { from: num(wird.startPage) })}</Text>
            ) : (
              <>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 15, fontWeight: "800", fontFamily: "Amiri-Bold" }}>{t("wird.range", { from: num(wird.startPage), to: num(wird.endPage) })}</Text>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>{t("wird.personalized", { page: num(lastPage), target: num(store.quranPlan.target) })}</Text>
                <SulyButton title={t("wird.start", { from: num(wird.startPage) })} onPress={startWird} />
              </>
            )}
          </View>
        ) : null}
        {store.quranPlan.targetEndDate ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>موعد هدف الختم: {store.quranPlan.targetEndDate}{endDateDays !== null ? endDateDays >= 0 ? ` · متبقٍ ${ad(endDateDays)} يومًا` : " · تجاوز الموعد المحدد" : ""}</Text> : null}
        {store.quranPlan.mode === "pages" ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>يُحدّث تقدم الصفحات تلقائيًا عند تسجيل قراءة الصفحة في المصحف.</Text> : <View style={{ flexDirection: "row", gap: 10 }}><SulyButton title={`أتممت ${store.quranPlan.mode === "minutes" ? "١٠ دقائق" : "وحدة واحدة"}`} onPress={() => addProgress(store.quranPlan.mode === "minutes" ? 10 : 1)} /><View style={{ width: 92 }}><SulyButton title="تراجع" secondary onPress={() => addProgress(store.quranPlan.mode === "minutes" ? -10 : -1)} /></View></View>}
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>التقدم محفوظ على هذا الجهاز، ويمكن تعديله في أي وقت.</Text>
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: 13 }}>{t("wird.goal.hint", { page: ad(dailyGoalResumePage(store.khatmaPlan ? khatmaStatus(store.khatmaPlan, today, store.quranReader.pagesReadByDate).portion : null, store.quranReader.pagesReadByDate[today] ?? [], lastPage)) })}</Text>
      </SulyCard>
      </Pressable>

      <Pressable onPress={openKhatma} accessibilityRole="button" accessibilityLabel={t("wird.khatma.open")}>
      <SulyCard style={{ backgroundColor: colors.card, gap: 12 }}>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700", fontSize: 18 }}>ختمتك</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ color: colors.muted }}>متبقي {ad(khatma.pagesRemaining)} صفحة</Text><Text style={{ color: colors.text, fontSize: 24, fontWeight: "800" }}>{ad(khatma.pagesRead)} / ٦٠٤</Text></View>
        <ProgressBar value={khatma.pagesRead} max={604} color={colors.gold} />
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>أنجزت {ad(khatma.percent)} بالمئة من المصحف. تُحسب الصفحات التي تسجّل قراءتها في المصحف دون تكرار.</Text>
        {khatma.completed ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>تمت الختمة، تقبّل الله منك. يمكنك أن تبدأ ختمة جديدة.</Text> : khatma.daysToFinish !== null ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>بوردك الحالي تختم بعد نحو {ad(khatma.daysToFinish)} يومًا.</Text> : <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>اختر الصفحات أو الأجزاء وحدةً للورد ليُقدَّر موعد الختم.</Text>}
        {khatma.pagesPerDayNeeded !== null ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>لتختم في موعدك تحتاج نحو {ad(khatma.pagesPerDayNeeded)} صفحة يوميًا.</Text> : null}
        {(store.quranPlan.khatmasCompleted ?? 0) > 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>الختمات المكتملة: {ad(store.quranPlan.khatmasCompleted ?? 0)}</Text> : null}
        {khatma.completed || khatma.pagesRead > 0 ? <SulyButton title={khatma.completed ? "ابدأ ختمة جديدة" : "ابدأ الختمة من جديد"} secondary={!khatma.completed} onPress={startNewKhatma} /> : null}
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: 13 }}>{t("wird.khatma.hint", { page: ad(khatmaResumePage(store.quranReader.pagesReadByDate, store.quranPlan.khatmaStartDate, lastPage)) })}</Text>
      </SulyCard>
      </Pressable>

      <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "700", fontSize: 18, textAlign: startAlign() }}>خطة الورد</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>اختر ما يناسبك من صفحات أو أجزاء أو وقت قراءة أو مقاطع محددة.</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>{modes.map((item) => <TinyTag key={item.id} title={item.label} selected={mode === item.id} onPress={() => setMode(item.id)} />)}</View>
        <SulyInput label={mode === "surah" ? "عدد المقاطع/السور المستهدف يوميًا" : `الهدف اليومي (${selectedMode.unit})`} value={target} onChangeText={setTarget} keyboardType="number-pad" />
        {mode === "surah" ? <><SulyInput label="اسم السورة أو مجموعة السور" value={surahName} onChangeText={setSurahName} placeholder="مثال: سورة الملك" /><SulyInput label="المقطع أو حدود القراءة" value={passage} onChangeText={setPassage} placeholder="مثال: من الآية ... إلى ..." /></> : null}
        <SulyInput label="عدد جلسات القراءة يوميًا" value={sessions} onChangeText={setSessions} keyboardType="number-pad" />
        <SulyInput label="مواعيد الجلسات (افصل بينها بفاصلة)" value={times} onChangeText={setTimes} placeholder="08:00، 18:00" />
        <SulyInput label="موعد هدف الختم (اختياري)" value={endDate} onChangeText={setEndDate} placeholder="2026-12-31" />
        <SulyButton title="حفظ الخطة" onPress={savePlan} />
        {notice ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{notice}</Text> : null}
      </SulyCard>

      <Pressable onPress={openSession} accessibilityRole="button" accessibilityLabel={t("wird.session.open")}>
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>جلساتك لهذا اليوم</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>عدد الجلسات: {store.quranPlan.sessionsPerDay}</Text>
        {store.quranPlan.sessionTimes.length ? <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>{store.quranPlan.sessionTimes.map((time, index) => <View key={`${time}-${index}`} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.surface }}><Text style={{ color: colors.text }}>{time}</Text></View>)}</View> : <Text style={{ color: colors.muted, textAlign: startAlign() }}>لم تُحدد مواعيد للجلسات.</Text>}
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: 13 }}>{t("wird.session.hint", { page: ad(sessionResumePage(lastPage)) })}</Text>
      </SulyCard>
      </Pressable>
    </AppScreen>
  );
}
