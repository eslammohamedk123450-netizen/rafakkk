import { useState } from "react";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { Linking, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { WebAppNotice } from "@/components/web-app-notice";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, SulyInput, TinyTag, useSulyTheme } from "@/components/suly-ui";
import { activatePrayerNotifications, useAppStore, type PrayerId } from "@/lib/app-store";
import { CALCULATION_METHODS, PRAYER_LABELS } from "@/lib/prayer/calculations";
import { requestLocationWithExplainer } from "@/lib/permissions/guide";
import { AdhanGuaranteeCard } from "@/components/adhan-guarantee-card";
import { requestNotificationPermission } from "@/lib/notifications";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign, t, useLanguage } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

const CITIES = [
  { name: "القاهرة", latitude: "30.0444", longitude: "31.2357", timeZone: "Africa/Cairo" },
  { name: "مكة المكرمة", latitude: "21.4225", longitude: "39.8262", timeZone: "Asia/Riyadh" },
  { name: "المدينة المنورة", latitude: "24.4672", longitude: "39.6100", timeZone: "Asia/Riyadh" },
  { name: "الرياض", latitude: "24.7136", longitude: "46.6753", timeZone: "Asia/Riyadh" },
  { name: "عمّان", latitude: "31.9454", longitude: "35.9284", timeZone: "Asia/Amman" },
  { name: "الدوحة", latitude: "25.2854", longitude: "51.5310", timeZone: "Asia/Qatar" },
  { name: "دبي", latitude: "25.2048", longitude: "55.2708", timeZone: "Asia/Dubai" },
  { name: "الكويت", latitude: "29.3759", longitude: "47.9775", timeZone: "Asia/Kuwait" },
  { name: "إسطنبول", latitude: "41.0082", longitude: "28.9784", timeZone: "Europe/Istanbul" },
  { name: "الدار البيضاء", latitude: "33.5731", longitude: "-7.5898", timeZone: "Africa/Casablanca" },
];
const MESSAGE_CATEGORIES = [
  { id: "prayer", label: "الصلاة" },
  { id: "repentance", label: "التوبة" },
  { id: "istighfar", label: "الاستغفار" },
  { id: "quran", label: "القرآن" },
  { id: "dhikr", label: "الأذكار" },
  { id: "encouragement", label: "التشجيع" },
] as const;

const COMPANY_SITE = "https://suly.cloud";
const TERMS_URL = "https://suly.cloud/rafeeq/terms.html";
const PRIVACY_URL = "https://suly.cloud/rafeeq/privacy.html";
const CONTACTS = [
  { label: "الاستفسارات العامة", address: "info@suly.cloud" },
  { label: "المبيعات", address: "sales@suly.cloud" },
  { label: "الشكاوى والدعم", address: "support@suly.cloud" },
];

export default function SettingsScreen() {
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const router = useRouter();
  const { lang, setLang } = useLanguage();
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

  const saveLocation = () => {
    const lat = Number(latitude);
    const lon = Number(longitude);
    if (!cityName.trim() || !Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
      setNotice("أدخل اسمًا للموقع وخط عرض بين -٩٠ و٩٠ وخط طول بين -١٨٠ و١٨٠.");
      return;
    }
    try {
      new Intl.DateTimeFormat("ar-EG-u-nu-arab", { timeZone }).format(new Date());
    } catch {
      setNotice("تحقق من اختيار المدينة أو المنطقة الزمنية.");
      return;
    }
    updateStore({ location: { name: cityName.trim(), latitude: lat, longitude: lon, timeZone, source: "manual" } });
    setNotice("حُفظ الموقع على هذا الجهاز. ستُعاد حساب المواقيت محليًا.");
  };

  const chooseCity = (city: (typeof CITIES)[number]) => {
    setCityName(city.name);
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setTimeZone(city.timeZone);
    updateStore({ location: { name: city.name, latitude: Number(city.latitude), longitude: Number(city.longitude), timeZone: city.timeZone, source: "manual" } });
    setNotice(`تم اختيار ${city.name}. يمكنك مراجعة طريقة الحساب أدناه.`);
  };

  const useCurrentLocation = async () => {
    setNotice("");
    try {
      const granted = await requestLocationWithExplainer({ title: t("perm.location.dialog.title"), message: t("perm.location.dialog.body"), cancel: t("perm.later"), go: t("perm.continue") });
      if (!granted) {
        setNotice("لم يُمنح إذن الموقع. يمكنك اختيار مدينة يدويًا أدناه؛ لن يتوقف استخدام التطبيق.");
        return;
      }
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const name = store.location?.name || "موقعي الحالي";
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      setCityName(name);
      setLatitude(`${current.coords.latitude}`);
      setLongitude(`${current.coords.longitude}`);
      setTimeZone(zone);
      updateStore({ location: { name, latitude: current.coords.latitude, longitude: current.coords.longitude, timeZone: zone, source: "device" } });
      setNotice("تم حفظ موقعك الحالي لحساب المواقيت على الجهاز. المنطقة الزمنية مأخوذة من إعدادات الهاتف.");
    } catch {
      setNotice("تعذر قراءة الموقع. تحقق من إعدادات الجهاز أو اختر مدينتك يدويًا.");
    }
  };

  const setPrayerPreference = (id: PrayerId, field: "enabled" | "atTime" | "silent" | "beforeMinutes" | "followupMinutes", value: boolean | number) => {
    updateStore((current) => ({ ...current, notificationPrefsVersion: 2, notificationPrefs: { ...current.notificationPrefs, prayers: { ...current.notificationPrefs.prayers, [id]: { ...current.notificationPrefs.prayers[id], [field]: value } } } }));
  };

  const toggleMasterNotifications = async () => {
    const enabling = !store.notificationPrefs.enabled;
    if (enabling && !store.location) {
      setNotice("اختر موقعًا أولًا حتى يمكن جدولة مواقيت الصلاة.");
      return;
    }
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setNotice("أذونات الإشعارات غير مفعلة. يمكنك تفعيلها من إعدادات الهاتف.");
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
    ?? (allBeforeValuesMatch ? (beforeValues[0] > 0 ? beforeValues[0] : 10) : -1);
  const silentValues = Object.values(store.notificationPrefs.prayers).map((item) => item.silent);
  const globalAdhanMode = store.notificationPrefs.adhanMode
    ?? (silentValues.every(Boolean) ? "silent" : silentValues.every((value) => !value) ? "adhan" : null);

  const toggleGentleMessages = async () => {
    const enabling = !store.notificationPrefs.gentleMessages;
    if (enabling) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setNotice("أذونات الإشعارات غير مفعلة. يمكنك تفعيلها من إعدادات الهاتف.");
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
      setNotice("اكتب الأوقات بنظام ٢٤ ساعة، مثل ٠٩:٠٠.");
      return;
    }
    if (validTimes.length > parsedLimit) {
      setNotice("عدد أوقات الرسائل أكبر من الحد اليومي. احذف وقتًا أو ارفع الحد.");
      return;
    }
    if (!clockPattern.test(quietStartDraft) || !clockPattern.test(quietEndDraft)) {
      setNotice("أدخل بداية الهدوء ونهايته بوقت صحيح بنظام ٢٤ ساعة.");
      return;
    }
    updateStore((current) => ({ ...current, notificationPrefs: { ...current.notificationPrefs, dailyLimit: parsedLimit, messageTimes: validTimes, quietStart: quietStartDraft, quietEnd: quietEndDraft } }));
    setDailyLimitDraft(`${parsedLimit}`);
    setNotice("حُفظت تفضيلات الرسائل على هذا الجهاز.");
  };

  const toggleMessageCategory = (id: (typeof MESSAGE_CATEGORIES)[number]["id"]) => {
    updateStore((current) => ({ ...current, notificationPrefs: { ...current.notificationPrefs, messageCategories: { ...current.notificationPrefs.messageCategories, [id]: !current.notificationPrefs.messageCategories[id] } } }));
  };

  return (
    <AppScreen noBottomSpace floatingBackOnPress={null}>
      <ScreenHeading title={t("settings.title")} subtitle={t("settings.subtitle")} showBack />
      <WebAppNotice />
      {notice ? <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 12 }}><Text style={{ color: colors.text, textAlign: startAlign(), lineHeight: 21 }}>{notice}</Text></View> : null}

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>{t("settings.language")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>{t("settings.language.hint")}</Text>
        <View style={{ flexDirection: rowDir(), gap: 8 }}>
          <TinyTag title={t("settings.language.ar")} selected={lang === "ar"} onPress={() => setLang("ar")} />
          <TinyTag title={t("settings.language.en")} selected={lang === "en"} onPress={() => setLang("en")} />
        </View>
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>الموقع ومواقيت الصلاة</Text>
        <SulyButton title="استخدام موقعي الحالي" secondary onPress={useCurrentLocation} />
        <Text style={{ color: colors.muted, fontSize: 13, textAlign: startAlign(), marginTop: 4 }}>مدن شائعة</Text>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>{CITIES.map((city) => <TinyTag key={city.name} title={city.name} selected={store.location?.name === city.name} onPress={() => chooseCity(city)} />)}</View>
      </SulyCard>

      <AdhanGuaranteeCard />

      <Pressable
        onPress={() => setAdvancedOpen((open) => !open)}
        accessibilityRole="button"
        accessibilityState={{ expanded: advancedOpen }}
        style={{ minHeight: 56, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}
      >
        <Text style={{ color: colors.text, fontSize: 17, fontWeight: "800" }}>متقدم</Text>
        <MaterialCommunityIcons name={advancedOpen ? "chevron-up" : "chevron-down"} size={24} color={colors.gold} />
      </Pressable>

      {advancedOpen ? (
        <View style={{ gap: 14 }}>
          <SulyCard>
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>إعداد الموقع يدويًا</Text>
            <SulyInput label="اسم المدينة أو الموقع" value={cityName} onChangeText={setCityName} placeholder="مدينتي" />
            <View style={{ flexDirection: "row", gap: 8 }}>
              <View style={{ flex: 1 }}><SulyInput label="خط العرض" value={latitude} onChangeText={setLatitude} keyboardType="decimal-pad" placeholder="٣٠٫٠٤٤٤" /></View>
              <View style={{ flex: 1 }}><SulyInput label="خط الطول" value={longitude} onChangeText={setLongitude} keyboardType="decimal-pad" placeholder="٣١٫٢٣٥٧" /></View>
            </View>
            <SulyButton title="حفظ الموقع يدويًا" onPress={saveLocation} />
          </SulyCard>

          <SulyCard>
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>طريقة الحساب</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: rowDir(), gap: 8 }}>{CALCULATION_METHODS.map((method) => <TinyTag key={method.id} title={method.label} selected={store.calculationMethod === method.id} onPress={() => updateStore({ calculationMethod: method.id })} />)}</ScrollView>
            <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "600" }}>طريقة حساب العصر</Text>
            <View style={{ flexDirection: rowDir(), gap: 8 }}><TinyTag title="الشافعي / المالكي / الحنبلي" selected={store.asrSchool === "shafi"} onPress={() => updateStore({ asrSchool: "shafi" })} /><TinyTag title="الحنفي" selected={store.asrSchool === "hanafi"} onPress={() => updateStore({ asrSchool: "hanafi" })} /></View>
          </SulyCard>

          <SulyCard>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Pressable onPress={toggleGentleMessages}><Text style={{ color: store.notificationPrefs.gentleMessages ? colors.gold : colors.muted, fontWeight: "700" }}>{store.notificationPrefs.gentleMessages ? "مفعّلة" : "متوقفة"}</Text></Pressable><Text style={{ color: colors.text, fontSize: 18, fontWeight: "700" }}>رسائل لطيفة</Text></View>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>رسائل عربية محلية من التطبيق، وليست أحاديث أو آيات. يمكنك اختيار تصنيفاتها والحد الأقصى وأوقات الهدوء.</Text>
            <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>{MESSAGE_CATEGORIES.map((item) => <TinyTag key={item.id} title={item.label} selected={store.notificationPrefs.messageCategories[item.id]} onPress={() => toggleMessageCategory(item.id)} />)}</View>
            <SulyInput label="أوقات الرسائل بنظام ٢٤ ساعة، افصل بينها بفاصلة" value={timesDraft} onChangeText={setTimesDraft} placeholder="٠٩:٠٠، ١٤:٠٠، ١٩:٠٠" />
            <SulyInput label="الحد الأقصى يوميًا (١–٨)" value={dailyLimitDraft} onChangeText={setDailyLimitDraft} keyboardType="number-pad" />
            <View style={{ flexDirection: "row", gap: 8 }}><View style={{ flex: 1 }}><SulyInput label="بداية الهدوء" value={quietStartDraft} onChangeText={setQuietStartDraft} placeholder="٢٢:٠٠" /></View><View style={{ flex: 1 }}><SulyInput label="نهاية الهدوء" value={quietEndDraft} onChangeText={setQuietEndDraft} placeholder="٠٧:٠٠" /></View></View>
            <SulyButton title="حفظ تفضيلات الرسائل" onPress={saveMessageSettings} />
          </SulyCard>

          <SulyCard>
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>التذكير بعد الصلاة</Text>
            {(Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => {
              const prefs = store.notificationPrefs.prayers[id];
              return (
                <View key={id} style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 8 }}>
                  <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{PRAYER_LABELS[id]}</Text>
                  <TinyTag title={`تذكير بعد ${ad(prefs.followupMinutes || 0)} د`} selected={prefs.followupMinutes > 0} onPress={() => setPrayerPreference(id, "followupMinutes", prefs.followupMinutes ? 0 : 30)} />
                </View>
              );
            })}
          </SulyCard>
        </View>
      ) : null}

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>المظهر</Text>
        <View style={{ flexDirection: rowDir(), gap: 8 }}><TinyTag title="حسب الجهاز" selected={store.theme === "system"} onPress={() => updateStore({ theme: "system" })} /><TinyTag title="فاتح" selected={store.theme === "light"} onPress={() => updateStore({ theme: "light" })} /><TinyTag title="داكن" selected={store.theme === "dark"} onPress={() => updateStore({ theme: "dark" })} /></View>
      </SulyCard>

      <SulyCard>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          {Platform.OS === "web" ? <Text style={{ color: colors.gold, fontWeight: "700" }}>التنبيهات متاحة على تطبيق أندرويد</Text> : (
            <Pressable onPress={toggleMasterNotifications}>
              <Text style={{ color: store.notificationPrefs.enabled ? colors.gold : colors.muted, fontWeight: "700" }}>
                {store.notificationPrefs.enabled ? "إيقاف التنبيهات" : "تفعيل التنبيهات"}
              </Text>
            </Pressable>
          )}
          <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700" }}>تنبيهات الصلاة</Text>
        </View>
        {Platform.OS !== "web" ? (
          <>
            <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>تُجدول التنبيهات محليًا على الهاتف. قد يؤخر أندرويد بعض التنبيهات عند تفعيل توفير البطارية.</Text>
            {!store.location ? <Text style={{ color: colors.gold, textAlign: startAlign() }}>اختر موقعًا لتفعيل الجدولة.</Text> : null}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 9 }}>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>قبل الصلاة</Text>
              <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 7 }}>
                {[{ value: 0, label: "إيقاف" }, { value: 5, label: "٥ دقائق" }, { value: 10, label: "١٠ دقائق" }, { value: 15, label: "١٥ دقيقة" }].map((item) => (
                  <TinyTag key={item.value} title={item.label} selected={globalBeforeMinutes === item.value} onPress={() => setGlobalBeforeMinutes(item.value)} />
                ))}
              </View>
            </View>
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 9 }}>
              <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>الأذان في الوقت</Text>
              <View style={{ flexDirection: rowDir(), gap: 7 }}>
                <TinyTag title="أذان" selected={globalAdhanMode === "adhan"} onPress={() => setGlobalAdhanMode("adhan")} />
                <TinyTag title="صامت" selected={globalAdhanMode === "silent"} onPress={() => setGlobalAdhanMode("silent")} />
              </View>
            </View>
          </>
        ) : null}
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>{pick("نسخ احتياطي واستعادة", "Backup and restore")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>{pick("احفظ تقدمك قبل حذف التطبيق واسترجعه بعد التثبيت.", "Save your progress before uninstalling and restore it after reinstalling.")}</Text>
        <SulyButton title={pick("فتح النسخ الاحتياطي", "Open backup")} secondary onPress={() => router.push("/backup")} />
      </SulyCard>

      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>الأذونات والخصوصية</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>لا نرفع سجلات الصلاة أو الورد أو الأذكار إلى خادم.</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>يُستخدم الموقع محليًا لحساب المواقيت، ويمكنك إدارة الأذونات من إعدادات الهاتف.</Text>
        {Platform.OS !== "web" ? <SulyButton title="فتح إعدادات الهاتف" secondary onPress={() => Linking.openSettings()} /> : null}
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>الدعم والتواصل</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>تطبيق Rafeeq Suly من تطوير شركة سولي تكنولوجي.</Text>
        {CONTACTS.map((c) => (
          <Pressable key={c.address} accessibilityRole="link" onPress={() => Linking.openURL("mailto:" + c.address)} style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 2 }}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{c.label}</Text>
            <Text style={{ color: colors.gold, textAlign: startAlign() }}>{c.address}</Text>
          </Pressable>
        ))}
        <SulyButton title="زيارة موقع الشركة" secondary onPress={() => Linking.openURL(COMPANY_SITE)} />
        <SulyButton title="الشروط والأحكام" secondary onPress={() => Linking.openURL(TERMS_URL)} />
        <SulyButton title="سياسة الخصوصية" secondary onPress={() => Linking.openURL(PRIVACY_URL)} />
      </SulyCard>

      <SulyCard>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: startAlign() }}>{t("settings.sources.title")}</Text>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 21 }}>{t("settings.sources.body")}</Text>
        <SulyButton title={t("settings.sources.open")} secondary onPress={() => Linking.openURL("https://quranpedia.net")} />
      </SulyCard>

      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 11 }}>رقم الإصدار: {appVersion}</Text>
      <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 11 }}>رقم النسخة: {buildSha || "غير متاح"}</Text>
    </AppScreen>
  );
}
