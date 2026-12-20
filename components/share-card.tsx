import { fs } from "@/lib/typography";
import { forwardRef } from "react";
import { Text, View } from "react-native";
import Svg, { Line, Polygon, Rect } from "react-native-svg";
import {
  CARD_H,
  CARD_LAYOUT as L,
  CARD_W,
  cardFontSize,
  getShareCardTheme,
  lineFontSize,
  pointsAttr,
  SHARE_CARD_DOMAIN,
  SHARE_CARD_FOOTER,
  starPolygons,
  type ShareCardData,
} from "@/lib/share-card";

// عرض البطاقة. كل القياسات بوحدات ١٠٨٠×١٣٥٠ ثم تُضرب في k ليتسع العرض المطلوب،
// فيخرج الالتقاط (view-shot) بالمقاس الكامل بالنسب نفسها التي ترسمها نسخة الويب.
export const ShareCardView = forwardRef<View, { card: ShareCardData; themeId: string; width: number }>(function ShareCardView({ card, themeId, width }, ref) {
  const theme = getShareCardTheme(themeId);
  const k = width / CARD_W;
  const height = CARD_H * k;
  const body = card.kind === "ayah" ? `﴿ ${card.text.trim()} ﴾` : card.text.trim();
  const size = cardFontSize(body.length);
  const mid = CARD_W / 2;
  const corners: [number, number][] = [[L.inner, L.inner], [CARD_W - L.inner, L.inner], [L.inner, CARD_H - L.inner], [CARD_W - L.inner, CARD_H - L.inner]];
  const dividers = [L.dividerY, L.footerLineY];
  const font = { fontFamily: "Amiri", textAlign: "center" as const, writingDirection: "rtl" as const };
  return (
    <View ref={ref} collapsable={false} style={{ width, height, backgroundColor: theme.bg, overflow: "hidden" }}>
      <Svg width={width} height={height} viewBox={`0 0 ${CARD_W} ${CARD_H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Rect x={L.inner} y={L.inner} width={CARD_W - 2 * L.inner} height={CARD_H - 2 * L.inner} fill={theme.panel} stroke={theme.gold} strokeWidth={2} />
        <Rect x={L.outer} y={L.outer} width={CARD_W - 2 * L.outer} height={CARD_H - 2 * L.outer} fill="none" stroke={theme.gold} strokeWidth={4} />
        {corners.flatMap(([x, y], i) => starPolygons(x, y, L.cornerStarR).map((p, j) => <Polygon key={`c${i}${j}`} points={pointsAttr(p)} fill={theme.gold} />))}
        {dividers.flatMap((y, i) => [
          <Line key={`l${i}`} x1={mid - 330} y1={y} x2={mid - 40} y2={y} stroke={theme.gold} strokeWidth={2} />,
          <Line key={`r${i}`} x1={mid + 40} y1={y} x2={mid + 330} y2={y} stroke={theme.gold} strokeWidth={2} />,
          ...starPolygons(mid, y, 18).map((p, j) => <Polygon key={`s${i}${j}`} points={pointsAttr(p)} fill={theme.gold} />),
        ])}
      </Svg>
      <Text style={{ ...font, position: "absolute", left: 0, right: 0, top: (L.headingY - 36) * k, color: theme.gold, fontSize: lineFontSize(44, card.heading) * k, fontWeight: "700" }}>{card.heading}</Text>
      <View style={{ position: "absolute", left: L.textSide * k, right: L.textSide * k, top: L.textTop * k, height: (L.textBottom - L.textTop) * k, justifyContent: "center" }}>
        <Text style={{ ...font, color: theme.text, fontSize: size * k, lineHeight: size * 1.8 * k }}>{body}</Text>
      </View>
      <Text style={{ ...font, position: "absolute", left: 0, right: 0, top: (L.refY - 36) * k, color: theme.gold, fontSize: lineFontSize(44, card.reference) * k, fontWeight: "700" }}>{card.reference}</Text>
      {card.subline ? <Text style={{ ...font, position: "absolute", left: 0, right: 0, top: (L.sublineY - 30) * k, color: theme.muted, fontSize: lineFontSize(36, card.subline) * k }}>{card.subline}</Text> : null}
      <Text style={{ ...font, position: "absolute", left: 0, right: 0, top: (L.footerY - 32) * k, color: theme.muted, fontSize: fs(38) * k }}>{SHARE_CARD_FOOTER}</Text>
      <Text style={{ position: "absolute", left: 0, right: 0, top: (L.domainY - 28) * k, textAlign: "center", writingDirection: "ltr", color: theme.gold, fontSize: fs(32) * k, fontWeight: "700", letterSpacing: 1 * k }}>{SHARE_CARD_DOMAIN}</Text>
    </View>
  );
});
