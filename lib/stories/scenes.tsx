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
  "luqman-01", "luqman-02",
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


function LuqmanOliveTreeArt() {
  const outline = "#3B2A1E";
  const foliage = [
    "M47 74 C38 65 44 49 59 46 C65 32 83 29 94 39 C108 34 123 44 121 58 C132 68 124 84 110 87 C97 98 80 91 69 94 C56 91 48 85 47 74Z",
    "M91 58 C83 45 92 29 108 27 C118 16 137 21 143 34 C158 31 170 42 166 56 C174 68 164 82 149 83 C137 94 121 84 110 88 C97 82 90 71 91 58Z",
    "M132 70 C123 58 132 42 149 39 C159 27 178 32 184 45 C199 42 211 54 207 68 C215 80 204 94 189 96 C176 105 161 96 150 99 C137 92 130 82 132 70Z",
    "M178 64 C170 52 179 37 194 35 C204 23 222 28 228 40 C243 37 255 49 251 63 C260 75 249 89 235 91 C223 101 207 92 197 95 C184 88 176 77 178 64Z",
    "M65 92 C60 82 68 70 81 69 C89 59 105 62 109 73 C122 72 132 82 128 94 C133 104 123 115 110 115 C99 123 86 115 78 117 C68 111 63 102 65 92Z",
    "M119 96 C112 84 121 72 135 70 C145 60 161 64 166 76 C180 74 190 85 186 98 C192 109 181 120 168 120 C157 129 143 121 134 123 C122 116 116 107 119 96Z",
    "M170 99 C164 88 173 76 187 75 C197 64 213 69 218 81 C232 79 242 90 238 103 C244 114 233 125 220 125 C209 134 195 126 186 128 C174 121 168 111 170 99Z",
  ] as const;
  const leaves = [
    [47,67,-30,"#6E9E4F"],[55,55,10,"#A4BA9A"],[59,82,45,"#6E9E4F"],[69,69,-60,"#A4BA9A"],
    [76,91,20,"#4B7A3A"],[84,57,-5,"#6E9E4F"],[91,76,40,"#A4BA9A"],[91,44,-45,"#A4BA9A"],
    [102,61,15,"#6E9E4F"],[111,32,-35,"#A4BA9A"],[121,51,35,"#6E9E4F"],[126,75,-10,"#A4BA9A"],
    [135,43,-50,"#6E9E4F"],[134,28,-35,"#A4BA9A"],[145,48,20,"#6E9E4F"],[153,34,-50,"#A4BA9A"],
    [162,57,35,"#6E9E4F"],[169,28,-25,"#A4BA9A"],[176,48,10,"#6E9E4F"],[181,70,-40,"#A4BA9A"],
    [183,41,-45,"#A4BA9A"],[194,58,20,"#6E9E4F"],[205,36,-35,"#A4BA9A"],[213,62,45,"#6E9E4F"],
    [221,46,-15,"#A4BA9A"],[230,68,25,"#6E9E4F"],[235,51,-40,"#A4BA9A"],
    [93,94,25,"#A4BA9A"],[106,109,-15,"#6E9E4F"],[122,91,-45,"#A4BA9A"],[137,104,30,"#6E9E4F"],
    [149,86,-10,"#A4BA9A"],[165,102,45,"#6E9E4F"],[180,89,-25,"#A4BA9A"],[195,108,20,"#6E9E4F"],
    [208,87,-42,"#A4BA9A"],
  ] as const;
  const olives = [
    [75,76,-18,"#527A39"],[112,91,16,"#4B3150"],[147,55,-12,"#5D813B"],
    [192,65,18,"#39243D"],[224,87,-20,"#4F344C"],[180,110,14,"#527A39"],
  ] as const;

  return (
    <G>
      <Rect x={0} y={0} width={320} height={190} fill="#8FD3F4" stroke={outline} strokeWidth={3} />
      <Circle cx={278} cy={31} r={15} fill="#FFD43B" stroke={outline} strokeWidth={3} />
      <Path d="M22 43 C17 42 16 37 19 32 C21 27 26 25 32 26 C35 18 43 16 50 20 C56 17 63 21 64 27 C71 26 76 31 74 37 C73 41 69 43 63 43Z" fill="#EAF8FF" stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

      <Path d="M0 143 C42 126 88 132 127 143 C173 158 217 147 252 134 C282 124 303 128 320 135 L320 190 L0 190Z" fill="#8ACB75" stroke={outline} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 151 C49 137 96 140 132 151 C179 164 222 150 258 141 C286 134 306 137 320 143 L320 190 L0 190Z" fill="#4FB35E" stroke={outline} strokeWidth={3} strokeLinejoin="round" />

      <Path d="M143 154 C158 151 184 151 198 154 C183 157 157 157 143 154Z" fill="#2F8A4A" stroke={outline} strokeWidth={2} />

      <G transform="translate(16 10) scale(0.9)">
        {foliage.map((path,i) => (
          <Path key={"foliage-" + i} d={path} fill={i % 2 === 0 ? "#6E9E4F" : "#8FAE91"} stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        ))}

        <Path d="M137 166 C148 154 143 144 149 134 C154 125 164 119 163 108 C162 99 154 92 157 82 C160 72 169 65 166 55 C165 47 169 40 174 34 C185 44 186 57 179 69 C174 79 182 87 188 98 C195 111 190 122 180 133 C173 141 178 154 193 166Z" fill="#8A5A32" stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M158 116 C145 104 135 91 121 77 C109 65 97 61 82 64 C95 55 108 54 121 64 C136 75 147 94 164 103 C168 108 165 113 158 116Z" fill="#8A5A32" stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M166 116 C180 105 191 91 205 76 C218 63 233 60 249 66 C236 55 221 53 207 63 C192 74 181 91 165 102 C162 107 162 112 166 116Z" fill="#8A5A32" stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

        <Path d="M158 115 Q142 102 127 84" fill="none" stroke="#8A5A32" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M127 84 Q109 67 91 64" fill="none" stroke="#8A5A32" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M92 64 Q80 59 70 61" fill="none" stroke="#8A5A32" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M166 111 Q184 96 199 79" fill="none" stroke="#8A5A32" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M199 79 Q217 61 237 61" fill="none" stroke="#8A5A32" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />

        <Path d="M145 141 Q151 129 160 121 M151 104 Q144 117 147 127 M170 84 Q175 94 183 100 M177 117 Q183 127 178 138" fill="none" stroke="#63401F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M153 69 Q159 76 158 84 M160 101 Q166 107 163 114 M184 111 Q190 119 184 126" fill="none" stroke="#C58A56" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M154 134 C158 130 163 130 166 134 C164 141 157 145 153 140Z" fill="#4A2D1D" stroke={outline} strokeWidth={2} />
        <Ellipse cx={174} cy={116} rx={4} ry={6} fill="#4A2D1D" stroke={outline} strokeWidth={2} />
        <Path d="M155 136 Q159 132 163 135" fill="none" stroke="#C58A56" strokeWidth={2} strokeLinecap="round" />

        {leaves.map(([x,y,angle,fill],i) => (
          <G key={i} transform={"translate(" + (160 + (x - 160) * 1.12) + " " + y + ") rotate(" + angle + ")"}>
            <Path d="M0 0 C9 -4 24 -4 34 0 C24 4 9 4 0 0Z" fill={fill} stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M3 0 Q17 -1 31 0" fill="none" stroke={fill === "#A4BA9A" ? "#6E9E4F" : "#A4BA9A"} strokeWidth={2} strokeLinecap="round" />
          </G>
        ))}

        {olives.map(([x,y,angle,fill],i) => (
          <G key={"olive-" + i} transform={"translate(" + x + " " + y + ") rotate(" + angle + ")"}>
            <Ellipse cx={0} cy={0} rx={5.5} ry={8} fill={fill} stroke={outline} strokeWidth={2} />
            <Path d="M-1 -5 C1 -7 4 -6 4 -3" fill="none" stroke="#D0DCC2" strokeWidth={2} strokeLinecap="round" />
            <Path d="M0 -7 L1 -10" fill="none" stroke="#4B7A3A" strokeWidth={2} strokeLinecap="round" />
          </G>
        ))}
      </G>
    </G>
  );
}


function LuqmanParentsArt() {
  const outline = "#3B2A1E";
  const canopy = [
    "M35 69 C30 57 39 46 52 45 C59 33 77 30 88 39 C101 36 111 47 107 60 C116 72 107 85 94 87 C82 96 66 90 57 93 C43 88 35 80 35 69Z",
    "M65 56 C59 44 68 32 82 31 C91 22 107 25 112 36 C126 33 136 44 132 56 C141 67 131 79 119 81 C108 90 94 83 86 86 C73 79 66 68 65 56Z",
    "M105 61 C98 49 107 37 121 36 C131 26 147 29 153 40 C166 37 176 48 172 61 C180 72 170 85 157 87 C146 96 132 89 123 92 C111 85 104 74 105 61Z",
    "M120 78 C114 67 122 55 135 54 C144 45 159 48 164 59 C176 57 185 67 181 79 C189 89 178 101 166 102 C156 110 142 103 134 105 C123 98 118 88 120 78Z",
    "M68 91 C63 80 72 69 85 68 C94 59 109 62 114 73 C126 71 136 81 132 93 C139 103 129 114 117 115 C107 123 93 116 85 118 C73 111 67 102 68 91Z",
  ] as const;
  const leaves = [
    [43, 64, -34, "#A4BA9A"], [51, 81, 24, "#6E9E4F"], [57, 54, -12, "#6E9E4F"],
    [65, 72, 42, "#A4BA9A"], [72, 47, -42, "#A4BA9A"], [76, 92, 18, "#6E9E4F"],
    [82, 62, 8, "#6E9E4F"], [89, 39, -30, "#A4BA9A"], [94, 79, 35, "#A4BA9A"],
    [99, 55, -18, "#6E9E4F"], [106, 94, 16, "#A4BA9A"], [112, 42, -42, "#6E9E4F"],
    [119, 68, 22, "#A4BA9A"], [126, 49, -24, "#6E9E4F"], [130, 87, 34, "#6E9E4F"],
    [137, 35, -35, "#A4BA9A"], [143, 65, 8, "#6E9E4F"], [149, 94, 28, "#A4BA9A"],
    [154, 48, -40, "#A4BA9A"], [160, 76, 18, "#6E9E4F"], [166, 62, -18, "#A4BA9A"],
    [89, 104, 12, "#6E9E4F"], [105, 109, -24, "#A4BA9A"], [122, 103, 24, "#6E9E4F"],
  ] as const;
  const olives = [
    [72, 79, -14, "#527A39"],
    [111, 55, 12, "#527A39"],
    [145, 81, -18, "#527A39"],
    [164, 96, 16, "#4B3150"],
  ] as const;
  const seedlingLeaves = [
    [226, 119, -34, "#6E9E4F"], [231, 109, -18, "#A4BA9A"],
    [238, 104, 6, "#6E9E4F"], [245, 108, 28, "#A4BA9A"],
    [251, 117, 42, "#6E9E4F"], [239, 119, -52, "#A4BA9A"],
    [225, 127, -18, "#A4BA9A"], [248, 128, 25, "#6E9E4F"],
  ] as const;
  const raindrops = [
    [222, 63], [234, 72], [247, 62], [259, 80], [244, 91],
  ] as const;

  return (
    <G>
      <Rect x={0} y={0} width={320} height={190} fill="#8FD3F4" stroke={outline} strokeWidth={3} />
      <Path d="M0 143 C42 126 88 132 127 143 C173 158 217 147 252 134 C282 124 303 128 320 135 L320 190 L0 190Z" fill="#8ACB75" stroke={outline} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 151 C49 137 96 140 132 151 C179 164 222 150 258 141 C286 134 306 137 320 143 L320 190 L0 190Z" fill="#4FB35E" stroke={outline} strokeWidth={3} strokeLinejoin="round" />

      <Circle cx={30} cy={30} r={14} fill="#FFD43B" stroke={outline} strokeWidth={3} />
      <G transform="translate(192 0)">
        <Path d="M22 43 C17 42 16 37 19 32 C21 27 26 25 32 26 C35 18 43 16 50 20 C56 17 63 21 64 27 C71 26 76 31 74 37 C73 41 69 43 63 43Z" fill="#EAF8FF" stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </G>

      <Ellipse cx={99} cy={161} rx={57} ry={7} fill="#2F8A4A" stroke={outline} strokeWidth={2} />
      <Ellipse cx={239} cy={162} rx={22} ry={5} fill="#2F8A4A" stroke={outline} strokeWidth={2} />

      <G>
        <Path d="M94 124 C81 111 69 96 58 81 C53 75 49 68 47 61" fill="none" stroke={outline} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M94 124 C81 111 69 96 58 81 C53 75 49 68 47 61" fill="none" stroke="#8A5A32" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M96 119 C113 108 126 96 140 88 C155 79 173 75 190 79" fill="none" stroke={outline} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M96 119 C113 108 126 96 140 88 C155 79 173 75 190 79" fill="none" stroke="#8A5A32" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        {canopy.map((path, index) => (
          <Path key={"parents-canopy-" + index} d={path} fill={index % 2 === 0 ? "#6E9E4F" : "#8FAE91"} stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        <Path d="M78 163 C82 149 88 138 88 123 C87 111 83 101 87 91 C90 83 96 78 99 70 C105 82 105 95 101 108 C99 121 101 136 107 150 C110 156 115 160 119 163Z" fill="#8A5A32" stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M87 143 Q92 133 91 123 M91 111 Q94 101 92 94 M101 133 Q98 123 101 116" fill="none" stroke="#63401F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M84 154 Q88 149 91 146 M105 157 Q102 151 102 146" fill="none" stroke="#C58A56" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Ellipse cx={96} cy={140} rx={4} ry={5} fill="#4A2D1D" stroke={outline} strokeWidth={2} />
        {leaves.map(([x, y, angle, fill], index) => (
          <G key={"parents-leaf-" + index} transform={"translate(" + x + " " + y + ") rotate(" + angle + ")"}>
            <Path d="M0 0 C5 -3 13 -3 19 0 C13 3 5 3 0 0Z" fill={fill} stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M2 0 Q9 -1 16 0" fill="none" stroke={fill === "#A4BA9A" ? "#6E9E4F" : "#A4BA9A"} strokeWidth={2} strokeLinecap="round" />
          </G>
        ))}
        {olives.map(([x, y, angle, fill], index) => (
          <G key={"parents-olive-" + index} transform={"translate(" + x + " " + y + ") rotate(" + angle + ")"}>
            <Ellipse cx={0} cy={0} rx={4.5} ry={7} fill={fill} stroke={outline} strokeWidth={2} />
            <Path d="M0 -6 L1 -9" fill="none" stroke="#4B7A3A" strokeWidth={2} strokeLinecap="round" />
          </G>
        ))}
      </G>

      <G>
        <Path d="M215 159 C221 152 231 150 240 151 C250 151 257 155 262 160 C249 163 226 164 215 159Z" fill="#7A5230" stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M238 159 C235 148 241 137 238 120" fill="none" stroke={outline} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M238 159 C235 148 241 137 238 120" fill="none" stroke="#8A5A32" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {seedlingLeaves.map(([x, y, angle, fill], index) => (
          <G key={"seedling-leaf-" + index} transform={"translate(" + x + " " + y + ") rotate(" + angle + ")"}>
            <Path d="M0 0 C4 -4 11 -5 17 -2 C12 3 5 4 0 0Z" fill={fill} stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M2 0 Q8 -2 14 -2" fill="none" stroke={fill === "#A4BA9A" ? "#6E9E4F" : "#A4BA9A"} strokeWidth={1.5} strokeLinecap="round" />
          </G>
        ))}
        <Ellipse cx={244} cy={109} rx={3.5} ry={5.5} fill="#527A39" stroke={outline} strokeWidth={2} />
        <Path d="M260 162 C265 157 276 157 281 162 C276 166 265 166 260 162Z" fill="#5BB6E8" stroke={outline} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </G>

      {raindrops.map(([x, y], index) => (
        <Path
          key={"parents-rain-" + index}
          d={"M" + x + " " + (y - 5) + " C" + (x - 1.5) + " " + (y - 1) + " " + (x - 4) + " " + (y + 1) + " " + x + " " + (y + 4) + " C" + (x + 4) + " " + (y + 1) + " " + (x + 1.5) + " " + (y - 1) + " " + x + " " + (y - 5) + "Z"}
          fill="#5BB6E8"
          stroke={outline}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </G>
  );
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
    case "luqman": artwork = page === 2 ? <LuqmanParentsArt /> : <LuqmanOliveTreeArt />; break;
    default: artwork = <Hills fill={c.card} accent={c.accent} />;
  }

  return (
    <Svg width="100%" height={190} viewBox="0 0 320 190" preserveAspectRatio="xMidYMid meet">
      <Rect x={0} y={0} width={320} height={190} rx={20} fill={colors.surface} />
      {artwork}
    </Svg>
  );
}
