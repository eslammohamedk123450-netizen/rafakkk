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
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round">
          <Line x1={40} y1={24} x2={110} y2={88} /><Line x1={120} y1={24} x2={50} y2={88} />
          <Line x1={96} y1={74} x2={112} y2={64} stroke={accent} /><Line x1={64} y1={74} x2={48} y2={64} stroke={accent} />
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
  }
  return (
    <Svg width={width} height={height} viewBox="0 0 160 110">
      {body}
    </Svg>
  );
}
