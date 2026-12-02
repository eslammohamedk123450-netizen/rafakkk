import { type KidsArtKind } from "@/lib/kids-art-kinds";
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";

// رسومات أصلية مبسطة لموضوعات قسم الصغار، مرسومة بالكود لهذا التطبيق (بلا صور خارجية ولا حقوق نشر).
// بلا وجوه ولا أشخاص: أدوات ورموز فقط.
export function KidsArt({ kind, stroke, accent, width = 200 }: { kind: string; stroke: string; accent: string; width?: number }) {
  const sw = 3;
  const height = (width * 110) / 160;
  let body: React.ReactNode = null;
  switch (kind as KidsArtKind) {
    case "prayer":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 40 96 L 40 44 C 40 22 120 22 120 44 L 120 96 Z" />
          <Path d="M 62 96 L 62 62 C 62 48 98 48 98 62 L 98 96" stroke={accent} />
          <Path d="M 80 22 L 80 14" stroke={accent} /><Circle cx={80} cy={10} r={3} stroke={accent} />
          <Line x1={24} y1={96} x2={136} y2={96} />
          <Circle cx={126} cy={88} r={3} stroke={accent} /><Circle cx={133} cy={88} r={3} stroke={accent} /><Circle cx={140} cy={88} r={3} stroke={accent} />
        </G>
      );
      break;
    case "parents":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 30 96 L 30 56 L 80 34 L 130 56 L 130 96 Z" />
          <Path d="M 22 58 L 80 30 L 138 58" stroke={accent} />
          <Path d="M 80 66 C 74 58 62 61 62 70 C 62 78 74 84 80 90 C 86 84 98 78 98 70 C 98 61 86 58 80 66 Z" stroke={accent} />
          <Line x1={16} y1={96} x2={144} y2={96} />
        </G>
      );
      break;
    case "honesty":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={24} y={22} width={112} height={52} rx={16} />
          <Path d="M 52 74 L 46 92 L 70 74" />
          <Path d="M 56 48 L 74 62 L 108 34" stroke={accent} />
        </G>
      );
      break;
    case "manners":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 96 L 80 52" />
          <Path d="M 80 52 C 56 52 48 32 56 20 C 74 22 82 36 80 52 Z" stroke={accent} />
          <Path d="M 80 52 C 104 52 112 32 104 20 C 86 22 78 36 80 52 Z" stroke={accent} />
          <Path d="M 80 70 C 66 70 60 60 64 52 M 80 70 C 94 70 100 60 96 52" />
          <Line x1={40} y1={96} x2={120} y2={96} />
          <Circle cx={52} cy={88} r={3} stroke={accent} /><Circle cx={108} cy={88} r={3} stroke={accent} />
        </G>
      );
      break;
  }
  return (
    <Svg width={width} height={height} viewBox="0 0 160 110">
      {body}
    </Svg>
  );
}
