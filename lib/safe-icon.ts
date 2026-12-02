import { MaterialCommunityIcons } from "@expo/vector-icons";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export const DEFAULT_ICON = "book-open-variant";

/** أسماء أيقونات وردت في المحتوى من مكتبات أخرى أو بصيغة غير موجودة في MaterialCommunityIcons، ومقابلها الصحيح. */
export const ICON_ALIASES: Record<string, string> = {
  "heart-check-outline": "heart-outline",
  "footsteps-outline": "shoe-print",
  "shirt-outline": "tshirt-crew-outline",
  "enter-outline": "login",
  "chatbubbles-outline": "chat-outline",
  "map-marker-clock-outline": "map-clock-outline",
  "map-pin": "map-marker",
  "nose": "face-man-outline",
  "crescent-moon": "moon-waning-crescent",
  "hourglass": "timer-sand",
  "coin-outline": "circle-multiple-outline",
  "sparkles": "shimmer",
  "moon-outline": "moon-waning-crescent",
  "people-outline": "account-group-outline",
  "hand-peace-outline": "hand-peace",
  "shield-heart": "shield-outline",
  "handshake-simple-outline": "handshake-outline",
  "handshake-angle-outline": "handshake-outline",
  "kaaba": "mosque",
  "lantern": "lamp",
  "rose-outline": "flower-outline",
  "bandage-outline": "bandage",
  "restaurant-outline": "silverware-fork-knife",
  "hand-right-outline": "hand-back-right-outline",
  "hijab": "account-outline",
  "scroll": "script-text-outline",
  "lock-closed-outline": "lock-outline",
  "cash-outline": "cash",
  "happy-outline": "emoticon-happy-outline",
  "leaf-outline": "leaf",
};

/** يعيد اسم أيقونة موجودًا فعلًا؛ وإلا بديلًا معروفًا؛ وإلا الأيقونة الافتراضية، حتى لا يظهر مربع علامة استفهام. */
export function resolveIconName(name: string | undefined | null, glyphMap: Record<string, unknown>, fallback: string = DEFAULT_ICON): string {
  if (name && name in glyphMap) return name;
  const alias = name ? ICON_ALIASES[name] : undefined;
  if (alias && alias in glyphMap) return alias;
  return fallback in glyphMap ? fallback : DEFAULT_ICON;
}

export function safeIcon(name: string | undefined | null, fallback: string = DEFAULT_ICON): IconName {
  return resolveIconName(name, MaterialCommunityIcons.glyphMap as Record<string, unknown>, fallback) as IconName;
}
