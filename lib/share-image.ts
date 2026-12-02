// نسخة الويب: نرسم البطاقة على canvas مباشرة (يتولى المتصفح تشكيل الحروف العربية)،
// ثم نشاركها كملف عبر نافذة المشاركة إن توفرت، وإلا نحفظها صورة PNG.
import { CARD_H, CARD_LAYOUT as L, CARD_W, cardFontSize, getShareCardTheme, lineFontSize, SHARE_CARD_DOMAIN, SHARE_CARD_FOOTER, starPolygons, wrapWords, type ShareCardData } from "./share-card";

export type ShareResult = "shared" | "saved" | "cancelled" | "failed";

function poly(ctx: CanvasRenderingContext2D, points: [number, number][]) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.fillStyle = color;
  for (const p of starPolygons(cx, cy, r)) {
    poly(ctx, p);
    ctx.fill();
  }
}

export function drawShareCard(canvas: HTMLCanvasElement, card: ShareCardData, themeId: string) {
  const theme = getShareCardTheme(themeId);
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  ctx.fillStyle = theme.panel;
  ctx.fillRect(L.inner, L.inner, CARD_W - 2 * L.inner, CARD_H - 2 * L.inner);
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 4;
  ctx.strokeRect(L.outer, L.outer, CARD_W - 2 * L.outer, CARD_H - 2 * L.outer);
  ctx.lineWidth = 2;
  ctx.strokeRect(L.inner, L.inner, CARD_W - 2 * L.inner, CARD_H - 2 * L.inner);
  for (const [x, y] of [[L.inner, L.inner], [CARD_W - L.inner, L.inner], [L.inner, CARD_H - L.inner], [CARD_W - L.inner, CARD_H - L.inner]]) {
    star(ctx, x, y, L.cornerStarR, theme.gold);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  const mid = CARD_W / 2;
  const divider = (y: number) => {
    ctx.strokeStyle = theme.gold;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(mid - 330, y);
    ctx.lineTo(mid - 40, y);
    ctx.moveTo(mid + 40, y);
    ctx.lineTo(mid + 330, y);
    ctx.stroke();
    star(ctx, mid, y, 18, theme.gold);
  };
  ctx.fillStyle = theme.gold;
  ctx.font = `bold ${lineFontSize(44, card.heading)}px Amiri, serif`;
  ctx.fillText(card.heading, mid, L.headingY);
  divider(L.dividerY);

  const body = card.kind === "ayah" ? `﴿ ${card.text.trim()} ﴾` : card.text.trim();
  const size = cardFontSize(body.length);
  const lineHeight = Math.round(size * 1.8);
  ctx.font = `${size}px Amiri, serif`;
  const lines = wrapWords(body, CARD_W - 2 * L.textSide, (s) => ctx.measureText(s).width);
  const blockH = lines.length * lineHeight;
  const top = L.textTop + (L.textBottom - L.textTop - blockH) / 2;
  ctx.fillStyle = theme.text;
  lines.forEach((line, i) => ctx.fillText(line, mid, top + lineHeight * (i + 0.5)));

  ctx.fillStyle = theme.gold;
  ctx.font = `bold ${lineFontSize(44, card.reference)}px Amiri, serif`;
  ctx.fillText(card.reference, mid, L.refY);
  if (card.subline) {
    ctx.fillStyle = theme.muted;
    ctx.font = `${lineFontSize(36, card.subline)}px Amiri, serif`;
    ctx.fillText(card.subline, mid, L.sublineY);
  }
  divider(L.footerLineY);
  ctx.fillStyle = theme.muted;
  ctx.font = "38px Amiri, serif";
  ctx.fillText(SHARE_CARD_FOOTER, mid, L.footerY);
  ctx.fillStyle = theme.gold;
  ctx.font = "bold 32px sans-serif";
  ctx.fillText(SHARE_CARD_DOMAIN, mid, L.domainY);
}

export async function shareCardImage(card: ShareCardData, themeId: string, _viewRef?: unknown): Promise<ShareResult> {
  try {
    if (typeof document === "undefined") return "failed";
    try { await document.fonts?.load("40px Amiri"); } catch { /* الخط الاحتياطي يكفي */ }
    const canvas = document.createElement("canvas");
    drawShareCard(canvas, card, themeId);
    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return "failed";
    const file = new File([blob], "rafeeq-card.png", { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (data: { files: File[] }) => boolean };
    if (nav.share && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({ files: [file] });
        return "shared";
      } catch (error) {
        if ((error as { name?: string })?.name === "AbortError") return "cancelled";
      }
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rafeeq-card.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return "saved";
  } catch {
    return "failed";
  }
}
