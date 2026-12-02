import { useMemo } from "react";
import Svg, { Rect } from "react-native-svg";
import { qrMatrix } from "@/lib/growth/qr";

export function QrCode({ value, size = 220 }: { value: string; size?: number }) {
  const matrix = useMemo(() => qrMatrix(value), [value]);
  const n = matrix.length;
  const quiet = 3;
  const total = n + quiet * 2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${total} ${total}`}>
      <Rect x={0} y={0} width={total} height={total} fill="#FFFFFF" />
      {matrix.flatMap((row, r) => row.map((on, c) => (on ? <Rect key={`${r}-${c}`} x={c + quiet} y={r + quiet} width={1.02} height={1.02} fill="#0F3D33" /> : null)))}
    </Svg>
  );
}
