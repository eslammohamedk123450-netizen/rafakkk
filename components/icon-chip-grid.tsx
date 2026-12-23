import { fs } from "@/lib/typography";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { rowDir } from "@/lib/i18n";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
export type IconChip = { id: string; label: string; icon: IconName };

const PER_ROW = 4;

// شبكة أيقونات بدل شرائط النص: أربع خانات في الصف، أيقونة فوق وعنوان قصير تحتها.
export function IconChipGrid({ items, selected, onSelect }: { items: IconChip[]; selected: string; onSelect: (id: string) => void }) {
  const { colors } = useSulyTheme();
  const rows = Array.from({ length: Math.ceil(items.length / PER_ROW) }, (_, i) => items.slice(i * PER_ROW, i * PER_ROW + PER_ROW));
  return (
    <View style={{ gap: 8 }}>
      {rows.map((row, index) => (
        <View key={index} style={{ flexDirection: rowDir(), gap: 8 }}>
          {row.map((item) => {
            const active = item.id === selected;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item.label}
                onPress={() => onSelect(item.id)}
                style={({ pressed }) => ({ flex: 1, opacity: pressed ? 0.76 : 1 })}
              >
                <View style={{ alignItems: "center", gap: 5, paddingVertical: 9, paddingHorizontal: 3, borderRadius: 16, borderWidth: 1, minHeight: 78, borderColor: active ? colors.gold : colors.border, backgroundColor: active ? colors.card : "transparent" }}>
                  <MaterialCommunityIcons name={item.icon} size={24} color={active ? colors.gold : colors.muted} />
                  <Text numberOfLines={2} style={{ color: active ? colors.gold : colors.text, fontSize: fs(12), lineHeight: fs(17), fontWeight: active ? "800" : "600", textAlign: "center", fontFamily: "Amiri" }}>{item.label}</Text>
                </View>
              </Pressable>
            );
          })}
          {row.length < PER_ROW ? Array.from({ length: PER_ROW - row.length }, (_, i) => <View key={"pad" + i} style={{ flex: 1 }} />) : null}
        </View>
      ))}
    </View>
  );
}
