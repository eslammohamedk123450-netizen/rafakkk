import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { localDateKey, useAppStore } from "@/lib/app-store";
import { ad } from "@/lib/arabic-digits";
import { addEntry, journalCounts, pickRevisit, removeEntry, toggleAnswered, type JournalEntry, type JournalKind } from "@/lib/journal/journal";
import { isValidClock } from "@/lib/memorize/plan";
import { requestNotificationPermission } from "@/lib/notifications";
import { getQuranVerse } from "@/lib/quran";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import type { UiKey } from "@/lib/i18n/ui-ar";

const WEEKDAYS = [6, 0, 1, 2, 3, 4, 5];

export default function JournalScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const journal = store.journal;
  const today = localDateKey(new Date(), store.location?.timeZone);
  const num = (n: number) => (lang === "ar" ? ad(n) : String(n));
  const [kind, setKind] = useState<JournalKind>("gratitude");
  const [text, setText] = useState("");
  const [time, setTime] = useState(journal.reminder.time);
  const [notice, setNotice] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const counts = useMemo(() => journalCounts(journal.entries), [journal.entries]);
  const revisit = useMemo(() => pickRevisit(journal.entries, today), [journal.entries, today]);
  const ayah1 = getQuranVerse(14, 7);
  const ayah2 = getQuranVerse(2, 186);

  const setJournal = (next: typeof journal) => updateStore((current) => ({ ...current, journal: next }));
  const save = () => {
    const now = new Date();
    const next = addEntry(journal, { kind, text, now, dateKey: today, id: `j-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}` });
    if (next === journal) return;
    setJournal(next);
    setText("");
  };
  const dateLabel = (entry: JournalEntry) => (lang === "ar" ? ad(entry.dateKey) : entry.dateKey);

  const setReminder = async (patch: Partial<typeof journal.reminder>) => {
    setNotice("");
    if (patch.enabled) {
      if (!isValidClock(time)) { setNotice(t("journal.reminder.invalidTime")); return; }
      const granted = await requestNotificationPermission();
      if (!granted) { setNotice(t("journal.reminder.denied")); return; }
      patch = { ...patch, time };
    }
    setJournal({ ...journal, reminder: { ...journal.reminder, ...patch } });
  };

  const renderEntry = (entry: JournalEntry, withActions: boolean) => (
    <SulyCard key={entry.id} style={{ gap: 8 }}>
      <View style={{ flexDirection: rowDir(), justifyContent: "space-between" }}>
        <Text style={{ color: colors.gold, fontWeight: "800" }}>{t(`journal.kind.${entry.kind}` as UiKey)}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(12) }}>{dateLabel(entry)}</Text>
      </View>
      <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(16), lineHeight: fs(26), fontFamily: "Amiri" }}>{entry.text}</Text>
      {withActions ? (
        <View style={{ flexDirection: rowDir(), gap: 8, flexWrap: "wrap" }}>
          {entry.kind === "dua" ? (
            <TinyTag title={entry.answeredAt ? t("journal.answered") : t("journal.unanswered")} selected={Boolean(entry.answeredAt)} onPress={() => setJournal(toggleAnswered(journal, entry.id, new Date()))} />
          ) : null}
          <TinyTag
            title={confirmId === entry.id ? t("journal.confirmDelete") : t("journal.delete")}
            onPress={() => {
              if (confirmId === entry.id) { setJournal(removeEntry(journal, entry.id)); setConfirmId(null); } else setConfirmId(entry.id);
            }}
          />
        </View>
      ) : null}
    </SulyCard>
  );

  return (
    <AppScreen>
      <ScreenHeading showBack title={t("journal.title")} subtitle={t("journal.subtitle")} />
      <View style={{ gap: 14 }}>
        <SulyCard style={{ gap: 8 }}>
          <Text style={{ color: colors.gold, textAlign: startAlign(), fontWeight: "800", fontSize: fs(15) }}>{t("journal.lesson.title")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: fs(26), fontFamily: "Amiri", fontSize: fs(15) }}>{t("journal.lesson.body")}</Text>
          {ayah1 ? (
            <>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("journal.lesson.ayah1")}</Text>
              <Text style={{ color: colors.text, textAlign: "right", writingDirection: "rtl", lineHeight: fs(32), fontFamily: "Amiri", fontSize: fs(18) }}>{ayah1.text}</Text>
            </>
          ) : null}
          {ayah2 ? (
            <>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("journal.lesson.ayah2")}</Text>
              <Text style={{ color: colors.text, textAlign: "right", writingDirection: "rtl", lineHeight: fs(32), fontFamily: "Amiri", fontSize: fs(18) }}>{ayah2.text}</Text>
            </>
          ) : null}
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("journal.privacy")}</Text>
        </SulyCard>

        {revisit ? (
          <View style={{ gap: 6 }}>
            <SectionTitle>{t("journal.revisit.title")}</SectionTitle>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{t("journal.revisit.hint")}</Text>
            {renderEntry(revisit, false)}
          </View>
        ) : null}

        <SulyCard style={{ gap: 10 }}>
          <View style={{ flexDirection: rowDir(), gap: 8 }}>
            <TinyTag title={t("journal.kind.gratitude")} selected={kind === "gratitude"} onPress={() => setKind("gratitude")} />
            <TinyTag title={t("journal.kind.dua")} selected={kind === "dua"} onPress={() => setKind("dua")} />
          </View>
          <SulyInput
            label=""
            value={text}
            onChangeText={setText}
            placeholder={t(kind === "gratitude" ? "journal.add.placeholder.gratitude" : "journal.add.placeholder.dua")}
            multiline
            maxLength={1000}
          />
          <SulyButton title={t("journal.add.save")} onPress={save} />
        </SulyCard>

        <SulyCard style={{ gap: 10 }}>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{t("journal.reminder.title")}</Text>
          {notice ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{notice}</Text> : null}
          <View style={{ flexDirection: rowDir(), gap: 6, flexWrap: "wrap" }}>
            {WEEKDAYS.map((d) => (
              <TinyTag key={d} title={t(`journal.day.${d}` as UiKey)} selected={journal.reminder.weekday === d} onPress={() => setJournal({ ...journal, reminder: { ...journal.reminder, weekday: d } })} />
            ))}
          </View>
          <SulyInput label={t("journal.reminder.time")} value={time} onChangeText={setTime} placeholder="20:00" />
          <SulyButton
            title={journal.reminder.enabled ? t("journal.reminder.on") : t("journal.reminder.off")}
            secondary={journal.reminder.enabled}
            onPress={() => void setReminder({ enabled: !journal.reminder.enabled })}
          />
        </SulyCard>

        <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>
          {t("journal.counts", { gratitude: num(counts.gratitude), dua: num(counts.dua), answered: num(counts.answered) })}
        </Text>
        {journal.entries.length === 0 ? (
          <Text style={{ color: colors.muted, textAlign: startAlign() }}>{t("journal.empty")}</Text>
        ) : (
          journal.entries.map((entry) => renderEntry(entry, true))
        )}
      </View>
    </AppScreen>
  );
}
