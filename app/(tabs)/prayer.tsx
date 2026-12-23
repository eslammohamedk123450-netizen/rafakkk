import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { activatePrayerNotifications, localDateKey, useAppStore, type AdhanSoundId, type PrayerId } from "@/lib/app-store";
import { calculatePrayerTimes, formatPrayerTime, PRAYER_LABELS, CALCULATION_METHODS } from "@/lib/prayer/calculations";
import { dateFromKey, shiftDateKey } from "@/lib/prayer/dates";
import { requestNotificationPermission } from "@/lib/notifications";
import { REMOTE_ADHAN_ENABLED, downloadAdhanTone, isAdhanDownloaded, isRemoteAdhanSound, localAdhanUri, remoteAdhanUrl } from "@/lib/adhan-tones";
import { ADHAN_SOUND_FILES } from "@/lib/notifications/plan";
import { previewAdhanSound as playNativeAdhanPreview, stopAdhanPreview } from "@/lib/adhan-native";
import bundledAdhanSource from "@/lib/adhan-preview-source";
import { rowDir, startAlign, t } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { getLang } from "@/lib/i18n/core";

const NAFILAH = [
  { id: "rawatib", label: "السنن الرواتب", en: "Regular sunnah prayers" },
  { id: "duha", label: "الضحى", en: "Duha" },
  { id: "witr", label: "الوتر", en: "Witr" },
  { id: "qiyam", label: "قيام الليل", en: "Night prayer" },
];

const PRAYER_TOOLS = [
  { title: "اتجاه القبلة", en: "Qibla direction", icon: "compass-outline", route: "/qibla" },
  { title: "شرح الصلاة", en: "Prayer guide", icon: "book-open-page-variant", route: "/prayer-guide" },
  { title: "التقويم الهجري", en: "Hijri calendar", icon: "calendar-month-outline", route: "/hijri-calendar" },
] as const;

// الصوت المضمّن يُقرأ من مورد الإشعار نفسه (res/raw) عبر المسار الأصلي، فلا نسخة ثانية
// من الملف داخل الحزمة. على الويب يبقى الملف أصلًا واحدًا يستعمله المشغّل.
const ADHAN_SOUNDS = [
  { id: "adhan_1", label: "المؤذن الأول", en: "First muezzin", remote: false },
  { id: "adhan_2", label: "المؤذن الثاني", en: "Second muezzin", remote: true },
  { id: "adhan_3", label: "المؤذن الثالث", en: "Third muezzin", remote: true },
] as const;

type ToneState = { ready: boolean; downloading: boolean; progress: number };
const IDLE_TONE: ToneState = { ready: false, downloading: false, progress: 0 };
const READY_TONE: ToneState = { ready: true, downloading: false, progress: 1 };

// الأصوات الإضافية لا تُعرض حتى تُحسم حقوقها (lib/adhan-tones-core).
const ADHAN_OPTIONS = ADHAN_SOUNDS.filter((sound) => !sound.remote || REMOTE_ADHAN_ENABLED);

const PRAYER_IDS = Object.keys(PRAYER_LABELS) as PrayerId[];

function arabicDigits(value: number) {
  if (getLang() === "en") return String(value);
  return String(value).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

function formatCountdown(target: Date, now: number) {
  const seconds = Math.max(0, Math.floor((target.getTime() - now) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  return [hours, minutes, remainder].map((value) => arabicDigits(value).padStart(2, getLang() === "en" ? "0" : "٠")).join(":");
}

/** العدّ التنازلي له مؤقته الخاص حتى لا تُعاد رسم تبويب الصلاة كله كل ثانية. */
function Countdown({ target, style }: { target: Date; style: object }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [target]);
  return <Text style={style}>{formatCountdown(target, now)}</Text>;
}

export default function PrayerScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const todayKey = localDateKey(new Date(), store.location?.timeZone);
  const [selectedDay, setSelectedDay] = useState(todayKey);
  const [boundary, setBoundary] = useState(0);
  const [soundPickerOpen, setSoundPickerOpen] = useState(false);
  const [playingSound, setPlayingSound] = useState<AdhanSoundId | null>(null);
  const [alertNotice, setAlertNotice] = useState("");
  const selectedSound = store.notificationPrefs.adhanSound ?? "adhan_1";
  // الويب وحده يحتاج مشغّلًا بملف مضمّن؛ أندرويد يعاين عبر المسار الأصلي.
  const web = Platform.OS === "web";
  const player = useAudioPlayer(bundledAdhanSource);
  const playerStatus = useAudioPlayerStatus(player);
  const [tones, setTones] = useState<Record<string, ToneState>>({});
  const [toneWarning, setToneWarning] = useState(false);

  // حالة الأصوات المحمّلة على الجهاز (المؤذن الثاني والثالث) عند فتح الشاشة.
  useEffect(() => {
    let alive = true;
    for (const sound of ADHAN_SOUNDS) {
      if (!sound.remote) continue;
      void isAdhanDownloaded(sound.id).then((ready) => {
        if (alive) setTones((current) => ({ ...current, [sound.id]: { ready, downloading: false, progress: ready ? 1 : 0 } }));
      });
    }
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => () => stopAdhanPreview(), []);

  // صوت مختار لكن ملفه غير موجود على الجهاز: يُنبَّه أنه سيُسمع المؤذن الأول حتى يُحمَّل.
  useEffect(() => {
    if (!isRemoteAdhanSound(selectedSound)) {
      setToneWarning(false);
      return;
    }
    const tone = tones[selectedSound];
    if (!tone || tone.downloading) return;
    setToneWarning(!tone.ready);
  }, [selectedSound, tones]);

  const log = store.prayerLogs[selectedDay] ?? {};
  const completedCount = Object.values(log).filter((value) => value === "completed").length;
  const times = useMemo(() => store.location ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(selectedDay), store.calculationMethod, store.asrSchool, store.prayerOffsets) : null, [store.location, store.calculationMethod, store.asrSchool, store.prayerOffsets, selectedDay]);
  const todayTimes = useMemo(() => store.location ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(todayKey), store.calculationMethod, store.asrSchool, store.prayerOffsets) : null, [store.location, store.calculationMethod, store.asrSchool, store.prayerOffsets, todayKey]);
  const nextPrayer = useMemo(() => {
    if (!store.location || !todayTimes) return null;
    const next = PRAYER_IDS
      .map((id) => ({ id, time: todayTimes[id] }))
      .filter((item) => item.time.getTime() > Date.now())
      .sort((a, b) => a.time.getTime() - b.time.getTime())[0];
    if (next) return next;
    const tomorrow = calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(shiftDateKey(todayKey, 1)), store.calculationMethod, store.asrSchool, store.prayerOffsets);
    return { id: "fajr" as PrayerId, time: tomorrow.fajr };
  }, [store.location, store.calculationMethod, store.asrSchool, store.prayerOffsets, todayTimes, todayKey, boundary]);
  // إعادة حساب الصلاة القادمة مرة واحدة عند حلول موعدها بدل كل ثانية.
  const nextTime = nextPrayer?.time.getTime() ?? null;
  useEffect(() => {
    if (nextTime === null) return;
    const timer = setTimeout(() => setBoundary((value) => value + 1), Math.min(2_000_000_000, Math.max(1000, nextTime - Date.now() + 500)));
    return () => clearTimeout(timer);
  }, [nextTime]);
  const dateLabel = new Intl.DateTimeFormat(getLang() === "en" ? "en-US" : "ar-EG-u-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(dateFromKey(selectedDay));

  const togglePrayer = (id: PrayerId) => {
    const next = { ...log };
    if (next[id] === "completed") delete next[id];
    else next[id] = "completed";
    updateStore((current) => ({ ...current, prayerLogs: { ...current.prayerLogs, [selectedDay]: next } }));
  };

  const togglePrayerAlert = async (id: PrayerId) => {
    const currentPreference = store.notificationPrefs.prayers[id];
    const enabling = !currentPreference.enabled;
    setAlertNotice("");
    if (Platform.OS === "web") {
      setAlertNotice(pick("التنبيهات متاحة على تطبيق أندرويد.", "Notifications are available in the Android app."));
      return;
    }
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setAlertNotice(pick("لم يُمنح إذن التنبيهات. يمكنك تفعيله من إعدادات الهاتف.", "Notification permission was not granted. You can turn it on in the phone settings."));
        return;
      }
      updateStore((current) => {
        const activated = activatePrayerNotifications(current);
        return {
          ...activated,
          notificationPrefs: {
            ...activated.notificationPrefs,
            prayers: {
              ...activated.notificationPrefs.prayers,
              [id]: { ...activated.notificationPrefs.prayers[id], enabled: true },
            },
          },
        };
      });
      return;
    }
    updateStore((current) => ({
      ...current,
      notificationPrefsVersion: 2,
      notificationPrefs: {
        ...current.notificationPrefs,
        prayers: {
          ...current.notificationPrefs.prayers,
          [id]: { ...current.notificationPrefs.prayers[id], enabled: false },
        },
      },
    }));
  };

  const selectAdhanSound = (id: AdhanSoundId) => {
    updateStore((current) => ({
      ...current,
      notificationPrefs: { ...current.notificationPrefs, adhanSound: id },
    }));
  };

  const setTone = (id: string, next: ToneState) => setTones((current) => ({ ...current, [id]: next }));

  // على الويب لا يوجد تخزين ملفات للتطبيق: الصوت يُبثّ من رابط الإصدار، فلا حالة تحميل.
  const toneOf = (id: string, remote: boolean): ToneState => (!remote || web ? READY_TONE : tones[id] ?? IDLE_TONE);

  // يحمّل صوتًا غير مضمّن ويخزّنه على الجهاز. يعيد النجاح، ولا يختاره من نفسه.
  const startToneDownload = async (id: AdhanSoundId): Promise<boolean> => {
    setTone(id, { ready: false, downloading: true, progress: 0 });
    const ok = await downloadAdhanTone(id, (ratio) => setTone(id, { ready: false, downloading: true, progress: ratio }));
    if (ok) {
      setTone(id, { ready: true, downloading: false, progress: 1 });
      setAlertNotice("");
      return true;
    }
    setTone(id, IDLE_TONE);
    setAlertNotice(pick("تعذر تحميل صوت الأذان، تحقق من الإنترنت وحاول مرة أخرى.", "Could not download the adhan voice. Check your connection and try again."));
    return false;
  };

  // لا يُختار صوت إلا وهو موجود على الجهاز، فلا يأتي يوم أذان على ملف ناقص.
  const chooseAdhanSound = async (id: AdhanSoundId) => {
    if (isRemoteAdhanSound(id) && !web && !tones[id]?.ready) {
      if (tones[id]?.downloading) return;
      if (!(await startToneDownload(id))) return;
    }
    selectAdhanSound(id);
  };

  const loudAdhan = store.notificationPrefs.adhanLoud !== false;
  const toggleLoudAdhan = () => {
    updateStore((current) => ({
      ...current,
      notificationPrefs: { ...current.notificationPrefs, adhanLoud: current.notificationPrefs.adhanLoud === false },
    }));
  };

  const stopPreview = () => {
    stopAdhanPreview();
    if (web) player.pause();
    setPlayingSound(null);
  };

  const previewAdhanSound = (id: AdhanSoundId) => {
    const item = ADHAN_SOUNDS.find((sound) => sound.id === id);
    if (!item) return;
    if (playingSound === id) {
      stopPreview();
      return;
    }
    const path = item.remote ? localAdhanUri(id) : null;
    const streamUrl = item.remote ? remoteAdhanUrl(id) : null;
    if (web) player.pause();
    // أندرويد: المسار الأصلي يشغّل المورد المضمّن أو الملف المحمّل، بلا نسخة ثانية في الحزمة.
    if (playNativeAdhanPreview(ADHAN_SOUND_FILES[id], path)) {
      setPlayingSound(id);
      return;
    }
    // الويب (أو جهاز بلا الوحدة الأصلية): مشغّل expo-audio من الملف المحمّل أو رابط الصوت.
    const source = path ?? streamUrl ?? bundledAdhanSource;
    if (!source) return;
    player.pause();
    player.replace(source);
    player.seekTo(0);
    player.play();
    setPlayingSound(id);
  };

  const toggleNafl = (id: string) => {
    const current = store.naflLogs[selectedDay] ?? [];
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    updateStore((state) => ({ ...state, naflLogs: { ...state.naflLogs, [selectedDay]: next } }));
  };

  return (
    <AppScreen>
      <ScreenHeading title={pick("الصلاة", "Prayer")} subtitle={pick("مواقيتك وسجلّك اليومي", "Your prayer times and daily log")} action={<Pressable onPress={() => router.push("/settings")} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}><MaterialCommunityIcons name="cog-outline" size={22} color={colors.gold} /></Pressable>} />

      {nextPrayer && store.location ? (
        <View style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 22, padding: 20, gap: 7 }}>
          <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(13), fontWeight: "600" }}>{pick("الصلاة القادمة", "Next prayer")}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(25), fontWeight: "800" }}>{PRAYER_LABELS[nextPrayer.id]}</Text>
          <Text style={{ color: colors.text, textAlign: startAlign(), fontSize: fs(17), fontWeight: "700" }}>{formatPrayerTime(nextPrayer.time, store.location.timeZone)}</Text>
          <Countdown target={nextPrayer.time} style={{ color: colors.gold, textAlign: startAlign(), fontSize: fs(27), fontWeight: "800", fontVariant: ["tabular-nums"] }} />
          <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.24)", marginVertical: 3 }} />
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 7 }}>
            <Text style={{ color: colors.text, fontSize: fs(13) }}>{store.location.name}</Text>
            <MaterialCommunityIcons name="map-marker-outline" size={17} color={colors.muted} />
          </View>
        </View>
      ) : null}

      {Platform.OS !== "web" ? (
      <Pressable onPress={() => router.push("/permissions" as never)} accessibilityRole="button" style={{ minHeight: 48, borderRadius: 14, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <MaterialCommunityIcons name="shield-check-outline" size={22} color={colors.gold} />
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(15) }}>{t("adhanGuard.title")}</Text>
      </Pressable>
      ) : null}
      <SulyCard>
        <Pressable onPress={() => setSoundPickerOpen((open) => !open)} style={{ minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name={soundPickerOpen ? "chevron-up" : "chevron-down"} size={20} color={colors.gold} />
            <Text style={{ color: colors.gold, fontWeight: "700" }}>{pick(ADHAN_SOUNDS.find((sound) => sound.id === selectedSound)?.label ?? "المؤذن الأول", ADHAN_SOUNDS.find((sound) => sound.id === selectedSound)?.en ?? "First muezzin")}</Text>
          </View>
          <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "700" }}>{pick("اختيار صوت الأذان", "Choose the adhan voice")}</Text>
        </Pressable>
        {soundPickerOpen ? ADHAN_OPTIONS.map((sound) => {
          const selected = selectedSound === sound.id;
          const playing = playingSound === sound.id;
          const tone = toneOf(sound.id, sound.remote);
          const actionLabel = tone.downloading
            ? arabicDigits(Math.round(tone.progress * 100)) + "٪"
            : playing
              ? pick("إيقاف", "Stop")
              : tone.ready
                ? pick("استماع", "Listen")
                : pick("تحميل", "Download");
          return (
            <View key={sound.id} style={{ minHeight: 54, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <Pressable
                onPress={() => (tone.ready ? previewAdhanSound(sound.id) : void startToneDownload(sound.id))}
                disabled={tone.downloading}
                accessibilityLabel={pick("تحميل صوت الأذان أو الاستماع إليه ", "Download or listen to the adhan voice ") + pick(sound.label, sound.en)}
                style={{ minWidth: 92, minHeight: 38, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 9, opacity: tone.downloading ? 0.7 : 1 }}
              >
                <MaterialCommunityIcons name={tone.downloading ? "progress-download" : playing ? "stop" : tone.ready ? "play" : "download-outline"} size={17} color={colors.gold} />
                <Text style={{ color: colors.text, fontSize: fs(12), fontWeight: "600" }}>{actionLabel}</Text>
              </Pressable>
              <Pressable onPress={() => void chooseAdhanSound(sound.id)} style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 9, minHeight: 44 }}>
                {sound.remote && tone.ready && !web ? (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }}>
                    <MaterialCommunityIcons name="check" size={12} color={colors.gold} />
                    <Text style={{ color: colors.muted, fontSize: fs(11) }}>{pick("محمّل", "Saved")}</Text>
                  </View>
                ) : null}
                <Text style={{ color: selected ? colors.gold : colors.text, fontWeight: selected ? "800" : "600" }}>{pick(sound.label, sound.en)}</Text>
                <MaterialCommunityIcons name={selected ? "check-circle" : "circle-outline"} size={21} color={selected ? colors.gold : colors.muted} />
              </Pressable>
            </View>
          );
        }) : null}
        {Platform.OS !== "web" ? (
        <Pressable onPress={toggleLoudAdhan} accessibilityRole="switch" accessibilityState={{ checked: loudAdhan }} style={{ minHeight: 54, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <MaterialCommunityIcons name={loudAdhan ? "toggle-switch" : "toggle-switch-off-outline"} size={34} color={loudAdhan ? colors.gold : colors.muted} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{t("adhanLoud.title")}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(18), textAlign: startAlign() }}>{t("adhanLoud.hint")}</Text>
          </View>
        </Pressable>
        ) : (
          <Text style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(18), textAlign: startAlign() }}>{pick("هنا تستمع إلى الأصوات فقط. الأذان وتنبيهات الصلاة تعمل في تطبيق أندرويد.", "Here you can only listen to the voices. The adhan and prayer alerts work in the Android app.")}</Text>
        )}
      </SulyCard>

      {alertNotice || toneWarning ? (
        <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: fs(21) }}>
          {alertNotice ||
            pick(
              "صوت الأذان المختار غير محمّل على الجهاز، سيُسمع المؤذن الأول حتى تحمّله.",
              "The selected adhan voice is not saved on this device, so the first muezzin plays until you download it.",
            )}
        </Text>
      ) : null}

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable onPress={() => setSelectedDay((day) => shiftDateKey(day, 1))} style={{ padding: 9 }}><MaterialCommunityIcons name="chevron-left" size={24} color={colors.text} /></Pressable>
          <View style={{ alignItems: "center", flex: 1 }}><Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(17), textAlign: "center" }}>{selectedDay === todayKey ? pick("اليوم", "Today") : dateLabel}</Text><Text style={{ color: colors.muted, fontSize: fs(12), marginTop: 3 }}>{dateLabel}</Text></View>
          <Pressable onPress={() => setSelectedDay((day) => shiftDateKey(day, -1))} style={{ padding: 9 }}><MaterialCommunityIcons name="chevron-right" size={24} color={colors.text} /></Pressable>
        </View>
        <Text style={{ color: colors.gold, fontSize: fs(16), fontWeight: "700", textAlign: "center" }}>{pick(`${arabicDigits(completedCount)} من ٥ صلوات مسجلة`, `${completedCount} of 5 prayers logged`)}</Text>
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: "center" }}>{pick("غير المسجل لا يعني بالضرورة أنه لم يُؤدَّ. يمكنك تعديل سجل أي يوم.", "Not logged does not necessarily mean not performed. You can edit any day's log.")}</Text>
      </SulyCard>

      {store.location ? (
        <SulyCard>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: colors.text, fontWeight: "700" }}>{pick(`مواقيت ${store.location.name}`, `Prayer times for ${store.location.name}`)}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(12) }}>{CALCULATION_METHODS.find((method) => method.id === store.calculationMethod)?.label ?? pick("طريقة الحساب المصرية", "Egyptian calculation method")}</Text>
          </View>
          {PRAYER_IDS.map((id) => {
            const completed = log[id] === "completed";
            const alertEnabled = store.notificationPrefs.prayers[id]?.enabled ?? false;
            return (
              <View key={id} style={{ minHeight: 62, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", paddingVertical: 7, gap: 10 }}>
                <Pressable onPress={() => togglePrayer(id)} accessibilityRole="checkbox" accessibilityState={{ checked: completed }} style={{ flex: 1, minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
                    <MaterialCommunityIcons name={completed ? "check-circle" : "circle-outline"} size={23} color={completed ? colors.gold : colors.muted} />
                    <Text style={{ color: completed ? colors.gold : colors.muted, fontSize: fs(12) }}>{completed ? pick("سُجّلت", "Logged") : pick("غير مسجلة", "Not logged")}</Text>
                  </View>
                  <View style={{ flex: 1, alignItems: "flex-end", marginRight: 8 }}>
                    <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(16) }}>{PRAYER_LABELS[id]}</Text>
                    {times ? <Text style={{ color: colors.muted, fontSize: fs(13), marginTop: 2 }}>{formatPrayerTime(times[id], store.location?.timeZone)}</Text> : null}
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => togglePrayerAlert(id)}
                  disabled={Platform.OS === "web"}
                  accessibilityRole="button"
                  accessibilityLabel={pick(`تنبيه صلاة ${PRAYER_LABELS[id]}`, `${PRAYER_LABELS[id]} prayer alert`)}
                  accessibilityState={{ disabled: Platform.OS === "web", checked: alertEnabled }}
                  style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: alertEnabled ? colors.surface : "transparent", borderWidth: 1, borderColor: alertEnabled ? colors.gold : colors.border, alignItems: "center", justifyContent: "center", opacity: Platform.OS === "web" ? 0.5 : 1 }}
                >
                  <MaterialCommunityIcons name={alertEnabled ? "bell-ring-outline" : "bell-outline"} size={21} color={alertEnabled ? colors.gold : colors.muted} />
                </Pressable>
              </View>
            );
          })}
          {Platform.OS === "web" ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12) }}>{pick("التنبيهات متاحة على تطبيق أندرويد.", "Notifications are available in the Android app.")}</Text> : null}
        </SulyCard>
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "700", fontSize: fs(17), textAlign: startAlign() }}>{pick("أضف مدينتك لحساب المواقيت", "Add your city to calculate prayer times")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("يمكنك السماح باستخدام موقعك أو اختيار مدينة يدويًا. يعمل الحساب على الجهاز ولا يحتاج إلى اتصال.", "You can allow location access or choose a city manually. Calculation runs on the device and needs no connection.")}</Text>
          <SulyButton title={pick("إعداد الموقع وطريقة الحساب", "Set location and calculation method")} onPress={() => router.push("/settings")} />
        </SulyCard>
      )}

      <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "700", textAlign: startAlign(), marginTop: 2 }}>{pick("أدوات الصلاة", "Prayer tools")}</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {PRAYER_TOOLS.map((item) => (
          <Pressable key={item.route} onPress={() => router.push(item.route)} accessibilityRole="button" style={{ flex: 1, minWidth: "30%", minHeight: 100, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, padding: 12, justifyContent: "center", alignItems: "flex-end", gap: 8 }}>
            <MaterialCommunityIcons name={item.icon} size={23} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: fs(13), fontWeight: "700", textAlign: startAlign() }}>{pick(item.title, item.en)}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "700", textAlign: startAlign(), marginTop: 2 }}>{pick("النوافل (اختياري)", "Voluntary prayers (optional)")}</Text>
      <SulyCard>
        {NAFILAH.map((item) => {
          const selected = (store.naflLogs[selectedDay] ?? []).includes(item.id);
          return <Pressable key={item.id} onPress={() => toggleNafl(item.id)} style={{ minHeight: 48, borderTopWidth: item.id === "rawatib" ? 0 : 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><Text style={{ color: selected ? colors.gold : colors.text, fontWeight: selected ? "700" : "500" }}>{selected ? pick("تم التسجيل", "Logged") : pick("اضغط للتسجيل", "Tap to log")}</Text><View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}><Text style={{ color: colors.text }}>{item.label}</Text><MaterialCommunityIcons name={selected ? "checkbox-marked-circle" : "circle-outline"} size={21} color={selected ? colors.gold : colors.muted} /></View></Pressable>;
        })}
      </SulyCard>
    </AppScreen>
  );
}
