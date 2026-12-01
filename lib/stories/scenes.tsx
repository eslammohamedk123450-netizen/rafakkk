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


function LuqmanArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M160 158 Q148 117 160 72" stroke={c.gold} strokeWidth={9} fill="none" strokeLinecap="round" /><Path d="M160 100 Q112 70 91 91 Q111 118 160 111 M160 91 Q194 48 229 67 Q218 96 160 103" fill={c.accent} stroke={c.gold} strokeWidth={2} /><Path d="M160 73 L147 54 M160 73 L177 48" stroke={c.gold} strokeWidth={3} /><Circle cx={252} cy={42} r={19} fill={c.gold} opacity={0.85} /><Path d="M238 42 H266 M252 28 V56" stroke={c.surface} strokeWidth={2} /></G>;
  }
  if (page === 2) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M95 160 Q89 112 111 76 Q128 111 124 160 M225 160 Q231 112 209 76 Q192 111 196 160" stroke={c.gold} strokeWidth={9} fill="none" strokeLinecap="round" /><Path d="M105 145 Q145 122 160 153 Q177 120 215 145 M105 158 Q146 137 160 165 Q177 137 215 158" stroke={c.accent} strokeWidth={5} fill="none" /><Circle cx={160} cy={42} r={20} fill={c.gold} opacity={0.85} /><Path d="M160 14 V5 M132 42 H122 M188 42 H198" stroke={c.gold} strokeWidth={3} /></G>;
  }
  if (page === 3) {
    return <G><Path d="M0 160 Q80 137 160 158 T320 154 V190 H0Z" fill={c.card} /><Polygon points="77,166 93,93 131,63 169,77 197,146 239,171" fill={c.border} stroke={c.muted} strokeWidth={3} /><Path d="M125 87 L148 69 L171 87 L160 111 L136 111Z" fill={c.background} stroke={c.gold} strokeWidth={2} /><Circle cx={149} cy={91} r={2.8} fill={c.gold} /><Path d="M34 34 Q160 8 286 34 M35 54 Q160 27 285 54" stroke={c.accent} strokeWidth={2} fill="none" opacity={0.6} /><Circle cx={160} cy={20} r={7} fill={c.gold} opacity={0.6} /></G>;
  }
  if (page === 4) {
    return <G><Hills fill={c.card} accent={c.accent} /><Path d="M90 155 V95 Q90 59 160 59 Q230 59 230 95 V155" fill={c.surface} stroke={c.gold} strokeWidth={5} /><Path d="M78 96 Q160 15 242 96" stroke={c.accent} strokeWidth={8} fill="none" /><Rect x={146} y={111} width={28} height={47} rx={5} fill={c.gold} /><Path d="M160 111 Q143 95 160 79 Q177 95 160 111Z" fill={c.gold} opacity={0.7} /><Circle cx={160} cy={130} r={6} fill={c.background} opacity={0.65} /></G>;
  }
  return <G><Hills fill={c.card} accent={c.accent} /><Path d="M25 151 Q70 132 112 151 T200 151 T295 151" stroke={c.gold} strokeWidth={4} fill="none" /><Path d="M34 169 Q78 153 118 169 T202 169 T288 169" stroke={c.accent} strokeWidth={3} fill="none" /><Path d="M42 119 Q92 92 132 119 T220 119 T280 119" stroke={c.muted} strokeWidth={2} fill="none" /><Path d="M52 101 L65 87 L78 101 M242 101 L255 87 L268 101" stroke={c.gold} strokeWidth={2} fill="none" /><Path d="M140 50 Q150 44 160 50 T180 50 M132 62 Q146 56 160 62 T188 62" stroke={c.accent} strokeWidth={2} fill="none" /></G>;
}

function DhulqarnaynArt({ page, c }: { page: number; c: SceneColors }) {
  if (page === 1) {
    return <G><Path d="M0 145 Q75 128 160 143 T320 140 V190 H0Z" fill={c.card} /><Path d="M0 158 L75 130 L125 144 L195 106 L250 127 L320 108 V190 H0Z" fill={c.surface} opacity={0.35} /><Path d="M28 158 L160 105 L292 158" stroke={c.gold} strokeWidth={5} fill="none" /><Path d="M160 105 L160 77" stroke={c.gold} strokeWidth={3} /><Circle cx={160} cy={59} r={22} fill={c.gold} opacity={0.9} /><Path d="M160 27 V17 M129 59 H119 M191 59 H201" stroke={c.gold} strokeWidth={3} /></G>;
  }
  if (page === 2) {
    return <G><Path d="M0 151 Q70 130 145 148 T320 145 V190 H0Z" fill={c.card} /><Path d="M0 157 Q65 133 125 155 Q160 166 197 153 T320 153 V190 H0Z" fill={c.muted} opacity={0.75} /><Path d="M0 168 Q80 148 160 168 T320 165" stroke={c.gold} strokeWidth={3} fill="none" /><Circle cx={160} cy={96} r={31} fill={c.gold} opacity={0.9} /><Path d="M131 105 Q160 126 189 105" stroke={c.gold} strokeWidth={3} fill="none" /><Path d="M135 130 Q160 119 185 130" stroke={c.surface} strokeWidth={3} fill="none" /></G>;
  }
  if (page === 3) {
    return <G><Path d="M0 157 L45 142 L90 154 L140 133 L190 151 L245 137 L320 156 V190 H0Z" fill={c.card} /><Circle cx={160} cy={54} r={29} fill={c.gold} opacity={0.9} /><Path d="M160 14 V5 M121 54 H109 M199 54 H211 M133 27 L124 18 M187 27 L196 18" stroke={c.gold} strokeWidth={3} /><Path d="M32 171 H288 M55 158 L43 144 M265 158 L277 144" stroke={c.accent} strokeWidth={3} fill="none" /></G>;
  }
  if (page === 4) {
    return <G><Path d="M0 190 L0 76 L65 30 L125 95 L160 116 L195 95 L255 30 L320 76 V190Z" fill={c.card} /><Path d="M0 190 L0 120 L65 70 L125 128 L160 146 L195 128 L255 70 L320 120 V190Z" fill={c.surface} opacity={0.5} /><Path d="M130 190 Q145 150 160 146 Q175 150 190 190" fill={c.background} /><Path d="M0 180 Q80 166 130 181 M190 181 Q245 166 320 180" stroke={c.accent} strokeWidth={4} fill="none" /></G>;
  }
  return <G><Path d="M0 190 L0 66 L62 28 L120 93 L160 113 L200 93 L258 28 L320 66 V190Z" fill={c.card} /><Path d="M75 80 H245 V166 H75Z" fill={c.border} stroke={c.gold} strokeWidth={4} /><Path d="M75 101 H245 M75 124 H245 M75 147 H245" stroke={c.muted} strokeWidth={5} /><Path d="M90 80 V166 M116 80 V166 M142 80 V166 M168 80 V166 M194 80 V166 M220 80 V166" stroke={c.text} strokeWidth={4} /><Path d="M95 78 Q105 55 118 73 Q130 40 145 71 Q159 35 174 71 Q189 45 201 74 Q217 52 228 80Z" fill={c.gold} opacity={0.85} /><Path d="M118 68 Q128 43 139 67 M160 65 Q170 38 181 67" stroke={c.accent} strokeWidth={5} fill="none" /><Path d="M132 55 Q144 42 154 55 M168 53 Q180 39 190 54" stroke={c.gold} strokeWidth={4} fill="none" /></G>;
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
