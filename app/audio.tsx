import { fs } from "@/lib/typography";
import { useEffect, useMemo, useRef, useState } from "react";
import { useInnerBack } from "@/hooks/use-inner-back";
import { ActivityIndicator, Platform, Pressable, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import { useRouter } from "expo-router";
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { SpinningDisc } from "@/components/spinning-disc";
import { AppScreen, ScreenHeading, SulyCard, SulyButton, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { QURAN_SURAHS } from "@/lib/quran";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { ASSUMED_KBPS, formatBytes, monthKey, readUsage, recordUsage, totalBytes, type UsageKind, type UsageStore } from "@/lib/audio-usage";
import { SLEEP_TIMER_OPTIONS, remainingMinutes, sleepDeadline } from "@/lib/sleep-timer";
import { pick } from "@/lib/i18n/localize";
import { getLang } from "@/lib/i18n/core";
import { SURAH_NAMES_EN } from "@/lib/content/en/surah-names";

type Moshaf = { id: number; name: string; server: string; surah_total: number; surah_list?: string };
type Reciter = { id: number; name: string; moshaf?: Moshaf[] };
type RadioStation = { id: string; name: string; country: string; flag: string; city: string; description: string; url: string; sourceLabel: string };
type SavedTrack = { key: string; reciterId: number; reciterName: string; surahId: number; surahName: string; uri: string; remoteUrl: string; savedAt: number };

const API = "https://mp3quran.net/api/v3";
const DOWNLOADS_KEY = "@rafik_audio_downloads_v1";
const officialRadioStations = (): RadioStation[] => [
  { id: "egypt-cairo", name: pick("إذاعة القرآن الكريم من القاهرة", "Holy Quran Radio, Cairo"), country: pick("جمهورية مصر العربية", "Arab Republic of Egypt"), flag: "🇪🇬", city: pick("القاهرة • ماسبيرو", "Cairo • Maspero"), description: pick("تلاوات كبار القراء المصريين، وبرامج التفسير والفتاوى والأسرة والمجتمع على مدار اليوم.", "Recitations by great Egyptian reciters, plus tafsir, fatwa, family and community programs all day."), url: "https://stream.radiojar.com/8s5u5tpdtwzuv", sourceLabel: pick("بث إذاعة القاهرة", "Cairo Radio stream") },
  { id: "saudi-mecca", name: pick("إذاعة القرآن الكريم السعودية", "Saudi Holy Quran Radio"), country: pick("المملكة العربية السعودية", "Kingdom of Saudi Arabia"), flag: "🇸🇦", city: pick("مكة المكرمة", "Makkah"), description: pick("بث إذاعي قرآني سعودي متواصل، مع تلاوات وبرامج دينية من الإذاعة السعودية.", "Continuous Saudi Quran broadcast with recitations and religious programs from Saudi Radio."), url: "https://n12.radiojar.com/0tpy1h0kxtzuv", sourceLabel: pick("بث إذاعة السعودية", "Saudi Radio stream") },
];
const surahName = (id: number) => (getLang() === "en" ? SURAH_NAMES_EN[id - 1] : QURAN_SURAHS[id - 1]?.name) ?? (getLang() === "en" ? `Surah ${id}` : `سورة ${ad(id)}`);
const surahLabel = (id: number) => (getLang() === "en" ? `Surah ${surahName(id)}` : `سورة ${surahName(id)}`);
export default function AudioScreen() {
  const router = useRouter();
  const { colors } = useSulyTheme();
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [section, setSection] = useState<"reciters" | "radio" | "downloads">("reciters");
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const [stations] = useState<RadioStation[]>(officialRadioStations);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReciter, setSelectedReciter] = useState<number | null>(null);
  const [selectedMoshaf, setSelectedMoshaf] = useState<number | null>(null);
  const [selectedSurah, setSelectedSurah] = useState(1);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [trackTitle, setTrackTitle] = useState(pick("اختر قارئًا أو إذاعة", "Choose a reciter or a radio station"));
  const { t, lang } = useLanguage();
  const num = (n: number) => (lang === "ar" ? ad(n) : String(n));
  const [sleepMinutes, setSleepMinutes] = useState<number | null>(null);
  const [sleepAt, setSleepAt] = useState<number | null>(null);
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSleepTimer = () => {
    if (sleepTimerRef.current) { clearTimeout(sleepTimerRef.current); sleepTimerRef.current = null; }
    setSleepAt(null);
    setSleepMinutes(null);
  };

  const setSleepTimer = (minutes: number | null) => {
    clearSleepTimer();
    if (minutes === null) return;
    setSleepMinutes(minutes);
    setSleepAt(sleepDeadline(Date.now(), minutes));
    sleepTimerRef.current = setTimeout(() => {
      player.pause();
      sleepTimerRef.current = null;
      setSleepAt(null);
      setSleepMinutes(null);
      setNotice(t("sleep.fired"));
    }, minutes * 60_000);
  };

  const [usage, setUsage] = useState<UsageStore>({});
  const usageKindRef = useRef<UsageKind | null>(null);
  useEffect(() => { void readUsage().then(setUsage); }, []);
  useEffect(() => {
    if (!status.playing) return;
    const timer = setInterval(() => {
      const kind = usageKindRef.current;
      if (!kind) return;
      void recordUsage(kind, 5).then(setUsage);
    }, 5000);
    return () => clearInterval(timer);
  }, [status.playing]);
  useEffect(() => () => { if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current); }, []);
  const [trackArtist, setTrackArtist] = useState(pick("رفيقك نحو الالتزام", "Rafeeq Al-Darb, your companion to commitment"));
  const [isLive, setIsLive] = useState(false);
  const [savedTracks, setSavedTracks] = useState<SavedTrack[]>([]);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);

  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true, interruptionMode: "doNotMix" }).catch(() => setNotice(pick("تعذر تهيئة الصوت على هذا الجهاز.", "Could not set up audio on this device.")));
    void AsyncStorage.getItem(DOWNLOADS_KEY).then((value) => {
      if (value) setSavedTracks(JSON.parse(value) as SavedTrack[]);
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetch(`${API}/reciters?language=ar`).then((r) => { if (!r.ok) throw new Error("reciters"); return r.json(); })
      .then((reciterData) => {
        if (!active) return;
        const list: Reciter[] = Array.isArray(reciterData?.reciters) ? reciterData.reciters : [];
        setReciters(list);
      }).catch(() => { if (active) setError(pick("تعذر تحميل مكتبة القراء. تحقق من الإنترنت وحاول مرة أخرى.", "Could not load the reciters library. Check your connection and try again.")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);


  const reciter = reciters.find((item) => item.id === selectedReciter) ?? reciters[0];
  const moshaf = reciter?.moshaf?.find((item) => item.id === selectedMoshaf) ?? reciter?.moshaf?.[0];
  const availableSurahs = useMemo(() => {
    if (!moshaf) return [];
    const ids = moshaf?.surah_list?.split(",").map((value) => Number(value)).filter((value) => Number.isInteger(value) && value >= 1 && value <= 114);
    return ids?.length ? ids : Array.from({ length: Math.min(114, moshaf?.surah_total ?? 114) }, (_, index) => index + 1);
  }, [moshaf]);
  const filteredReciters = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return reciters.filter((item) => !term || item.name.toLocaleLowerCase().includes(term));
  }, [reciters, search]);

  const persistTracks = async (items: SavedTrack[]) => {
    setSavedTracks(items);
    await AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(items));
  };

  const playUrl = async (url: string | undefined, title: string, artist: string, live: boolean) => {
    if (!url || !(/^(https:\/\/|file:\/\/)/i.test(url))) { setNotice(pick("رابط الصوت غير متاح أو غير آمن.", "The audio link is unavailable or unsafe.")); return; }
    try {
      setNotice(pick("جارٍ تجهيز الصوت...", "Preparing audio..."));
      setTrackTitle(title);
      setTrackArtist(artist);
      setIsLive(live);
      usageKindRef.current = /^file:/i.test(url) ? null : live ? "radio" : "reciter";
      player.pause();
      player.replace(url);
      player.setActiveForLockScreen(true, { title, artist, albumTitle: "Rafeeq Al-Darb" }, { isLiveStream: live });
      player.play();
      setNotice("");
    } catch { setNotice(pick("تعذر تشغيل هذا المصدر. جرّب مصدرًا آخر.", "Could not play this source. Try another one.")); }
  };

  const playSurah = (surahId = selectedSurah, selected = reciter, edition = moshaf, localUri?: string) => {
    if (!selected || !edition?.server) { setNotice(pick("اختر قارئًا ومصحفًا صوتيًا أولًا.", "Choose a reciter and a recording first.")); return; }
    const remoteUrl = `${edition.server.replace(/\/$/, "")}/${surahId.toString().padStart(3, "0")}.mp3`;
    setSelectedSurah(surahId);
    void playUrl(localUri ?? remoteUrl, surahLabel(surahId), selected.name, false);
  };

  const playSaved = (track: SavedTrack) => {
    setTrackTitle(track.surahName);
    setTrackArtist(track.reciterName);
    setIsLive(false);
    usageKindRef.current = null;
    try {
      player.pause();
      player.replace(track.uri);
      player.setActiveForLockScreen(true, { title: track.surahName, artist: track.reciterName, albumTitle: "Rafeeq Al-Darb" });
      player.play();
      setNotice("");
    } catch { setNotice(pick("تعذر تشغيل الملف المحفوظ.", "Could not play the saved file.")); }
  };

  const downloadSurah = async (surahId: number, selected = reciter, edition = moshaf) => {
    if (Platform.OS === "web") { setNotice(pick("تنزيل الملفات للاستخدام دون إنترنت متاح في نسخة أندرويد حاليًا.", "Downloading for offline use is currently available on Android only.")); return; }
    if (!selected || !edition?.server || !FileSystem.documentDirectory) return;
    const key = `${selected.id}-${edition.id}-${surahId}`;
    if (savedTracks.some((track) => track.key === key)) { setNotice(pick("السورة محفوظة بالفعل على جهازك.", "This surah is already saved on your device.")); return; }
    const remoteUrl = `${edition.server.replace(/\/$/, "")}/${surahId.toString().padStart(3, "0")}.mp3`;
    try {
      setDownloadingKey(key);
      setNotice(pick("جارٍ تنزيل السورة وحفظها على الجهاز...", "Downloading the surah and saving it to your device..."));
      const folder = `${FileSystem.documentDirectory}recitations/`;
      const folderInfo = await FileSystem.getInfoAsync(folder);
      if (!folderInfo.exists) await FileSystem.makeDirectoryAsync(folder, { intermediates: true });
      const localUri = `${folder}${key}.mp3`;
      const result = await FileSystem.downloadAsync(remoteUrl, localUri);
      const item: SavedTrack = {
        key, reciterId: selected.id, reciterName: selected.name, surahId,
        surahName: surahLabel(surahId),
        uri: result.uri, remoteUrl, savedAt: Date.now(),
      };
      await persistTracks([item, ...savedTracks]);
      setNotice(pick("تم تنزيل السورة. يمكنك سماعها الآن من المحفوظات دون اتصال بالإنترنت.", "Surah downloaded. You can now listen to it offline from Saved."));
    } catch {
      setNotice(pick("فشل التنزيل. تأكد من الإنترنت ومساحة الجهاز وحاول مرة أخرى.", "Download failed. Check your connection and device storage and try again."));
    } finally { setDownloadingKey(null); }
  };

  const deleteSaved = async (track: SavedTrack) => {
    try { await FileSystem.deleteAsync(track.uri, { idempotent: true }); } catch { /* file may already be absent */ }
    await persistTracks(savedTracks.filter((item) => item.key !== track.key));
    setNotice(pick("تم حذف النسخة المحفوظة من الجهاز.", "The saved copy was deleted from your device."));
  };

  const stopAudio = () => {
    clearSleepTimer();
    player.pause();
    void player.seekTo(0).catch(() => undefined);
    player.clearLockScreenControls();
    setNotice(pick("تم إيقاف التشغيل.", "Playback stopped."));
  };
  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  };
  const returnToReciters = () => {
    setSelectedReciter(null);
    setSelectedMoshaf(null);
    setSelectedSurah(1);
  };

  useInnerBack(!!selectedReciter && section === "reciters", returnToReciters);

  return (
    <AppScreen floatingBackOnPress={selectedReciter && section === "reciters" ? returnToReciters : null}>
      <ScreenHeading title={pick("التلاوات والإذاعة", "Recitations and Radio")} subtitle={pick("استمع إلى القرآن الكريم", "Listen to the Holy Quran")} showBack onBack={selectedReciter && section === "reciters" ? returnToReciters : undefined} />
      <View style={{ flexDirection: rowDir(), gap: 7 }}>
        <View style={{ flex: 1 }}><SulyButton title={pick("القراء", "Reciters")} secondary={section !== "reciters"} onPress={() => { setSection("reciters"); setSelectedReciter(null); }} /></View>
        <View style={{ flex: 1 }}><SulyButton title={pick("الإذاعة", "Radio")} secondary={section !== "radio"} onPress={() => setSection("radio")} /></View>
        <View style={{ flex: 1 }}><SulyButton title={`${pick("المحفوظات", "Saved")} ${savedTracks.length ? `(${ad(savedTracks.length)})` : ""}`} secondary={section !== "downloads"} onPress={() => setSection("downloads")} /></View>
      </View>

      <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(17), textAlign: "center" }}>{pick("مشغل Rafeeq Al-Darb الصوتي", "Rafeeq Al-Darb audio player")}</Text>
        <View style={{ alignItems: "center", paddingVertical: 12 }}>
          <View style={{ width: 224, height: 224, alignItems: "center", justifyContent: "center" }}>
            <SpinningDisc spinning={status.playing} style={{ width: 208, height: 208, borderRadius: 104, backgroundColor: "#101114", borderWidth: 7, borderColor: "#292A2E", alignItems: "center", justifyContent: "center" }}>
              {[180, 156, 132, 108, 84].map((size) => <View key={size} style={{ position: "absolute", width: size, height: size, borderRadius: size / 2, borderWidth: 1, borderColor: "#414247" }} />)}
              <View style={{ width: 78, height: 78, borderRadius: 39, backgroundColor: colors.gold, borderWidth: 5, borderColor: "#E8D18A", alignItems: "center", justifyContent: "center" }}><Text style={{ color: "#151515", fontSize: fs(25), fontWeight: "900" }}>{pick("ر", "R")}</Text><Text style={{ color: "#272014", fontSize: fs(8), fontWeight: "800" }}>{pick("رفيقك الصوتي", "Rafeeq Al-Darb Audio")}</Text></View>
            </SpinningDisc>
            <View style={{ position: "absolute", right: 0, top: 2, width: 82, height: 10, borderRadius: 6, backgroundColor: "#B7B7B7", transform: [{ rotate: "43deg" }], borderWidth: 1, borderColor: "#555" }}><View style={{ position: "absolute", right: -3, top: -4, width: 17, height: 17, borderRadius: 9, backgroundColor: "#D4AF37" }} /></View>
          </View>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(16), textAlign: "center" }}>{trackTitle}</Text>
          <Text style={{ color: colors.muted, marginTop: 4, textAlign: "center" }}>{trackArtist}</Text>
          <Text style={{ color: status.playing ? colors.gold : colors.muted, marginTop: 7, fontSize: fs(12) }}>{status.isBuffering ? pick("جارٍ التحميل...", "Loading...") : status.playing ? pick("يعمل الآن • القرص يدور", "Playing now") : pick("متوقف مؤقتًا", "Paused")}</Text>
          {!isLive && status.duration > 0 ? <View style={{ width: "100%", marginTop: 10, gap: 5 }}>
            <View style={{ height: 4, borderRadius: 4, backgroundColor: colors.border, overflow: "hidden" }}><View style={{ height: 4, width: `${Math.min(100, (status.currentTime / status.duration) * 100)}%`, backgroundColor: colors.gold }} /></View>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}><Text style={{ color: colors.muted, fontSize: fs(11) }}>{formatTime(status.currentTime)}</Text><Text style={{ color: colors.muted, fontSize: fs(11) }}>{formatTime(status.duration)}</Text></View>
          </View> : null}
          <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
            <SulyButton title={status.playing ? pick("إيقاف مؤقت", "Pause") : pick("استكمال", "Resume")} secondary onPress={() => status.playing ? player.pause() : player.play()} disabled={trackTitle === pick("اختر قارئًا أو إذاعة", "Choose a reciter or a radio station")} />
            <SulyButton title={pick("إيقاف", "Stop")} secondary onPress={stopAudio} disabled={trackTitle === pick("اختر قارئًا أو إذاعة", "Choose a reciter or a radio station")} />
          </View>
          <View style={{ width: "100%", marginTop: 14, gap: 6 }}>
            <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(13), fontWeight: "800" }}>{t("sleep.title")}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              <TinyTag title={t("sleep.off")} selected={sleepAt === null} onPress={() => setSleepTimer(null)} />
              {SLEEP_TIMER_OPTIONS.map((m) => (
                <TinyTag key={m} title={t("sleep.minutes", { n: num(m) })} selected={sleepAt !== null && sleepMinutes === m} onPress={() => setSleepTimer(m)} />
              ))}
            </View>
            {sleepAt !== null ? <Text style={{ color: colors.gold, textAlign: "center", fontSize: fs(12) }}>{t("sleep.remaining", { n: num(remainingMinutes(sleepAt, Date.now())) })}</Text> : null}
          </View>
          <View style={{ width: "100%", marginTop: 10, gap: 4 }}>
            <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(13), fontWeight: "800" }}>{t("usage.title")}</Text>
            {(["radio", "reciter", "quran"] as const).map((kind) => {
              const f = formatBytes((usage[monthKey()] ?? { radio: 0, reciter: 0, quran: 0 })[kind]);
              return <Text key={kind} style={{ color: colors.muted, textAlign: "center", fontSize: fs(12) }}>{t(`usage.${kind}`, { n: num(f.value), unit: t(`usage.unit.${f.unit}`) })}</Text>;
            })}
            <Text style={{ color: colors.gold, textAlign: "center", fontSize: fs(12), fontWeight: "700" }}>{t("usage.total", { n: num(formatBytes(totalBytes(usage[monthKey()] ?? { radio: 0, reciter: 0, quran: 0 })).value), unit: t(`usage.unit.${formatBytes(totalBytes(usage[monthKey()] ?? { radio: 0, reciter: 0, quran: 0 })).unit}`) })}</Text>
            <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(11) }}>{t("usage.note", { kbps: num(ASSUMED_KBPS.radio) })}</Text>
          </View>
        </View>
        {notice ? <Text style={{ color: colors.gold, textAlign: "center", fontSize: fs(12) }}>{notice}</Text> : null}
      </SulyCard>

      {loading && section === "reciters" ? <SulyCard><ActivityIndicator color={colors.gold} /><Text style={{ color: colors.muted, textAlign: "center" }}>{pick("تحميل مكتبة الصوت...", "Loading the audio library...")}</Text></SulyCard> : null}
      {error && section === "reciters" ? <SulyCard><Text style={{ color: colors.text, textAlign: startAlign() }}>{error}</Text><SulyButton title={pick("إعادة المحاولة", "Try again")} secondary onPress={() => router.replace("/audio")} /></SulyCard> : null}

      {!loading && !error && section === "reciters" && !selectedReciter ? <>
        <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(18), textAlign: startAlign() }}>{pick("اختر القارئ", "Choose a reciter")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("صور متاحة لبعض القراء، وباقي القراء يظهر لهم رمز تعريفي بدل صورة غير مؤكدة.", "Photos are available for some reciters. The others show an initial instead of an unverified photo.")}</Text>
          <TextInput value={search} onChangeText={setSearch} placeholder={pick("ابحث باسم القارئ...", "Search by reciter name...")} placeholderTextColor={colors.muted} style={{ color: colors.text, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 10, textAlign: startAlign(), marginTop: 10 }} />
        </SulyCard>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
          {filteredReciters.map((item) => {
                        const count = item.moshaf?.reduce((sum, edition) => sum + (edition.surah_total || 0), 0) ?? 0;
            return <Pressable key={item.id} onPress={() => { setSelectedReciter(item.id); setSelectedMoshaf(item.moshaf?.[0]?.id ?? null); setSelectedSurah(1); }} style={{ width: "48%", backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 9, alignItems: "center" }}>
              <View style={{ width: "100%", height: 128, borderRadius: 11, backgroundColor: colors.gold + "22", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.gold, fontSize: fs(42), fontWeight: "900" }}>{item.name.trim().charAt(0)}</Text><Text style={{ color: colors.muted, fontSize: fs(10) }}>{pick("القارئ", "Reciter")}</Text></View>
              <Text numberOfLines={2} style={{ color: colors.text, fontWeight: "800", textAlign: "center", marginTop: 9, minHeight: 38 }}>{item.name}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(11), marginTop: 3 }}>{pick(`${ad(item.moshaf?.length ?? 0)} مصحف • ${ad(count)} سورة متاحة`, `${item.moshaf?.length ?? 0} recordings • ${count} surahs available`)}</Text>
              <Text style={{ color: colors.gold, fontSize: fs(11), marginTop: 7 }}>{pick("عرض التلاوات ←", "View recitations →")}</Text>
            </Pressable>;
          })}
        </View>
        {filteredReciters.length === 0 ? <SulyCard><Text style={{ color: colors.muted, textAlign: "center" }}>{pick("لا يوجد قارئ بهذا الاسم.", "No reciter with this name.")}</Text></SulyCard> : null}
      </> : null}

      {!loading && !error && section === "reciters" && selectedReciter && reciter ? <>
        <SulyCard>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
            <View style={{ width: 88, height: 104, borderRadius: 12, backgroundColor: colors.gold + "22", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.gold, fontSize: fs(34), fontWeight: "900" }}>{reciter.name.charAt(0)}</Text></View>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign() }}>{reciter.name}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), marginTop: 5 }}>{pick(`${ad(availableSurahs.length)} سورة متاحة في المصحف المحدد`, `${availableSurahs.length} surahs available in the selected recording`)}</Text>
            </View>
          </View>
        </SulyCard>
        {reciter.moshaf?.length ? <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "800", textAlign: startAlign() }}>{pick("اختر الرواية أو المصحف الصوتي", "Choose the narration or recording")}</Text>
          <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7, marginTop: 9 }}>{reciter.moshaf.map((edition) => <TinyTag key={edition.id} title={edition.name} selected={selectedMoshaf === edition.id} onPress={() => { setSelectedMoshaf(edition.id); setSelectedSurah(1); }} />)}</View>
        </SulyCard> : null}
        <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(17), textAlign: startAlign() }}>{pick("سور القرآن المتاحة بصوت القارئ", "Surahs available in the reciter's voice")}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("اضغط تشغيل للاستماع، أو تنزيل لحفظ السورة على جهازك.", "Tap play to listen, or download to save the surah on your device.")}</Text>
          {availableSurahs.length ? availableSurahs.map((id) => {
            const key = `${reciter.id}-${moshaf?.id ?? 0}-${id}`;
            const saved = savedTracks.find((track) => track.key === key);
            const title = surahName(id);
            return <View key={id} style={{ flexDirection: rowDir(), alignItems: "center", borderTopWidth: 1, borderTopColor: colors.border, paddingVertical: 10, gap: 8 }}>
              <View style={{ width: 31, height: 31, borderRadius: 16, backgroundColor: colors.gold + "20", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "800" }}>{id}</Text></View>
              <View style={{ flex: 1 }}><Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>{title}</Text><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(10) }}>{saved ? pick("محفوظة على الجهاز", "Saved on device") : pick("متاحة للاستماع والتنزيل", "Available to play and download")}</Text></View>
              <Pressable onPress={() => saved ? playSurah(id, reciter, moshaf, saved.uri) : playSurah(id, reciter, moshaf)} style={{ backgroundColor: colors.gold + "20", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 }}><Text style={{ color: colors.gold, fontWeight: "800", fontSize: fs(11) }}>▶</Text></Pressable>
              <Pressable disabled={!!saved || downloadingKey === key} onPress={() => void downloadSurah(id, reciter, moshaf)} style={{ borderWidth: 1, borderColor: saved ? colors.gold : colors.border, paddingHorizontal: 9, paddingVertical: 8, borderRadius: 10, opacity: saved || downloadingKey === key ? 0.65 : 1 }}><Text style={{ color: saved ? colors.gold : colors.text, fontSize: fs(11), fontWeight: "700" }}>{downloadingKey === key ? "..." : saved ? pick("✓ تم", "✓ Done") : pick("↓ تنزيل", "↓ Download")}</Text></Pressable>
            </View>;
          }) : <Text style={{ color: colors.muted, textAlign: "center", paddingVertical: 18 }}>{pick("لا توجد تسجيلات كاملة متاحة لهذا القارئ في المصدر حاليًا.", "No complete recordings are currently available for this reciter in the source.")}</Text>}
        </SulyCard>
      </> : null}

      {section === "downloads" ? <SulyCard>
        <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(18), textAlign: startAlign() }}>{pick("التلاوات المحفوظة على جهازك", "Recitations saved on your device")}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("يمكنك تشغيل هذه الملفات دون اتصال بالإنترنت. التنزيلات محفوظة داخل مساحة التطبيق.", "You can play these files offline. Downloads are stored inside the app.")}</Text>
        {savedTracks.length ? savedTracks.map((track) => <View key={track.key} style={{ flexDirection: rowDir(), alignItems: "center", gap: 8, borderTopWidth: 1, borderTopColor: colors.border, paddingVertical: 11 }}>
          <View style={{ flex: 1 }}><Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "800" }}>{track.surahName}</Text><Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>{track.reciterName}</Text></View>
          <Pressable onPress={() => playSaved(track)} style={{ backgroundColor: colors.gold + "20", borderRadius: 10, padding: 9 }}><Text style={{ color: colors.gold }}>{pick("▶ تشغيل", "▶ Play")}</Text></Pressable>
          <Pressable onPress={() => void deleteSaved(track)} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 9 }}><Text style={{ color: colors.muted }}>{pick("حذف", "Delete")}</Text></Pressable>
        </View>) : <Text style={{ color: colors.muted, textAlign: "center", paddingVertical: 20 }}>{pick("لا توجد سور محفوظة بعد. افتح قارئًا واضغط تنزيل بجانب السورة.", "No saved surahs yet. Open a reciter and tap download next to a surah.")}</Text>}
      </SulyCard> : null}

      {section === "radio" ? <>
        <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "900", fontSize: fs(19), textAlign: startAlign() }}>{pick("إذاعات القرآن الكريم الرسمية", "Official Holy Quran radio stations")}</Text>
          <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20), marginTop: 5 }}>{pick("هنا تسمع الإذاعة ببرامجها وفقراتها المباشرة، لا قناة قارئ واحد. اختر الدولة واضغط على الإذاعة للتشغيل داخل التطبيق.", "Here you hear the station with its live programs and segments, not a single reciter's channel. Choose a country and tap the station to play it in the app.")}</Text>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 7, marginTop: 12 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.gold }} />
            <Text style={{ color: colors.muted, fontSize: fs(11) }}>{pick("بث مباشر • يحتاج اتصال بالإنترنت", "Live broadcast • needs an internet connection")}</Text>
          </View>
        </SulyCard>
        {stations.map((station) => {
          const selected = trackTitle === station.name;
          return <Pressable key={station.id} onPress={() => void playUrl(station.url, station.name, station.country, true)} style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: selected ? colors.gold : colors.border, borderRadius: 18, padding: 15, marginBottom: 10 }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 12 }}>
              <View style={{ width: 58, height: 58, borderRadius: 15, backgroundColor: colors.gold + "18", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.gold + "55" }}>
                <Text style={{ fontSize: fs(31) }}>{station.flag}</Text>
              </View>
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Text style={{ color: selected ? colors.gold : colors.text, fontSize: fs(16), fontWeight: "900", textAlign: startAlign() }}>{station.name}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(11), marginTop: 4, textAlign: startAlign() }}>{station.country}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(10), marginTop: 3, textAlign: startAlign() }}>{station.city}</Text>
              </View>
              <View style={{ width: 38, height: 38, borderRadius: 20, backgroundColor: selected && status.playing ? colors.gold : colors.gold + "20", alignItems: "center", justifyContent: "center" }}>
                <Text style={{ color: selected && status.playing ? "#111111" : colors.gold, fontWeight: "900", fontSize: fs(15) }}>{selected && status.playing ? "Ⅱ" : "▶"}</Text>
              </View>
            </View>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), lineHeight: fs(19), marginTop: 12 }}>{station.description}</Text>
            <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: colors.border, marginTop: 12, paddingTop: 10 }}>
              <Text style={{ color: selected ? colors.gold : colors.muted, fontSize: fs(11), fontWeight: "700" }}>{selected && status.playing ? pick("يُبث الآن على المشغل", "Now playing in the player") : pick("اضغط للاستماع مباشرة", "Tap to listen live")}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(10) }}>{station.sourceLabel}</Text>
            </View>
          </Pressable>;
        })}
        <Text style={{ color: colors.muted, fontSize: fs(10), textAlign: "center", lineHeight: fs(17) }}>{pick("قد تتوقف روابط البث مؤقتًا إذا غيّر مزود الإذاعة عنوان البث. نعرض الإذاعات الوطنية فقط في هذا القسم، وتظل إذاعات القراء المنفردة خارج هذه القائمة.", "Stream links may stop temporarily if the broadcaster changes its stream address. This section shows national stations only; single-reciter stations are not listed.")}</Text>
      </> : null}
      <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: "center" }}>{pick("مصادر التلاوات: موقع القرآن الكريم للتلاوات • صور القراء المتاحة من ويكيميديا كومنز. الملفات المحفوظة تبقى داخل التطبيق حتى تحذفها.", "Recitation sources: the Quran.com recitations site • reciter photos where available from Wikimedia Commons. Saved files stay inside the app until you delete them.")}</Text>
    </AppScreen>
  );
}
