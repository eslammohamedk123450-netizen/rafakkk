import { useCallback, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { IconChipGrid, type IconChip } from "@/components/icon-chip-grid";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { requestNotificationPermission } from "@/lib/notifications";
import { getContentEntries, type StoredContentRecord } from "@/lib/local-db";
import { hadithCandidates, quranCandidate, resolveEntryText, type MemorizeCandidate } from "@/lib/memorize/content";
import {
  AUTO_REMINDER_TIMES, MAX_REMINDER_TIMES, REVIEW_INTERVALS_DAYS, addEntry, isValidClock, markReviewed, removeEntry,
  reminderTimes, stageLabel, summarize, todayList, type MemorizeEntry,
} from "@/lib/memorize/plan";

const TABS: IconChip[] = [
  { id: "today", label: "اليوم", icon: "calendar-check-outline" },
  { id: "add", label: "أضف مادة", icon: "plus-circle-outline" },
  { id: "all", label: "خطتي", icon: "format-list-checks" },
  { id: "remind", label: "التذكير", icon: "bell-outline" },
];
const KINDS: IconChip[] = [
  { id: "hadith", label: "حديث", icon: "book-open-page-variant-outline" },
  { id: "dhikr", label: "ذكر", icon: "hands-pray" },
  { id: "quran", label: "آيات", icon: "book-open-variant" },
];

export default function MemorizeScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const today = localDateKey(new Date(), store.location?.timeZone);
  const state = store.memorize;
  const [tab, setTab] = useState("today");
  const [kind, setKind] = useState("hadith");
  const [records, setRecords] = useState<StoredContentRecord[]>([]);
  const [query, setQuery] = useState("");
  const [surah, setSurah] = useState("1");
  const [from, setFrom] = useState("1");
  const [to, setTo] = useState("3");
  const [clock, setClock] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useFocusEffect(useCallback(() => {
    let active = true;
    getContentEntries().then((items) => { if (active) setRecords(items); }).catch(() => undefined);
    return () => { active = false; };
  }, []));

  const dhikrText = useCallback((ref: string) => {
    const r = records.find((x) => x.id === ref);
    return r ? { text: r.body, source: r.sourceName } : undefined;
  }, [records]);

  const candidates = useMemo<MemorizeCandidate[]>(() => {
    if (kind === "hadith") return hadithCandidates();
    if (kind === "dhikr") return records.map((r) => ({ kind: "dhikr" as const, ref: r.id, title: r.title, text: r.body, source: r.sourceName }));
    return [];
  }, [kind, records]);
  const filtered = useMemo(() => {
    const q = query.trim();
    return (q ? candidates.filter((c) => c.title.includes(q) || c.text.includes(q)) : candidates).slice(0, 25);
  }, [candidates, query]);
  const quranPick = kind === "quran" ? quranCandidate(Number(surah), Number(from), Number(to)) : null;

  const { reviews, fresh } = todayList(state, today);
  const stats = summarize(state);
  const setMem = (fn: (s: typeof state) => typeof state) => updateStore((c) => ({ ...c, memorize: fn(c.memorize) }));
  const add = (c: MemorizeCandidate) => {
    setMem((s) => addEntry(s, c, today));
    setMessage(`أضيفت: ${c.title}`);
  };

  const EntryCard = ({ entry, actions }: { entry: MemorizeEntry; actions: boolean }) => {
    const info = resolveEntryText(entry.id, dhikrText);
    const open = shown === entry.id;
    return (
      <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "800", textAlign: "right", fontSize: 15 }}>{entry.title}</Text>
        <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, marginTop: 3 }}>{stageLabel(entry)}</Text>
        <Pressable onPress={() => setShown(open ? null : entry.id)} accessibilityRole="button">
          <Text style={{ color: colors.gold, textAlign: "right", marginTop: 8, fontWeight: "700" }}>{open ? "إخفاء النص" : "إظهار النص بعد المحاولة من الذاكرة"}</Text>
        </Pressable>
        {open && info ? (
          <View style={{ marginTop: 8 }}>
            <Text style={{ color: colors.text, textAlign: "right", fontSize: 20, lineHeight: 36, fontFamily: "Amiri" }}>{info.text}</Text>
            <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, marginTop: 6 }}>{info.source}</Text>
          </View>
        ) : null}
        {actions ? (
          <View style={{ flexDirection: "row-reverse", gap: 8, marginTop: 12 }}>
            <View style={{ flex: 1 }}><SulyButton title="أتقنتها" onPress={() => setMem((s) => markReviewed(s, entry.id, true, today))} /></View>
            <View style={{ flex: 1 }}><SulyButton title="أعدها غدًا" secondary onPress={() => setMem((s) => markReviewed(s, entry.id, false, today))} /></View>
          </View>
        ) : (
          <View style={{ marginTop: 10 }}><SulyButton title="حذف من الخطة" secondary onPress={() => setMem((s) => removeEntry(s, entry.id))} /></View>
        )}
      </SulyCard>
    );
  };

  const addClock = () => {
    if (!isValidClock(clock) || state.reminders.times.includes(clock) || state.reminders.times.length >= MAX_REMINDER_TIMES) return;
    setMem((s) => ({ ...s, reminders: { ...s.reminders, times: [...s.reminders.times, clock].sort() } }));
    setClock("");
  };
  const toggleReminders = async () => {
    if (!state.reminders.enabled) {
      const granted = await requestNotificationPermission();
      setMessage(granted ? "" : "التذكير يعمل على الهاتف بعد السماح بالإشعارات، ولا يعمل في نسخة الويب.");
    }
    setMem((s) => ({ ...s, reminders: { ...s.reminders, enabled: !s.reminders.enabled } }));
  };

  return (
    <AppScreen>
      <ScreenHeading showBack title="احفظ وتعلّم" subtitle="اختر أحاديث وأذكارًا وآيات، وراجعها على فترات تتباعد تدريجيًا مع تذكير." />
      <View style={{ gap: 12 }}>
        <IconChipGrid items={TABS} selected={tab} onSelect={(id) => { setTab(id); setMessage(""); }} />
        {message ? <Text style={{ color: colors.gold, textAlign: "right" }}>{message}</Text> : null}

        {tab === "today" ? (
          <View style={{ gap: 12 }}>
            <SulyCard>
              <Text style={{ color: colors.text, textAlign: "right", fontWeight: "800" }}>
                {stats.total === 0 ? "لم تضف مادة بعد. افتح «أضف مادة»." : `${fresh.length + reviews.length} للمراجعة اليوم، ${stats.memorized} محفوظ من ${stats.total}`}
              </Text>
              <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, marginTop: 4 }}>المواد الجديدة في اليوم: {state.dailyNew.toLocaleString("ar-EG")}</Text>
              <View style={{ flexDirection: "row-reverse", gap: 8, marginTop: 8 }}>
                {[1, 2, 3, 5].map((n) => <TinyTag key={n} title={n.toLocaleString("ar-EG")} selected={state.dailyNew === n} onPress={() => setMem((s) => ({ ...s, dailyNew: n }))} />)}
              </View>
            </SulyCard>
            {fresh.map((e) => <EntryCard key={e.id} entry={e} actions />)}
            {reviews.map((e) => <EntryCard key={e.id} entry={e} actions />)}
          </View>
        ) : null}

        {tab === "add" ? (
          <View style={{ gap: 12 }}>
            <IconChipGrid items={KINDS} selected={kind} onSelect={setKind} />
            {kind === "quran" ? (
              <SulyCard>
                <SulyInput label="رقم السورة (من ١ إلى ١١٤)" value={surah} onChangeText={setSurah} keyboardType="number-pad" />
                <SulyInput label="من الآية" value={from} onChangeText={setFrom} keyboardType="number-pad" />
                <SulyInput label="إلى الآية (حتى ٢٠ آية في المادة)" value={to} onChangeText={setTo} keyboardType="number-pad" />
                {quranPick ? (
                  <View style={{ marginTop: 8 }}>
                    <Text style={{ color: colors.text, textAlign: "right", fontWeight: "800" }}>{quranPick.title}</Text>
                    <View style={{ marginTop: 8 }}><SulyButton title="أضف للخطة" onPress={() => add(quranPick)} /></View>
                  </View>
                ) : <Text style={{ color: colors.muted, textAlign: "right", marginTop: 8 }}>أدخل سورة ونطاق آيات صحيحًا.</Text>}
              </SulyCard>
            ) : (
              <View style={{ gap: 10 }}>
                <SulyInput label="ابحث" value={query} onChangeText={setQuery} placeholder="كلمة من العنوان أو النص" />
                {filtered.map((c) => (
                  <SulyCard key={c.kind + c.ref}>
                    <Text style={{ color: colors.text, textAlign: "right", fontSize: 18, lineHeight: 32, fontFamily: "Amiri" }} numberOfLines={4}>{c.text}</Text>
                    <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, marginTop: 4 }}>{c.source}</Text>
                    <View style={{ marginTop: 8 }}>
                      {state.entries[c.kind + ":" + c.ref] ? <Text style={{ color: colors.gold, textAlign: "right" }}>في خطتك</Text> : <SulyButton title="أضف للخطة" onPress={() => add(c)} />}
                    </View>
                  </SulyCard>
                ))}
              </View>
            )}
          </View>
        ) : null}

        {tab === "all" ? (
          <View style={{ gap: 12 }}>
            {Object.values(state.entries).length === 0 ? <Text style={{ color: colors.muted, textAlign: "right" }}>خطتك فارغة.</Text> : null}
            {Object.values(state.entries).map((e) => <EntryCard key={e.id} entry={e} actions={false} />)}
          </View>
        ) : null}

        {tab === "remind" ? (
          <SulyCard>
            <SulyButton title={state.reminders.enabled ? "إيقاف التذكير" : "تفعيل التذكير"} onPress={toggleReminders} />
            <Text style={{ color: colors.text, textAlign: "right", fontWeight: "800", marginTop: 12 }}>طريقة التذكير</Text>
            <View style={{ flexDirection: "row-reverse", gap: 8, marginTop: 8 }}>
              <TinyTag title="تلقائي" selected={state.reminders.mode === "auto"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "auto" } }))} />
              <TinyTag title="أحدد المواعيد بنفسي" selected={state.reminders.mode === "manual"} onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, mode: "manual" } }))} />
            </View>
            <Text style={{ color: colors.muted, textAlign: "right", fontSize: 13, lineHeight: 22, marginTop: 8 }}>
              {state.reminders.mode === "auto"
                ? `تذكير في ${AUTO_REMINDER_TIMES.map((t) => t).join(" و")} في الأيام التي فيها مواد مستحقة فقط. فواصل المراجعة بعد كل إتقان: ${REVIEW_INTERVALS_DAYS.map((n) => n.toLocaleString("ar-EG")).join("، ")} يومًا، وإن لم تتقن تعاد غدًا.`
                : "تذكير في المواعيد التي تضيفها، في الأيام التي فيها مواد مستحقة فقط."}
            </Text>
            {state.reminders.mode === "manual" ? (
              <View style={{ marginTop: 8 }}>
                <View style={{ flexDirection: "row-reverse", flexWrap: "wrap", gap: 8 }}>
                  {reminderTimes(state.reminders).map((t) => <TinyTag key={t} title={`${t} ✕`} selected onPress={() => setMem((s) => ({ ...s, reminders: { ...s.reminders, times: s.reminders.times.filter((x) => x !== t) } }))} />)}
                </View>
                <SulyInput label="موعد جديد بصيغة ٢٤ ساعة، مثل 20:30" value={clock} onChangeText={setClock} placeholder="20:30" />
                <SulyButton title="أضف الموعد" secondary onPress={addClock} disabled={!isValidClock(clock)} />
              </View>
            ) : null}
            <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, marginTop: 10 }}>التذكير على أندرويد وiOS فقط. وعلى الويب لا تصل الإشعارات.</Text>
          </SulyCard>
        ) : null}
      </View>
    </AppScreen>
  );
}
