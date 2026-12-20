import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { Linking, Platform, Text, View } from "react-native";
import * as Location from "expo-location";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { ad } from "@/lib/arabic-digits";
import { startAlign, t } from "@/lib/i18n";
import { requestLocationWithExplainer } from "@/lib/permissions/guide";
import { pick } from "@/lib/i18n/localize";

const KAABA_LAT = 21.422487;
const KAABA_LON = 39.826206;

function getQiblaBearing(latitude: number, longitude: number) {
  const toRad = (value: number) => value * Math.PI / 180;
  const toDeg = (value: number) => value * 180 / Math.PI;
  const lat1 = toRad(latitude);
  const lat2 = toRad(KAABA_LAT);
  const deltaLon = toRad(KAABA_LON - longitude);
  const y = Math.sin(deltaLon);
  const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(deltaLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360;
}

export default function QiblaScreen() {
  const router = useRouter();
  const { store } = useAppStore();
  const { colors } = useSulyTheme();
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [headingSource, setHeadingSource] = useState<"true" | "magnetic" | null>(null);
  const [sensorMessage, setSensorMessage] = useState(pick("جاري تشغيل مستشعر البوصلة...", "Starting the compass sensor..."));
  const [permissionReady, setPermissionReady] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const bearing = useMemo(
    () => store.location ? getQiblaBearing(store.location.latitude, store.location.longitude) : null,
    [store.location?.latitude, store.location?.longitude],
  );
  const relativeBearing = bearing !== null && deviceHeading !== null
    ? normalizeDegrees(bearing - deviceHeading)
    : null;
  const turnDirection = relativeBearing === null
    ? ""
    : relativeBearing < 4 || relativeBearing > 356
      ? pick("أنت الآن في اتجاه القبلة تقريبًا", "You are now facing the Qibla, approximately")
      : relativeBearing <= 180
        ? pick("لف الهاتف إلى اليمين حتى يتجه السهم للأعلى", "Turn the phone to the right until the arrow points up")
        : pick("لف الهاتف إلى اليسار حتى يتجه السهم للأعلى", "Turn the phone to the left until the arrow points up");

  useEffect(() => {
    let active = true;
    let subscription: Location.LocationSubscription | null = null;
    let lastHeading = -999;

    const startCompass = async () => {
      if (Platform.OS === "web") {
        setSensorMessage(pick("البوصلة الحية غير مدعومة في نسخة الويب. افتح التطبيق على هاتف يعمل بنظام أندرويد أو آيفون لاستخدام مستشعر الاتجاه.", "The live compass is not supported in the web version. Open the app on an Android phone or iPhone to use the direction sensor."));
        return;
      }
      try {
        const granted = await requestLocationWithExplainer({ title: t("perm.location.dialog.title"), message: t("perm.location.dialog.body"), cancel: t("perm.later"), go: t("perm.continue") });
        if (!active) return;
        if (!granted) {
          setPermissionReady(false);
          setSensorMessage(pick("يلزم السماح بإذن الموقع لتحديد الشمال الحقيقي وتشغيل البوصلة.", "Location permission is needed to find true north and run the compass."));
          return;
        }
        setPermissionReady(true);
        const created = await Location.watchHeadingAsync((data) => {
          if (!active) return;
          const hasTrueHeading = Number.isFinite(data.trueHeading) && data.trueHeading >= 0;
          const heading = hasTrueHeading ? data.trueHeading : data.magHeading;
          if (Number.isFinite(heading)) {
            // قراءات البوصلة تصل بسرعة؛ نتجاهل تغيّرًا أقل من درجة واحدة حتى لا تُعاد رسم الشاشة بلا فائدة.
            const next = normalizeDegrees(heading);
            const diff = Math.abs(next - lastHeading);
            if (Math.min(diff, 360 - diff) < 1) return;
            lastHeading = next;
            setDeviceHeading(next);
            setHeadingSource(hasTrueHeading ? "true" : "magnetic");
            setSensorMessage(hasTrueHeading
              ? pick("المستشعر يعمل — الاتجاه مصحح بالنسبة للشمال الحقيقي", "Sensor working: direction corrected to true north")
              : pick("المستشعر يعمل — القراءة بالنسبة للشمال المغناطيسي وقد تحتاج معايرة", "Sensor working: reading is relative to magnetic north and may need calibration"));
          } else {
            setSensorMessage(pick("لم تصل قراءة من مستشعر الاتجاه. حرّك الهاتف بشكل رقم ٨ لمعايرة البوصلة.", "No reading arrived from the direction sensor. Move the phone in a figure 8 to calibrate the compass."));
          }
        });
        // إن غادر المستخدم الشاشة أثناء انتظار الاشتراك فلا نتركه يعمل في الخلفية.
        if (active) subscription = created;
        else created.remove();
      } catch (error) {
        if (!active) return;
        setSensorMessage(pick("تعذر تشغيل مستشعر البوصلة على هذا الجهاز. تأكد من تفعيل خدمات الموقع ومعايرة البوصلة.", "The compass sensor could not start on this device. Make sure location services are on and calibrate the compass."));
        console.warn("Qibla compass sensor error", error);
      }
    };

    void startCompass();
    return () => {
      active = false;
      subscription?.remove();
    };
  }, [attempt]);

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title={pick("اتجاه القبلة", "Qibla direction")} subtitle={pick("بوصلة حية تستجيب لاتجاه الهاتف", "A live compass that follows the phone's direction")} showBack />
      {bearing === null ? (
        <SulyCard>
          <MaterialCommunityIcons name="map-marker-alert-outline" size={34} color={colors.gold} />
          <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>{pick("نحتاج إلى موقعك لحساب اتجاه القبلة", "We need your location to calculate the Qibla direction")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(22) }}>{pick("فعّل الموقع من إعدادات التطبيق أو اختر مدينتك يدويًا. لا يتم إرسال موقعك إلى خادم.", "Turn on location in the app settings or choose your city manually. Your location is not sent to a server.")}</Text>
          <SulyButton title={pick("إعداد الموقع", "Set up location")} onPress={() => router.push("/settings")} />
        </SulyCard>
      ) : (
        <>
          <SulyCard style={{ alignItems: "center", paddingVertical: 22, gap: 12 }}>
            <View style={{ width: 252, height: 252, borderRadius: 126, borderWidth: 2, borderColor: colors.gold, alignItems: "center", justifyContent: "center", backgroundColor: colors.card }}>
              <View style={{ position: "absolute", width: 226, height: 226, borderRadius: 113, borderWidth: 1, borderColor: colors.border, transform: [{ rotate: deviceHeading === null ? "0deg" : `${-deviceHeading}deg` }] }}>
                <Text style={{ position: "absolute", top: 5, alignSelf: "center", color: colors.text, fontSize: fs(15), fontWeight: "900" }}>{pick("ش", "N")}</Text>
                <Text style={{ position: "absolute", bottom: 5, alignSelf: "center", color: colors.muted, fontSize: fs(13) }}>{pick("ج", "S")}</Text>
                <Text style={{ position: "absolute", right: 8, top: "47%", color: colors.muted, fontSize: fs(13) }}>{pick("ق", "E")}</Text>
                <Text style={{ position: "absolute", left: 8, top: "47%", color: colors.muted, fontSize: fs(13) }}>{pick("غ", "W")}</Text>
                <View style={{ position: "absolute", top: 27, bottom: 27, left: 112, width: 1, backgroundColor: colors.border }} />
                <View style={{ position: "absolute", left: 27, right: 27, top: 112, height: 1, backgroundColor: colors.border }} />
              </View>
              {relativeBearing !== null ? (
                <View style={{ position: "absolute", width: 4, height: 190, alignItems: "center", transform: [{ rotate: `${relativeBearing}deg` }] }}>
                  <View style={{ width: 4, height: 78, borderRadius: 3, backgroundColor: colors.gold }} />
                  <MaterialCommunityIcons name="cube-outline" size={29} color={colors.gold} style={{ marginTop: -3 }} />
                </View>
              ) : null}
              <View style={{ width: 55, height: 55, borderRadius: 28, backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.gold, alignItems: "center", justifyContent: "center" }}>
                <MaterialCommunityIcons name="navigation-variant" size={25} color={colors.text} />
              </View>
            </View>
            <Text style={{ color: colors.text, fontSize: fs(32), fontWeight: "900" }}>{ad(Math.round(bearing))}°</Text>
            <Text style={{ color: colors.gold, fontWeight: "800" }}>{pick("زاوية القبلة من الشمال الحقيقي", "Qibla angle from true north")}</Text>
            <Text style={{ color: colors.text, fontWeight: "800", textAlign: "center" }}>{deviceHeading === null ? pick("في انتظار قراءة مستشعر الهاتف...", "Waiting for a reading from the phone sensor...") : turnDirection}</Text>
            <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: "center", lineHeight: fs(20) }}>{sensorMessage}</Text>
            {deviceHeading !== null ? (
              <View style={{ flexDirection: "row", justifyContent: "center", gap: 18 }}>
                <Text style={{ color: colors.muted, fontSize: fs(12) }}>{pick("اتجاه الهاتف", "Phone heading")}: {ad(Math.round(deviceHeading))}°</Text>
                <Text style={{ color: colors.muted, fontSize: fs(12) }}>{pick("اتجاه القبلة", "Qibla bearing")}: {ad(Math.round(bearing))}°</Text>
              </View>
            ) : null}
            {headingSource === "magnetic" ? <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: "center" }}>{pick("قد يوجد فرق بسيط بين الشمال المغناطيسي والحقيقي حسب موقعك.", "There may be a small difference between magnetic and true north depending on your location.")}</Text> : null}
          </SulyCard>
          <SulyCard>
            <Text style={{ color: colors.text, fontWeight: "800", textAlign: startAlign() }}>{pick("طريقة الاستخدام", "How to use")}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(22) }}>{pick("امسك الهاتف أفقيًا وبعيدًا عن المعادن والمغناطيس، ثم لف جسمك والهاتف. يتحرك مؤشر الكعبة مع اتجاه الهاتف؛ عندما يصبح المؤشر في أعلى الدائرة تكون مواجهًا للقبلة.", "Hold the phone flat, away from metal and magnets, then turn your body with the phone. The Kaaba marker moves with the phone's direction; when it reaches the top of the circle you are facing the Qibla.")}</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), lineHeight: fs(20) }}>{pick("إذا كانت القراءة غير مستقرة، حرّك الهاتف ببطء على شكل رقم 8 لمعايرة المستشعر.", "If the reading is unstable, slowly move the phone in a figure 8 to calibrate the sensor.")}</Text>
          </SulyCard>
        </>
      )}
      {Platform.OS === "web" ? (
        <SulyCard>
          <Text style={{ color: colors.muted, textAlign: "center", lineHeight: fs(21) }}>{pick("مستشعر اتجاه الهاتف غير متاح في نسخة المتصفح. استخدم نسخة الهاتف المثبتة للوصول إلى البوصلة الفعلية.", "The phone's direction sensor is not available in the browser version. Use the installed phone app to reach the real compass.")}</Text>
        </SulyCard>
      ) : null}
      {!permissionReady && Platform.OS !== "web" && bearing !== null ? (
        <View style={{ gap: 10 }}>
          <SulyButton title={pick("إعادة تشغيل البوصلة", "Restart the compass")} onPress={() => { setSensorMessage(pick("جاري تشغيل مستشعر البوصلة...", "Starting the compass sensor...")); setAttempt((n) => n + 1); }} />
          <SulyButton title={pick("فتح إعدادات الهاتف", "Open phone settings")} secondary onPress={() => { Linking.openSettings().catch(() => router.push("/settings")); }} />
        </View>
      ) : null}
    </AppScreen>
  );
}
