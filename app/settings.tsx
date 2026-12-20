import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { Linking, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { APK_ABI_NOTE, APK_ARM64_URL, APK_DOWNLOAD_URL, APK_LIGHT_LABEL, APK_UNIVERSAL_LABEL } from "@/components/web-app-notice";
import { PwaInstallButton } from "@/components/pwa-install-button";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { activatePrayerNotifications, localDateKey, useAppStore, type PrayerId } from "@/lib/app-store";
import { CALCULATION_METHODS, DEFAULT_PRAYER_OFFSETS, MAX_PRAYER_OFFSET_MINUTES, normalizePrayerOffsets, PRAYER_LABELS, calculatePrayerTimes, formatPrayerTime } from "@/lib/prayer/calculations";
import { requestLocationWithExplainer } from "@/lib/permissions/guide";
import { AdhanGuaranteeCard } from "@/components/adhan-guarantee-card";
import { WhatsNewModal } from "@/components/whats-new";
import { ContentPackCard } from "@/components/content-pack-card";
import { requestNotificationPermission } from "@/lib/notifications";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign, startItems, t, useLanguage } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { dateFromKey } from "@/lib/prayer/dates";

const CITIES = [
  { name: "القاهرة", en: "Cairo", latitude: "30.0444", longitude: "31.2357", timeZone: "Africa/Cairo" },
  { name: "مكة المكرمة", en: "Makkah", latitude: "21.4225", longitude: "39.8262", timeZone: "Asia/Riyadh" },
  { name: "المدينة المنورة", en: "Madinah", latitude: "24.4672", longitude: "39.6100", timeZone: "Asia/Riyadh" },
  { name: "الرياض", en: "Riyadh", latitude: "24.7136", longitude: "46.6753", timeZone: "Asia/Riyadh" },
  { name: "عمّان", en: "Amman", latitude: "31.9454", longitude: "35.9284", timeZone: "Asia/Amman" },
  { name: "الدوحة", en: "Doha", latitude: "25.2854", longitude: "51.5310", timeZone: "Asia/Qatar" },
  { name: "دبي", en: "Dubai", latitude: "25.2048", longitude: "55.2708", timeZone: "Asia/Dubai" },
  { name: "الكويت", en: "Kuwait City", latitude: "29.3759", longitude: "47.9775", timeZone: "Asia/Kuwait" },
  { name: "إسطنبول", en: "Istanbul", latitude: "41.0082", longitude: "28.9784", timeZone: "Europe/Istanbul" },
  { name: "الدار البيضاء", en: "Casablanca", latitude: "33.5731", longitude: "-7.5898", timeZone: "Africa/Casablanca" },
];
const MESSAGE_CATEGORIES = [
  { id: "prayer", en: "Prayer", label: "الصلاة" },
  { id: "repentance", en: "Repentance", label: "التوبة" },
  { id: "istighfar", en: "Seeking forgiveness", label: "الاستغفار" },
  { id: "quran", en: "Quran", label: "القرآن" },
  { id: "dhikr", en: "Adhkar", label: "الأذكار" },
  { id: "encouragement", en: "Encouragement", label: "التشجيع" },
] as const;

function prayerOffsetLabel(minutes: number) {
  if (minutes === 0) return pick("بدون ضبط", "No change");
  if (minutes > 0) return pick(`متأخر ${ad(minutes)} دقيقة`, `${minutes} min later`);
  return pick(`مقدّم ${ad(Math.abs(minutes))} دقيقة`, `${Math.abs(minutes)} min earlier`);
}

const COMPANY_SITE = "https://suly.cloud";
const TERMS_URL = "https://suly.cloud/rafeeq/terms.html";
const PRIVACY_URL = "https://suly.cloud/rafeeq/privacy.html";
const CONTACTS = [
  { label: "الاستفسارات العامة", en: "General inquiries", address: "info@suly.cloud" },
  { label: "المبيعات", en: "Sales", address: "sales@suly.cloud" },
  { label: "الشكاوى والدعم", en: "Complaints and support", address: "support@suly.cloud" },
];

export default function SettingsScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [whatsNewOpen, setWhatsNewOpen] = useState(false);
  const appVersion = String(Constants.expoConfig?.version ?? "");
  const buildSha = String(Constants.expoConfig?.extra?.buildSha ?? "").slice(0, 7);
  const [cityName, setCityName] = useState(store.location?.name ?? "");
  const [latitude, setLatitude] = useState(store.location ? `${store.location.latitude}` : "");
  const [longitude, setLongitude] = useState(store.location ? `${store.location.longitude}` : "");
  const [timeZone, setTimeZone] = useState(store.location?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC");
  const [timesDraft, setTimesDraft] = useState(store.notificationPrefs.messageTimes.join("، "));
  const [dailyLimitDraft, setDailyLimitDraft] = useState(`${store.notificationPrefs.dailyLimit}`);
  const [quietStartDraft, setQuietStartDraft] = useState(store.notificationPrefs.quietStart);
  const [quietEndDraft, setQuietEndDraft] = useState(store.notificationPrefs.quietEnd);
  const [notice, setNotice] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => setNotice(pick("تعذر فتح الرابط على هذا الجهاز.", "Could not open the link on this device.")));
  };

  const saveLocation = () => {
    const lat = Number(latitude);
    const lon = Number(longitude);
    if (!cityName.trim() || !Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
      setNotice(pick("أدخل اسمًا للموقع وخط عرض بين -٩٠ و٩٠ وخط طول بين -١٨٠ و١٨٠.", "Enter a name for the location, a latitude between -90 and 90 and a longitude between -180 and 180."));
      return;
    }
    try {
      new Intl.DateTimeFormat("ar-EG-u-nu-arab", { timeZone }).format(new Date());
    } catch {
      setNotice(pick("تحقق من اختيار المدينة أو المنطقة الزمنية.", "Check the selected city or time zone."));
      return;
    }
    updateStore({ location: { name: cityName.trim(), latitude: lat, longitude: lon, timeZone, source: "manual" } });
    setNotice(pick("حُفظ الموقع على هذا الجهاز. ستُعاد حساب المواقيت محليًا.", "Location saved on this device. Prayer times will be recalculated locally."));
  };

  const chooseCity = (city: (typeof CITIES)[number]) => {
    setCityName(city.name);
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setTimeZone(city.timeZone);
    updateStore({ location: { name: city.name, latitude: Number(city.latitude), longitude: Number(city.longitude), timeZone: city.timeZone, source: "manual" } });
    setNotice(pick(`تم اختيار ${city.name}. يمكنك مراجعة طريقة الحساب أدناه.`, `${city.en} selected. You can review the calculation method below.`));
  };

  const useCurrentLocation = async () => {
    setNotice("");
    try {
      const granted = await requestLocationWithExplainer({ title: t("perm.location.dialog.title"), message: t("perm.location.dialog.body"), cancel: t("perm.later"), go: t("perm.continue") });
      if (!granted) {
        setNotice(pick("لم يُمنح إذن الموقع. يمكنك اختيار مدينة يدويًا أدناه؛ لن يتوقف استخدام التطبيق.", "Location permission was not granted. You can choose a city manually below; the app keeps working."));
        return;
      }
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const name = store.location?.name || pick("موقعي الحالي", "My current location");
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      setCityName(name);
      setLatitude(`${current.coords.latitude}`);
      setLongitude(`${current.coords.longitude}`);
      setTimeZone(zone);
      updateStore({ location: { name, latitude: current.coords.latitude, longitude: current.coords.longitude, timeZone: zone, source: "device" } });
      setNotice(pick("تم حفظ موقعك الحالي لحساب المواقيت على الجهاز. المنطقة الزمنية مأخوذة من إعدادات الهاتف.", "Your current location was saved to calculate prayer times on this device. The time zone comes from the phone settings."));
    } catch {
      setNotice(pick("تعذر قراءة الموقع. تحقق من إعدادات الجهاز أو اختر مدينتك يدويًا.", "Could not read the location. Check the device settings or choose your city manually."));
    }
  };

  const setPrayerPreference = (id: PrayerId, field: "enabled" | "atTime" | "silent" | "beforeMinutes" | "followupMinutes", value: boolean | number) => {
    updateStore((current) => ({ ...current, notificationPrefsVersion: 2, notificationPrefs: { ...current.notificationPrefs, prayers: { ...current.notificationPrefs.prayers, [id]: { ...current.notificationPrefs.prayers[id], [field]: value } } } }));
  };

  const setPrayerOffset = (id: PrayerId, delta: number) => {
    updateStore((current) => {
      const offsets = normalizePrayerOffsets(current.prayerOffsets);
      const next = Math.max(-MAX_PRAYER_OFFSET_MINUTES, Math.min(MAX_PRAYER_OFFSET_MINUTES, offsets[id] + delta));
      return { ...current, prayerOffsets: { ...offsets, [id]: next } };
    });
  };

  const resetPrayerOffsets = () => {
    updateStore((current) => ({ ...current, prayerOffsets: { ...DEFAULT_PRAYER_OFFSETS } }));
  };

  const toggleMasterNotifications = async () => {
    const enabling = !store.notificationPrefs.enabled;
    if (enabling && !store.location) {
      setNotice(pick("اختر موقعًا أولًا حتى يمكن جدولة مواقيت الصلاة.", "Choose a location first so prayer times can be scheduled."));
      return;
    }
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setNotice(pick("أذونات الإشعارات غير مفعلة. يمكنك تفعيلها من إعدادات الهاتف.", "Notification permission is off. You can turn it on in the phone settings."));
        return;
      }
    }
    updateStore((current) => enabling
      ? activatePrayerNotifications(current)
      : { ...current, notificationPrefsVersion: 2, notificationPrefs: { ...current.notificationPrefs, enabled: false } });
  };

  const setGlobalBeforeMinutes = (minutes: number) => {
    updateStore((current) => ({
      ...current,
      notificationPrefsVersion: current.notificationPrefs.enabled ? 2 : Math.max(current.notificationPrefsVersion, 1),
      notificationPrefs: {
        ...current.notificationPrefs,
        beforeMinutes: minutes,
        prayers: Object.fromEntries((Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => [
          id,
          { ...current.notificationPrefs.prayers[id], beforeMinutes: minutes },
        ])) as typeof current.notificationPrefs.prayers,
      },
    }));
  };

  const setGlobalAdhanMode = (mode: "adhan" | "silent") => {
    updateStore((current) => ({
      ...current,
      notificationPrefsVersion: current.notificationPrefs.enabled ? 2 : Math.max(current.notificationPrefsVersion, 1),
      notificationPrefs: {
        ...current.notificationPrefs,
        adhanMode: mode,
        prayers: Object.fromEntries((Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => [
          id,
          { ...current.notificationPrefs.prayers[id], silent: mode === "silent" },
        ])) as typeof current.notificationPrefs.prayers,
      },
    }));
  };

  const beforeValues = Object.values(store.notificationPrefs.prayers).map((item) => item.beforeMinutes);
  const allBeforeValuesMatch = beforeValues.length > 0 && beforeValues.every((value) => value === beforeValues[0]);
  const globalBeforeMinutes = store.notificationPrefs.beforeMinutes
    ?? (allBeforeValuesMatch ? (beforeValues[0] > 0 ? beforeValues[0] : 15) : -1);
  const silentValues = Object.values(store.notificationPrefs.prayers).map((item) => item.silent);
  const globalAdhanMode = store.notificationPrefs.adhanMode
    ?? (silentValues.every(Boolean) ? "silent" : silentValues.every((value) => !value) ? "adhan" : null);

  const toggleGentleMessages = async () => {
    const enabling = !store.notificationPrefs.gentleMessages;
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setNotice(pick("أذونات الإشعارات غير مفعلة. يمكنك تفعيلها من إعدادات الهاتف.", "Notification permission is off. You can turn it on in the phone settings."));
        return;
      }
    }
    updateStore((current) => ({ ...current, notificationPrefs: { ...current.notificationPrefs, gentleMessages: enabling } }));
  };

  const saveMessageSettings = () => {
    const parsedLimit = Math.max(1, Math.min(8, Number.parseInt(dailyLimitDraft, 10) || 1));
    const enteredTimes = timesDraft.split(/[،,]/).map((item) => item.trim()).filter(Boolean);
    const clockPattern = /^([01]\d|2[0-3]):[0-5]\d$/;
    const validTimes = [...new Set(enteredTimes.filter((item) => clockPattern.test(item)))].sort();
    if (validTimes.length !== enteredTimes.length) {
      setNotice(pick("اكتب الأوقات بنظام ٢٤ ساعة، مثل ٠٩:٠٠.", "Write times in 24-hour format, like 09:00."));
      return;
    }
    if (validTimes.length > parsedLimit) {
      setNotice(pick("عدد أوقات الرسائل أكبر من الحد اليومي. احذف وقتًا أو ارفع الحد.", "There are more message times than the daily limit. Remove a time or raise the limit."));
      return;
    }
    if (!clockPattern.test(quietStartDraft) || !clockPattern.test(quietEndDraft)) {
      setNotice(pick("أدخل بداية الهدوء ونهايته بوقت صحيح بنظام ٢٤ ساعة.", "Enter the start and end of quiet hours as valid 24-hour times."));
      return;
    }
    updateStore((current) => ({ ...current, notificationPrefs: { ...current.notificationPrefs, dailyLimit: parsedLimit, messageTimes: validTimes, quietStart: quietStartDraft, quietEnd: quietEndDraft } }));
    setDailyLimitDraft(`${parsedLimit}`);
    setNotice(pick("حُفظت تفضيلات الرسائل على هذا الجهاز.", "Message preferences saved on this device."));
  };

  const toggleMessageCategory = (id: (typeof MESSAGE_CATEGORIES)[number]["id"]) => {
    updateStore((current) => ({ ...current, notificationPrefs: { ...current.notificationPrefs, messageCategories: { ...current.notificationPrefs.messageCategories, [id]: !current.notificationPrefs.messageCategories[id] } } }));
  };

  const offsetTimes = useMemo(() => {
    if (!store.location) return {} as Partial<Record<PrayerId, Date>>;
    const key = localDateKey(new Date(), store.location.timeZone);
    return calculatePrayerTimes(store.location.latitude, store.location.longitude, dateFromKey(key), store.calculationMethod, store.asrSchool);
  }, [store.location, store.calculationMethod, store.asrSchool]);

  return (
    <AppScreen noBottomSpace floatingBackOnPress={null}>
      <ScreenHeading title={t("settings.title")} subtitle={t("settings.subtitle")} showBack />
      {notice ? <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12 }}><Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: fs(21) }}>{notice}</Text></View> : null}

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{t("settings.language")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{t("settings.language.hint")}</Text>
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <TinyTag title={t("settings.language.ar")} selected={lang === "ar"} onPress={() => setLang("ar")} />
          <TinyTag title={t("settings.language.en")} selected={lang === "en"} onPress={() => setLang("en")} />
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("الموقع ومواقيت الصلاة", "Location and prayer times")}</Text>
        <SulyButton title={pick("استخدام موقعي الحالي", "Use my current location")} secondary onPress={useCurrentLocation} />
        <Text style={{ color: colors.muted, fontSize: fs(13), textAlign: startAlign(), marginTop: 4 }}>{pick("مدن شائعة", "Common cities")}</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>{CITIES.map((city) => <TinyTag key={city.name} title={pick(city.name, city.en)} selected={store.location?.name === city.name} onPress={() => chooseCity(city)} />)}</View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>{pick("ضبط دقائق الأذان", "Adhan minute adjustment")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("المواقيت تُحسب بطريقة الهيئة المصرية العامة للمساحة. إن سبق أذان مسجدك أو إذاعة القرآن أذان التطبيق أو تأخر عنه، اضبط كل صلاة هنا بالدقيقة. الضبط يغيّر المواقيت والأذان والإشعارات معًا، وقيمته الافتراضية صفر.", "Times are calculated with the Egyptian General Authority of Survey method. If your mosque or Quran Radio gives the adhan earlier or later than the app, adjust each prayer here by the minute. The change applies to the times, the adhan and the notifications together, and the default is zero.")}</Text>
        {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
          const value = normalizePrayerOffsets(store.prayerOffsets)[id];
          return (
            <View key={id} style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}>
              <View style={{ flex: 1, minWidth: 0, alignItems: startItems(), gap: 2 }}>
                <Text style={{ color: colors.text, fontWeight: "700" }}>{PRAYER_LABELS[id]}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(12) }}>
                  {offsetTimes[id] ? formatPrayerTime(offsetTimes[id] as Date, store.location?.timeZone) : "--:--"}
                  {value !== 0 && offsetTimes[id] ? `  ←  ${formatPrayerTime(new Date((offsetTimes[id] as Date).getTime() + value * 60_000), store.location?.timeZone)}` : ""}
                </Text>
              </View>
              <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
                <TinyTag title="−" onPress={() => setPrayerOffset(id, -1)} />
                <Text style={{ color: value === 0 ? colors.muted : colors.gold, fontWeight: "800", minWidth: 92, textAlign: "center" }}>{prayerOffsetLabel(value)}</Text>
                <TinyTag title="+" onPress={() => setPrayerOffset(id, 1)} />
              </View>
            </View>
          );
        })}
        <SulyButton title={pick("إرجاع كل الصلوات إلى صفر", "Reset every prayer to zero")} secondary onPress={resetPrayerOffsets} />
      </SulyCard>

      <AdhanGuaranteeCard />
      <ContentPackCard />

      <Pressable
        onPress={() => setAdvancedOpen((open) => !open)}
        accessibilityRole="button"
        accessibilityState={{ expanded: advancedOpen }}
        style={{ minHeight: 56, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}
      >
        <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "800" }}>{pick("متقدم", "Advanced")}</Text>
        <MaterialCommunityIcons name={advancedOpen ? "chevron-up" : "chevron-down"} size={24} color={colors.gold} />
      </Pressable>

      {advancedOpen ? (
        <View style={{ gap: 14 }}>
          <SulyCard>
            <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("إعداد الموقع يدويًا", "Set location manually")}</Text>
            <SulyInput label={pick("اسم المدينة أو الموقع", "City or location name")} value={cityName} onChangeText={setCityName} placeholder={pick("مدينتي", "My city")} />
            <View style={{ flexDirection: "row", gap: 8 }}>
              <View style={{ flex: 1 }}><SulyInput label={pick("خط العرض", "Latitude")} value={latitude} onChangeText={setLatitude} keyboardType="decimal-pad" placeholder="٣٠٫٠٤٤٤" /></View>
              <View style={{ flex: 1 }}><SulyInput label={pick("خط الطول", "Longitude")} value={longitude} onChangeText={setLongitude} keyboardType="decimal-pad" placeholder="٣١٫٢٣٥٧" /></View>
            </View>
            <SulyButton title={pick("حفظ الموقع يدويًا", "Save location manually")} onPress={saveLocation} />
          </SulyCard>

          <SulyCard>
            <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("طريقة الحساب", "Calculation method")}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: rowDir(), gap: 8 }}>{CALCULATION_METHODS.map((method) => <TinyTag key={method.id} title={method.label} selected={store.calculationMethod === method.id} onPress={() => updateStore({ calculationMethod: method.id })} />)}</ScrollView>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "600" }}>{pick("طريقة حساب العصر", "Asr calculation method")}</Text>
            <View style={{ flexDirection: rowDir(), gap: 8 }}><TinyTag title={pick("الشافعي / المالكي / الحنبلي", "Shafi'i / Maliki / Hanbali")} selected={store.asrSchool === "shafi"} onPress={() => updateStore({ asrSchool: "shafi" })} /><TinyTag title={pick("الحنفي", "Hanafi")} selected={store.asrSchool === "hanafi"} onPress={() => updateStore({ asrSchool: "hanafi" })} /></View>
          </SulyCard>

          <SulyCard>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Pressable onPress={toggleGentleMessages}><Text style={{ color: store.notificationPrefs.gentleMessages ? colors.gold : colors.muted, fontWeight: "700" }}>{store.notificationPrefs.gentleMessages ? pick("مفعّلة", "On") : pick("متوقفة", "Off")}</Text></Pressable><Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700" }}>{pick("رسائل لطيفة", "Gentle messages")}</Text></View>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("رسائل عربية محلية من التطبيق، وليست أحاديث أو آيات. يمكنك اختيار تصنيفاتها والحد الأقصى وأوقات الهدوء.", "Local messages from the app, not hadith or verses. You can choose their categories, the daily maximum and quiet hours.")}</Text>
            <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>{MESSAGE_CATEGORIES.map((item) => <TinyTag key={item.id} title={pick(item.label, item.en)} selected={store.notificationPrefs.messageCategories[item.id]} onPress={() => toggleMessageCategory(item.id)} />)}</View>
            <SulyInput label={pick("أوقات الرسائل بنظام ٢٤ ساعة، افصل بينها بفاصلة", "Message times in 24-hour format, separated by commas")} value={timesDraft} onChangeText={setTimesDraft} placeholder="٠٩:٠٠، ١٤:٠٠، ١٩:٠٠" />
            <SulyInput label={pick("الحد الأقصى يوميًا (١–٨)", "Maximum per day (1-8)")} value={dailyLimitDraft} onChangeText={setDailyLimitDraft} keyboardType="number-pad" />
            <View style={{ flexDirection: "row", gap: 8 }}><View style={{ flex: 1 }}><SulyInput label={pick("بداية الهدوء", "Quiet hours start")} value={quietStartDraft} onChangeText={setQuietStartDraft} placeholder="٢٢:٠٠" /></View><View style={{ flex: 1 }}><SulyInput label={pick("نهاية الهدوء", "Quiet hours end")} value={quietEndDraft} onChangeText={setQuietEndDraft} placeholder="٠٧:٠٠" /></View></View>
            <SulyButton title={pick("حفظ تفضيلات الرسائل", "Save message preferences")} onPress={saveMessageSettings} />
          </SulyCard>

          <SulyCard>
            <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("التذكير بعد الصلاة", "Reminder after prayer")}</Text>
            {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
              const prefs = store.notificationPrefs.prayers[id];
              return (
                <View key={id} style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 8 }}>
                  <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{PRAYER_LABELS[id]}</Text>
                  <TinyTag title={pick(`تذكير بعد ${ad(prefs.followupMinutes || 0)} د`, `Remind after ${prefs.followupMinutes || 0} min`)} selected={prefs.followupMinutes > 0} onPress={() => setPrayerPreference(id, "followupMinutes", prefs.followupMinutes ? 0 : 30)} />
                </View>
              );
            })}
          </SulyCard>
        </View>
      ) : null}

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("المظهر", "Appearance")}</Text>
        <View style={{ flexDirection: rowDir(), gap: 8 }}><TinyTag title={pick("حسب الجهاز", "Follow device")} selected={store.theme === "system"} onPress={() => updateStore({ theme: "system" })} /><TinyTag title={pick("فاتح", "Light")} selected={store.theme === "light"} onPress={() => updateStore({ theme: "light" })} /><TinyTag title={pick("داكن", "Dark")} selected={store.theme === "dark"} onPress={() => updateStore({ theme: "dark" })} /></View>
      </SulyCard>

      <SulyCard>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          {Platform.OS === "web" ? <Text style={{ color: colors.gold, fontWeight: "700" }}>{pick("التنبيهات متاحة على تطبيق أندرويد", "Notifications are available in the Android app")}</Text> : (
            <Pressable onPress={toggleMasterNotifications}>
              <Text style={{ color: store.notificationPrefs.enabled ? colors.gold : colors.muted, fontWeight: "700" }}>
                {store.notificationPrefs.enabled ? pick("إيقاف التنبيهات", "Turn off notifications") : pick("تفعيل التنبيهات", "Turn on notifications")}
              </Text>
            </Pressable>
          )}
          <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700" }}>{pick("تنبيهات الصلاة", "Prayer notifications")}</Text>
        </View>
        {Platform.OS !== "web" ? (
          <>
            <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("تُجدول التنبيهات محليًا على الهاتف. قد يؤخر أندرويد بعض التنبيهات عند تفعيل توفير البطارية.", "Notifications are scheduled locally on the phone. Android may delay some of them when battery saver is on.")}</Text>
            {!store.location ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>{pick("اختر موقعًا لتفعيل الجدولة.", "Choose a location to enable scheduling.")}</Text> : null}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 9 }}>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>{pick("تذكير قبل الأذان", "Reminder before the adhan")}</Text>
              <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(20) }}>{pick("تنبيه إضافي، مش تصحيح للوقت.", "An extra alert, not a correction of the time.")}</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>
                {[{ value: 0, label: pick("إيقاف", "Off") }, { value: 5, label: pick("٥ دقائق", "5 minutes") }, { value: 10, label: pick("١٠ دقائق", "10 minutes") }, { value: 15, label: pick("١٥ دقيقة", "15 minutes") }].map((item) => (
                  <TinyTag key={item.value} title={item.label} selected={globalBeforeMinutes === item.value} onPress={() => setGlobalBeforeMinutes(item.value)} />
                ))}
              </View>
            </View>
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 9 }}>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>{pick("الأذان في الوقت", "Adhan at prayer time")}</Text>
              <View style={{ flexDirection: rowDir(), gap: 7 }}>
                <TinyTag title={pick("أذان", "Adhan")} selected={globalAdhanMode === "adhan"} onPress={() => setGlobalAdhanMode("adhan")} />
                <TinyTag title={pick("صامت", "Silent")} selected={globalAdhanMode === "silent"} onPress={() => setGlobalAdhanMode("silent")} />
              </View>
              <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{globalAdhanMode === "silent" ? pick("أذان صامت: يجيلك إشعار في وقت الصلاة من غير أي صوت. الصلاة نفسها في وقتها بالظبط.", "Silent adhan: you get a notification at prayer time with no sound. The prayer time itself stays exact.") : pick("أذان: الصوت بيشتغل في وقت الصلاة بالظبط. اختر «صامت» لو عايز إشعار من غير صوت.", "Adhan: the sound plays exactly at prayer time. Choose Silent for a notification with no sound.")}</Text>
            </View>
          </>
        ) : null}
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("ما الجديد", "What's new")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("اعرض قائمة مميزات هذا الإصدار في أي وقت.", "See this version's feature list any time.")}</Text>
        <SulyButton title={pick("عرض ما الجديد", "Show what's new")} secondary onPress={() => setWhatsNewOpen(true)} />
      </SulyCard>
      <WhatsNewModal visible={whatsNewOpen} onClose={() => setWhatsNewOpen(false)} />

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("نسخ احتياطي واستعادة", "Backup and restore")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("احفظ تقدمك قبل حذف التطبيق واسترجعه بعد التثبيت.", "Save your progress before uninstalling and restore it after reinstalling.")}</Text>
        <SulyButton title={pick("فتح النسخ الاحتياطي", "Open backup")} secondary onPress={() => router.push("/backup")} />
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{pick("الأذونات والخصوصية", "Permissions and privacy")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("لا نرفع سجلات الصلاة أو الورد أو الأذكار إلى خادم.", "We do not upload your prayer, wird or adhkar records to a server.")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("يُستخدم الموقع محليًا لحساب المواقيت، ويمكنك إدارة الأذونات من إعدادات الهاتف.", "Location is used locally to calculate prayer times. You can manage permissions in the phone settings.")}</Text>
        {Platform.OS !== "web" ? <SulyButton title={pick("فتح إعدادات الهاتف", "Open phone settings")} secondary onPress={() => Linking.openSettings()} /> : null}
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("الدعم والتواصل", "Support and contact")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("تطبيق رفيق الدرب — رفيقك نحو الالتزام.", "Rafeeq Al-Darb, your companion on the path of commitment.")}</Text>
        {CONTACTS.map((c) => (
          <Pressable key={c.address} accessibilityRole="link" onPress={() => openLink("mailto:" + c.address)} style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 2 }}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{pick(c.label, c.en)}</Text>
            <Text style={{ color: colors.gold, textAlign: startAlign() }}>{c.address}</Text>
          </Pressable>
        ))}
        <SulyButton title={pick("زيارة موقع الشركة", "Visit the company website")} secondary onPress={() => openLink(COMPANY_SITE)} />
        <SulyButton title={pick("الشروط والأحكام", "Terms and conditions")} secondary onPress={() => openLink(TERMS_URL)} />
        <SulyButton title={pick("سياسة الخصوصية", "Privacy policy")} secondary onPress={() => openLink(PRIVACY_URL)} />
      </SulyCard>

      {Platform.OS === "web" ? (
        <SulyCard>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name="android" size={22} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "700", textAlign: startAlign() }}>{pick("تنزيل تطبيق أندرويد", "Download the Android app")}</Text>
          </View>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("الأذان وتنبيهات الصلاة والمنبه تعمل في تطبيق أندرويد فقط. حمّل النسخة المناسبة لهاتفك.", "The adhan, prayer alerts and alarm work only in the Android app. Download the build that fits your phone.")}</Text>
          {APK_ARM64_URL ? (
            <SulyButton title={APK_LIGHT_LABEL} onPress={() => openLink(APK_ARM64_URL)} />
          ) : null}
          {APK_DOWNLOAD_URL ? (
            <SulyButton title={APK_UNIVERSAL_LABEL} secondary onPress={() => openLink(APK_DOWNLOAD_URL)} />
          ) : null}
          <Text style={{ color: colors.muted, fontSize: fs(11.5), lineHeight: fs(18), textAlign: startAlign() }}>{APK_ABI_NOTE}</Text>
          <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 8 }}>
            <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(21) }}>{pick("أو ثبّت نسخة الويب على الشاشة الرئيسية للوصول السريع بدون تنزيل.", "Or install the web version on your home screen for quick access without downloading.")}</Text>
            <PwaInstallButton />
          </View>
        </SulyCard>
      ) : null}

      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>{pick("رقم الإصدار", "Version")}: {appVersion}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>{pick("رقم النسخة", "Build")}: {buildSha || pick("غير متاح", "Not available")}</Text>
    </AppScreen>
  );
}
