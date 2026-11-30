import { Tabs } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSulyTheme } from "@/components/suly-ui";

type NavItem = { route: string; label: string; icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"] };
type NavigationBarProps = { state: any; navigation: any };

// Rendered left-to-right so the requested right-to-left order is:
// الرئيسية، الأذكار، المفضلة، الصلاة، استكشاف.
const navItems: NavItem[] = [
  { route: "explore", label: "استكشاف", icon: "compass-outline" },
  { route: "prayer", label: "الصلاة", icon: "clock-time-four-outline" },
  { route: "favorites", label: "المفضلة", icon: "heart-outline" },
  { route: "adhkar", label: "الأذكار", icon: "hands-pray" },
  { route: "index", label: "الرئيسية", icon: "home-outline" },
];

function NavigationBar({ state, navigation }: NavigationBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useSulyTheme();

  return (
    <View style={{ backgroundColor: "#050605", paddingHorizontal: 7, paddingTop: 7, paddingBottom: Math.max(insets.bottom, 6), borderTopLeftRadius: 22, borderTopRightRadius: 22 }}>
      <View style={{ flexDirection: "row", direction: "ltr", gap: 3 }}>
        {navItems.map((item) => {
          const route = state.routes.find((entry: { name: string; key: string; params?: unknown }) => entry.name === item.route);
          const selected = state.routes[state.index]?.name === item.route;
          if (!route) return <View key={item.route} style={{ flex: 1 }} />;
          return (
            <Pressable
              key={item.route}
              accessibilityRole="tab"
              accessibilityState={selected ? { selected: true } : {}}
              accessibilityLabel={item.label}
              onPress={() => {
                const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!selected && !event.defaultPrevented) navigation.navigate(route.name, route.params);
              }}
              style={({ pressed }) => ({
                flex: 1,
                minWidth: 0,
                minHeight: 58,
                borderRadius: 14,
                backgroundColor: selected ? "#242625" : "transparent",
                borderWidth: selected ? 1 : 0,
                borderColor: selected ? colors.gold : "transparent",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                opacity: pressed ? 0.72 : 1,
              })}
            >
              <MaterialCommunityIcons name={item.icon} size={19} color={selected ? colors.gold : "#F2F1EC"} />
              <Text numberOfLines={1} style={{ color: selected ? colors.gold : "#F2F1EC", fontSize: 10, fontWeight: selected ? "800" : "500", writingDirection: "rtl", textAlign: "center" }}>{item.label}</Text>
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
      tabBar={(props) => <NavigationBar state={props.state} navigation={props.navigation} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      <Tabs.Screen name="index" options={{ title: "الرئيسية" }} />
      <Tabs.Screen name="adhkar" options={{ title: "الأذكار" }} />
      <Tabs.Screen name="favorites" options={{ title: "المفضلة" }} />
      <Tabs.Screen name="prayer" options={{ title: "الصلاة" }} />
      <Tabs.Screen name="explore" options={{ title: "استكشاف" }} />
      <Tabs.Screen name="quran" options={{ href: null }} />
      <Tabs.Screen name="achievements" options={{ href: null }} />
    </Tabs>
  );
}
