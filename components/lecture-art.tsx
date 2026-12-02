import { type LectureArtKind } from "@/lib/lecture-art-kinds";
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";

// رسومات أصلية مبسطة لفصول الدروس التاريخية، مرسومة بالكود لهذا التطبيق (بلا صور خارجية ولا حقوق نشر).
// بلا وجوه ولا أشخاص: مبانٍ وأدوات ورموز فقط.
export function LectureArt({ kind, stroke, accent, width = 220 }: { kind: string; stroke: string; accent: string; width?: number }) {
  const sw = 3;
  const height = (width * 110) / 160;
  let body: React.ReactNode = null;
  switch (kind as LectureArtKind) {
    case "citadel":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 20 96 L 20 52 L 30 52 L 30 44 L 38 44 L 38 52 L 48 52 L 48 44 L 56 44 L 56 52 L 104 52 L 104 44 L 112 44 L 112 52 L 122 52 L 122 44 L 130 44 L 130 52 L 140 52 L 140 96 Z" />
          <Path d="M 66 96 L 66 74 C 66 62 94 62 94 74 L 94 96" stroke={accent} />
          <Path d="M 56 52 L 56 30 L 64 24 L 72 30 L 72 52 M 88 52 L 88 30 L 96 24 L 104 30 L 104 52" />
        </G>
      );
      break;
    case "city":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 10 96 L 150 96" />
          <Path d="M 14 96 L 14 66 L 40 66 L 40 96" />
          <Path d="M 44 96 L 44 60 C 44 34 92 34 92 60 L 92 96" stroke={accent} />
          <Path d="M 68 36 L 68 24" stroke={accent} /><Circle cx={68} cy={20} r={3.5} stroke={accent} />
          <Path d="M 98 96 L 98 40 L 108 40 L 108 96" /><Path d="M 96 40 L 103 22 L 110 40" />
          <Path d="M 116 96 L 116 70 L 146 70 L 146 96" />
          <Path d="M 56 96 L 56 80 C 56 70 80 70 80 80 L 80 96" />
        </G>
      );
      break;
    case "mosque":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 40 96 L 40 66 C 40 40 100 40 100 66 L 100 96 Z" />
          <Path d="M 70 40 L 70 28" stroke={accent} /><Circle cx={70} cy={24} r={4} stroke={accent} />
          <Rect x={110} y={34} width={12} height={62} /><Path d="M 108 34 L 116 20 L 124 34" stroke={accent} />
          <Rect x={18} y={50} width={12} height={46} /><Path d="M 16 50 L 24 36 L 32 50" stroke={accent} />
          <Path d="M 12 96 L 148 96" />
        </G>
      );
      break;
    case "book":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 80 34 C 62 24 40 24 24 30 L 24 88 C 40 82 62 82 80 92 Z" />
          <Path d="M 80 34 C 98 24 120 24 136 30 L 136 88 C 120 82 98 82 80 92 Z" />
          <Path d="M 36 44 C 48 42 60 44 68 48 M 36 58 C 48 56 60 58 68 62 M 92 48 C 100 44 112 42 124 44 M 92 62 C 100 58 112 56 124 58" stroke={accent} />
        </G>
      );
      break;
    case "scroll":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 34 28 L 126 28 L 126 82 L 34 82 Z" />
          <Circle cx={34} cy={55} r={12} /><Circle cx={126} cy={55} r={12} />
          <Path d="M 54 44 L 106 44 M 54 55 L 106 55 M 54 66 L 90 66" stroke={accent} />
        </G>
      );
      break;
    case "swords":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M 42 22 L 106 84 L 100 90 L 38 28 Z" />
          <Path d="M 118 22 L 54 84 L 60 90 L 122 28 Z" />
          <Line x1={94} y1={78} x2={110} y2={94} stroke={stroke} />
          <Line x1={66} y1={78} x2={50} y2={94} stroke={stroke} />
          <Line x1={88} y1={84} x2={100} y2={72} stroke={accent} strokeWidth={4} />
          <Line x1={72} y1={84} x2={60} y2={72} stroke={accent} strokeWidth={4} />
          <Circle cx={112} cy={96} r={3.5} stroke={accent} />
          <Circle cx={48} cy={96} r={3.5} stroke={accent} />
        </G>
      );
      break;
    case "ship":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 22 70 L 138 70 L 120 90 L 40 90 Z" />
          <Line x1={80} y1={70} x2={80} y2={20} />
          <Path d="M 80 24 L 120 62 L 80 62 Z" stroke={accent} /><Path d="M 74 30 L 46 62 L 74 62" />
          <Path d="M 14 100 C 30 94 46 106 62 100 C 78 94 94 106 110 100 C 126 94 140 104 148 100" stroke={accent} />
        </G>
      );
      break;
    case "coins":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw}>
          <Circle cx={56} cy={62} r={26} /><Circle cx={56} cy={62} r={16} stroke={accent} />
          <Circle cx={104} cy={48} r={22} /><Circle cx={104} cy={48} r={13} stroke={accent} />
          <Path d="M 92 90 C 100 82 118 82 126 90 L 126 96 L 92 96 Z" />
        </G>
      );
      break;
    case "crown":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 30 84 L 24 40 L 54 62 L 80 30 L 106 62 L 136 40 L 130 84 Z" />
          <Path d="M 30 96 L 130 96" />
          <Circle cx={80} cy={72} r={5} stroke={accent} /><Circle cx={54} cy={74} r={3} stroke={accent} /><Circle cx={106} cy={74} r={3} stroke={accent} />
        </G>
      );
      break;
    case "scales":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Line x1={80} y1={22} x2={80} y2={94} /><Line x1={56} y1={94} x2={104} y2={94} />
          <Line x1={34} y1={36} x2={126} y2={36} />
          <Path d="M 34 36 L 22 66 L 46 66 Z M 126 36 L 114 66 L 138 66 Z" stroke={accent} />
          <Path d="M 18 66 C 22 80 46 80 50 66 M 110 66 C 114 80 138 80 142 66" />
        </G>
      );
      break;
    case "map":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 24 30 L 56 22 L 104 32 L 136 22 L 136 82 L 104 92 L 56 82 L 24 92 Z" />
          <Path d="M 56 22 L 56 82 M 104 32 L 104 92" />
          <Path d="M 66 62 C 74 40 90 70 96 46" stroke={accent} strokeDasharray="5 5" />
          <Circle cx={96} cy={46} r={4} stroke={accent} />
        </G>
      );
      break;
    case "cannon":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 30 56 L 100 40 L 112 62 L 42 78 Z" />
          <Circle cx={56} cy={90} r={14} /><Circle cx={56} cy={90} r={4} stroke={accent} />
          <Circle cx={128} cy={46} r={5} stroke={accent} /><Circle cx={142} cy={38} r={3} stroke={accent} />
        </G>
      );
      break;
    case "bridge":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 10 50 L 150 50 L 150 62 L 10 62 Z" />
          <Path d="M 22 62 L 22 88 C 22 72 50 72 50 88 L 50 62 M 56 62 L 56 88 C 56 72 104 72 104 88 L 104 62 M 110 62 L 110 88 C 110 72 138 72 138 88 L 138 62" />
          <Path d="M 10 96 C 40 90 60 102 90 96 C 110 92 130 100 150 96" stroke={accent} />
        </G>
      );
      break;
    case "wheat":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round">
          <Line x1={80} y1={96} x2={80} y2={30} />
          <Path d="M 80 40 C 66 36 64 24 70 20 C 82 22 84 32 80 40 M 80 54 C 66 50 64 38 70 34 C 82 36 84 46 80 54 M 80 68 C 66 64 64 52 70 48 C 82 50 84 60 80 68" />
          <Path d="M 80 40 C 94 36 96 24 90 20 M 80 54 C 94 50 96 38 90 34 M 80 68 C 94 64 96 52 90 48" stroke={accent} />
        </G>
      );
      break;
    case "lamp":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 56 40 L 104 40 L 112 64 C 112 84 48 84 48 64 Z" />
          <Path d="M 66 40 L 66 30 L 94 30 L 94 40" /><Path d="M 80 30 L 80 18" stroke={accent} />
          <Path d="M 70 90 L 90 90 M 64 96 L 96 96" />
          <Path d="M 80 54 C 72 62 74 70 80 72 C 86 70 88 62 80 54 Z" stroke={accent} />
        </G>
      );
      break;
    case "pen":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 118 20 L 138 40 L 62 96 L 36 98 L 40 72 Z" />
          <Path d="M 104 34 L 124 54" stroke={accent} />
          <Path d="M 20 102 L 90 102" />
        </G>
      );
      break;
    case "rivers":
      body = (
        <G fill="none" stroke={accent} strokeLinecap="round">
          <Path d="M 10 30 C 34 22 52 34 66 46 C 72 51 76 54 80 56" strokeWidth={7} />
          <Path d="M 10 86 C 34 92 54 80 68 66 C 73 61 76 58 80 56" strokeWidth={7} />
          <Path d="M 80 56 C 98 64 122 66 150 60" strokeWidth={9} />
          <Path d="M 16 24 C 34 18 50 28 62 40" stroke={stroke} strokeWidth={1.6} opacity={0.7} />
          <Path d="M 16 92 C 34 97 52 86 64 74" stroke={stroke} strokeWidth={1.6} opacity={0.7} />
          <Path d="M 88 52 C 104 58 124 60 146 55" stroke={stroke} strokeWidth={1.6} opacity={0.7} />
          <Circle cx={80} cy={56} r={5} stroke={stroke} strokeWidth={2.5} fill="#FFFFFF" />
          <Path d="M 24 14 L 24 6 M 132 96 L 132 88" stroke={stroke} strokeWidth={2.5} />
        </G>
      );
      break;
    case "round-city":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Circle cx={80} cy={55} r={44} /><Circle cx={80} cy={55} r={31} />
          <Path d="M 70 55 C 70 42 90 42 90 55 Z" stroke={accent} />
          <Path d="M 74 11 L 86 11 M 74 99 L 86 99 M 36 49 L 36 61 M 124 49 L 124 61" stroke={accent} />
          <Path d="M 80 24 L 80 42 M 80 68 L 80 86 M 49 55 L 67 55 M 93 55 L 111 55" />
        </G>
      );
      break;
    case "tent":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 22 94 L 80 34 L 138 94 Z" />
          <Path d="M 66 94 L 80 62 L 94 94" stroke={accent} />
          <Path d="M 80 34 L 80 18 L 96 24 L 80 28" stroke={accent} />
          <Path d="M 10 94 L 150 94 M 28 94 L 20 102 M 132 94 L 140 102" />
        </G>
      );
      break;
    case "astrolabe":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round">
          <Circle cx={80} cy={62} r={38} /><Circle cx={80} cy={62} r={27} />
          <Circle cx={80} cy={14} r={7} />
          <Path d="M 80 21 L 80 24 M 80 62 L 80 35 M 80 62 L 53 62 M 80 62 L 107 62 M 80 62 L 80 89" />
          <Path d="M 54 86 L 106 38" stroke={accent} /><Circle cx={80} cy={62} r={4} stroke={accent} />
        </G>
      );
      break;
    case "shelf":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 16 50 L 144 50 M 16 96 L 144 96" />
          <Rect x={24} y={20} width={10} height={30} /><Rect x={38} y={26} width={10} height={24} />
          <Rect x={52} y={16} width={12} height={34} stroke={accent} /><Path d="M 74 50 L 84 24 L 92 28 L 84 50" />
          <Rect x={104} y={22} width={10} height={28} /><Rect x={118} y={28} width={10} height={22} />
          <Rect x={24} y={64} width={12} height={32} /><Rect x={40} y={58} width={10} height={38} stroke={accent} />
          <Rect x={54} y={68} width={10} height={28} /><Path d="M 80 96 L 90 76 L 124 76 L 132 96" />
        </G>
      );
      break;
    case "banner":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 44 100 L 44 14" />
          <Path d="M 44 20 L 128 20 L 112 40 L 128 60 L 44 60" />
          <Circle cx={78} cy={40} r={10} stroke={accent} /><Path d="M 82 34 C 74 36 74 46 82 48" stroke={accent} />
          <Path d="M 28 100 L 62 100" />
        </G>
      );
      break;
    case "school":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <Path d="M 14 36 L 146 36 L 146 96 L 14 96 Z" />
          <Path d="M 24 96 L 24 66 C 24 50 52 50 52 66 L 52 96 M 108 96 L 108 66 C 108 50 136 50 136 66 L 136 96" />
          <Path d="M 62 96 L 62 56 C 62 38 98 38 98 56 L 98 96" stroke={accent} />
          <Path d="M 80 38 L 80 24" stroke={accent} /><Circle cx={80} cy={20} r={3.5} stroke={accent} />
        </G>
      );
      break;
    case "siege":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 96 100 L 96 40 L 106 40 L 106 48 L 116 48 L 116 40 L 126 40 L 126 48 L 136 48 L 136 40 L 146 40 L 146 100" />
          <Path d="M 76 100 L 90 30 M 88 100 L 102 30 M 78 88 L 90 88 M 81 70 L 94 70 M 84 52 L 97 52" stroke={accent} />
          <Path d="M 14 100 L 56 100 M 24 100 L 34 76 L 46 100 M 34 76 L 52 56" />
          <Circle cx={56} cy={52} r={5} stroke={accent} />
        </G>
      );
      break;
    case "ruins":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 12 96 L 148 96" />
          <Path d="M 30 96 L 30 40 L 38 34 L 44 42 L 50 36 L 50 96" />
          <Path d="M 92 96 L 92 60 L 100 54 L 106 62 L 112 56 L 112 96" />
          <Path d="M 60 96 L 66 88 L 74 96 M 118 96 L 126 90 L 136 96" stroke={accent} />
          <Path d="M 70 30 C 78 24 86 24 90 30 C 84 28 78 30 70 30" stroke={accent} />
        </G>
      );
      break;
    case "horseshoe-arches":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 10 96 L 150 96 M 10 28 L 150 28" />
          <Path d="M 22 96 L 22 66 C 14 44 52 44 44 66 L 44 96 M 58 96 L 58 66 C 50 44 88 44 80 66 L 80 96 M 94 96 L 94 66 C 86 44 124 44 116 66 L 116 96" />
          <Path d="M 130 96 L 130 66 C 122 44 150 44 144 66" stroke={accent} />
          <Path d="M 22 40 L 44 40 M 58 40 L 80 40 M 94 40 L 116 40" stroke={accent} />
        </G>
      );
      break;
    case "minaret":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 64 98 L 68 40 L 92 40 L 96 98 Z" />
          <Path d="M 62 40 L 98 40 L 98 30 L 62 30 Z" />
          <Path d="M 70 30 L 70 20 L 90 20 L 90 30" />
          <Path d="M 80 20 L 80 8" stroke={accent} /><Circle cx={80} cy={5} r={3} stroke={accent} />
          <Path d="M 74 80 C 74 70 86 70 86 80 L 86 98" stroke={accent} />
          <Path d="M 20 98 L 140 98" />
        </G>
      );
      break;
    case "palace":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 18 98 L 18 58 L 142 58 L 142 98 Z" />
          <Path d="M 54 58 C 54 24 106 24 106 58" stroke={accent} />
          <Path d="M 66 98 L 66 76 C 66 66 94 66 94 76 L 94 98" />
          <Path d="M 28 74 L 28 86 M 40 74 L 40 86 M 120 74 L 120 86 M 132 74 L 132 86" />
          <Path d="M 80 24 L 80 14" stroke={accent} />
        </G>
      );
      break;
    case "hourglass":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 52 18 L 108 18 M 52 94 L 108 94" />
          <Path d="M 58 18 C 58 50 78 52 80 56 C 78 60 58 62 58 94 M 102 18 C 102 50 82 52 80 56 C 82 60 102 62 102 94" />
          <Path d="M 68 82 L 92 82 M 74 74 L 86 74" stroke={accent} />
          <Path d="M 80 40 L 80 52" stroke={accent} />
        </G>
      );
      break;
    case "eye":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 22 56 C 44 24 116 24 138 56 C 116 88 44 88 22 56 Z" />
          <Circle cx={80} cy={56} r={14} stroke={accent} />
          <Circle cx={80} cy={56} r={4} stroke={accent} />
          <Path d="M 38 92 L 122 20" />
        </G>
      );
      break;
    case "wall":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 12 96 L 148 96" />
          <Path d="M 24 96 L 24 30 L 136 30 L 136 96" />
          <Path d="M 24 50 L 136 50 M 24 70 L 136 70 M 52 30 L 52 50 M 84 30 L 84 50 M 112 30 L 112 50 M 38 50 L 38 70 M 70 50 L 70 70 M 100 50 L 100 70 M 124 50 L 124 70" />
          <Path d="M 70 96 L 70 82 L 96 82 L 96 96" stroke={accent} />
        </G>
      );
      break;
    case "sunset":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 12 84 L 148 84" />
          <Path d="M 50 84 C 50 60 110 60 110 84" stroke={accent} />
          <Path d="M 80 52 L 80 40 M 52 60 L 44 50 M 108 60 L 116 50 M 34 76 L 22 72 M 126 76 L 138 72" stroke={accent} />
          <Path d="M 30 96 L 130 96 M 50 106 L 110 106" />
        </G>
      );
      break;
    case "flame":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 14 C 96 36 118 50 118 74 C 118 92 100 100 80 100 C 60 100 42 92 42 74 C 42 56 58 50 62 34 C 70 42 72 48 72 54 C 76 40 76 26 80 14 Z" />
          <Path d="M 80 60 C 90 70 96 76 96 84 C 96 92 88 96 80 96 C 72 96 64 92 64 84 C 64 76 74 72 80 60 Z" stroke={accent} />
        </G>
      );
      break;
    case "caravan":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 12 98 L 148 98" />
          <Path d="M 22 82 C 22 70 34 62 40 74 C 46 60 58 60 62 74 L 68 74 L 68 98 M 28 98 L 28 82 M 44 98 L 44 80 M 56 98 L 56 80" />
          <Path d="M 88 82 C 88 70 100 62 106 74 C 112 60 124 60 128 74 L 134 74 L 134 98 M 94 98 L 94 82 M 110 98 L 110 80 M 122 98 L 122 80" stroke={accent} />
          <Path d="M 62 74 L 66 56 L 72 52 M 128 74 L 132 56 L 138 52" />
          <Circle cx={140} cy={22} r={6} stroke={accent} />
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
