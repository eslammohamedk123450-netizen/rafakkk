import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
import { TAHARA_SCENES, type SceneEl } from "@/lib/tahara-art-scenes";

function SceneElement({ el, k }: { el: SceneEl; k: number }) {
  switch (el.t) {
    case "grad":
      return (
        <LinearGradient key={k} id={el.id} x1={el.x1} y1={el.y1} x2={el.x2} y2={el.y2}>
          {el.stops.map((s, i) => (
            <Stop key={i} offset={s[0]} stopColor={s[1]} stopOpacity={s[2] ?? 1} />
          ))}
        </LinearGradient>
      );
    case "path":
      return <Path key={k} d={el.d} fill={el.fill ?? "none"} stroke={el.stroke} strokeWidth={el.sw} strokeLinecap={el.cap} strokeLinejoin={el.join} strokeDasharray={el.dash} opacity={el.opacity} />;
    case "circle":
      return <Circle key={k} cx={el.cx} cy={el.cy} r={el.r} fill={el.fill ?? "none"} stroke={el.stroke} strokeWidth={el.sw} opacity={el.opacity} />;
    case "ellipse":
      return <Ellipse key={k} cx={el.cx} cy={el.cy} rx={el.rx} ry={el.ry} rotation={el.rot} origin={`${el.cx}, ${el.cy}`} fill={el.fill ?? "none"} stroke={el.stroke} strokeWidth={el.sw} opacity={el.opacity} />;
    case "rect":
      return <Rect key={k} x={el.x} y={el.y} width={el.w} height={el.h} rx={el.rx} rotation={el.rot} origin={el.rot != null ? `${el.x + el.w / 2}, ${el.y + el.h / 2}` : undefined} fill={el.fill ?? "none"} stroke={el.stroke} strokeWidth={el.sw} strokeDasharray={el.dash} opacity={el.opacity} />;
    case "line":
      return <Line key={k} x1={el.x1} y1={el.y1} x2={el.x2} y2={el.y2} stroke={el.stroke} strokeWidth={el.sw ?? 2} strokeLinecap={el.cap} strokeDasharray={el.dash} opacity={el.opacity} />;
    case "text":
      return (
        <SvgText key={k} x={el.x} y={el.y} fontSize={el.size} fill={el.fill} textAnchor={el.anchor ?? "middle"} fontWeight="bold" fontFamily="Amiri-Bold">
          {el.value}
        </SvgText>
      );
    default:
      return null;
  }
}

// التيمم والوضع الافتراضي: تُستبدل في الدفعة التالية
function LegacyArt({ kind, stroke, accent }: { kind: string; stroke: string; accent: string }) {
  const sw = 3;
  const water = "#4aa3df";
  if (kind === "earth") {
    return (
      <G>
        <Path d="M 14 92 C 40 60 70 56 80 62 C 100 56 130 66 150 92 Z" fill={accent} opacity={0.35} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        <Path d="M 50 56 L 54 30 C 56 24 64 26 64 32 L 66 50 L 70 26 C 72 20 80 22 80 28 L 80 50 L 86 30 C 88 24 96 26 94 32 L 90 52 L 100 44 C 104 40 110 46 106 52 L 98 62 L 54 62 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        <Path d="M 126 22 L 126 44 M 126 44 L 120 36 M 126 44 L 132 36" stroke={accent} strokeWidth={3} strokeLinecap="round" />
      </G>
    );
  }
  return (
    <G>
      <Path d="M 80 12 L 80 24 M 66 24 L 94 24" stroke={accent} strokeWidth={3} strokeLinecap="round" />
      <Path d="M 40 88 C 40 56 56 40 80 40 C 104 40 120 56 120 88 Z" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <Line x1={30} y1={96} x2={130} y2={96} stroke={accent} strokeWidth={3} strokeLinecap="round" />
      <Path d={`M 60 22 C 66 28 66 34 60 34 C 54 34 54 28 60 22 Z`} fill={water} opacity={0.85} />
    </G>
  );
}

export function TaharaArt({ kind, stroke, accent, width = 220 }: { kind: string; stroke: string; accent: string; width?: number }) {
  const height = (width * 110) / 160;
  const scene = TAHARA_SCENES[kind];
  return (
    <Svg width={width} height={height} viewBox="0 0 160 110" accessibilityLabel="رسم توضيحي لخطوة من خطوات الطهارة">
      {scene ? (
        <>
          <Defs>{scene.filter((e) => e.t === "grad").map((e, i) => <SceneElement key={i} el={e} k={i} />)}</Defs>
          {scene.map((e, i) => (e.t === "grad" ? null : <SceneElement key={i} el={e} k={i} />))}
        </>
      ) : (
        <LegacyArt kind={kind} stroke={stroke} accent={accent} />
      )}
    </Svg>
  );
}
