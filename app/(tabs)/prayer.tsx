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
import { rowDir, startAlign, t } from "@/lib/i18n";

const NAFILAH = [
  { id: "rawatib", label: "السنن الرواتب" },
  { id: "duha", label: "الضحى" },
  { id: "witr", label: "الوتر" },
  { id: "qiyam", label: "قيام الليل" },
];

const PRAYER_TOOLS = [
  { title: "اتجاه القبلة", icon: "compass-outline", route: "/qibla" },
  { title: "شرح الصلاة", icon: "book-open-page-variant", route: "/prayer-guide" },
  { title: "التقويم الهجري", icon: "calendar-month-outline", route: "/hijri-calendar" },
] as const;

const ADHAN_SOUNDS = [
  { id: "adhan_1", label: "المؤذن الأول", source: require("@/assets/sounds/adhan_1.mp3") },
  { id: "adhan_2", label: "المؤذن الثاني", source: require("@/assets/sounds/adhan_2.m4a") },
  { id: "adhan_3", label: "المؤذن الثالث", source: require("@/assets/sounds/adhan_3.mp3") },
] as const;

const PRAYER_IDS = Object.keys(PRAYER_LABELS) as PrayerId[];

function arabicDigits(value: number) {
  return String(value).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

function formatCountdown(target: Date, now: number) {
  const seconds = Math.max(0, Math.floor((target.getTime() - now) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  return [hours, minutes, remainder].map((value) => arabicDigits(value).padStart(2, "٠")).join(":");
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
  const player = useAudioPlayer(ADHAN_SOUNDS[0].source);
  const playerStatus = useAudioPlayerStatus(player);

  const log = store.prayerLogs[selectedDay] ?? {};
  const completedCount = Object.values(log).filter((value) => value === "completed").length;
  const times = useMemo(() => store.location ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(selectedDay), store.calculationMethod, store.asrSchool) : null, [store.location, store.calculationMethod, store.asrSchool, selectedDay]);
  const todayTimes = useMemo(() => store.location ? calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(todayKey), store.calculationMethod, store.asrSchool) : null, [store.location, store.calculationMethod, store.asrSchool, todayKey]);
  const nextPrayer = useMemo(() => {
    if (!store.location || !todayTimes) return null;
    const next = PRAYER_IDS
      .map((id) => ({ id, time: todayTimes[id] }))
      .filter((item) => item.time.getTime() > Date.now())
      .sort((a, b) => a.time.getTime() - b.time.getTime())[0];
    if (next) return next;
    const tomorrow = calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(shiftDateKey(todayKey, 1)), store.calculationMethod, store.asrSchool);
    return { id: "fajr" as PrayerId, time: tomorrow.fajr };
  }, [store.location, store.calculationMethod, store.asrSchool, todayTimes, todayKey, boundary]);
  // إعادة حساب الصلاة القادمة مرة واحدة عند حلول موعدها بدل كل ثانية.
  const nextTime = nextPrayer?.time.getTime() ?? null;
  useEffect(() => {
    if (nextTime === null) return;
    const timer = setTimeout(() => setBoundary((value) => value + 1), Math.min(2_000_000_000, Math.max(1000, nextTime - Date.now() + 500)));
    return () => clearTimeout(timer);
  }, [nextTime]);
  const dateLabel = new Intl.DateTimeFormat("ar-EG-u-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(dateFromKey(selectedDay));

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
      setAlertNotice("التنبيهات متاحة على تطبيق أندرويد.");
      return;
    }
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setAlertNotice("لم يُمنح إذن التنبيهات. يمكنك تفعيله من إعدادات الهاتف.");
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

  const loudAdhan = store.notificationPrefs.adhanLoud !== false;
  const toggleLoudAdhan = () => {
    updateStore((current) => ({
      ...current,
      notificationPrefs: { ...current.notificationPrefs, adhanLoud: current.notificationPrefs.adhanLoud === false },
    }));
  };

  const previewAdhanSound = (id: AdhanSoundId) => {
    const item = ADHAN_SOUNDS.find((sound) => sound.id === id);
    if (!item) return;
    if (playingSound === id && playerStatus.playing) {
      player.pause();
      setPlayingSound(null);
      return;
    }
    player.pause();
    player.replace(item.source);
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
      <ScreenHeading title="الصلاة" subtitle="مواقيتك وسجلّك اليومي" action={<Pressable onPress={() => router.push("/settings")} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}><MaterialCommunityIcons name="cog-outline" size={22} color={colors.gold} /></Pressable>} />

      {nextPrayer && store.location ? (
        <View style={{ backgroundColor: "#1D654B", borderRadius: 22, padding: 20, gap: 7 }}>
          <Text style={{ color: "#D7EBDD", textAlign: startAlign(), fontSize: 13, fontWeight: "600" }}>الصلاة القادمة</Text>
          <Text style={{ color: "#FFFFFF", textAlign: startAlign(), fontSize: 25, fontWeight: "800" }}>{PRAYER_LABELS[nextPrayer.id]}</Text>
          <Text style={{ color: "#FFFFFF", textAlign: startAlign(), fontSize: 17, fontWeight: "700" }}>{formatPrayerTime(nextPrayer.time, store.location.timeZone)}</Text>
          <Countdown target={nextPrayer.time} style={{ color: "#F0DFAE", textAlign: startAlign(), fontSize: 27, fontWeight: "800", fontVariant: ["tabular-nums"] }} />
          <View style={{ height: 1, backgroundColor: "rgba(255,255,255,0.24)", marginVertical: 3 }} />
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 7 }}>
            <Text style={{ color: "#FFFFFF", fontSize: 13 }}>{store.location.name}</Text>
            <MaterialCommunityIcons name="map-marker-outline" size={17} color="#D7EBDD" />
          </View>
        </View>
      ) : null}

      <Pressable onPress={() => router.push("/permissions" as never)} accessibilityRole="button" style={{ minHeight: 48, borderRadius: 14, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <MaterialCommunityIcons name="shield-check-outline" size={22} color={colors.gold} />
        <Text style={{ color: colors.text, fontWeight: "800", fontSize: 15 }}>{t("adhanGuard.title")}</Text>
      </Pressable>
      <SulyCard>
        <Pressable onPress={() => setSoundPickerOpen((open) => !open)} style={{ minHeight: 42, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name={soundPickerOpen ? "chevron-up" : "chevron-down"} size={20} color={colors.gold} />
            <Text style={{ color: colors.gold, fontWeight: "700" }}>{ADHAN_SOUNDS.find((sound) => sound.id === selectedSound)?.label ?? "المؤذن الأول"}</Text>
          </View>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700" }}>اختيار صوت الأذان</Text>
        </Pressable>
        {soundPickerOpen ? ADHAN_SOUNDS.map((sound) => {
          const selected = selectedSound === sound.id;
          const playing = playingSound === sound.id && playerStatus.playing;
          return (
            <View key={sound.id} style={{ minHeight: 54, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <Pressable onPress={() => previewAdhanSound(sound.id)} style={{ minWidth: 92, minHeight: 38, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 9 }}>
                <MaterialCommunityIcons name={playing ? "stop" : "play"} size={17} color={colors.gold} />
                <Text style={{ color: colors.text, fontSize: 12, fontWeight: "600" }}>{playing ? "إيقاف" : "استماع"}</Text>
              </Pressable>
              <Pressable onPress={() => selectAdhanSound(sound.id)} style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 9, minHeight: 44 }}>
                <Text style={{ color: selected ? colors.gold : colors.text, fontWeight: selected ? "800" : "600" }}>{sound.label}</Text>
                <MaterialCommunityIcons name={selected ? "check-circle" : "circle-outline"} size={21} color={selected ? colors.gold : colors.muted} />
              </Pressable>
            </View>
          );
        }) : null}
        <Pressable onPress={toggleLoudAdhan} accessibilityRole="switch" accessibilityState={{ checked: loudAdhan }} style={{ minHeight: 54, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <MaterialCommunityIcons name={loudAdhan ? "toggle-switch" : "toggle-switch-off-outline"} size={34} color={loudAdhan ? colors.gold : colors.muted} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{t("adhanLoud.title")}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: startAlign() }}>{t("adhanLoud.hint")}</Text>
          </View>
        </Pressable>
      </SulyCard>

      {alertNotice ? <Text style={{ color: colors.gold, textAlign: startAlign(), lineHeight: 21 }}>{alertNotice}</Text> : null}

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable onPress={() => setSelectedDay((day) => shiftDateKey(day, 1))} style={{ padding: 9 }}><MaterialCommunityIcons name="chevron-left" size={24} color={colors.text} /></Pressable>
          <View style={{ alignItems: "center", flex: 1 }}><Text style={{ color: colors.text, fontWeight: "700", fontSize: 17, textAlign: "center" }}>{selectedDay === todayKey ? "اليوم" : dateLabel}</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{dateLabel}</Text></View>
          <Pressable onPress={() => setSelectedDay((day) => shiftDateKey(day, -1))} style={{ padding: 9 }}><MaterialCommunityIcons name="chevron-right" size={24} color={colors.text} /></Pressable>
        </View>
        <Text style={{ color: colors.gold, fontSize: 16, fontWeight: "700", textAlign: "center" }}>{arabicDigits(completedCount)} من ٥ صلوات مسجلة</Text>
        <Text style={{ color: colors.muted, fontSize: 12, textAlign: "center" }}>غير المسجل لا يعني بالضرورة أنه لم يُؤدَّ. يمكنك تعديل سجل أي يوم.</Text>
      </SulyCard>

      {store.location ? (
        <SulyCard>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: colors.text, fontWeight: "700" }}>مواقيت {store.location.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{CALCULATION_METHODS.find((method) => method.id === store.calculationMethod)?.label ?? "طريقة الحساب المصرية"}</Text>
          </View>
          {PRAYER_IDS.map((id) => {
            const completed = log[id] === "completed";
            const alertEnabled = store.notificationPrefs.prayers[id]?.enabled ?? false;
            return (
              <View key={id} style={{ minHeight: 62, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", paddingVertical: 7, gap: 10 }}>
                <Pressable onPress={() => togglePrayer(id)} accessibilityRole="checkbox" accessibilityState={{ checked: completed }} style={{ flex: 1, minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
                    <MaterialCommunityIcons name={completed ? "check-circle" : "circle-outline"} size={23} color={completed ? colors.gold : colors.muted} />
                    <Text style={{ color: completed ? colors.gold : colors.muted, fontSize: 12 }}>{completed ? "سُجّلت" : "غير مسجلة"}</Text>
                  </View>
                  <View style={{ flex: 1, alignItems: "flex-end", marginRight: 8 }}>
                    <Text style={{ color: colors.text, fontWeight: "700", fontSize: 16 }}>{PRAYER_LABELS[id]}</Text>
                    {times ? <Text style={{ color: colors.muted, fontSize: 13, marginTop: 2 }}>{formatPrayerTime(times[id], store.location?.timeZone)}</Text> : null}
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => togglePrayerAlert(id)}
                  disabled={Platform.OS === "web"}
                  accessibilityRole="button"
                  accessibilityLabel={`تنبيه صلاة ${PRAYER_LABELS[id]}`}
                  accessibilityState={{ disabled: Platform.OS === "web", checked: alertEnabled }}
                  style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: alertEnabled ? colors.surface : "transparent", borderWidth: 1, borderColor: alertEnabled ? colors.gold : colors.border, alignItems: "center", justifyContent: "center", opacity: Platform.OS === "web" ? 0.5 : 1 }}
                >
                  <MaterialCommunityIcons name={alertEnabled ? "bell-ring-outline" : "bell-outline"} size={21} color={alertEnabled ? colors.gold : colors.muted} />
                </Pressable>
              </View>
            );
          })}
          {Platform.OS === "web" ? <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12 }}>التنبيهات متاحة على تطبيق أندرويد.</Text> : null}
        </SulyCard>
      ) : (
        <SulyCard>
          <Text style={{ color: colors.text, fontWeight: "700", fontSize: 17, textAlign: startAlign() }}>أضف مدينتك لحساب المواقيت</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>يمكنك السماح باستخدام موقعك أو اختيار مدينة يدويًا. يعمل الحساب على الجهاز ولا يحتاج إلى اتصال.</Text>
          <SulyButton title="إعداد الموقع وطريقة الحساب" onPress={() => router.push("/settings")} />
        </SulyCard>
      )}

      <Text style={{ color: colors.text, fontSize: 19, fontWeight: "700", textAlign: startAlign(), marginTop: 2 }}>أدوات الصلاة</Text>
      <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 8 }}>
        {PRAYER_TOOLS.map((item) => (
          <Pressable key={item.route} onPress={() => router.push(item.route)} accessibilityRole="button" style={{ flex: 1, minWidth: "30%", minHeight: 100, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, padding: 12, justifyContent: "center", alignItems: "flex-end", gap: 8 }}>
            <MaterialCommunityIcons name={item.icon} size={23} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: 13, fontWeight: "700", textAlign: startAlign() }}>{item.title}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ color: colors.text, fontSize: 19, fontWeight: "700", textAlign: startAlign(), marginTop: 2 }}>النوافل (اختياري)</Text>
      <SulyCard>
        {NAFILAH.map((item) => {
          const selected = (store.naflLogs[selectedDay] ?? []).includes(item.id);
          return <Pressable key={item.id} onPress={() => toggleNafl(item.id)} style={{ minHeight: 48, borderTopWidth: item.id === "rawatib" ? 0 : 1, borderTopColor: colors.border, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><Text style={{ color: selected ? colors.gold : colors.text, fontWeight: selected ? "700" : "500" }}>{selected ? "تم التسجيل" : "اضغط للتسجيل"}</Text><View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}><Text style={{ color: colors.text }}>{item.label}</Text><MaterialCommunityIcons name={selected ? "checkbox-marked-circle" : "circle-outline"} size={21} color={selected ? colors.gold : colors.muted} /></View></Pressable>;
        })}
      </SulyCard>
    </AppScreen>
  );
}
