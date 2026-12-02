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
    case "wudu":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 44 60 L 116 60 L 108 96 L 52 96 Z" />
          <Path d="M 44 60 C 60 68 100 68 116 60" stroke={accent} />
          <Path d="M 80 22 C 86 30 86 36 80 38 C 74 36 74 30 80 22 Z" stroke={accent} />
          <Path d="M 62 38 C 66 44 66 48 62 50 C 58 48 58 44 62 38 Z" stroke={accent} />
          <Path d="M 98 38 C 102 44 102 48 98 50 C 94 48 94 44 98 38 Z" stroke={accent} />
          <Line x1={56} y1={78} x2={104} y2={78} />
        </G>
      );
      break;
    case "adhkar":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 96 C 46 92 30 66 40 42 C 50 20 110 20 120 42 C 130 66 114 92 80 96" />
          <Circle cx={80} cy={22} r={4} stroke={accent} /><Circle cx={56} cy={28} r={4} stroke={accent} /><Circle cx={104} cy={28} r={4} stroke={accent} />
          <Circle cx={40} cy={44} r={4} stroke={accent} /><Circle cx={120} cy={44} r={4} stroke={accent} />
          <Circle cx={36} cy={64} r={4} stroke={accent} /><Circle cx={124} cy={64} r={4} stroke={accent} />
          <Circle cx={46} cy={82} r={4} stroke={accent} /><Circle cx={114} cy={82} r={4} stroke={accent} />
          <Line x1={80} y1={96} x2={80} y2={104} stroke={accent} /><Circle cx={80} cy={108} r={2.5} stroke={accent} />
        </G>
      );
      break;
    case "friends":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={20} y={22} width={66} height={40} rx={14} />
          <Path d="M 40 62 L 34 78 L 56 62" />
          <Rect x={78} y={50} width={62} height={38} rx={14} stroke={accent} />
          <Path d="M 122 88 L 128 102 L 106 88" stroke={accent} />
          <Circle cx={46} cy={42} r={2.5} /><Circle cx={58} cy={42} r={2.5} />
          <Circle cx={100} cy={69} r={2.5} stroke={accent} /><Circle cx={112} cy={69} r={2.5} stroke={accent} />
        </G>
      );
      break;
    case "clean":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={36} y={56} width={88} height={34} rx={14} />
          <Line x1={48} y1={73} x2={112} y2={73} stroke={accent} />
          <Circle cx={54} cy={40} r={6} /><Circle cx={74} cy={30} r={7} stroke={accent} /><Circle cx={96} cy={40} r={5} /><Circle cx={110} cy={28} r={4} stroke={accent} />
          <Line x1={40} y1={96} x2={120} y2={96} />
        </G>
      );
      break;
    case "animals":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 96 C 58 96 50 80 56 68 C 62 56 98 56 104 68 C 110 80 102 96 80 96 Z" />
          <Circle cx={52} cy={46} r={8} stroke={accent} /><Circle cx={70} cy={34} r={8} stroke={accent} />
          <Circle cx={90} cy={34} r={8} stroke={accent} /><Circle cx={108} cy={46} r={8} stroke={accent} />
        </G>
      );
      break;
    case "thanks":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={38} y={46} width={84} height={50} rx={8} />
          <Line x1={80} y1={46} x2={80} y2={96} stroke={accent} />
          <Line x1={38} y1={62} x2={122} y2={62} />
          <Path d="M 80 46 C 66 44 62 32 70 28 C 78 25 82 36 80 46 Z" stroke={accent} />
          <Path d="M 80 46 C 94 44 98 32 90 28 C 82 25 78 36 80 46 Z" stroke={accent} />
        </G>
      );
      break;
    case "wudu":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 44 60 L 116 60 L 108 96 L 52 96 Z" />
          <Path d="M 44 60 C 60 68 100 68 116 60" stroke={accent} />
          <Path d="M 80 22 C 86 30 86 36 80 38 C 74 36 74 30 80 22 Z" stroke={accent} />
          <Path d="M 62 38 C 66 44 66 48 62 50 C 58 48 58 44 62 38 Z" stroke={accent} />
          <Path d="M 98 38 C 102 44 102 48 98 50 C 94 48 94 44 98 38 Z" stroke={accent} />
          <Line x1={56} y1={78} x2={104} y2={78} />
        </G>
      );
      break;
    case "adhkar":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 96 C 46 92 30 66 40 42 C 50 20 110 20 120 42 C 130 66 114 92 80 96" />
          <Circle cx={80} cy={22} r={4} stroke={accent} /><Circle cx={56} cy={28} r={4} stroke={accent} /><Circle cx={104} cy={28} r={4} stroke={accent} />
          <Circle cx={40} cy={44} r={4} stroke={accent} /><Circle cx={120} cy={44} r={4} stroke={accent} />
          <Circle cx={36} cy={64} r={4} stroke={accent} /><Circle cx={124} cy={64} r={4} stroke={accent} />
          <Circle cx={46} cy={82} r={4} stroke={accent} /><Circle cx={114} cy={82} r={4} stroke={accent} />
          <Line x1={80} y1={96} x2={80} y2={104} stroke={accent} /><Circle cx={80} cy={108} r={2.5} stroke={accent} />
        </G>
      );
      break;
    case "friends":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={20} y={22} width={66} height={40} rx={14} />
          <Path d="M 40 62 L 34 78 L 56 62" />
          <Rect x={78} y={50} width={62} height={38} rx={14} stroke={accent} />
          <Path d="M 122 88 L 128 102 L 106 88" stroke={accent} />
          <Circle cx={46} cy={42} r={2.5} /><Circle cx={58} cy={42} r={2.5} />
          <Circle cx={100} cy={69} r={2.5} stroke={accent} /><Circle cx={112} cy={69} r={2.5} stroke={accent} />
        </G>
      );
      break;
    case "clean":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={36} y={56} width={88} height={34} rx={14} />
          <Line x1={48} y1={73} x2={112} y2={73} stroke={accent} />
          <Circle cx={54} cy={40} r={6} /><Circle cx={74} cy={30} r={7} stroke={accent} /><Circle cx={96} cy={40} r={5} /><Circle cx={110} cy={28} r={4} stroke={accent} />
          <Line x1={40} y1={96} x2={120} y2={96} />
        </G>
      );
      break;
    case "animals":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 96 C 58 96 50 80 56 68 C 62 56 98 56 104 68 C 110 80 102 96 80 96 Z" />
          <Circle cx={52} cy={46} r={8} stroke={accent} /><Circle cx={70} cy={34} r={8} stroke={accent} />
          <Circle cx={90} cy={34} r={8} stroke={accent} /><Circle cx={108} cy={46} r={8} stroke={accent} />
        </G>
      );
      break;
    case "thanks":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Rect x={38} y={46} width={84} height={50} rx={8} />
          <Line x1={80} y1={46} x2={80} y2={96} stroke={accent} />
          <Line x1={38} y1={62} x2={122} y2={62} />
          <Path d="M 80 46 C 66 44 62 32 70 28 C 78 25 82 36 80 46 Z" stroke={accent} />
          <Path d="M 80 46 C 94 44 98 32 90 28 C 82 25 78 36 80 46 Z" stroke={accent} />
        </G>
      );
      break;
    case "teacher":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 80 44 C 66 34 44 34 30 40 L 30 86 C 44 80 66 80 80 90 C 94 80 116 80 130 86 L 130 40 C 116 34 94 34 80 44 Z" />
          <Path d="M 80 44 L 80 90" />
          <Line x1={126} y1={20} x2={100} y2={46} stroke={accent} />
          <Circle cx={128} cy={18} r={3} stroke={accent} />
          <Line x1={24} y1={96} x2={136} y2={96} />
        </G>
      );
      break;
    case "exam":
      body = (
        <G fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
          <Path d="M 44 20 L 44 96 L 116 96 L 116 36 L 100 20 Z" />
          <Path d="M 100 20 L 100 36 L 116 36" />
          <Path d="M 56 50 L 68 62 L 92 38" stroke={accent} />
          <Path d="M 56 76 L 104 76 M 56 86 L 92 86" />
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
