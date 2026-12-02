import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useFocusEffect } from "expo-router";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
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

function dateLabel(key: string): string {
  const h = gregorianToHijri(key);
  const g = key.split("-");
  const greg = `${toArabicDigits(Number(g[2]))}/${toArabicDigits(Number(g[1]))}/${toArabicDigits(g[0])} م`;
  return h ? `${formatHijriDate(h)} (${greg})` : greg;
}

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
const TABS: IconChip[] = [
  { id: "today", label: "اليوم", icon: "calendar-check-outline" },
  { id: "plans", label: "خططي", icon: "format-list-checks" },
  { id: "add", label: "أضف مادة", icon: "plus-circle-outline" },
  { id: "remind", label: "التذكير", icon: "bell-outline" },
];
const KIND_ICON: Record<MemorizeKind, IconName> = { quran: "book-open-variant", hadith: "book-open-page-variant-outline", dhikr: "hands-pray" };
const KIND_LABEL: Record<MemorizeKind, string> = { quran: "آيات من القرآن", hadith: "حديث", dhikr: "ذكر" };
const KIND_DESC: Record<MemorizeKind, string> = {
  quran: "اختر سورة ثم حدد الآيات التي تريد حفظها",
  hadith: "اختر حديثًا من أحاديث التطبيق",
  dhikr: "اختر ذكرًا من مكتبة الأذكار",
};

type View_ = { name: "tabs" } | { name: "surah"; id: number } | { name: "plan"; id: string } | { name: "unit"; id: string; index: number };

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
      setError("تعذر تشغيل الصوت. تحقق من الاتصال بالإنترنت.");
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
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 16, fontFamily: "Amiri" }}>{title}</Text>
          {subtitle ? <Text numberOfLines={2} style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 2 }}>{subtitle}</Text> : null}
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
                      : <Text style={{ color: current ? colors.gold : colors.text, fontWeight: "800", fontSize: 18 }}>{arabicDigits(u.index + 1)}</Text>}
                  </View>
                  <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 10 }}>{u.kind === "review" ? "مراجعة" : u.title}</Text>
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
    if (k === "hadith") { const h = HADITHS.find((x) => x.id === ref); return h ? { text: h.text, source: formatHadithReference(h) } : undefined; }
    const r = records.find((x) => x.id === ref);
    return r ? { text: r.body, source: r.sourceName } : undefined;
  }, [records]);

  const go = (v: View_) => { audio.stop(); setConfirmDelete(false); setView(v); };
  const create = (c: Candidate) => {
    if (hasPlanFor(state.plans, c.kind, c.ref)) { setMessage("هذه المادة لها خطة قائمة في «خططي»."); return; }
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

  // ---- شاشة الوحدة
  if (view.name === "unit") {
    const plan = state.plans.find((p) => p.id === view.id);
    const unit = plan ? unitsOf(plan)[view.index] : undefined;
    const content = plan && unit ? unitContent(plan, unit, textOf) : null;
    if (!plan || !unit) return <AppScreen>{header("الوحدة", undefined, () => go({ name: "tabs" }))}<Text style={{ color: colors.muted, textAlign: startAlign() }}>الخطة غير موجودة.</Text></AppScreen>;
    const units = unitsOf(plan);
    const spacedSession = isComplete(plan) && isSpacedReviewDue(plan, today);
    const last = view.index >= units.length - 1;
    const urls = content?.audio.map((a) => ayahAudioUrl(plan.reciter, a.surah, a.ayah)) ?? [];
    return (
      <AppScreen>
        {header(unit.title, plan.title, () => go({ name: "plan", id: plan.id }))}
        <View style={{ gap: 12 }}>
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>موعد هذه الوحدة: {dateLabel(unitDate(plan, unit.index))}</Text>
          <SulyCard>
            {content?.basmala ? <Text style={{ color: colors.gold, textAlign: "center", fontSize: 24, lineHeight: 44, fontFamily: "Amiri-Bold", marginBottom: 6 }}>{basmalaText()}</Text> : null}
            <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 26, lineHeight: 50, fontFamily: "Amiri" }}>{content?.text ?? "تعذر عرض نص هذه الوحدة."}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 8 }}>{content?.source}</Text>
          </SulyCard>
          {spacedSession ? <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>{tr("coach.spaced.due")}</Text> : null}
          {plan.kind === "quran" ? (
            <SulyCard>
              <SulyButton title={audio.playing ? "إيقاف الاستماع" : "استمع إلى التلاوة"} onPress={() => (audio.playing ? audio.stop() : audio.play(urls))} />
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 10 }}>القارئ</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 6 }}>
                {RECITERS.map((r) => <TinyTag key={r.id} title={r.name} selected={plan.reciter === r.id} onPress={() => { audio.stop(); savePlan({ ...plan, reciter: r.id }); }} />)}
              </View>
              {audio.error ? <Text style={{ color: colors.muted, textAlign: startAlign(), marginTop: 8 }}>{audio.error}</Text> : null}
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 11, marginTop: 8 }}>الصوت يحتاج إنترنت، والتلاوة آية آية من موقع «إيفري آية» المجاني.</Text>
            </SulyCard>
          ) : null}
          {plan.kind === "quran" ? <AyahRepeatCoach plan={plan} unit={unit} /> : null}
          {content?.text ? <HideTextTest text={content.text} /> : null}
          <SulyButton
            title={spacedSession ? tr("coach.spaced.complete") : last ? "أتممت، العودة للخطة" : "أتممت، الوحدة التالية"}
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
            {view.index > 0 ? <View style={{ flex: 1 }}><SulyButton secondary title="الوحدة السابقة" onPress={() => go({ name: "unit", id: plan.id, index: view.index - 1 })} /></View> : null}
            {!last ? <View style={{ flex: 1 }}><SulyButton secondary title="تخطَّ دون إتمام" onPress={() => go({ name: "unit", id: plan.id, index: view.index + 1 })} /></View> : null}
          </View>
        </View>
      </AppScreen>
    );
  }

  // ---- شاشة الخطة
  if (view.name === "plan") {
    const plan = state.plans.find((p) => p.id === view.id);
    if (!plan) return <AppScreen>{header("الخطة", undefined, () => go({ name: "tabs" }))}<Text style={{ color: colors.muted, textAlign: startAlign() }}>الخطة غير موجودة.</Text></AppScreen>;
    const p = progress(plan);
    const unitUnit = plan.kind === "quran" ? "آيات" : "كلمات";
    return (
      <AppScreen>
        {header(plan.title, `${KIND_LABEL[plan.kind]}، أنجزت ${arabicDigits(p.done)} من ${arabicDigits(p.total)}`, () => go({ name: "tabs" }))}
        <View style={{ gap: 14 }}>
          <ProgressBar value={p.done} max={p.total} />
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>اضغط على وحدة لفتح مادتها.</Text>
          <SulyCard><UnitGrid plan={plan} onOpen={(i) => go({ name: "unit", id: plan.id, index: i })} /></SulyCard>
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>تعديل الخطة</Text>
            <SulyInput label="اسم الخطة" value={plan.title} onChangeText={(t) => savePlan({ ...plan, title: t })} onEndEditing={() => savePlan({ ...plan, title: plan.title.trim() || "خطة بلا اسم" })} />
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 8 }}>عدد {unitUnit} في كل يوم</Text>
            <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8, marginTop: 6 }}>
              {CHUNK_CHOICES[plan.kind].filter((n) => n <= plan.total).map((n) => <TinyTag key={n} title={arabicDigits(n)} selected={plan.chunk === n} onPress={() => savePlan(setChunk(plan, n))} />)}
              {plan.total < Math.min(...CHUNK_CHOICES[plan.kind]) ? <TinyTag title={arabicDigits(plan.total)} selected /> : null}
            </View>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 10 }}>الانتقال للوحدة التالية كل</Text>
            <View style={{ flexDirection: rowDir(), gap: 8, marginTop: 6 }}>
              {STEP_CHOICES.map((n) => <TinyTag key={n} title={n === 1 ? "يوم" : n === 2 ? "يومين" : n === 3 ? "٣ أيام" : "أسبوع"} selected={plan.stepDays === n} onPress={() => savePlan(setStepDays(plan, n))} />)}
            </View>
          </SulyCard>
          {plan.spaced || plan.spacedFinished ? (
            <SulyCard>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{tr("coach.spaced.title")}</Text>
              {plan.spacedFinished ? (
                <Text style={{ color: colors.gold, textAlign: startAlign(), fontSize: 13, lineHeight: 22 }}>{tr("coach.spaced.finished")}</Text>
              ) : plan.spaced ? (
                <>
                  <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13, lineHeight: 22 }}>
                    {tr("coach.spaced.step", { done: lang === "ar" ? arabicDigits(plan.spaced.step) : plan.spaced.step, total: lang === "ar" ? arabicDigits(SPACED_REVIEW_STEPS.length) : SPACED_REVIEW_STEPS.length })}
                  </Text>
                  <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13 }}>
                    {tr("coach.spaced.next", { date: lang === "ar" ? dateLabel(plan.spaced.nextDate) : plan.spaced.nextDate })}
                  </Text>
                </>
              ) : null}
            </SulyCard>
          ) : null}
          <Pressable accessibilityRole="button" onPress={() => { if (confirmDelete) { setMem((s) => ({ ...s, plans: removePlan(s.plans, plan.id) })); go({ name: "tabs" }); } else setConfirmDelete(true); }}>
            <Text style={{ color: confirmDelete ? "#b3261e" : colors.muted, textAlign: "center", fontSize: 13, paddingVertical: 14 }}>{confirmDelete ? "اضغط مرة أخرى لتأكيد حذف الخطة" : "حذف هذه الخطة"}</Text>
          </Pressable>
        </View>
      </AppScreen>
    );
  }

  // ---- اختيار آيات سورة
  if (view.name === "surah") {
    const info = QURAN_SURAHS.find((s) => s.id === view.id);
    const verses = surahVerses(view.id);
    const pick = range && info ? quranCandidate(info.id, range.from, range.to) : null;
    const tooLong = range ? range.to - range.from + 1 > MAX_QURAN_VERSES : false;
    return (
      <AppScreen>
        {header(`سورة ${info?.name ?? ""}`, "اضغط أول آية تريدها ثم آخر آية، أو اضغط آية واحدة.", () => { setRange(null); go({ name: "tabs" }); })}
        <View style={{ gap: 10 }}>
          <SulyCard>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{pick ? pick.title : "لم تحدد آيات بعد"}</Text>
            <View style={{ marginTop: 8 }}><SulyButton title="أنشئ الخطة" disabled={!pick || tooLong} onPress={() => pick && create(pick)} /></View>
            <View style={{ marginTop: 8 }}><SulyButton secondary title="كل السورة" onPress={() => setRange({ from: 1, to: verses.length })} /></View>
          </SulyCard>
          {verses.map((v) => {
            const inRange = range && v.ayah >= range.from && v.ayah <= range.to;
            return (
              <Pressable key={v.ayah} accessibilityRole="button" onPress={() => setRange((r) => (!r || r.from !== r.to ? { from: v.ayah, to: v.ayah } : { from: Math.min(r.from, v.ayah), to: Math.max(r.from, v.ayah) }))}>
                <View style={{ padding: 12, borderRadius: 14, borderWidth: inRange ? 2 : 1, borderColor: inRange ? colors.gold : colors.border, backgroundColor: inRange ? colors.card : "transparent" }}>
                  <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 20, lineHeight: 36, fontFamily: "Amiri" }}>{v.text} ﴿{arabicDigits(v.ayah)}﴾</Text>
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
      <ScreenHeading showBack title="احفظ وتعلّم" subtitle="اختر مادة فتُنشأ لها خطة أيام تعدلها كما تشاء." />
      <View style={{ gap: 14 }}>
        <IconChipGrid items={TABS} selected={tab} onSelect={(id) => { setTab(id); setMessage(""); setKind(null); setQuery(""); }} />
        {message ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{message}</Text> : null}

        {tab === "today" ? (
          <View style={{ gap: 10 }}>
            {state.plans.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 24 }}>لا توجد خطط بعد. افتح «أضف مادة» لتبدأ.</Text> : due.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>لا شيء مستحق اليوم. أحسنت.</Text> : null}
            {due.map(({ plan, unit }) => (
              <Row key={plan.id} icon={KIND_ICON[plan.kind]} title={plan.title} subtitle={isComplete(plan) ? tr("coach.spaced.due") : unit.title} onPress={() => go({ name: "unit", id: plan.id, index: unit.index })} />
            ))}
          </View>
        ) : null}

        {tab === "plans" ? (
          <View style={{ gap: 10 }}>
            {state.plans.length === 0 ? <Text style={{ color: colors.muted, textAlign: startAlign() }}>خططك فارغة.</Text> : null}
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
                    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 4 }}>{arabicDigits(p.done)} من {arabicDigits(p.total)} وحدة</Text>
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
                <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13 }}>ماذا تريد أن تحفظ؟</Text>
                {(["quran", "hadith", "dhikr"] as MemorizeKind[]).map((k) => (
                  <Pressable key={k} accessibilityRole="button" onPress={() => { setKind(k); setQuery(""); }} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
                    <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 14, padding: 16, borderRadius: 22, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
                      <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
                        <MaterialCommunityIcons name={KIND_ICON[k]} size={28} color={colors.card} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: 18, fontWeight: "800", fontFamily: "Amiri-Bold" }}>{KIND_LABEL[k]}</Text>
                        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 3, lineHeight: 18 }}>{KIND_DESC[k]}</Text>
                      </View>
                      <MaterialCommunityIcons name="chevron-left" size={22} color={colors.muted} />
                    </View>
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={{ gap: 10 }}>
                <Pressable accessibilityRole="button" onPress={() => { setKind(null); setQuery(""); }}><Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "700" }}>رجوع لاختيار النوع</Text></Pressable>
                <SulyInput label={kind === "quran" ? "ابحث عن سورة" : "ابحث"} value={query} onChangeText={setQuery} placeholder={kind === "quran" ? "اسم السورة" : "كلمة من العنوان أو النص"} />
                {kind === "quran" ? surahs.map((s) => <Row key={s.id} title={s.name} onPress={() => { setRange(null); go({ name: "surah", id: s.id }); }} />) : null}
                {kind === "hadith" ? hadithList.map((c) => <Row key={c.ref} title={c.title} subtitle={c.source} onPress={() => create(c)} />) : null}
                {kind === "dhikr" ? dhikrList.map((c) => <Row key={c.ref} title={c.title} subtitle={c.source} onPress={() => create(c)} />) : null}
              </View>
            )}
          </View>
        ) : null}

        {tab === "remind" ? (
          <SulyCard>
            <SulyButton
              title={state.reminders.enabled ? "إيقاف التذكير" : "تفعيل التذكير"}
              onPress={async () => {
                if (!state.reminders.enabled) {
                  const granted = await requestNotificationPermission();
                  setMessage(granted ? "" : "التذكير يعمل على الهاتف بعد السماح بالإشعارات، ولا يعمل في نسخة الويب.");
                }
                setMem((s) => ({ ...s, reminders: { ...s.reminders, enabled: !s.reminders.enabled } }));
              }}
            />
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800", marginTop: 12 }}>طريقة التذكير</Text>
            <View style={{ flexDirection: rowDir(), gap: 8, marginTop: 8 }}>
              <TinyTag title="تلقائي" selected={state.reminders.mode === "auto"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "auto" } }))} />
              <TinyTag title="أحدد المواعيد بنفسي" selected={state.reminders.mode === "manual"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "manual" } }))} />
            </View>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 13, lineHeight: 22, marginTop: 8 }}>
              {state.reminders.mode === "auto" ? `تذكير في ${AUTO_REMINDER_TIMES.join(" و")} في الأيام التي فيها وحدة مستحقة فقط.` : "تذكير في المواعيد التي تضيفها، في الأيام التي فيها وحدة مستحقة فقط."}
            </Text>
            {state.reminders.mode === "manual" ? (
              <View style={{ marginTop: 8 }}>
                <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
                  {reminderTimes(state.reminders).map((t) => <TinyTag key={t} title={`${t} ✕`} selected onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, times: s.reminders.times.filter((x) => x !== t) } }))} />)}
                </View>
                <SulyInput label="موعد جديد بصيغة ٢٤ ساعة، مثل 20:30" value={clock} onChangeText={setClock} placeholder="20:30" />
                <SulyButton title="أضف الموعد" secondary disabled={!isValidClock(clock) || state.reminders.times.includes(clock) || state.reminders.times.length >= MAX_REMINDER_TIMES} onPress={() => { setMem((s) => ({ ...s, reminders: { ...s.reminders, times: [...s.reminders.times, clock].sort() } })); setClock(""); }} />
              </View>
            ) : null}
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, marginTop: 10 }}>التذكير على أندرويد وآيفون فقط. وعلى الويب لا تصل الإشعارات.</Text>
          </SulyCard>
        ) : null}
      </View>
    </AppScreen>
  );
}
