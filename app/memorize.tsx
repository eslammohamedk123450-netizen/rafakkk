import { fs } from "@/lib/typography";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { activeHadiths } from "@/lib/content/hadith-active";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useFocusEffect } from "expo-router";
import { useInnerBack } from "@/hooks/use-inner-back";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { HifzGenerate, HifzScopePicker, PlanDayTable, RecitationCard, RecitationSummary, SCOPE_TABS, type ScopeMode } from "@/components/hifz-planner";
import { addRecitation, recitationDue, type RecitationResult } from "@/lib/memorize/plan";
import type { QuranRange } from "@/lib/memorize/scope";
import { AyahRepeatCoach, HideTextTest } from "@/components/memorize-coach";
import { AppScreen, ProgressBar, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { getContentEntries, type StoredContentRecord } from "@/lib/local-db";
import { HADITHS, formatHadithReference } from "@/lib/content/hadith-data";
import { normalizeArabic } from "@/lib/library/normalize";
import { QURAN_SURAHS } from "@/lib/quran";
import { requestNotificationPermission } from "@/lib/notifications";
import { formatHijriDate, gregorianToHijri, toArabicDigits } from "@/lib/hijri/umalqura";
import {
  RECITERS, ayahAudioUrl, basmalaText, dhikrCandidate, hadithCandidates, quranCandidate, surahVerses, unitContent, type Candidate,
} from "@/lib/memorize/content";
import {
  AUTO_REMINDER_TIMES, CHUNK_CHOICES, MAX_QURAN_VERSES, MAX_REMINDER_TIMES, SPACED_REVIEW_STEPS, STEP_CHOICES, advanceSpacedReview,
  arabicDigits, createPlan, dueToday, hasPlanFor, isComplete, isDone, isSpacedReviewDue, isValidClock, markDone, nextUnitIndex, progress,
  reminderTimes, removePlan, setChunk, setStepDays, startSpacedReview, unitDate, unitsOf, upsertPlan, type MemorizeKind, type Plan,
} from "@/lib/memorize/plan";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

function dateLabel(key: string): string {
  const h = gregorianToHijri(key);
  const g = key.split("-");
  const greg = `${toArabicDigits(Number(g[2]))}/${toArabicDigits(Number(g[1]))}/${toArabicDigits(g[0])} ${pick("م", "CE")}`;
  return h ? `${formatHijriDate(h)} (${greg})` : greg;
}

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
const TABS: IconChip[] = [
  { id: "today", get label() { return pick("اليوم", "Today"); }, icon: "calendar-check-outline" },
  { id: "plans", get label() { return pick("خططي", "My plans"); }, icon: "format-list-checks" },
  { id: "add", get label() { return pick("أضف مادة", "Add material"); }, icon: "plus-circle-outline" },
  { id: "remind", get label() { return pick("التذكير", "Reminders"); }, icon: "bell-outline" },
];
const KIND_ICON: Record<MemorizeKind, IconName> = { quran: "book-open-variant", hadith: "book-open-page-variant-outline", dhikr: "hands-pray" };
const KIND_LABEL: Record<MemorizeKind, string> = {
  get quran() { return pick("آيات من القرآن", "Quran verses"); },
  get hadith() { return pick("حديث", "Hadith"); },
  get dhikr() { return pick("ذكر", "Dhikr"); },
};
const KIND_DESC: Record<MemorizeKind, string> = {
    get quran() { return pick("اختر سورة ثم حدد الآيات التي تريد حفظها", "Choose a surah, then select the verses you want to memorize"); },
    get hadith() { return pick("اختر حديثًا من أحاديث التطبيق", "Choose a hadith from the app"); },
    get dhikr() { return pick("اختر ذكرًا من مكتبة الأذكار", "Choose a dhikr from the adhkar library"); },
};

type View_ = { name: "tabs" } | { name: "generate"; ranges: QuranRange[]; title: string } | { name: "surah"; id: number } | { name: "plan"; id: string } | { name: "unit"; id: string; index: number };

function useAyahQueue() {
  const player = useAudioPlayer(null, { updateInterval: 300 });
  const status = useAudioPlayerStatus(player);
  const queue = useRef<{ urls: string[]; pos: number } | null>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: "doNotMix" }).catch(() => undefined);
  }, []);
  const stop = useCallback(() => {
    queue.current = null;
    try { player.pause(); } catch { /* المشغل غير جاهز */ }
    setStarted(false);
  }, [player]);
  const play = useCallback((urls: string[]) => {
    if (!urls.length) return;
    setError("");
    queue.current = { urls, pos: 0 };
    try {
      player.replace(urls[0]);
      player.play();
      setStarted(true);
    } catch {
      setError(pick("تعذر تشغيل الصوت. تحقق من الاتصال بالإنترنت.", "Could not play audio. Check your internet connection."));
      setStarted(false);
    }
  }, [player]);
  useEffect(() => {
    if (!status.didJustFinish || !queue.current) return;
    const q = queue.current;
    q.pos += 1;
    if (q.pos < q.urls.length) {
      try { player.replace(q.urls[q.pos]); player.play(); } catch { queue.current = null; }
    } else {
      queue.current = null;
    }
  }, [status.didJustFinish, player]);
  useEffect(() => () => { try { player.pause(); } catch { /* تم تحرير المشغل */ } }, [player]);
  const playing = started && (status.playing || status.isBuffering);
  return { play, stop, playing, error };
}

function Row({ title, subtitle, icon, onPress }: { title: string; subtitle?: string; icon?: IconName; onPress: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.border }}>
        {icon ? <MaterialCommunityIcons name={icon} size={20} color={colors.gold} /> : null}
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(16), fontFamily: "Amiri" }}>{title}</Text>
          {subtitle ? <Text numberOfLines={2} style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 2 }}>{subtitle}</Text> : null}
        </View>
        <MaterialCommunityIcons name="chevron-left" size={20} color={colors.muted} />
      </View>
    </Pressable>
  );
}

function UnitGrid({ plan, onOpen }: { plan: Plan; onOpen: (index: number) => void }) {
  const { colors } = useSulyTheme();
  const units = unitsOf(plan);
  const next = nextUnitIndex(plan);
  const rows = Array.from({ length: Math.ceil(units.length / 4) }, (_, i) => units.slice(i * 4, i * 4 + 4));
  return (
    <View style={{ gap: 10 }}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: rowDir(), gap: 10 }}>
          {row.map((u) => {
            const done = isDone(plan, u.index);
            const current = u.index === next;
            return (
              <Pressable key={u.index} accessibilityRole="button" accessibilityLabel={u.title} onPress={() => onOpen(u.index)} style={{ flex: 1 }}>
                <View style={{ alignItems: "center", gap: 4 }}>
                  <View style={{ width: 54, height: 54, borderRadius: 27, alignItems: "center", justifyContent: "center", borderWidth: current ? 2 : 1, borderColor: done || current ? colors.gold : colors.border, backgroundColor: done ? colors.gold : colors.card }}>
                    {done ? <MaterialCommunityIcons name="check" size={26} color={colors.card} />
                      : u.kind === "review" ? <MaterialCommunityIcons name="refresh" size={24} color={colors.gold} />
                      : <Text style={{ color: current ? colors.gold : colors.text, fontWeight: "800", fontSize: fs(18) }}>{arabicDigits(u.index + 1)}</Text>}
                  </View>
                  <Text numberOfLines={1} style={{ color: colors.muted, fontSize: fs(10) }}>{u.kind === "review" ? pick("مراجعة", "Review") : u.title}</Text>
                </View>
              </Pressable>
            );
          })}
          {row.length < 4 ? Array.from({ length: 4 - row.length }, (_, i) => <View key={"p" + i} style={{ flex: 1 }} />) : null}
        </View>
      ))}
    </View>
  );
}

export default function MemorizeScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { lang, t: tr } = useLanguage();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const state = store.memorize;
  const [tab, setTab] = useState("today");
  const [view, setView] = useState<View_>({ name: "tabs" });
  const [kind, setKind] = useState<MemorizeKind | null>(null);
  const [records, setRecords] = useState<StoredContentRecord[]>([]);
  const [query, setQuery] = useState("");
  const [scopeMode, setScopeMode] = useState<ScopeMode>("surah");
  const [range, setRange] = useState<{ from: number; to: number } | null>(null);
  const [clock, setClock] = useState("");
  const [message, setMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const audio = useAyahQueue();

  useFocusEffect(useCallback(() => {
    let active = true;
    getContentEntries().then((items) => { if (active) setRecords(items); }).catch(() => undefined);
    return () => { active = false; };
  }, []));

  const setMem = (fn: (s: typeof state) => typeof state) => updateStore((c) => ({ ...c, memorize: fn(c.memorize) }));
  const savePlan = (plan: Plan) => setMem((s) => ({ ...s, plans: upsertPlan(s.plans, plan) }));
  const textOf = useCallback((k: MemorizeKind, ref: string) => {
    if (k === "hadith") { const h = activeHadiths().find((x) => x.id === ref); return h ? { text: h.text, source: formatHadithReference(h) } : undefined; }
    const r = records.find((x) => x.id === ref);
    return r ? { text: r.body, source: r.sourceName } : undefined;
  }, [records]);

  const go = (v: View_) => { audio.stop(); setConfirmDelete(false); setView(v); };
  // زر الرجوع في الجهاز يطابق سهم الشاشة: وحدة ← خطة ← التبويبات ← خروج من الشاشة.
  useInnerBack(view.name !== "tabs", () => {
    if (view.name === "unit") go({ name: "plan", id: view.id });
    else { setRange(null); go({ name: "tabs" }); }
  });
  const create = (c: Candidate) => {
    if (hasPlanFor(state.plans, c.kind, c.ref)) { setMessage(pick("هذه المادة لها خطة قائمة في «خططي».", "This material already has a plan in \"My plans\".")); return; }
    const plan = createPlan({ kind: c.kind, ref: c.ref, title: c.title, total: c.total }, today);
    savePlan(plan);
    setKind(null); setQuery(""); setRange(null);
    go({ name: "plan", id: plan.id });
  };

  const q = normalizeArabic(query);
  const surahs = useMemo(() => QURAN_SURAHS.filter((s) => !q || normalizeArabic(s.name).includes(q)), [q]);
  const hadithList = useMemo(() => hadithCandidates().filter((c) => !q || normalizeArabic(c.title + " " + c.text).includes(q)).slice(0, 30), [q]);
  const dhikrList = useMemo(() => records.map((r) => dhikrCandidate(r)).filter((c) => !q || normalizeArabic(c.title + " " + c.text).includes(q)).slice(0, 40), [records, q]);

  const header = (title: string, subtitle: string | undefined, back: () => void) => <ScreenHeading title={title} subtitle={subtitle} onBack={back} />;

  // ---- توليد خطة تلقائية لنطاق (جزء، صفحات، خليط)
  if (view.name === "generate") {
    return (
      <AppScreen>
        {header(pick("توليد خطة الحفظ", "Generate memorization plan"), view.title, () => go({ name: "tabs" }))}
        <HifzGenerate
          ranges={view.ranges}
          title={view.title}
          today={today}
          onSave={(plan) => {
            if (hasPlanFor(state.plans, "quran", plan.ref)) { setMessage(pick("هذا النطاق له خطة قائمة في «خططي».", "This scope already has a plan in \"My plans\".")); go({ name: "tabs" }); return; }
            savePlan(plan);
            setKind(null);
            go({ name: "plan", id: plan.id });
          }}
        />
      </AppScreen>
    );
  }

  // ---- شاشة الوحدة
  if (view.name === "unit") {
    const plan = state.plans.find((p) => p.id === view.id);
    const unit = plan ? unitsOf(plan)[view.index] : undefined;
    const content = plan && unit ? unitContent(plan, unit, textOf) : null;
    if (!plan || !unit) return <AppScreen>{header(pick("الوحدة", "Unit"), undefined, () => go({ name: "tabs" }))}<Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("الخطة غير موجودة.", "Plan not found.")}</Text></AppScreen>;
    const units = unitsOf(plan);
    const spacedSession = isComplete(plan) && isSpacedReviewDue(plan, today);
    const last = view.index >= units.length - 1;
    const urls = content?.audio.map((a) => ayahAudioUrl(plan.reciter, a.surah, a.ayah)) ?? [];
    return (
      <AppScreen>
        {header(unit.title, plan.title, () => go({ name: "plan", id: plan.id }))}
        <View style={{ gap: 12 }}>
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("موعد هذه الوحدة: ", "Due date of this unit: ")}{dateLabel(unitDate(plan, unit.index))}</Text>
          <SulyCard>
            {content?.basmala ? <Text style={{ color: colors.gold, textAlign: "center", fontSize: fs(24), lineHeight: fs(44), fontFamily: "Amiri-Bold", marginBottom: 6 }}>{basmalaText()}</Text> : null}
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(26), lineHeight: fs(50), fontFamily: "Amiri" }}>{content?.text ?? pick("تعذر عرض نص هذه الوحدة.", "Could not show the text of this unit.")}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 8 }}>{content?.source}</Text>
          </SulyCard>
          {spacedSession ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>{tr("coach.spaced.due")}</Text> : null}
          {plan.kind === "quran" ? (
            <SulyCard>
              <SulyButton title={audio.playing ? pick("إيقاف الاستماع", "Stop listening") : pick("استمع إلى التلاوة", "Listen to recitation")} onPress={() => (audio.playing ? audio.stop() : audio.play(urls))} />
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 10 }}>{pick("القارئ", "Reciter")}</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 6 }}>
                {RECITERS.map((r) => <TinyTag key={r.id} title={r.name} selected={plan.reciter === r.id} onPress={() => { audio.stop(); savePlan({ ...plan, reciter: r.id }); }} />)}
              </View>
              {audio.error ? <Text style={{ color: colors.muted, textAlign: startAlign(), marginTop: 8 }}>{audio.error}</Text> : null}
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11), marginTop: 8 }}>{pick("الصوت يحتاج إنترنت، والتلاوة آية آية من موقع «إيفري آية» المجاني.", "Audio needs internet. Recitation is verse by verse from the free EveryAyah site.")}</Text>
            </SulyCard>
          ) : null}
          {plan.kind === "quran" ? <AyahRepeatCoach plan={plan} unit={unit} /> : null}
          {content?.text ? <HideTextTest text={content.text} /> : null}
          {unit.kind === "learn" ? <RecitationCard plan={plan} index={unit.index} today={today} onRecord={(r: RecitationResult) => savePlan(addRecitation(plan, unit.index, r, today))} /> : null}
          <SulyButton
            title={spacedSession ? tr("coach.spaced.complete") : last ? pick("أتممت، العودة للخطة", "Done, back to the plan") : pick("أتممت، الوحدة التالية", "Done, next unit")}
            onPress={() => {
              if (spacedSession) {
                savePlan(advanceSpacedReview(plan, today));
                go({ name: "plan", id: plan.id });
                return;
              }
              let next = markDone(plan, unit.index);
              if (isComplete(next) && !next.spaced && !next.spacedFinished) next = { ...next, spaced: startSpacedReview(today) };
              savePlan(next);
              go(last ? { name: "plan", id: plan.id } : { name: "unit", id: plan.id, index: view.index + 1 });
            }}
          />
          <View style={{ flexDirection: rowDir(), gap: 8 }}>
            {view.index > 0 ? <View style={{ flex: 1 }}><SulyButton secondary title={pick("الوحدة السابقة", "Previous unit")} onPress={() => go({ name: "unit", id: plan.id, index: view.index - 1 })} /></View> : null}
            {!last ? <View style={{ flex: 1 }}><SulyButton secondary title={pick("تخطَّ دون إتمام", "Skip without completing")} onPress={() => go({ name: "unit", id: plan.id, index: view.index + 1 })} /></View> : null}
          </View>
        </View>
      </AppScreen>
    );
  }

  // ---- شاشة الخطة
  if (view.name === "plan") {
    const plan = state.plans.find((p) => p.id === view.id);
    if (!plan) return <AppScreen>{header(pick("الخطة", "Plan"), undefined, () => go({ name: "tabs" }))}<Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("الخطة غير موجودة.", "Plan not found.")}</Text></AppScreen>;
    const p = progress(plan);
    const unitUnit = plan.kind === "quran" ? "آيات" : "كلمات";
    return (
      <AppScreen>
        {header(plan.title, `${KIND_LABEL[plan.kind]}${pick("، أنجزت ", ": completed ")}${arabicDigits(p.done)}${pick(" من ", " of ")}${arabicDigits(p.total)}`, () => go({ name: "tabs" }))}
        <View style={{ gap: 14 }}>
          <ProgressBar value={p.done} max={p.total} />
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("اضغط على وحدة لفتح مادتها.", "Tap a unit to open its material.")}</Text>
          <SulyCard><UnitGrid plan={plan} onOpen={(i) => go({ name: "unit", id: plan.id, index: i })} /></SulyCard>
          <RecitationSummary plan={plan} />
          <PlanDayTable plan={plan} next={nextUnitIndex(plan)} dateLabel={dateLabel} onOpen={(i) => go({ name: "unit", id: plan.id, index: i })} />
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick("تعديل الخطة", "Edit plan")}</Text>
            <SulyInput label={pick("اسم الخطة", "Plan name")} value={plan.title} onChangeText={(t) => savePlan({ ...plan, title: t })} onEndEditing={() => savePlan({ ...plan, title: plan.title.trim() || pick("خطة بلا اسم", "Untitled plan") })} />
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 8 }}>{pick("عدد " + unitUnit + " في كل يوم", "Number of " + (plan.kind === "quran" ? "verses" : "words") + " per day")}</Text>
            <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 6 }}>
              {CHUNK_CHOICES[plan.kind].filter((n) => n <= plan.total).map((n) => <TinyTag key={n} title={arabicDigits(n)} selected={plan.chunk === n} onPress={() => savePlan(setChunk(plan, n))} />)}
              {plan.total < Math.min(...CHUNK_CHOICES[plan.kind]) ? <TinyTag title={arabicDigits(plan.total)} selected /> : null}
            </View>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 10 }}>{pick("الانتقال للوحدة التالية كل", "Move to the next unit every")}</Text>
            <View style={{ flexDirection: rowDir(), gap: 8, marginTop: 6 }}>
              {STEP_CHOICES.map((n) => <TinyTag key={n} title={n === 1 ? pick("يوم", "1 day") : n === 2 ? pick("يومين", "2 days") : n === 3 ? pick("٣ أيام", "3 days") : pick("أسبوع", "1 week")} selected={plan.stepDays === n} onPress={() => savePlan(setStepDays(plan, n))} />)}
            </View>
          </SulyCard>
          {plan.spaced || plan.spacedFinished ? (
            <SulyCard>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{tr("coach.spaced.title")}</Text>
              {plan.spacedFinished ? (
                <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(22) }}>{tr("coach.spaced.finished")}</Text>
              ) : plan.spaced ? (
                <>
                  <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(22) }}>
                    {tr("coach.spaced.step", { done: lang === "ar" ? arabicDigits(plan.spaced.step) : plan.spaced.step, total: lang === "ar" ? arabicDigits(SPACED_REVIEW_STEPS.length) : SPACED_REVIEW_STEPS.length })}
                  </Text>
                  <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>
                    {tr("coach.spaced.next", { date: lang === "ar" ? dateLabel(plan.spaced.nextDate) : plan.spaced.nextDate })}
                  </Text>
                </>
              ) : null}
            </SulyCard>
          ) : null}
          <Pressable accessibilityRole="button" onPress={() => { if (confirmDelete) { setMem((s) => ({ ...s, plans: removePlan(s.plans, plan.id) })); go({ name: "tabs" }); } else setConfirmDelete(true); }}>
            <Text style={{ color: confirmDelete ? "#b3261e" : colors.muted, textAlign: "center", fontSize: fs(13), paddingVertical: 14 }}>{confirmDelete ? pick("اضغط مرة أخرى لتأكيد حذف الخطة", "Tap again to confirm deleting the plan") : pick("حذف هذه الخطة", "Delete this plan")}</Text>
          </Pressable>
        </View>
      </AppScreen>
    );
  }

  // ---- اختيار آيات سورة
  if (view.name === "surah") {
    const info = QURAN_SURAHS.find((s) => s.id === view.id);
    const verses = surahVerses(view.id);
    const sel = range && info ? quranCandidate(info.id, range.from, range.to) : null;
    const tooLong = range ? range.to - range.from + 1 > MAX_QURAN_VERSES : false;
    return (
      <AppScreen>
        {header(`${pick("سورة", "Surah")} ${info?.name ?? ""}`, pick("اضغط أول آية تريدها ثم آخر آية، أو اضغط آية واحدة.", "Tap the first verse you want, then the last, or tap a single verse."), () => { setRange(null); go({ name: "tabs" }); })}
        <View style={{ gap: 10 }}>
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{sel ? sel.title : pick("لم تحدد آيات بعد", "No verses selected yet")}</Text>
            <View style={{ marginTop: 8 }}><SulyButton title={pick("أنشئ الخطة", "Create plan")} disabled={!sel || tooLong} onPress={() => sel && create(sel)} /></View>
            <View style={{ marginTop: 8 }}><SulyButton secondary title={pick("كل السورة", "Whole surah")} onPress={() => setRange({ from: 1, to: verses.length })} /></View>
          </SulyCard>
          {verses.map((v) => {
            const inRange = range && v.ayah >= range.from && v.ayah <= range.to;
            return (
              <Pressable key={v.ayah} accessibilityRole="button" onPress={() => setRange((r) => (!r || r.from !== r.to ? { from: v.ayah, to: v.ayah } : { from: Math.min(r.from, v.ayah), to: Math.max(r.from, v.ayah) }))}>
                <View style={{ padding: 12, borderRadius: 14, borderWidth: inRange ? 2 : 1, borderColor: inRange ? colors.gold : colors.border, backgroundColor: inRange ? colors.card : "transparent" }}>
                  <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(20), lineHeight: fs(36), fontFamily: "Amiri" }}>{v.text} ﴿{arabicDigits(v.ayah)}﴾</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </AppScreen>
    );
  }

  // ---- الشاشة الرئيسية بتبويباتها
  const due = dueToday(state.plans, today);
  return (
    <AppScreen>
      <ScreenHeading showBack title={pick("احفظ وتعلّم", "Memorize and learn")} subtitle={pick("اختر مادة فتُنشأ لها خطة أيام تعدلها كما تشاء.", "Choose a material and a day-by-day plan is created that you can adjust.")} />
      <View style={{ gap: 14 }}>
        <IconChipGrid items={TABS} selected={tab} onSelect={(id) => { setTab(id); setMessage(""); setKind(null); setQuery(""); }} />
        {message ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{message}</Text> : null}

        {tab === "today" ? (
          <View style={{ gap: 10 }}>
            {state.plans.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(24) }}>{pick("لا توجد خطط بعد. افتح «أضف مادة» لتبدأ.", "No plans yet. Open \"Add material\" to start.")}</Text> : due.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>لا شيء مستحق اليوم. أحسنت.</Text> : null}
            {state.plans.flatMap((plan) => recitationDue(plan, today).map((i) => ({ plan, i }))).slice(0, 8).map(({ plan, i }) => (
              <Row key={`rec-${plan.id}-${i}`} icon="microphone-outline" title={pick("تسميع: ", "Recite: ") + plan.title} subtitle={unitsOf(plan)[i]?.title} onPress={() => go({ name: "unit", id: plan.id, index: i })} />
            ))}
            {due.map(({ plan, unit }) => (
              <Row key={plan.id} icon={KIND_ICON[plan.kind]} title={plan.title} subtitle={isComplete(plan) ? tr("coach.spaced.due") : unit.title} onPress={() => go({ name: "unit", id: plan.id, index: unit.index })} />
            ))}
          </View>
        ) : null}

        {tab === "plans" ? (
          <View style={{ gap: 10 }}>
            {state.plans.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("خططك فارغة.", "Your plans are empty.")}</Text> : null}
            {state.plans.map((plan) => {
              const p = progress(plan);
              return (
                <Pressable key={plan.id} accessibilityRole="button" onPress={() => go({ name: "plan", id: plan.id })}>
                  <SulyCard>
                    <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
                      <MaterialCommunityIcons name={KIND_ICON[plan.kind]} size={20} color={colors.gold} />
                      <Text style={{ flex: 1, color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{plan.title}</Text>
                    </View>
                    <View style={{ marginTop: 8 }}><ProgressBar value={p.done} max={p.total} /></View>
                    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 4 }}>{arabicDigits(p.done)}{pick(" من ", " of ")}{arabicDigits(p.total)}{pick(" وحدة", " units")}</Text>
                  </SulyCard>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {tab === "add" ? (
          <View style={{ gap: 14, marginTop: 18 }}>
            {kind === null ? (
              <View style={{ gap: 12 }}>
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13) }}>{pick("ماذا تريد أن تحفظ؟", "What do you want to memorize?")}</Text>
                {(["quran", "hadith", "dhikr"] as MemorizeKind[]).map((k) => (
                  <Pressable key={k} accessibilityRole="button" onPress={() => { setKind(k); setQuery(""); }} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
                    <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14, padding: 16, borderRadius: 22, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
                      <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
                        <MaterialCommunityIcons name={KIND_ICON[k]} size={28} color={colors.card} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(18), fontWeight: "800", fontFamily: "Amiri-Bold" }}>{KIND_LABEL[k]}</Text>
                        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 3, lineHeight: fs(18) }}>{KIND_DESC[k]}</Text>
                      </View>
                      <MaterialCommunityIcons name="chevron-left" size={22} color={colors.muted} />
                    </View>
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={{ gap: 10 }}>
                <Pressable accessibilityRole="button" onPress={() => { setKind(null); setQuery(""); }}><Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>{pick("رجوع لاختيار النوع", "Back to choose type")}</Text></Pressable>
                {kind !== "quran" || scopeMode === "surah" ? <SulyInput label={kind === "quran" ? pick("ابحث عن سورة", "Search for a surah") : pick("ابحث", "Search")} value={query} onChangeText={setQuery} placeholder={kind === "quran" ? pick("اسم السورة", "Surah name") : pick("كلمة من العنوان أو النص", "A word from the title or text")} /> : null}
                {kind === "quran" ? (
                  <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
                    {SCOPE_TABS.map((t2) => <TinyTag key={t2.id} title={t2.id === "surah" ? pick("سورة أو آيات", "Surah or verses") : t2.id === "juz" ? pick("جزء كامل", "Full juz'") : t2.id === "pages" ? pick("صفحات", "Pages") : pick("نطاق مخصص", "Custom mix")} selected={scopeMode === t2.id} onPress={() => setScopeMode(t2.id)} />)}
                  </View>
                ) : null}
                {kind === "quran" && scopeMode !== "surah" ? <HifzScopePicker key={scopeMode} mode={scopeMode} onGenerate={(ranges, title) => go({ name: "generate", ranges, title })} /> : null}
                {kind === "quran" && scopeMode === "surah" ? surahs.map((s) => <Row key={s.id} title={s.name} onPress={() => { setRange(null); go({ name: "surah", id: s.id }); }} />) : null}
                {kind === "hadith" ? hadithList.map((c) => <Row key={c.ref} title={c.title} subtitle={c.source} onPress={() => create(c)} />) : null}
                {kind === "dhikr" ? dhikrList.map((c) => <Row key={c.ref} title={c.title} subtitle={c.source} onPress={() => create(c)} />) : null}
              </View>
            )}
          </View>
        ) : null}

        {tab === "remind" ? (
          <SulyCard>
            <SulyButton
              title={state.reminders.enabled ? pick("إيقاف التذكير", "Turn off reminders") : pick("تفعيل التذكير", "Turn on reminders")}
              onPress={async () => {
                if (!state.reminders.enabled) {
                  const granted = await requestNotificationPermission();
                  setMessage(granted ? "" : pick("التذكير يعمل على الهاتف بعد السماح بالإشعارات، ولا يعمل في نسخة الويب.", "Reminders work on the phone once notifications are allowed, and not in the web version."));
                  if (!granted) return;
                }
                setMem((s) => ({ ...s, reminders: { ...s.reminders, enabled: !s.reminders.enabled } }));
              }}
            />
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", marginTop: 12 }}>{pick("طريقة التذكير", "Reminder mode")}</Text>
            <View style={{ flexDirection: rowDir(), gap: 8, marginTop: 8 }}>
              <TinyTag title={pick("تلقائي", "Automatic")} selected={state.reminders.mode === "auto"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "auto" } }))} />
              <TinyTag title={pick("أحدد المواعيد بنفسي", "I set the times myself")} selected={state.reminders.mode === "manual"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "manual" } }))} />
            </View>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), lineHeight: fs(22), marginTop: 8 }}>
              {state.reminders.mode === "auto" ? pick(`تذكير في ${AUTO_REMINDER_TIMES.join(" و")} في الأيام التي فيها وحدة مستحقة فقط.`, `Reminder at ${AUTO_REMINDER_TIMES.join(" and ")} on days with a unit due.`) : pick("تذكير في المواعيد التي تضيفها، في الأيام التي فيها وحدة مستحقة فقط.", "Reminder at the times you add, on days with a unit due.")}
            </Text>
            {state.reminders.mode === "manual" ? (
              <View style={{ marginTop: 8 }}>
                <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
                  {reminderTimes(state.reminders).map((t) => <TinyTag key={t} title={`${t} ✕`} selected onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, times: s.reminders.times.filter((x) => x !== t) } }))} />)}
                </View>
                <SulyInput label={pick("موعد جديد بصيغة ٢٤ ساعة، مثل 20:30", "New time in 24-hour format, e.g. 20:30")} value={clock} onChangeText={setClock} placeholder="20:30" />
                <SulyButton title={pick("أضف الموعد", "Add time")} secondary disabled={!isValidClock(clock) || state.reminders.times.includes(clock) || state.reminders.times.length >= MAX_REMINDER_TIMES} onPress={() => { setMem((s) => ({ ...s, reminders: { ...s.reminders, times: [...s.reminders.times, clock].sort() } })); setClock(""); }} />
              </View>
            ) : null}
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), marginTop: 10 }}>{pick("التذكير على أندرويد وآيفون فقط. وعلى الويب لا تصل الإشعارات.", "Reminders work on Android and iPhone only. Notifications do not arrive on the web.")}</Text>
          </SulyCard>
        ) : null}
      </View>
    </AppScreen>
  );
}
