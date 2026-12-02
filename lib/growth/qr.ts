import QRCode from "qrcode";

/** مصفوفة رمز QR (true = مربع غامق) تُرسم بـ react-native-svg. تُولَّد على الجهاز بلا إنترنت. */
export function qrMatrix(text: string): boolean[][] {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const data = qr.modules.data as ArrayLike<number>;
  return Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => !!data[r * size + c]));
}
