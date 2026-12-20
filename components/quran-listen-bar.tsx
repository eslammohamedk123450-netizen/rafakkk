import { fs } from "@/lib/typography";
import { useCallback, useEffect, useRef, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { SulyButton, SulyCard, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { getQuranPage } from "@/lib/quran";
import { recordUsage } from "@/lib/audio-usage";
import { AYAH_RECITERS, ayahAudioUrl, folderKbps, nextPlayStep, type PlayState } from "@/lib/quran/page-player";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";

const MINUTES = [0, 15, 30, 60];
const REPEATS = [1, 2, 3, 5];

/**
 * الاستماع مع القراءة: تلاوة آية آية للصفحة المفتوحة، والتشغيل التلقائي يقلّب الصفحة مع الصوت
 * مع مؤقت إيقاف وعدد تكرار لكل صفحة.
 */
export function QuranListenBar({ page, onPage, onAyah }: { page: number; onPage: (page: number) => void; onAyah: (ayah: { surah: number; ayah: number } | null) => void }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  const player = useAudioPlayer(null, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);
  const [reciterId, setReciterId] = useState(AYAH_RECITERS[0].id);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [auto, setAuto] = useState(true);
  const [repeat, setRepeat] = useState(1);
  const [minutes, setMinutes] = useState(0);
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");
  const state = useRef<PlayState>({ page, index: 0, pass: 1 });
  const stopAt = useRef<number | null>(null);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handled = useRef(false);
  const reciter = AYAH_RECITERS.find((item) => item.id === reciterId) ?? AYAH_RECITERS[0];

  // تقدير الإنترنت المستهلك: معدل بت مجلد القارئ × زمن التشغيل، يُحفظ على الجهاز فقط.
  useEffect(() => {
    if (!status.playing) return;
    const timer = setInterval(() => { void recordUsage("quran", 5, folderKbps(reciter.folder)); }, 5000);
    return () => clearInterval(timer);
  }, [status.playing, reciter.folder]);

  useEffect(() => { void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true, interruptionMode: "doNotMix" }).catch(() => undefined); }, []);

  const clearTimer = () => { if (stopTimer.current) { clearTimeout(stopTimer.current); stopTimer.current = null; } };
  const stop = useCallback((message = "") => {
    clearTimer();
    stopAt.current = null;
    setActive(false);
    onAyah(null);
    try { player.pause(); } catch { /* player may be released */ }
    setNotice(message);
  }, [onAyah, player]);

  const playCurrent = useCallback(() => {
    const verses = getQuranPage(state.current.page);
    const verse = verses[state.current.index];
    if (!verse) { stop(); return; }
    handled.current = false;
    onAyah({ surah: verse.surah, ayah: verse.ayah });
    try {
      player.replace(ayahAudioUrl(reciter.folder, verse.surah, verse.ayah));
      player.play();
      setNotice("");
    } catch { stop(t("quranListen.failed")); }
  }, [onAyah, player, reciter.folder, stop, t]);

  const start = () => {
    state.current = { page, index: 0, pass: 1 };
    clearTimer();
    if (minutes > 0) {
      stopAt.current = Date.now() + minutes * 60_000;
      stopTimer.current = setTimeout(() => stop(t("quranListen.timerDone")), minutes * 60_000);
    } else stopAt.current = null;
    setActive(true);
    playCurrent();
  };

  useEffect(() => {
    if (!active || !status.didJustFinish || handled.current) return;
    handled.current = true;
    const count = getQuranPage(state.current.page).length;
    const next = nextPlayStep(state.current, { repeat, autoTurn: auto }, count);
    if (!next || (stopAt.current !== null && Date.now() >= stopAt.current)) { stop(); return; }
    if (next.page !== state.current.page) onPage(next.page);
    state.current = next;
    playCurrent();
  }, [status.didJustFinish, active, repeat, auto, onPage, playCurrent, stop]);

  useEffect(() => () => { clearTimer(); }, []);

  return (
    <SulyCard style={{ gap: 10, borderColor: colors.gold + "66" }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
        <MaterialCommunityIcons name="headphones" size={24} color={colors.gold} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(16), textAlign: startAlign() }}>{t("quranListen.title")}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{t("quranListen.subtitle")}</Text>
        </View>
      </View>
      <Pressable onPress={() => setPickerOpen(true)} accessibilityRole="button" style={{ padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between" }}>
        <Text style={{ color: colors.text, fontWeight: "700" }}>{reciter.name}</Text>
        <Text style={{ color: colors.gold }}>{t("quranListen.change")}</Text>
      </Pressable>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7, alignItems: "center" }}>
        <TinyTag title={auto ? t("quranListen.autoOn") : t("quranListen.autoOff")} selected={auto} onPress={() => setAuto((value) => !value)} />
      </View>
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("quranListen.repeat")}</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>
        {REPEATS.map((n) => <TinyTag key={n} title={`${n}×`} selected={repeat === n} onPress={() => setRepeat(n)} />)}
      </View>
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("quranListen.timer")}</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>
        {MINUTES.map((n) => <TinyTag key={n} title={n === 0 ? t("quranListen.noTimer") : t("quranListen.minutes", { n })} selected={minutes === n} onPress={() => setMinutes(n)} />)}
      </View>
      <View style={{ flexDirection: rowDir(), gap: 8 }}>
        <View style={{ flex: 1 }}>
          <SulyButton title={active ? t("quranListen.stop") : t("quranListen.start")} onPress={() => (active ? stop() : start())} />
        </View>
      </View>
      {status.isBuffering && active ? <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{t("quranListen.loading")}</Text> : null}
      {notice ? <Text style={{ color: colors.gold, fontSize: fs(12), textAlign: startAlign() }}>{notice}</Text> : null}
      <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{t("quranListen.online")}</Text>
      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.6)", padding: 12 }}>
          <View style={{ backgroundColor: colors.surface, borderRadius: 20, maxHeight: "75%", padding: 15 }}>
            <ScrollView>
              {AYAH_RECITERS.map((item) => (
                <Pressable key={item.id} onPress={() => { setReciterId(item.id); setPickerOpen(false); if (active) stop(); }} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
                  <Text style={{ color: reciterId === item.id ? colors.gold : colors.text, fontWeight: "700", textAlign: startAlign() }}>{item.name}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable onPress={() => setPickerOpen(false)} style={{ paddingTop: 12 }}><Text style={{ color: colors.gold, textAlign: "center", fontWeight: "700" }}>{t("quranListen.close")}</Text></Pressable>
          </View>
        </View>
      </Modal>
    </SulyCard>
  );
}
