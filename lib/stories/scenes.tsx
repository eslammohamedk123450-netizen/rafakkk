import type { ReactNode } from "react";
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from "react-native-svg";
import { useSulyTheme } from "@/components/suly-ui";

export const STORY_SCENE_IDS = [
  "yusuf-01", "yusuf-02", "yusuf-03", "yusuf-04", "yusuf-05", "yusuf-06",
  "cave-01", "cave-02", "cave-03", "cave-04", "cave-05", "cave-06",
  "musa-01", "musa-02", "musa-03", "musa-04", "musa-05", "musa-06",
  "maryam-01", "maryam-02", "maryam-03", "maryam-04", "maryam-05", "maryam-06",
  "nooh-01", "nooh-02", "nooh-03", "nooh-04", "nooh-05", "nooh-06",
  "yunus-01", "yunus-02", "yunus-03", "yunus-04", "yunus-05", "yunus-06",
  "ibrahim-01", "ibrahim-02", "ibrahim-03", "ibrahim-04", "ibrahim-05", "ibrahim-06",
  "sulayman-01", "sulayman-02", "sulayman-03", "sulayman-04", "sulayman-05",
  "luqman-01",
  "luqman-02",
  "luqman-03",
  "luqman-04",
  "luqman-05",
  "dhulqarnayn-01",
  "dhulqarnayn-02",
  "dhulqarnayn-03",
  "dhulqarnayn-04",
  "dhulqarnayn-05",
] as const;

export type StorySceneId = (typeof STORY_SCENE_IDS)[number];

type SceneColors = {
  background: string;
  surface: string;
  card: string;
  text: string;
  muted: string;
  gold: string;
  accent: string;
  border: string;
};

function Stars({ color }: { color: string }) {
  const points = [
    [28, 28], [67, 43], [111, 22], [158, 34], [204, 20], [251, 42], [292, 25],
    [45, 77], [93, 68], [143, 83], [194, 69], [246, 85], [282, 72],
  ];
  return <G>{points.map(([x, y], index) => <Circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 2.8 : 1.8} fill={color} opacity={0.8} />)}</G>;
}

function Hills({ fill, accent }: { fill: string; accent: string }) {
  return (
    <G>
      <Path d="M0 151 Q46 112 95 145 T190 137 T320 143 V190 H0Z" fill={fill} />
      <Path d="M0 169 Q70 143 132 166 T250 161 T320 166 V190 H0Z" fill={accent} opacity={0.28} />
    </G>
  );
}

function Wave({ y, color, shift = 0 }: { y: number; color: string; shift?: number }) {
  return <Path d={`M0 ${y} Q40 ${y - 18 + shift} 80 ${y} T160 ${y} T240 ${y} T320 ${y} V190 H0Z`} fill={color} opacity={0.8} />;
}

function Fish({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${scale})`}>
      <Ellipse cx={0} cy={0} rx={31} ry={15} fill={color} />
      <Polygon points="-28,0 -48,-17 -48,17" fill={color} />
      <Circle cx={14} cy={-4} r={2.4} fill="#17392F" />
      <Path d="M-8 -11 Q2 0 -8 11" stroke="#FFFFFF" strokeWidth={1.4} fill="none" opacity={0.65} />
    </G>
  );
}

function Bird({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return <Path d="M-13 4 Q-4 -8 4 2 Q12 -8 21 4" transform={`translate(${x} ${y}) scale(${scale})`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" />;
}

function Palm({ x, y, trunk, leaf }: { x: number; y: number; trunk: string; leaf: string }) {
  return (
    <G>
      <Path d={`M${x} ${y} Q${x - 8} ${y - 48} ${x + 2} ${y - 86}`} stroke={trunk} strokeWidth={9} fill="none" strokeLinecap="round" />
      <Path d={`M${x + 2} ${y - 80} Q${x - 42} ${y - 105} ${x - 59} ${y - 78} Q${x - 27} ${y - 89} ${x + 2} ${y - 80}`} fill={leaf} />
      <Path d={`M${x + 2} ${y - 80} Q${x + 32} ${y - 115} ${x + 63} ${y - 91} Q${x + 31} ${y - 97} ${x + 2} ${y - 80}`} fill={leaf} />
      <Path d={`M${x + 2} ${y - 80} Q${x - 2} ${y - 126} ${x + 25} ${y - 133} Q${x + 12} ${y - 106} ${x + 2} ${y - 80}`} fill={leaf} />
      <Path d={`M${x + 2} ${y - 80} Q${x - 37} ${y - 65} ${x - 56} ${y - 44} Q${x - 30} ${y - 55} ${x + 2} ${y - 80}`} fill={leaf} />
      <Path d={`M${x + 2} ${y - 80} Q${x + 45} ${y - 70} ${x + 58} ${y - 48} Q${x + 26} ${y - 61} ${x + 2} ${y - 80}`} fill={leaf} />
    </G>
  );
}

function YusufArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1) {
    const stars = [
      [35, 35], [78, 58], [119, 28], [204, 31], [249, 54], [286, 29],
      [48, 91], [91, 111], [225, 104], [274, 133], [137, 145],
    ];
    return (
      <G>
        <Circle cx={158} cy={62} r={25} fill={c.gold} />
        <Path d="M250 82 A22 22 0 1 0 272 104 A17 17 0 1 1 250 82Z" fill={c.gold} />
        {stars.map(([x, y], index) => (
          <Polygon
            key={index}
            points={Array.from({ length: 10 }, (_, point) => {
              const angle = -Math.PI / 2 + (point * Math.PI) / 5;
              const radius = point % 2 === 0 ? 5 : 2.2;
              return `${x + Math.cos(angle) * radius},${y + Math.sin(angle) * radius}`;
            }).join(" ")}
            fill={c.gold}
          />
        ))}
      </G>
    );
  }
  if (page === 2) {
    return <G><Hills fill={c.card} accent={c.accent} /><Ellipse cx={162} cy={144} rx={63} ry={17} fill={c.border} /><Ellipse cx={162} cy={139} rx={49} ry={12} fill={c.background} stroke={c.gold} strokeWidth={5} /><Path d="M121 139 L139 185 M203 139 L185 185" stroke={c.muted} strokeWidth={7} /><Path d="M162 151 Q151 165 162 179" stroke={c.accent} strokeWidth={3} fill="none" /></G>;
  }
  if (page === 3) {
    return <G><Hills fill={c.card} accent={c.gold} /><Path d="M0 163 Q75 139 145 156 T320 150" stroke={c.gold} strokeWidth={3} strokeDasharray="5 8" fill="none" /><Rect x={80} y={106} width={44} height={43} rx={9} fill={c.accent} /><Rect x={85} y={96} width={34} height={13} rx={5} fill={c.gold} /><Rect x={194} y={90} width={47} height={59} rx={10} fill={c.border} /><Rect x={201} y={81} width={33} height={12} rx={4} fill={c.gold} /><Circle cx={102} cy={126} r={7} fill={c.background} opacity={0.5} /><Circle cx={218} cy={117} r={8} fill={c.background} opacity={0.5} /></G>;
  }
  if (page === 4) {
    return <G><Rect x={70} y={28} width={180} height={150} rx={15} fill={c.card} stroke={c.border} strokeWidth={4} /><Rect x={91} y={44} width={138} height={134} rx={7} fill={c.background} /><Path d="M112 48 V177 M145 48 V177 M178 48 V177 M211 48 V177" stroke={c.gold} strokeWidth={5} /><Stars color={c.accent} /></G>;
  }
  if (page === 5) {
    return <G><Hills fill={c.card} accent={c.accent} />{[0,1,2,3,4,5,6].map((n)=><G key={n} transform={`translate(${46+n*34} 150)`}><Path d="M0 0 Q-10 -38 0 -68 M0 -20 Q-16 -42 -21 -52 M0 -31 Q16 -50 18 -63" stroke={c.gold} strokeWidth={3} fill="none" /><Ellipse cx={0} cy={-67} rx={5} ry={11} fill={c.gold} /></G>)}</G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Rect x={45} y={105} width={45} height={52} rx={8} fill={c.gold} opacity={0.75} /><Rect x={52} y={95} width={31} height={12} rx={4} fill={c.gold} /><Rect x={225} y={104} width={44} height={53} rx={8} fill={c.accent} /><Rect x={232} y={94} width={30} height={12} rx={4} fill={c.gold} /><Path d="M92 132 Q158 85 224 132" fill="none" stroke={c.gold} strokeWidth={3} strokeDasharray="4 6" /><Stars color={c.gold} /></G>;
}

function CaveArt({ page, c }: { page: number; c: SceneColors }) {
  if (page <= 3) {
    return <G><Polygon points="0,170 0,80 55,35 106,81 153,18 211,79 268,38 320,91 320,190" fill={c.card} /><Path d="M82 170 Q82 70 160 62 Q239 70 239 170Z" fill={c.background} stroke={c.border} strokeWidth={5} /><Path d="M110 170 Q114 96 160 94 Q207 96 211 170" fill={c.surface} opacity={0.18} />{page === 1 ? <Stars color={c.gold} /> : page === 2 ? <Path d="M18 32 Q110 13 160 35 T305 25" stroke={c.accent} strokeWidth={3} fill="none" /> : <G><Circle cx={160} cy={83} r={23} fill={c.gold} opacity={0.25} /><Circle cx={160} cy={83} r={5} fill={c.gold} /></G>}</G>;
  }
  if (page === 4) {
    return <G><Polygon points="0,170 0,80 55,35 106,81 153,18 211,79 268,38 320,91 320,190" fill={c.card} /><Path d="M79 174 Q81 72 160 62 Q240 72 241 174Z" fill={c.background} /><Path d="M16 8 L58 20 L91 34" stroke={c.gold} strokeWidth={5} opacity={0.6} /><Path d="M236 145 Q246 126 266 132 L280 144 L270 156 L243 156Z" fill={c.muted} /><Circle cx={248} cy={139} r={10} fill={c.muted} /><Path d="M252 155 L245 170 M267 154 L274 168" stroke={c.muted} strokeWidth={5} strokeLinecap="round" /></G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Path d="M79 171 Q79 71 160 61 Q240 71 241 171" stroke={c.gold} strokeWidth={5} fill={c.background} /><Circle cx={160} cy={105} r={25} fill={c.gold} opacity={0.22} /><Circle cx={160} cy={105} r={6} fill={c.gold} />{page === 5 ? <G><Circle cx={90} cy={125} r={17} fill={c.gold} /><Circle cx={90} cy={125} r={7} fill={c.background} /></G> : <Stars color={c.gold} />}</G>;
}

function MusaArt({ page, c }: { page: number; c: SceneColors }) {
  if (page <= 2) {
    return <G><Wave y={122} color={c.accent} /><Wave y={151} color={c.border} shift={-5} /><Fish x={page === 1 ? 234 : 160} y={page === 1 ? 94 : 124} color={c.gold} scale={page === 1 ? 0.9 : 1.2} /><Path d="M18 58 Q80 15 144 58 M176 57 Q242 15 306 58" stroke={c.gold} strokeWidth={2} fill="none" opacity={0.7} /></G>;
  }
  if (page === 3 || page === 4) {
    return <G><Wave y={142} color={c.accent} /><Wave y={165} color={c.border} /><Path d={page === 3 ? "M78 117 L243 117 L222 151 L103 151Z" : "M78 117 L243 117 L222 151 L103 151Z"} fill={c.card} stroke={c.gold} strokeWidth={3} /><Path d="M160 117 V58" stroke={c.gold} strokeWidth={4} /><Polygon points="164,63 228,104 164,104" fill={c.surface} stroke={c.gold} strokeWidth={2} />{page === 4 ? <G><Path d="M185 142 L198 132 L205 143" stroke={c.background} strokeWidth={6} /><Path d="M194 150 Q205 160 213 170" stroke={c.gold} strokeWidth={3} fill="none" /></G> : null}</G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Rect x={88} y={74} width={144} height={92} fill={c.border} stroke={c.gold} strokeWidth={4} /><Path d="M88 98 H232 M88 122 H232 M88 146 H232" stroke={c.background} strokeWidth={5} /><Rect x={130} y={137} width={62} height={30} rx={5} fill={c.gold} /><Path d="M130 138 L161 117 L192 138" fill={c.surface} stroke={c.gold} strokeWidth={3} /></G>;
}

function MaryamArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1 || page === 2) {
    return <G><Rect x={46} y={30} width={228} height={148} rx={110} fill={c.card} /><Path d="M88 178 V112 Q88 61 160 55 Q232 61 232 112 V178" fill={c.background} stroke={c.gold} strokeWidth={5} /><Path d="M110 75 Q128 103 110 168 M210 75 Q192 103 210 168" stroke={c.accent} strokeWidth={12} fill="none" opacity={0.55} />{page === 2 ? <G><Circle cx={160} cy={95} r={36} fill={c.gold} opacity={0.14} /><Path d="M160 43 V145 M112 95 H208 M126 61 L194 129 M194 61 L126 129" stroke={c.gold} strokeWidth={2} opacity={0.8} /></G> : <Stars color={c.gold} />}</G>;
  }
  if (page === 3 || page === 4) {
    return <G><Hills fill={c.card} accent={c.accent} /><Palm x={166} y={172} trunk={c.gold} leaf={c.accent} />{[0,1,2,3,4,5].map((n)=><Circle key={n} cx={145+(n%3)*15} cy={77+Math.floor(n/3)*13} r={5} fill={c.gold} />)}{page === 4 ? <G><Path d="M28 145 Q55 125 82 145 T136 145 T190 145 T246 145 T320 145 V190 H28Z" fill={c.accent} opacity={0.55} /><Path d="M28 146 Q60 136 90 146 T150 146 T210 146 T270 146" stroke={c.surface} strokeWidth={3} fill="none" /></G> : null}</G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Path d="M90 145 Q90 98 160 98 Q230 98 230 145 L215 162 H105Z" fill={c.surface} stroke={c.gold} strokeWidth={4} /><Path d="M100 125 Q160 98 220 125" fill="none" stroke={c.accent} strokeWidth={4} /><Circle cx={160} cy={87} r={23} fill={c.gold} opacity={0.22} /><Bird x={72} y={69} color={c.gold} /><Bird x={236} y={57} color={c.accent} />{page === 6 ? <Stars color={c.gold} /> : null}</G>;
}

function NoahArt({ page, c }: { page: number; c: SceneColors }) {
  if (page <= 2) {
    return <G><Path d="M0 60 Q42 28 85 58 Q133 4 177 52 Q233 12 278 56 Q300 48 320 61 V108 H0Z" fill={c.card} />{[25,70,115,160,205,250,295].map((x)=><Line key={x} x1={x} y1={65+(x%3)*8} x2={x-8} y2={108+(x%4)*6} stroke={c.accent} strokeWidth={3} strokeLinecap="round" />)}{page === 2 ? <G><Path d="M56 134 L260 134 L232 164 H84Z" fill={c.gold} stroke={c.text} strokeWidth={2} /><Path d="M104 131 V92 H210 V131" fill={c.card} stroke={c.gold} strokeWidth={3} /><Path d="M157 92 V64" stroke={c.gold} strokeWidth={4} /></G> : <Wave y={145} color={c.accent} />}</G>;
  }
  if (page <= 4) {
    return <G><Polygon points="0,168 0,130 60,75 116,130 160,57 220,128 273,80 320,126 320,190" fill={c.card} /><Wave y={153} color={c.accent} /><Path d="M55 112 L265 112 L235 150 H85Z" fill={c.gold} stroke={c.text} strokeWidth={2} /><Path d="M104 109 V82 H206 V109" fill={c.surface} stroke={c.gold} strokeWidth={3} />{page === 4 ? <G><Circle cx={262} cy={40} r={18} fill={c.gold} opacity={0.25} /><Path d="M262 22 V6 M248 28 L237 16 M276 28 L287 16" stroke={c.gold} strokeWidth={3} /></G> : null}</G>;
  }
  return <G><Polygon points="0,166 0,118 57,48 117,118 160,30 221,118 272,50 320,120 320,190" fill={c.card} /><Path d="M0 163 Q40 144 81 162 T160 162 T240 162 T320 162" stroke={c.accent} strokeWidth={14} fill="none" /><Path d="M75 135 L245 135 L221 160 H99Z" fill={c.gold} stroke={c.text} strokeWidth={2} /><Path d="M110 132 V111 H210 V132" fill={c.surface} stroke={c.gold} strokeWidth={3} /><Circle cx={160} cy={36} r={15} fill={c.gold} opacity={0.6} /></G>;
}

function YunusArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1) {
    return <G><Wave y={139} color={c.accent} /><Path d="M58 110 L260 110 L228 147 H89Z" fill={c.card} stroke={c.gold} strokeWidth={3} /><Path d="M159 109 V57" stroke={c.gold} strokeWidth={4} /><Polygon points="163,60 225,99 163,99" fill={c.surface} stroke={c.gold} strokeWidth={2} /><Bird x={75} y={45} color={c.gold} /></G>;
  }
  if (page === 2 || page === 3) {
    return <G><Wave y={125} color={c.accent} /><Wave y={160} color={c.border} shift={4} /><Path d="M52 111 Q82 22 183 41 Q272 56 276 129 Q255 167 171 164 Q78 166 52 111Z" fill={c.card} stroke={c.gold} strokeWidth={4} /><Path d="M80 108 Q111 72 159 87 Q188 96 211 109 Q166 132 80 108Z" fill={c.surface} opacity={0.3} />{page === 3 ? <G><Circle cx={160} cy={111} r={42} fill={c.background} opacity={0.55} /><Stars color={c.gold} /></G> : null}</G>;
  }
  if (page === 4) {
    return <G><Wave y={151} color={c.accent} /><Path d="M0 133 Q70 110 125 143 T245 139 T320 133 V190 H0Z" fill={c.card} /><Circle cx={262} cy={45} r={27} fill={c.gold} opacity={0.35} /><Path d="M160 20 L160 75 M130 37 L145 77 M190 37 L175 77" stroke={c.gold} strokeWidth={3} /><Fish x={156} y={123} color={c.muted} scale={0.45} /></G>;
  }
  if (page === 5) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M160 171 Q125 128 144 95 Q172 106 174 72 Q204 117 181 171Z" fill={c.accent} /><Path d="M160 143 Q127 112 106 126 Q122 151 160 151 M168 129 Q197 99 221 116 Q207 145 168 145" fill={c.gold} /></G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Path d="M65 155 V91 H112 V155 M123 155 V66 H176 V155 M189 155 V101 H245 V155" fill={c.surface} stroke={c.gold} strokeWidth={3} /><Path d="M118 66 L149 39 L181 66 M59 91 L88 67 L117 91 M185 101 L217 76 L250 101" fill={c.card} stroke={c.gold} strokeWidth={3} /><Circle cx={265} cy={43} r={14} fill={c.gold} opacity={0.5} /></G>;
}

function IbrahimArt({ page, c }: { page: number; c: SceneColors }) {
  if (page <= 2) {
    return <G><Hills fill={c.card} accent={c.accent} />{[0,1,2,3,4].map((n)=><G key={n}><Rect x={35+n*52} y={116-(n%2)*12} width={35} height={42+(n%2)*12} rx={7} fill={n===2?c.gold:c.border} stroke={c.text} strokeWidth={2} /><Ellipse cx={52+n*52} cy={116-(n%2)*12} rx={17} ry={7} fill={c.surface} /></G>)}{page === 2 ? <G><Circle cx={54} cy={35} r={17} fill={c.gold} /><Circle cx={157} cy={38} r={12} fill={c.surface} stroke={c.gold} strokeWidth={3} /><Circle cx={252} cy={35} r={22} fill={c.gold} opacity={0.35} /></G> : <Stars color={c.gold} />}</G>;
  }
  if (page === 3) {
    return <G><Hills fill={c.card} accent={c.accent} />{[0,1,2,3,4,5,6,7].map((n)=><Polygon key={n} points={`${36+n*35},${125+(n%3)*9} ${49+n*35},${92+(n%2)*11} ${61+n*35},${129+(n%3)*7}`} fill={n===4?c.gold:c.border} />)}<Rect x={130} y={64} width={60} height={61} rx={8} fill={c.card} stroke={c.gold} strokeWidth={3} /></G>;
  }
  if (page === 4) {
    return <G><Hills fill={c.card} accent={c.accent} /><Rect x={55} y={109} width={44} height={51} rx={7} fill={c.border} /><Rect x={130} y={83} width={60} height={77} rx={8} fill={c.card} stroke={c.gold} strokeWidth={3} /><Rect x={221} y={107} width={44} height={53} rx={7} fill={c.border} /><Path d="M113 69 Q160 37 207 69 M113 77 Q160 48 207 77" stroke={c.gold} strokeWidth={2.5} fill="none" /><Circle cx={160} cy={47} r={5} fill={c.gold} /></G>;
  }
  if (page === 5) {
    return <G><Path d="M0 155 Q40 128 80 153 T160 153 T240 153 T320 153 V190 H0Z" fill={c.card} /><Path d="M33 160 Q49 119 64 75 Q91 111 85 160 M105 160 Q132 115 154 65 Q174 111 165 160 M201 160 Q221 113 242 75 Q269 116 260 160" stroke={c.gold} strokeWidth={7} fill="none" /><Circle cx={160} cy={83} r={30} fill={c.accent} opacity={0.25} /><Path d="M130 102 Q160 70 190 102" stroke={c.surface} strokeWidth={4} fill="none" /></G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Path d="M0 145 Q70 105 135 143 T260 138 T320 138 V190 H0Z" fill={c.surface} /><Circle cx={260} cy={38} r={21} fill={c.gold} opacity={0.55} /><Path d="M75 147 L90 112 L105 147 M121 147 L136 95 L151 147 M174 147 L190 112 L206 147 M223 147 L238 91 L254 147" stroke={c.accent} strokeWidth={5} fill="none" /></G>;
}


const CARTOON = {
  outline: "#244638",
  sky: "#67C9F2",
  cloud: "#FFFDF4",
  green: "#39A95B",
  leaf: "#72C94D",
  darkGreen: "#267347",
  gold: "#FFD23F",
  soil: "#A9683E",
  rock: "#87949A",
  rockLight: "#B7C2C5",
  water: "#287FB8",
  waterLight: "#55B8D8",
  flame: "#F36B28",
  copper: "#E98535",
};

function CartoonSky({ showSun = true }: { showSun?: boolean }) {
  const o = CARTOON.outline;
  return <G>
    <Rect x={0} y={0} width={320} height={190} fill={CARTOON.sky} />
    {showSun ? <Circle cx={270} cy={37} r={22} fill={CARTOON.gold} stroke={o} strokeWidth={4} /> : null}
    <Path d="M22 51 Q24 35 42 38 Q50 19 68 31 Q83 26 89 43 Q104 47 99 59 H31 Q18 59 22 51Z" fill={CARTOON.cloud} stroke={o} strokeWidth={4} strokeLinejoin="round" />
    <Path d="M177 37 Q180 23 194 26 Q205 9 220 23 Q238 20 241 37 Q255 42 247 52 H188 Q174 52 177 37Z" fill={CARTOON.cloud} stroke={o} strokeWidth={4} strokeLinejoin="round" />
  </G>;
}

function CartoonGround({ y = 145 }: { y?: number }) {
  return <G>
    <Path d={`M0 ${y} Q65 ${y-19} 126 ${y} T250 ${y-2} T320 ${y} V190 H0Z`} fill={CARTOON.green} stroke={CARTOON.outline} strokeWidth={4} strokeLinejoin="round" />
    <Path d={`M0 ${y+17} Q75 ${y-1} 150 ${y+17} T320 ${y+14} V190 H0Z`} fill={CARTOON.darkGreen} stroke={CARTOON.outline} strokeWidth={3} strokeLinejoin="round" />
  </G>;
}

function CartoonTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const o = CARTOON.outline;
  return <G transform={`translate(${x} ${y}) scale(${scale})`}>
    <Path d="M-7 0 Q-2 -31 0 -62 L12 -62 Q9 -29 9 0Z" fill={CARTOON.soil} stroke={o} strokeWidth={4} />
    <Path d="M3 -51 Q-42 -78 -36 -105 Q-9 -119 9 -83 Q25 -122 53 -103 Q62 -72 14 -51Z" fill={CARTOON.green} stroke={o} strokeWidth={4} strokeLinejoin="round" />
    <Path d="M-23 -88 Q-9 -99 3 -84 M22 -91 Q34 -104 44 -91" fill="none" stroke={CARTOON.leaf} strokeWidth={7} strokeLinecap="round" />
  </G>;
}

function LuqmanArt({ page, c }: { page: number; c: SceneColors }) {
  const o = CARTOON.outline;
  if (page === 1) {
    return <G><CartoonSky /><CartoonGround y={151} />
      <Path d="M153 157 Q143 115 157 77 Q163 62 171 78 Q160 116 174 157Z" fill={CARTOON.soil} stroke={o} strokeWidth={5} />
      <Path d="M160 99 Q103 47 79 81 Q83 119 160 120 Q216 49 247 79 Q244 115 160 120Z" fill={CARTOON.green} stroke={o} strokeWidth={5} strokeLinejoin="round" />
      <Ellipse cx={117} cy={85} rx={7} ry={12} fill={CARTOON.gold} stroke={o} strokeWidth={3} />
      <Ellipse cx={205} cy={83} rx={7} ry={12} fill={CARTOON.gold} stroke={o} strokeWidth={3} />
      <Path d="M103 88 Q121 66 140 85 M181 84 Q203 61 223 79" fill="none" stroke={CARTOON.leaf} strokeWidth={7} strokeLinecap="round" />
    </G>;
  }
  if (page === 2) {
    return <G><CartoonSky /><CartoonGround y={145} />
      <CartoonTree x={95} y={149} scale={0.88} /><CartoonTree x={225} y={149} scale={0.88} />
      <Path d="M95 145 Q115 157 135 170 Q151 178 160 164 Q171 179 188 170 Q207 157 225 145" fill="none" stroke={o} strokeWidth={6} strokeLinecap="round" />
      <Path d="M95 145 Q128 160 160 164 Q194 160 225 145" fill="none" stroke={CARTOON.soil} strokeWidth={4} strokeLinecap="round" />
    </G>;
  }
  if (page === 3) {
    return <G><CartoonSky />
      <Path d="M0 163 Q64 143 115 158 T224 157 T320 160 V190 H0Z" fill={CARTOON.green} stroke={o} strokeWidth={4} />
      <Path d="M43 167 L65 108 L106 72 L151 88 L179 142 L218 169Z" fill={CARTOON.rock} stroke={o} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M66 111 L106 72 L151 88 L130 111Z" fill={CARTOON.rockLight} stroke={o} strokeWidth={3} />
      <Path d="M151 88 L179 142 L130 111Z" fill="#718087" stroke={o} strokeWidth={3} />
      <Path d="M155 150 Q158 139 164 137 Q171 141 169 151" fill={CARTOON.green} stroke={o} strokeWidth={3} />
      <Path d="M163 140 Q150 131 149 122 M164 140 Q176 128 180 119" fill="none" stroke={CARTOON.darkGreen} strokeWidth={4} strokeLinecap="round" />
      <Ellipse cx={164} cy={154} rx={5} ry={3} fill={CARTOON.gold} stroke={o} strokeWidth={2} />
    </G>;
  }
  if (page === 4) {
    return <G><CartoonSky /><CartoonGround y={163} />
      <Path d="M78 163 V99 Q78 40 160 39 Q242 40 242 99 V163Z" fill="#F8E8B7" stroke={o} strokeWidth={6} strokeLinejoin="round" />
      <Path d="M101 163 V104 Q101 65 160 64 Q219 65 219 104 V163Z" fill="#FFF9E8" stroke={CARTOON.soil} strokeWidth={4} />
      <Path d="M160 25 L160 7 M148 25 L160 10 L172 25" stroke={o} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M160 97 Q136 119 160 139 Q184 119 160 97Z" fill={CARTOON.gold} stroke={o} strokeWidth={4} />
      <Rect x={150} y={135} width={20} height={24} rx={6} fill={CARTOON.soil} stroke={o} strokeWidth={4} />
    </G>;
  }
  return <G><CartoonSky /><CartoonGround y={157} />
    <Path d="M25 171 Q74 138 119 160 T214 160 T296 157" fill="none" stroke={CARTOON.soil} strokeWidth={14} strokeLinecap="round" />
    <Path d="M25 171 Q74 138 119 160 T214 160 T296 157" fill="none" stroke={CARTOON.gold} strokeWidth={7} strokeLinecap="round" />
    <Path d="M45 108 Q60 91 75 108 T105 108 M214 106 Q229 89 244 106 T274 106" fill="none" stroke={o} strokeWidth={5} strokeLinecap="round" />
    <Path d="M46 121 Q60 109 74 121 T102 121 M215 119 Q229 107 243 119 T271 119" fill="none" stroke={CARTOON.cloud} strokeWidth={5} strokeLinecap="round" />
  </G>;
}

function DhulqarnaynArt({ page, c }: { page: number; c: SceneColors }) {
  const o = CARTOON.outline;
  if (page === 1) {
    return <G><CartoonSky />
      <Path d="M0 148 L44 128 L91 142 L137 119 L182 139 L233 111 L320 143 V190 H0Z" fill={CARTOON.green} stroke={o} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M160 143 L160 112 M160 112 L40 169 M160 112 L280 169" stroke={CARTOON.soil} strokeWidth={13} fill="none" strokeLinecap="round" />
      <Path d="M160 143 L160 112 M160 112 L40 169 M160 112 L280 169" stroke={CARTOON.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M160 112 L160 80" stroke={o} strokeWidth={5} />
      <Path d="M151 89 L160 72 L169 89" fill={CARTOON.gold} stroke={o} strokeWidth={4} />
    </G>;
  }
  if (page === 2) {
    return <G><CartoonSky />
      <Circle cx={160} cy={111} r={34} fill={CARTOON.gold} stroke={o} strokeWidth={5} />
      <Path d="M0 130 Q53 113 104 130 T211 129 T320 130 V190 H0Z" fill="#164E64" stroke={o} strokeWidth={5} />
      <Path d="M0 148 Q53 132 104 148 T211 147 T320 148" fill="none" stroke={CARTOON.waterLight} strokeWidth={8} strokeLinecap="round" />
      <Path d="M0 171 Q53 155 104 171 T211 170 T320 171" fill="none" stroke={CARTOON.water} strokeWidth={8} strokeLinecap="round" />
      <Path d="M127 119 Q160 143 193 119" fill="none" stroke={o} strokeWidth={5} />
    </G>;
  }
  if (page === 3) {
    return <G><CartoonSky />
      <Path d="M0 148 L40 131 L85 145 L126 126 L178 144 L226 127 L320 147 V190 H0Z" fill={CARTOON.soil} stroke={o} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M0 169 Q80 151 160 169 T320 168 V190 H0Z" fill={CARTOON.gold} stroke={o} strokeWidth={4} />
      <Circle cx={160} cy={77} r={31} fill={CARTOON.gold} stroke={o} strokeWidth={5} />
      <Path d="M160 31 V14 M121 48 L109 36 M199 48 L211 36 M112 77 H94 M208 77 H226" stroke={o} strokeWidth={5} strokeLinecap="round" />
      <Path d="M28 145 L45 133 M275 142 L291 130" stroke={CARTOON.darkGreen} strokeWidth={6} strokeLinecap="round" />
    </G>;
  }
  if (page === 4) {
    return <G><CartoonSky />
      <Path d="M0 190 V84 L61 29 L126 103 L160 129 L194 103 L259 29 L320 84 V190Z" fill={CARTOON.rock} stroke={o} strokeWidth={6} strokeLinejoin="round" />
      <Path d="M0 190 V117 L61 65 L126 139 L160 158 L194 139 L259 65 L320 117 V190Z" fill={CARTOON.rockLight} stroke={o} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M129 190 Q142 157 160 153 Q178 157 191 190Z" fill={CARTOON.green} stroke={o} strokeWidth={5} />
      <Path d="M145 174 Q160 164 175 174" fill="none" stroke={CARTOON.water} strokeWidth={8} strokeLinecap="round" />
    </G>;
  }
  return <G><CartoonSky />
    <Path d="M0 190 V95 L57 39 L112 96 L160 121 L208 96 L263 39 L320 95 V190Z" fill={CARTOON.rock} stroke={o} strokeWidth={6} strokeLinejoin="round" />
    <Rect x={68} y={85} width={184} height={88} rx={5} fill="#69777D" stroke={o} strokeWidth={6} />
    {[0,1,2,3,4,5].map((n) => <G key={n}>
      <Rect x={78+n*29} y={93} width={24} height={35} rx={3} fill={n%2===0?"#AAB5B8":"#89979C"} stroke={o} strokeWidth={3} />
      <Rect x={78+n*29} y={134} width={24} height={31} rx={3} fill={n%2===0?"#89979C":"#AAB5B8"} stroke={o} strokeWidth={3} />
    </G>)}
    <Path d="M76 84 Q89 65 102 83 Q115 48 130 81 Q146 37 161 80 Q178 46 192 81 Q211 55 225 83 Q239 64 251 85Z" fill={CARTOON.flame} stroke={o} strokeWidth={4} strokeLinejoin="round" />
    <Path d="M111 79 Q122 62 132 78 Q145 51 155 79 Q168 58 179 79 Q193 61 204 80Z" fill={CARTOON.gold} stroke={o} strokeWidth={3} strokeLinejoin="round" />
    <Path d="M118 72 Q137 88 155 72 Q174 89 195 72" fill="none" stroke={CARTOON.copper} strokeWidth={8} strokeLinecap="round" />
  </G>;
}

function SulaymanArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1 || page === 4) {
    return <G><Hills fill={c.card} accent={c.accent} />{Array.from({length: page === 1 ? 9 : 6}, (_,n)=><Bird key={n} x={34+(n%5)*62} y={39+Math.floor(n/5)*35+(n%2)*8} color={n%2?c.gold:c.text} scale={0.75} />)}<Path d="M0 147 Q55 122 111 147 T222 145 T320 145" stroke={c.gold} strokeWidth={3} fill="none" opacity={0.6} /></G>;
  }
  if (page === 2) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M0 174 Q72 118 160 145 T320 160" fill={c.background} stroke={c.gold} strokeWidth={3} /><Path d="M0 157 Q80 98 160 126 T320 143" stroke={c.accent} strokeWidth={9} fill="none" opacity={0.45} /><Path d="M40 125 Q50 91 58 77 M40 125 Q24 103 18 93 M278 128 Q292 93 301 82" stroke={c.accent} strokeWidth={5} fill="none" /><Circle cx={64} cy={80} r={5} fill={c.gold} /><Circle cx={286} cy={85} r={4} fill={c.gold} /></G>;
  }
  if (page === 3) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M0 174 Q72 118 160 145 T320 160" fill={c.background} stroke={c.gold} strokeWidth={3} /><Path d="M0 157 Q80 98 160 126 T320 143" stroke={c.accent} strokeWidth={9} fill="none" opacity={0.45} /><G transform="translate(160 128)"><Circle cx={-9} cy={0} r={6} fill={c.gold} /><Circle cx={2} cy={0} r={5} fill={c.gold} /><Circle cx={12} cy={0} r={4} fill={c.gold} /><Path d="M-12 -4 L-20 -13 M-7 -5 L-5 -15 M9 -4 L16 -12" stroke={c.gold} strokeWidth={2} fill="none" /><Path d="M-4 5 L-10 13 M6 5 L12 13" stroke={c.gold} strokeWidth={2} fill="none" /></G><Path d="M40 125 Q50 91 58 77 M40 125 Q24 103 18 93 M278 128 Q292 93 301 82" stroke={c.accent} strokeWidth={5} fill="none" /></G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Circle cx={160} cy={75} r={32} fill={c.gold} opacity={0.22} /><Circle cx={160} cy={75} r={7} fill={c.gold} /><Path d="M112 131 Q160 101 208 131" stroke={c.gold} strokeWidth={3} fill="none" /><Path d="M85 155 Q160 130 235 155" stroke={c.accent} strokeWidth={4} fill="none" /><Stars color={c.gold} /></G>;
}

export function StoryScene({ scene }: { scene: StorySceneId }) {
  const { colors } = useSulyTheme();
  const [family, pageValue] = scene.split("-");
  const page = Number(pageValue);
  const c: SceneColors = colors;

  let artwork: ReactNode;
  switch (family) {
    case "yusuf": artwork = <YusufArt page={page} c={c} />; break;
    case "cave": artwork = <CaveArt page={page} c={c} />; break;
    case "musa": artwork = <MusaArt page={page} c={c} />; break;
    case "maryam": artwork = <MaryamArt page={page} c={c} />; break;
    case "nooh": artwork = <NoahArt page={page} c={c} />; break;
    case "yunus": artwork = <YunusArt page={page} c={c} />; break;
    case "ibrahim": artwork = <IbrahimArt page={page} c={c} />; break;
    case "sulayman": artwork = <SulaymanArt page={page} c={c} />; break;
    case "luqman": artwork = <LuqmanArt page={page} c={c} />; break;
    case "dhulqarnayn": artwork = <DhulqarnaynArt page={page} c={c} />; break;
    default: artwork = <Hills fill={c.card} accent={c.accent} />;
  }

  return (
    <Svg width="100%" height={190} viewBox="0 0 320 190" preserveAspectRatio="xMidYMid meet">
      <Rect x={0} y={0} width={320} height={190} rx={20} fill={colors.surface} />
      {artwork}
    </Svg>
  );
}
