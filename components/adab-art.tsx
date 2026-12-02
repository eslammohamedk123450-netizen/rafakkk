import { type AdabArtKind } from "@/lib/adab-art-kinds";
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";

// رسومات أصلية مبسطة لموضوعات قسم الآداب، مرسومة بالكود لهذا التطبيق (بلا صور خارجية ولا حقوق نشر).
// بلا وجوه ولا أشخاص: أدوات ورموز فقط.
export function AdabArt({ kind, stroke, accent, width = 200 }: { kind: string; stroke: string; accent: string; width?: number }) {
  const sw = 3;
  const height = (width * 110) / 160;
  let body: React.ReactNode = null;
  switch (kind as AdabArtKind) {
    case "eating":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 22 66 C 34 94 126 94 138 66" />
          <Line x1={14} y1={66} x2={146} y2={66} />
          <Path d="M 62 52 C 58 44 66 40 62 32 M 98 52 C 94 44 102 40 98 32" stroke={accent} />
          <Circle cx={52} cy={76} r={4} stroke={accent} /><Circle cx={108} cy={76} r={4} stroke={accent} />
        </G>
      );
      break;
    case "drinking":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 30 44 L 30 88 L 72 88 L 72 44" />
          <Path d="M 72 56 C 86 56 86 76 72 76" />
          <Path d="M 36 60 C 46 55 56 64 66 59" stroke={accent} />
          <Path d="M 104 58 C 96 68 96 88 122 88 C 148 88 148 68 140 58 L 136 48 L 108 48 Z" />
          <Path d="M 136 52 C 150 52 152 66 142 70" stroke={accent} />
        </G>
      );
      break;
    case "sleep":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 16 92 L 16 60 M 16 74 L 92 74 L 92 92 M 16 92 L 92 92" />
          <Rect x={24} y={62} width={22} height={12} rx={5} stroke={accent} />
          <Path d="M 46 74 L 46 84 L 92 84" />
          <Path d="M 128 16 C 114 20 112 40 126 46 C 112 48 100 38 102 26 C 104 15 118 10 128 16 Z" stroke={accent} />
          <Path d="M 142 52 L 144 58 L 150 60 L 144 62 L 142 68 L 140 62 L 134 60 L 140 58 Z" stroke={accent} />
        </G>
      );
      break;
    case "salam":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={18} y={20} width={68} height={34} rx={14} />
          <Path d="M 34 54 L 30 66 L 48 54" />
          <Circle cx={40} cy={37} r={2.5} stroke={accent} /><Circle cx={52} cy={37} r={2.5} stroke={accent} /><Circle cx={64} cy={37} r={2.5} stroke={accent} />
          <Rect x={74} y={54} width={68} height={34} rx={14} stroke={accent} />
          <Path d="M 126 88 L 130 100 L 112 88" stroke={accent} />
          <Circle cx={96} cy={71} r={2.5} /><Circle cx={108} cy={71} r={2.5} /><Circle cx={120} cy={71} r={2.5} />
        </G>
      );
      break;
    case "home-door":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 44 96 L 44 34 C 44 18 92 18 92 34 L 92 96" />
          <Path d="M 92 34 L 122 46 L 122 96 L 92 96" stroke={accent} />
          <Circle cx={100} cy={66} r={3} stroke={accent} />
          <Line x1={16} y1={96} x2={144} y2={96} />
        </G>
      );
      break;
    case "majlis":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={16} y={64} width={58} height={22} rx={10} />
          <Path d="M 24 75 L 66 75" stroke={accent} />
          <Line x1={94} y1={62} x2={148} y2={62} />
          <Path d="M 102 62 L 98 92 M 140 62 L 144 92" />
          <Path d="M 112 62 L 112 48 C 112 42 130 42 130 48 L 130 62" stroke={accent} />
          <Path d="M 130 50 C 138 50 138 58 131 58" stroke={accent} />
        </G>
      );
      break;
    case "mosque":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 48 96 L 48 64 C 48 40 112 40 112 64 L 112 96 Z" />
          <Path d="M 80 40 L 80 30" stroke={accent} /><Circle cx={80} cy={26} r={3.5} stroke={accent} />
          <Rect x={118} y={40} width={11} height={56} /><Path d="M 116 40 L 123.5 26 L 131 40" stroke={accent} />
          <Rect x={31} y={52} width={11} height={44} /><Path d="M 29 52 L 36.5 38 L 44 52" stroke={accent} />
          <Path d="M 14 96 L 146 96" />
        </G>
      );
      break;
    case "travel":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={20} y={42} width={50} height={42} rx={8} />
          <Path d="M 34 42 L 34 32 L 56 32 L 56 42" />
          <Path d="M 20 56 L 70 56 M 45 56 L 45 84" stroke={accent} />
          <Path d="M 92 96 L 128 30 M 118 96 L 144 38" />
          <Path d="M 106 80 L 114 82 M 116 64 L 122 66 M 125 49 L 129 50" stroke={accent} />
        </G>
      );
      break;
    case "sick":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 58 46 C 44 30 18 40 22 60 C 25 74 44 84 58 94 C 72 84 91 74 94 60 C 98 40 72 30 58 46 Z" />
          <Path d="M 58 54 L 58 72 M 49 63 L 67 63" stroke={accent} />
          <Rect x={114} y={50} width={24} height={42} rx={5} />
          <Path d="M 119 50 L 119 42 L 133 42 L 133 50" />
          <Path d="M 120 66 L 132 66" stroke={accent} />
        </G>
      );
      break;
    case "neighbors":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 14 96 L 14 60 L 42 42 L 70 60 L 70 96 Z" />
          <Path d="M 34 96 L 34 76 L 50 76 L 50 96" stroke={accent} />
          <Path d="M 90 96 L 90 60 L 118 42 L 146 60 L 146 96 Z" />
          <Path d="M 110 96 L 110 76 L 126 76 L 126 96" stroke={accent} />
          <Path d="M 80 16 C 76 10 67 12 67 19 C 67 25 76 30 80 34 C 84 30 93 25 93 19 C 93 12 84 10 80 16 Z" stroke={accent} />
        </G>
      );
      break;
    case "dress":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 22 C 80 14 88 14 88 20" stroke={accent} />
          <Path d="M 80 22 L 80 30" />
          <Path d="M 80 30 L 48 44 L 34 62 L 46 68 L 54 56 L 54 96 L 106 96 L 106 56 L 114 68 L 126 62 L 112 44 Z" />
          <Path d="M 72 44 C 76 48 84 48 88 44" stroke={accent} />
          <Line x1={20} y1={96} x2={140} y2={96} />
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
