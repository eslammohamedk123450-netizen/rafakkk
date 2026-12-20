import { fs } from "@/lib/typography";
import { Tabs } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { UiKey } from "@/lib/i18n/ui-ar";
import { useSulyTheme } from "@/components/suly-ui";
import { rowDir, writingDir, t } from "@/lib/i18n";

type NavItem = { route: string; label: UiKey; icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"] };
type NavigationBarProps = { state: any; navigation: any };

// First item sits at the reading start: right edge in Arabic, left edge in English.
const navItems: NavItem[] = [
  { route: "index", label: "tab.home", icon: "home-outline" },
  { route: "quran", label: "tab.quran", icon: "book-open-page-variant" },
  { route: "adhkar", label: "tab.adhkar", icon: "hands-pray" },
  { route: "prayer", label: "tab.prayer", icon: "clock-time-four-outline" },
  { route: "explore", label: "tab.more", icon: "dots-horizontal" },
];

function NavigationBar({ state, navigation }: NavigationBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useSulyTheme();

  return (
    <View style={{ backgroundColor: colors.background, paddingHorizontal: 7, paddingTop: 7, paddingBottom: Math.max(insets.bottom, 6), borderTopLeftRadius: 22, borderTopRightRadius: 22 }}>
      <View style={{ flexDirection: rowDir(), direction: "ltr", gap: 3 }}>
        {navItems.map((item) => {
          const route = state.routes.find((entry: { name: string; key: string; params?: unknown }) => entry.name === item.route);
          const selected = state.routes[state.index]?.name === item.route;
          if (!route) return <View key={item.route} style={{ flex: 1 }} />;
          return (
            <Pressable
              key={item.route}
              accessibilityRole="tab"
              accessibilityState={selected ? { selected: true } : {}}
              accessibilityLabel={t(item.label)}
              onPress={() => {
                const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!selected && !event.defaultPrevented) navigation.navigate(route.name, route.params);
              }}
              style={({ pressed }) => ({
                flex: 1,
                minWidth: 0,
                minHeight: 58,
                borderRadius: 14,
                backgroundColor: selected ? colors.card : "transparent",
                borderWidth: selected ? 1 : 0,
                borderColor: selected ? colors.gold : "transparent",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                opacity: pressed ? 0.72 : 1,
              })}
            >
              <MaterialCommunityIcons name={item.icon} size={19} color={selected ? colors.gold : colors.muted} />
              <Text numberOfLines={1} style={{ color: selected ? colors.gold : colors.muted, fontSize: fs(10), fontWeight: selected ? "800" : "500", writingDirection: writingDir(), textAlign: "center" }}>{t(item.label)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useSulyTheme();
  return (
    <Tabs
      backBehavior="history"
      tabBar={(props) => <NavigationBar state={props.state} navigation={props.navigation} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      <Tabs.Screen name="index" options={{ title: t("tab.home") }} />
      <Tabs.Screen name="quran" options={{ title: t("tab.quran") }} />
      <Tabs.Screen name="adhkar" options={{ title: t("tab.adhkar") }} />
      <Tabs.Screen name="prayer" options={{ title: t("tab.prayer") }} />
      <Tabs.Screen name="explore" options={{ title: t("tab.more") }} />
      <Tabs.Screen name="favorites" options={{ href: null }} />
      <Tabs.Screen name="achievements" options={{ href: null }} />
    </Tabs>
  );
}
