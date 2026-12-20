import { View } from "react-native";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import type { SulyPalette } from "@/components/suly-ui";

// لوحة ألوان شاشة الرئيسية الجديدة: ليل كحلي وذهبي.
export const NIGHT_PALETTE: SulyPalette = {
  background: "#060B18",
  surface: "#0F1D33",
  card: "#122340",
  text: "#F4EDDE",
  muted: "#9DABC4",
  border: "#25385A",
  gold: "#E8C87A",
  accent: "#C79B4A",
  field: "#0A142B",
};

export const NIGHT = {
  ...NIGHT_PALETTE,
  goldDeep: "#C79B4A",
  goldSoft: "#F3E2B8",
  onGold: "#1B1408",
  ringTrack: "#22334F",
  divider: "#26385A",
};

/** خلفية الهيدر: سماء ليلية ونجوم وهلال وظل مسجد ومئذنة. */
export function NightSky({ height = 210 }: { height?: number }) {
  return (
    <Svg
      width="100%"
      height={height}
      viewBox="0 0 390 210"
      preserveAspectRatio="xMidYMax slice"
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <Defs>
        <LinearGradient id="nightSky" x1="0" y1="0" x2="0" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#050A16" />
          <stop offset="0.5" stopColor="#091228" />
          <stop offset="0.82" stopColor="#0C1B36" />
          <stop offset="1" stopColor="#0A1526" />
        </LinearGradient>
        <LinearGradient id="nightGold" x1="0" y1="110" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F7E3B4" />
          <stop offset="0.55" stopColor="#D9B771" />
          <stop offset="1" stopColor="#8C6A2C" stopOpacity="0.55" />
        </LinearGradient>
        <LinearGradient id="nightMoon" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF6DC" />
          <stop offset="0.5" stopColor="#EFD79A" />
          <stop offset="1" stopColor="#C79B4A" />
        </LinearGradient>
      </Defs>

      <Rect x="0" y="0" width="390" height="210" fill="url(#nightSky)" />
      <Ellipse cx="195" cy="184" rx="165" ry="58" fill="#E8C87A" opacity="0.12" />

      <G fill="#FFF6DF">
        <Circle cx="46" cy="96" r="1" opacity="0.5" />
        <Circle cx="84" cy="70" r="0.8" opacity="0.38" />
        <Circle cx="126" cy="102" r="0.8" opacity="0.32" />
        <Circle cx="168" cy="56" r="0.7" opacity="0.4" />
        <Circle cx="238" cy="94" r="0.7" opacity="0.28" />
        <Circle cx="292" cy="60" r="0.9" opacity="0.38" />
        <Circle cx="330" cy="110" r="0.8" opacity="0.32" />
        <Circle cx="362" cy="76" r="1" opacity="0.5" />
        <Circle cx="28" cy="56" r="0.8" opacity="0.32" />
        <Circle cx="300" cy="146" r="0.7" opacity="0.25" />
        <Circle cx="60" cy="126" r="0.7" opacity="0.22" />
        <Circle cx="248" cy="130" r="0.6" opacity="0.2" />
      </G>

      <G transform="translate(18, 74) scale(0.8)">
        <Path d="M30.5 6.5a15 15 0 1 0 7.2 24.6A15.9 15.9 0 0 1 30.5 6.5Z" fill="url(#nightMoon)" opacity="0.95" />
        <Circle cx="34" cy="12.6" r="1.3" fill="#FFF3D0" opacity="0.85" />
      </G>

      <G stroke="url(#nightGold)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <Path d="M0 200h390" strokeOpacity="0.4" />
        <Path d="M150 200V150" />
        <Path d="M240 200V150" />
        <Path d="M150 150c0-22 20-38 45-38s45 16 45 38" />
        <Path d="M195 112V102" />
        <Path d="M192.4 95.6a3.9 3.9 0 1 0 4.6 6 4.3 4.3 0 0 1-4.6-6Z" fill="url(#nightGold)" stroke="none" />
        <Path d="M170 150c0-14 9-22 22-26" strokeOpacity="0.22" />
        <Path d="M220 150c0-14-9-22-22-26" strokeOpacity="0.22" />
        <Path d="M162 200V182a8 8 0 0 1 16 0v18" />
        <Path d="M187 200V176a8 8 0 0 1 16 0v24" />
        <Path d="M212 200V182a8 8 0 0 1 16 0v18" />
        <Path d="M92 200V136" />
        <Path d="M106 200V136" />
        <Path d="M90 150h18" strokeOpacity="0.8" />
        <Path d="M90 136h18" />
        <Path d="M92 136 99 120l7 16" />
        <Circle cx="99" cy="116.5" r="2.2" />
        <Path d="M284 200V136" />
        <Path d="M298 200V136" />
        <Path d="M282 150h18" strokeOpacity="0.8" />
        <Path d="M282 136h18" />
        <Path d="M284 136 291 120l7 16" />
        <Circle cx="291" cy="116.5" r="2.2" />
        <Path d="M0 200V176h92M298 200V176h92" strokeOpacity="0.55" />
        <Path d="M14 176v-8a6 6 0 0 1 12 0v8M32 176v-8a6 6 0 0 1 12 0v8M50 176v-8a6 6 0 0 1 12 0v8" strokeOpacity="0.4" />
        <Path d="M316 176v-8a6 6 0 0 1 12 0v8M334 176v-8a6 6 0 0 1 12 0v8M352 176v-8a6 6 0 0 1 12 0v8" strokeOpacity="0.4" />
      </G>
    </Svg>
  );
}

/** خلفية الصفحة: تدرّج ليلي ثابت خلف كل المحتوى. */
export function NightBackdrop() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0 }}>
      <Defs>
        <LinearGradient id="pageNight" x1="0" y1="0" x2="0" y2="844" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#060B18" />
          <stop offset="0.4" stopColor="#0A142B" />
          <stop offset="0.75" stopColor="#0B1830" />
          <stop offset="1" stopColor="#070D1C" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="390" height="844" fill="url(#pageNight)" />
    </Svg>
  );
}

/** زخرفة فاصلة ذهبية رفيعة. */
export function NightDivider({ opacity = 1 }: { opacity?: number }) {
  return <View style={{ height: 1, backgroundColor: NIGHT.divider, opacity }} />;
}
