import { Platform, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { PwaInstallButton } from "@/components/pwa-install-button";

export const WEB_NOTICE_TITLE = "بعض الميزات تحتاج تطبيق أندرويد";
export const WEB_NOTICE_ITEMS: { icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"]; text: string }[] = [
  { icon: "bell-ring-outline", text: "الأذان وتنبيهات الصلاة في الخلفية" },
  { icon: "alarm", text: "المنبه والتذكيرات" },
  { icon: "headphones", text: "الصوتيات الكبيرة" },
];

export function WebAppNotice() {
  const { colors } = useSulyTheme();
  if (Platform.OS !== "web") return null;
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.gold + "66", borderWidth: 1, borderRadius: 19, padding: 14, gap: 10 }}>
      <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 8 }}>
        <MaterialCommunityIcons name="cellphone-arrow-down" size={22} color={colors.gold} />
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: "800", textAlign: "right", flex: 1 }}>{WEB_NOTICE_TITLE}</Text>
      </View>
      <View style={{ flexDirection: "row-reverse", flexWrap: "wrap", gap: 8 }}>
        {WEB_NOTICE_ITEMS.map((item) => (
          <View key={item.text} style={{ flexDirection: "row-reverse", alignItems: "center", gap: 6, backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 7 }}>
            <MaterialCommunityIcons name={item.icon} size={16} color={colors.gold} />
            <Text style={{ color: colors.text, fontSize: 12.5, textAlign: "right" }}>{item.text}</Text>
          </View>
        ))}
      </View>
      <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 19, textAlign: "right" }}>باقي الميزات تعمل هنا كما في التطبيق، وبعد أول زيارة تعمل بدون إنترنت.</Text>
      <PwaInstallButton />
    </View>
  );
}
