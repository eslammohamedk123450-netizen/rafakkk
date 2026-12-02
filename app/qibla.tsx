import { useEffect, useMemo, useState } from "react";
import { Platform, Text, View } from "react-native";
import * as Location from "expo-location";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { ad } from "@/lib/arabic-digits";
import { startAlign, t } from "@/lib/i18n";
import { requestLocationWithExplainer } from "@/lib/permissions/guide";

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
  const [sensorMessage, setSensorMessage] = useState("جاري تشغيل مستشعر البوصلة...");
  const [permissionReady, setPermissionReady] = useState(false);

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
      ? "أنت الآن في اتجاه القبلة تقريبًا"
      : relativeBearing <= 180
        ? "لف الهاتف إلى اليمين حتى يتجه السهم للأعلى"
        : "لف الهاتف إلى اليسار حتى يتجه السهم للأعلى";

  useEffect(() => {
    let active = true;
    let subscription: Location.LocationSubscription | null = null;
    let lastHeading = -999;

    const startCompass = async () => {
      if (Platform.OS === "web") {
        setSensorMessage("البوصلة الحية غير مدعومة في نسخة الويب. افتح التطبيق على هاتف يعمل بنظام أندرويد أو آيفون لاستخدام مستشعر الاتجاه.");
        return;
      }
      try {
        const granted = await requestLocationWithExplainer({ title: t("perm.location.dialog.title"), message: t("perm.location.dialog.body"), cancel: t("perm.later"), go: t("perm.continue") });
        if (!active) return;
        if (!granted) {
          setPermissionReady(false);
          setSensorMessage("يلزم السماح بإذن الموقع لتحديد الشمال الحقيقي وتشغيل البوصلة.");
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
              ? "المستشعر يعمل — الاتجاه مصحح بالنسبة للشمال الحقيقي"
              : "المستشعر يعمل — القراءة بالنسبة للشمال المغناطيسي وقد تحتاج معايرة");
          } else {
            setSensorMessage("لم تصل قراءة من مستشعر الاتجاه. حرّك الهاتف بشكل رقم ٨ لمعايرة البوصلة.");
          }
        });
        // إن غادر المستخدم الشاشة أثناء انتظار الاشتراك فلا نتركه يعمل في الخلفية.
        if (active) subscription = created;
        else created.remove();
      } catch (error) {
        if (!active) return;
        setSensorMessage("تعذر تشغيل مستشعر البوصلة على هذا الجهاز. تأكد من تفعيل خدمات الموقع ومعايرة البوصلة.");
        console.warn("Qibla compass sensor error", error);
      }
    };

    void startCompass();
    return () => {
      active = false;
      subscription?.remove();
    };
  }, []);

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title="اتجاه القبلة" subtitle="بوصلة حية تستجيب لاتجاه الهاتف" showBack />
      {bearing === null ? (
        <SulyCard>
          <MaterialCommunityIcons name="map-marker-alert-outline" size={34} color={colors.gold} />
          <Text style={{ color: colors.text, textAlign: startAlign(), fontWeight: "700" }}>نحتاج إلى موقعك لحساب اتجاه القبلة</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 22 }}>فعّل الموقع من إعدادات التطبيق أو اختر مدينتك يدويًا. لا يتم إرسال موقعك إلى خادم.</Text>
          <SulyButton title="إعداد الموقع" onPress={() => router.push("/settings")} />
        </SulyCard>
      ) : (
        <>
          <SulyCard style={{ alignItems: "center", paddingVertical: 22, gap: 12 }}>
            <View style={{ width: 252, height: 252, borderRadius: 126, borderWidth: 2, borderColor: colors.gold, alignItems: "center", justifyContent: "center", backgroundColor: colors.card }}>
              <View style={{ position: "absolute", width: 226, height: 226, borderRadius: 113, borderWidth: 1, borderColor: colors.border, transform: [{ rotate: deviceHeading === null ? "0deg" : `${-deviceHeading}deg` }] }}>
                <Text style={{ position: "absolute", top: 5, alignSelf: "center", color: colors.text, fontSize: 15, fontWeight: "900" }}>ش</Text>
                <Text style={{ position: "absolute", bottom: 5, alignSelf: "center", color: colors.muted, fontSize: 13 }}>ج</Text>
                <Text style={{ position: "absolute", right: 8, top: "47%", color: colors.muted, fontSize: 13 }}>ق</Text>
                <Text style={{ position: "absolute", left: 8, top: "47%", color: colors.muted, fontSize: 13 }}>غ</Text>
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
            <Text style={{ color: colors.text, fontSize: 32, fontWeight: "900" }}>{ad(Math.round(bearing))}°</Text>
            <Text style={{ color: colors.gold, fontWeight: "800" }}>زاوية القبلة من الشمال الحقيقي</Text>
            <Text style={{ color: colors.text, fontWeight: "800", textAlign: "center" }}>{deviceHeading === null ? "في انتظار قراءة مستشعر الهاتف..." : turnDirection}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, textAlign: "center", lineHeight: 20 }}>{sensorMessage}</Text>
            {deviceHeading !== null ? (
              <View style={{ flexDirection: "row", justifyContent: "center", gap: 18 }}>
                <Text style={{ color: colors.muted, fontSize: 12 }}>اتجاه الهاتف: {ad(Math.round(deviceHeading))}°</Text>
                <Text style={{ color: colors.muted, fontSize: 12 }}>اتجاه القبلة: {ad(Math.round(bearing))}°</Text>
              </View>
            ) : null}
            {headingSource === "magnetic" ? <Text style={{ color: colors.muted, fontSize: 11, textAlign: "center" }}>قد يوجد فرق بسيط بين الشمال المغناطيسي والحقيقي حسب موقعك.</Text> : null}
          </SulyCard>
          <SulyCard>
            <Text style={{ color: colors.text, fontWeight: "800", textAlign: startAlign() }}>طريقة الاستخدام</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: 22 }}>امسك الهاتف أفقيًا وبعيدًا عن المعادن والمغناطيس، ثم لف جسمك والهاتف. يتحرك مؤشر الكعبة مع اتجاه الهاتف؛ عندما يصبح المؤشر في أعلى الدائرة تكون مواجهًا للقبلة.</Text>
            <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: 12, lineHeight: 20 }}>إذا كانت القراءة غير مستقرة، حرّك الهاتف ببطء على شكل رقم 8 لمعايرة المستشعر.</Text>
          </SulyCard>
        </>
      )}
      {Platform.OS === "web" ? (
        <SulyCard>
          <Text style={{ color: colors.muted, textAlign: "center", lineHeight: 21 }}>مستشعر اتجاه الهاتف غير متاح في نسخة المتصفح. استخدم نسخة الهاتف المثبتة للوصول إلى البوصلة الفعلية.</Text>
        </SulyCard>
      ) : null}
      {!permissionReady && Platform.OS !== "web" && bearing !== null ? (
        <SulyButton title="فتح إعدادات الموقع" secondary onPress={() => router.push("/settings")} />
      ) : null}
    </AppScreen>
  );
}
