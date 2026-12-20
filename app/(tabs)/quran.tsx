import { fs } from "@/lib/typography";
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
import { pick } from "@/lib/i18n/localize";

const MODES = [
  { id: "pages", label: "صفحات", unit: "صفحة", en: "Pages", enUnit: "pages" },
  { id: "juz", label: "أجزاء", unit: "جزء", en: "Juz", enUnit: "juz" },
  { id: "minutes", label: "دقائق", unit: "دقيقة", en: "Minutes", enUnit: "minutes" },
  { id: "surah", label: "مقاطع/سور", unit: "مقطع", en: "Passages/surahs", enUnit: "passages" },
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
  const [times, setTimes] = useState(store.quranPlan.sessionTimes.join(pick("، ", ", ")));
  const [surahName, setSurahName] = useState(store.quranPlan.surahName ?? "");
  const [passage, setPassage] = useState(store.quranPlan.passage ?? "");
  const [endDate, setEndDate] = useState(store.quranPlan.targetEndDate ?? "");
  const [notice, setNotice] = useState("");
  const modes = MODES.map((m) => ({ id: m.id, label: pick(m.label, m.en), unit: pick(m.unit, m.enUnit) }));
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
    if (sessionTimes.length !== enteredTimes.length) { setNotice(pick("اكتب مواعيد الجلسات بصيغة ٢٤ ساعة مثل 08:00.", "Write session times in 24-hour format, like 08:00.")); return; }
    if (sessionTimes.length > 0 && sessionTimes.length !== sessionCount) { setNotice(pick("عدد المواعيد يجب أن يساوي عدد الجلسات، أو اترك خانة المواعيد فارغة.", "The number of times must equal the number of sessions, or leave the times field empty.")); return; }
    const cleanEndDate = endDate.trim();
    if (cleanEndDate && (!/^\d{4}-\d{2}-\d{2}$/.test(cleanEndDate) || Number.isNaN(Date.parse(`${cleanEndDate}T00:00:00Z`)) || new Date(`${cleanEndDate}T00:00:00Z`).toISOString().slice(0, 10) !== cleanEndDate)) { setNotice(pick("أدخل تاريخًا صحيحًا بصيغة السنة-الشهر-اليوم.", "Enter a valid date as year-month-day.")); return; }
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
  const goalCaption = store.quranPlan.mode === "surah" ? `${store.quranPlan.surahName || pick("المقطع المحدد", "Selected passage")}${store.quranPlan.passage ? ` · ${store.quranPlan.passage}` : ""}` : pick(`هدفك اليومي ${ad(store.quranPlan.target)} ${selectedMode.unit}`, `Your daily goal: ${store.quranPlan.target} ${selectedMode.unit}`);
  const wird = suggestWird({ lastPage: store.quranReader.lastPage, dailyTarget: store.quranPlan.target, pagesReadToday: store.quranReader.pagesReadByDate[today] ?? [] });
  const wirdEvidence = WIRD_EVIDENCE[0];
  const wirdEvidenceEn = WIRD_EVIDENCE_EN[wirdEvidence.id];
  const startWird = () => {
    updateStore((current) => ({ ...current, quranReader: { ...current.quranReader, lastPage: wird.startPage } }));
    router.push("/quran-reader" as Href);
  };

  return (
    <AppScreen>
      <ScreenHeading title={pick("القرآن", "Quran")} subtitle={pick("وردك اليومي وخيارات القراءة والاستماع", "Your daily wird and reading and listening options")} action={<Pressable onPress={() => router.push("/settings")}><Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("الإعدادات", "Settings")}</Text></Pressable>} />
      <View style={{ flexDirection: rowDir(), gap: 10 }}>
        <Pressable onPress={() => router.push("/quran-reader" as Href)} accessibilityRole="button" style={{ flex: 1, minHeight: 104, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, padding: 14, justifyContent: "center", gap: 8 }}>
          <MaterialCommunityIcons name="book-open-variant" size={24} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign() }}>{pick("افتح المصحف", "Open the Mushaf")}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("آخر صفحة", "Last page")}: {lastPage}</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/audio")} accessibilityRole="button" style={{ flex: 1, minHeight: 104, borderRadius: 18, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, padding: 14, justifyContent: "center", alignItems: "flex-end", gap: 8 }}>
          <MaterialCommunityIcons name="headphones" size={24} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign() }}>{pick("التلاوات والإذاعة", "Recitations and radio")}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("القراء والمحطات", "Reciters and stations")}</Text>
        </Pressable>
      </View>
      <Pressable onPress={openDailyGoal} accessibilityRole="button" accessibilityLabel={t("wird.goal.open")}>
      <SulyCard style={{ backgroundColor: colors.card, gap: 14 }}>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("ورد اليوم", "Today's wird")}</Text>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(19), fontWeight: "700" }}>{goalCaption}</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ color: colors.muted }}>{pick("متبقي", "Remaining")} {ad(remaining)} {selectedMode.unit}</Text><Text style={{ color: colors.text, fontSize: fs(27), fontWeight: "800" }}>{ad(progress)} / {ad(store.quranPlan.target)}</Text></View>
        <ProgressBar value={progress} max={store.quranPlan.target} color={colors.gold} />
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("الصفحات التي سجّلت قراءتها اليوم", "Pages you logged today")}: {ad(pagesReadToday)}</Text>
        {store.quranPlan.mode === "pages" ? (
          <View style={{ gap: 6, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(14), lineHeight: fs(24), fontFamily: "Amiri" }}>{wirdEvidence.text}</Text>
            {lang === "en" && wirdEvidenceEn?.text ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(20) }}>{wirdEvidenceEn.text}</Text> : null}
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>{wirdEvidence.reference}{lang === "en" && wirdEvidenceEn?.reference ? ` · ${wirdEvidenceEn.reference}` : ""}</Text>
            {wird.done ? (
              <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(14), fontWeight: "800", fontFamily: "Amiri-Bold" }}>{t("wird.done", { from: num(wird.startPage) })}</Text>
            ) : (
              <>
                <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(15), fontWeight: "800", fontFamily: "Amiri-Bold" }}>{t("wird.range", { from: num(wird.startPage), to: num(wird.endPage) })}</Text>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("wird.personalized", { page: num(lastPage), target: num(store.quranPlan.target) })}</Text>
                <SulyButton title={t("wird.start", { from: num(wird.startPage) })} onPress={startWird} />
              </>
            )}
          </View>
        ) : null}
        {store.quranPlan.targetEndDate ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>موعد هدف الختم: {store.quranPlan.targetEndDate}{endDateDays !== null ? endDateDays >= 0 ? ` · متبقٍ ${ad(endDateDays)} يومًا` : pick(" · تجاوز الموعد المحدد", " · Past the target date") : ""}</Text> : null}
        {store.quranPlan.mode === "pages" ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("يُحدّث تقدم الصفحات تلقائيًا عند تسجيل قراءة الصفحة في المصحف.", "Page progress updates automatically when you mark a page as read in the Mushaf.")}</Text> : <View style={{ flexDirection: "row", gap: 10 }}><SulyButton title={`أتممت ${store.quranPlan.mode === "minutes" ? "١٠ دقائق" : "وحدة واحدة"}`} onPress={() => addProgress(store.quranPlan.mode === "minutes" ? 10 : 1)} /><View style={{ width: 92 }}><SulyButton title={pick("تراجع", "Undo")} secondary onPress={() => addProgress(store.quranPlan.mode === "minutes" ? -10 : -1)} /></View></View>}
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("التقدم محفوظ على هذا الجهاز، ويمكن تعديله في أي وقت.", "Progress is saved on this device and can be edited at any time.")}</Text>
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: fs(13) }}>{t("wird.goal.hint", { page: ad(dailyGoalResumePage(store.khatmaPlan ? khatmaStatus(store.khatmaPlan, today, store.quranReader.pagesReadByDate).portion : null, store.quranReader.pagesReadByDate[today] ?? [], lastPage)) })}</Text>
      </SulyCard>
      </Pressable>

      <Pressable onPress={openKhatma} accessibilityRole="button" accessibilityLabel={t("wird.khatma.open")}>
      <SulyCard style={{ backgroundColor: colors.card, gap: 12 }}>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700", fontSize: fs(18) }}>{pick("ختمتك", "Your khatma")}</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ color: colors.muted }}>{pick("متبقي", "Remaining")} {ad(khatma.pagesRemaining)} {pick("صفحة", "pages")}</Text><Text style={{ color: colors.text, fontSize: fs(24), fontWeight: "800" }}>{ad(khatma.pagesRead)} / {ad(604)}</Text></View>
        <ProgressBar value={khatma.pagesRead} max={604} color={colors.gold} />
        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick(`أنجزت ${ad(khatma.percent)} بالمئة من المصحف. تُحسب الصفحات التي تسجّل قراءتها في المصحف دون تكرار.`, `You have completed ${khatma.percent}% of the Mushaf. Pages you mark as read in the Mushaf are counted without repeats.`)}</Text>
        {khatma.completed ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>{pick("تمت الختمة، تقبّل الله منك. يمكنك أن تبدأ ختمة جديدة.", "Khatma complete, may Allah accept it from you. You can start a new one.")}</Text> : khatma.daysToFinish !== null ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick(`بوردك الحالي تختم بعد نحو ${ad(khatma.daysToFinish)} يومًا.`, `At your current wird you will finish in about ${khatma.daysToFinish} days.`)}</Text> : <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("اختر الصفحات أو الأجزاء وحدةً للورد ليُقدَّر موعد الختم.", "Choose pages or juz as the wird unit so the completion date can be estimated.")}</Text>}
        {khatma.pagesPerDayNeeded !== null ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick(`لتختم في موعدك تحتاج نحو ${ad(khatma.pagesPerDayNeeded)} صفحة يوميًا.`, `To finish on time you need about ${khatma.pagesPerDayNeeded} pages a day.`)}</Text> : null}
        {(store.quranPlan.khatmasCompleted ?? 0) > 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("الختمات المكتملة", "Completed khatmas")}: {ad(store.quranPlan.khatmasCompleted ?? 0)}</Text> : null}
        {khatma.completed || khatma.pagesRead > 0 ? <SulyButton title={khatma.completed ? pick("ابدأ ختمة جديدة", "Start a new khatma") : pick("ابدأ الختمة من جديد", "Restart the khatma")} secondary={!khatma.completed} onPress={startNewKhatma} /> : null}
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: fs(13) }}>{t("wird.khatma.hint", { page: ad(khatmaResumePage(store.quranReader.pagesReadByDate, store.quranPlan.khatmaStartDate, lastPage)) })}</Text>
      </SulyCard>
      </Pressable>

      <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(18), textAlign: startAlign() }}>{pick("خطة الورد", "Wird plan")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("اختر ما يناسبك من صفحات أو أجزاء أو وقت قراءة أو مقاطع محددة.", "Choose pages, juz, reading time or specific passages, whichever suits you.")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>{modes.map((item) => <TinyTag key={item.id} title={item.label} selected={mode === item.id} onPress={() => setMode(item.id)} />)}</View>
        <SulyInput label={mode === "surah" ? pick("عدد المقاطع/السور المستهدف يوميًا", "Target passages/surahs per day") : pick(`الهدف اليومي (${selectedMode.unit})`, `Daily goal (${selectedMode.unit})`)} value={target} onChangeText={setTarget} keyboardType="number-pad" />
        {mode === "surah" ? <><SulyInput label={pick("اسم السورة أو مجموعة السور", "Surah or group of surahs")} value={surahName} onChangeText={setSurahName} placeholder={pick("مثال: سورة الملك", "Example: Surah al-Mulk")} /><SulyInput label={pick("المقطع أو حدود القراءة", "Passage or reading range")} value={passage} onChangeText={setPassage} placeholder={pick("مثال: من الآية ... إلى ...", "Example: from verse ... to ...")} /></> : null}
        <SulyInput label={pick("عدد جلسات القراءة يوميًا", "Reading sessions per day")} value={sessions} onChangeText={setSessions} keyboardType="number-pad" />
        <SulyInput label={pick("مواعيد الجلسات (افصل بينها بفاصلة)", "Session times (separated by commas)")} value={times} onChangeText={setTimes} placeholder="08:00، 18:00" />
        <SulyInput label={pick("موعد هدف الختم (اختياري)", "Khatma target date (optional)")} value={endDate} onChangeText={setEndDate} placeholder="2026-12-31" />
        <SulyButton title={pick("حفظ الخطة", "Save plan")} onPress={savePlan} />
        {notice ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{notice}</Text> : null}
      </SulyCard>

      <Pressable onPress={openSession} accessibilityRole="button" accessibilityLabel={t("wird.session.open")}>
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>{pick("جلساتك لهذا اليوم", "Your sessions for today")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("عدد الجلسات", "Number of sessions")}: {store.quranPlan.sessionsPerDay}</Text>
        {store.quranPlan.sessionTimes.length ? <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>{store.quranPlan.sessionTimes.map((time, index) => <View key={`${time}-${index}`} style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.surface }}><Text style={{ color: colors.text }}>{time}</Text></View>)}</View> : <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("لم تُحدد مواعيد للجلسات.", "No session times set.")}</Text>}
        <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700", fontSize: fs(13) }}>{t("wird.session.hint", { page: ad(sessionResumePage(lastPage)) })}</Text>
      </SulyCard>
      </Pressable>
    </AppScreen>
  );
}
