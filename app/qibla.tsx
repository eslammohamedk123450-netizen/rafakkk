import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";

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

export default function QiblaScreen() {
  const router = useRouter();
  const { store } = useAppStore();
  const { colors } = useSulyTheme();
  const bearing = store.location ? getQiblaBearing(store.location.latitude, store.location.longitude) : null;

  return (
    <AppScreen>
      <ScreenHeading title="اتجاه القبلة" subtitle="الاتجاه من الشمال الحقيقي إلى الكعبة" />
      {bearing === null ? (
        <SulyCard>
          <MaterialCommunityIcons name="map-marker-alert-outline" size={34} color={colors.gold} />
          <Text style={{ color: colors.text, textAlign: "right", fontWeight: "700" }}>نحتاج إلى موقعك لحساب اتجاه القبلة</Text>
          <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 22 }}>فعّل الموقع من إعدادات التطبيق أو اختر مدينتك يدويًا. لا يتم إرسال موقعك إلى خادم.</Text>
          <SulyButton title="إعداد الموقع" onPress={() => router.push("/settings")} />
        </SulyCard>
      ) : (
        <SulyCard style={{ alignItems: "center", paddingVertical: 28 }}>
          <View style={{ width: 190, height: 190, borderRadius: 100, borderWidth: 2, borderColor: colors.gold, alignItems: "center", justifyContent: "center", backgroundColor: colors.card }}>
            <Text style={{ color: colors.muted, fontSize: 12, position: "absolute", top: 12 }}>شمال</Text>
            <MaterialCommunityIcons name="compass-outline" size={100} color={colors.gold} />
            <MaterialCommunityIcons name="navigation" size={38} color={colors.accent} style={{ position: "absolute", transform: [{ rotate: `${bearing}deg` }] }} />
          </View>
          <Text style={{ color: colors.text, fontSize: 34, fontWeight: "900", marginTop: 18 }}>{Math.round(bearing)}°</Text>
          <Text style={{ color: colors.gold, fontWeight: "700" }}>زاوية القبلة من الشمال الحقيقي</Text>
          <Text style={{ color: colors.muted, textAlign: "center", lineHeight: 21 }}>هذا اتجاه جغرافي محسوب من إحداثيات موقعك، وليس بوصلة مستشعرية؛ لا يقرأ اتجاه دوران الهاتف.</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>الموقع: {store.location?.name}</Text>
        </SulyCard>
      )}
    </AppScreen>
  );
}
