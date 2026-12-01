import Svg, { Circle, Ellipse, G, Line, Path, Rect } from "react-native-svg";

// رسومات أصلية مبسطة لخطوات الطهارة، مرسومة بالكود لهذا التطبيق (بلا صور خارجية ولا حقوق نشر).
// بلا وجوه ولا أشخاص: أيدٍ وأقدام ورأس مجرد بلا ملامح، مع قطرات ماء وأسهم.
export type TaharaArtKind =
  | "hands" | "rinse" | "face" | "arms" | "head" | "ears" | "feet"
  | "pour" | "wash" | "earth" | "pray" | "intention" | "sides";

function Drop({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return <Path d={`M ${x} ${y - 8 * s} C ${x + 6 * s} ${y}, ${x + 6 * s} ${y + 6 * s}, ${x} ${y + 6 * s} C ${x - 6 * s} ${y + 6 * s}, ${x - 6 * s} ${y}, ${x} ${y - 8 * s} Z`} fill={fill} opacity={0.85} />;
}

function Arrow({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 7;
  const p1 = `${x2 - h * Math.cos(a - 0.5)},${y2 - h * Math.sin(a - 0.5)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.5)},${y2 - h * Math.sin(a + 0.5)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <Path d={`M ${x2} ${y2} L ${p1} M ${x2} ${y2} L ${p2}`} stroke={color} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

export function TaharaArt({ kind, stroke, accent, width = 220 }: { kind: string; stroke: string; accent: string; width?: number }) {
  const sw = 3;
  const water = "#4aa3df";
  const height = (width * 110) / 160;
  let body: React.ReactNode = null;
  switch (kind as TaharaArtKind) {
    case "hands":
      body = (
        <G>
          <Path d="M 40 80 C 30 60 38 38 52 40 L 56 62 L 60 30 C 64 24 72 26 72 32 L 74 60 L 80 34 C 84 28 92 30 92 36 L 90 64 L 98 46 C 102 40 110 44 108 50 L 100 82 C 94 96 56 98 40 80 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Drop x={34} y={22} fill={water} /><Drop x={62} y={14} s={1.2} fill={water} /><Drop x={118} y={30} fill={water} /><Drop x={126} y={60} s={0.9} fill={water} />
        </G>
      );
      break;
    case "rinse":
      body = (
        <G>
          <Path d="M 40 40 L 48 90 C 50 98 90 98 92 90 L 100 40 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Path d="M 46 62 C 60 56 80 68 96 60 L 92 90 C 90 98 50 98 48 90 Z" fill={water} opacity={0.45} />
          <Arrow x1={110} y1={50} x2={140} y2={30} color={accent} />
          <Arrow x1={110} y1={70} x2={140} y2={90} color={accent} />
          <Drop x={70} y={22} fill={water} />
        </G>
      );
      break;
    case "face":
      body = (
        <G>
          <Ellipse cx={80} cy={56} rx={34} ry={44} fill="none" stroke={stroke} strokeWidth={sw} />
          <Path d="M 52 28 C 66 12 94 12 108 28" fill="none" stroke={accent} strokeWidth={3} strokeDasharray="6 5" />
          <Arrow x1={80} y1={20} x2={80} y2={98} color={accent} />
          <Arrow x1={36} y1={56} x2={14} y2={56} color={accent} />
          <Arrow x1={124} y1={56} x2={146} y2={56} color={accent} />
          <Drop x={20} y={26} fill={water} /><Drop x={140} y={28} fill={water} /><Drop x={128} y={92} s={0.9} fill={water} />
        </G>
      );
      break;
    case "arms":
      body = (
        <G>
          <Rect x={40} y={46} width={80} height={22} rx={11} fill="none" stroke={stroke} strokeWidth={sw} />
          <Path d="M 120 46 L 134 40 L 142 50 L 140 66 L 120 68" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Circle cx={44} cy={57} r={6} fill={accent} />
          <Arrow x1={132} y1={30} x2={52} y2={30} color={accent} />
          <Drop x={80} y={86} fill={water} /><Drop x={104} y={90} s={0.9} fill={water} /><Drop x={58} y={92} s={0.8} fill={water} />
        </G>
      );
      break;
    case "head":
      body = (
        <G>
          <Path d="M 34 78 C 34 24 126 24 126 78" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Line x1={34} y1={78} x2={126} y2={78} stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Arrow x1={60} y1={52} x2={104} y2={36} color={accent} />
          <Arrow x1={104} y1={60} x2={60} y2={72} color={accent} />
          <Drop x={80} y={14} fill={water} />
        </G>
      );
      break;
    case "ears":
      body = (
        <G>
          <Path d="M 70 30 C 40 24 34 70 58 84 C 66 90 74 88 78 80 C 82 72 76 66 80 56 C 84 46 84 34 70 30 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Path d="M 66 44 C 56 44 54 62 64 70" fill="none" stroke={stroke} strokeWidth={2} />
          <Arrow x1={106} y1={36} x2={86} y2={50} color={accent} />
          <Arrow x1={106} y1={78} x2={80} y2={72} color={accent} />
          <Drop x={128} y={56} fill={water} />
        </G>
      );
      break;
    case "feet":
      body = (
        <G>
          <Path d="M 40 40 C 40 22 60 20 62 40 L 66 76 C 68 90 98 92 112 84 C 124 78 120 96 104 100 L 54 100 C 40 98 38 84 40 40 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Circle cx={51} cy={42} r={7} fill="none" stroke={accent} strokeWidth={3} />
          <Arrow x1={20} y1={96} x2={20} y2={44} color={accent} />
          <Drop x={130} y={40} fill={water} /><Drop x={138} y={70} s={0.9} fill={water} /><Drop x={86} y={14} fill={water} />
        </G>
      );
      break;
    case "pour":
      body = (
        <G>
          <Path d="M 34 76 C 34 22 126 22 126 76" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <Path d="M 48 8 L 112 8 L 104 22 L 56 22 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Drop x={58} y={40} fill={water} /><Drop x={80} y={44} fill={water} /><Drop x={102} y={40} fill={water} />
          <Drop x={46} y={64} s={0.9} fill={water} /><Drop x={80} y={70} s={0.9} fill={water} /><Drop x={114} y={64} s={0.9} fill={water} />
          <Path d="M 20 96 C 40 88 60 104 80 96 C 100 88 120 104 140 96" fill="none" stroke={water} strokeWidth={3} />
        </G>
      );
      break;
    case "wash":
      body = (
        <G>
          <Path d="M 18 40 C 44 28 60 52 86 40 C 112 28 128 52 150 40" fill="none" stroke={water} strokeWidth={3} />
          <Path d="M 18 62 C 44 50 60 74 86 62 C 112 50 128 74 150 62" fill="none" stroke={water} strokeWidth={3} />
          <Path d="M 18 84 C 44 72 60 96 86 84 C 112 72 128 96 150 84" fill="none" stroke={water} strokeWidth={3} />
          <Drop x={44} y={16} fill={water} /><Drop x={80} y={14} s={1.1} fill={water} /><Drop x={116} y={16} fill={water} />
        </G>
      );
      break;
    case "intention":
      body = (
        <G>
          <Path d="M 80 94 C 30 62 38 24 62 24 C 72 24 78 30 80 36 C 82 30 88 24 98 24 C 122 24 130 62 80 94 Z" fill={accent} opacity={0.3} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Line x1={80} y1={8} x2={80} y2={16} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Line x1={44} y1={14} x2={50} y2={20} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Line x1={116} y1={14} x2={110} y2={20} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Drop x={80} y={60} s={1.2} fill={water} />
        </G>
      );
      break;
    case "sides":
      body = (
        <G>
          <Path d="M 80 14 L 80 100" stroke={stroke} strokeWidth={2} strokeDasharray="5 5" />
          <Path d="M 80 16 L 130 16 C 138 16 140 22 140 28 L 140 88 C 140 96 134 100 126 100 L 80 100 Z" fill={water} opacity={0.4} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Path d="M 80 16 L 30 16 C 22 16 20 22 20 28 L 20 88 C 20 96 26 100 34 100 L 80 100 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Arrow x1={118} y1={58} x2={42} y2={58} color={accent} />
          <Drop x={110} y={34} fill={water} /><Drop x={126} y={76} s={0.9} fill={water} />
        </G>
      );
      break;
    case "earth":
      body = (
        <G>
          <Path d="M 14 92 C 40 60 70 56 80 62 C 100 56 130 66 150 92 Z" fill={accent} opacity={0.35} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Path d="M 50 56 L 54 30 C 56 24 64 26 64 32 L 66 50 L 70 26 C 72 20 80 22 80 28 L 80 50 L 86 30 C 88 24 96 26 94 32 L 90 52 L 100 44 C 104 40 110 46 106 52 L 98 62 L 54 62 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Arrow x1={126} y1={22} x2={126} y2={50} color={accent} />
        </G>
      );
      break;
    case "pray":
    default:
      body = (
        <G>
          <Path d="M 80 12 L 80 24 M 66 24 L 94 24" stroke={accent} strokeWidth={3} strokeLinecap="round" />
          <Path d="M 40 88 C 40 56 56 40 80 40 C 104 40 120 56 120 88 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <Line x1={30} y1={96} x2={130} y2={96} stroke={accent} strokeWidth={3} strokeLinecap="round" />
        </G>
      );
  }
  return (
    <Svg width={width} height={height} viewBox="0 0 160 110" accessibilityLabel="رسم توضيحي مبسط">
      {body}
    </Svg>
  );
}
