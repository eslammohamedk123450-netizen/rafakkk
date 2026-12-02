import { Image } from "react-native";
import { pick } from "@/lib/i18n/localize";
import Svg, { Circle, Defs, Ellipse, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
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

export function SceneSvg({ scene, width = 220, label }: { scene: SceneEl[]; width?: number; label?: string }) {
  const height = (width * 110) / 160;
  return (
    <Svg width={width} height={height} viewBox="0 0 160 110" accessibilityLabel={label ?? pick("رسم توضيحي", "Illustration")}>
      <Defs>{scene.filter((e) => e.t === "grad").map((e, i) => <SceneElement key={i} el={e} k={i} />)}</Defs>
      {scene.map((e, i) => (e.t === "grad" ? null : <SceneElement key={i} el={e} k={i} />))}
    </Svg>
  );
}

// صور فوتوغرافية معتمدة (بلا وجوه). باقي الأنواع تبقى رسومًا حتى تُعتمد صورها.
const PHOTOS: Record<string, number> = {
  face: require("@/assets/art/tahara/face.webp"),
  head: require("@/assets/art/tahara/head.webp"),
  earth: require("@/assets/art/tahara/earth.webp"),
  hands: require("@/assets/art/tahara/hands.webp"),
  rinse: require("@/assets/art/tahara/rinse.webp"),
  arms: require("@/assets/art/tahara/arms.webp"),
  ears: require("@/assets/art/tahara/ears.webp"),
  feet: require("@/assets/art/tahara/feet.webp"),
  intention: require("@/assets/art/tahara/intention.webp"),
  blow: require("@/assets/art/tahara/blow.webp"),
};

export function TaharaArt({ kind, stroke, accent, width = 220 }: { kind: string; stroke: string; accent: string; width?: number }) {
  void stroke;
  void accent;
  const photo = PHOTOS[kind];
  if (photo) {
    const size = Math.max(width, 280);
    return <Image source={photo} resizeMode="cover" accessibilityLabel={pick("صورة توضيحية لخطوة من خطوات الطهارة", "Illustration of a step of purification")} style={{ width: size, height: size, maxWidth: "100%", borderRadius: 14 }} />;
  }
  const scene = TAHARA_SCENES[kind] ?? TAHARA_SCENES.pray;
  return <SceneSvg scene={scene} width={width} label={pick("رسم توضيحي لخطوة من خطوات الطهارة", "Drawing of a step of purification")} />;
}
