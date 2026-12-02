import { SALAH_SCENES } from "@/lib/salah-art-scenes";
import { SceneSvg } from "@/components/tahara-art";

// رسوم هيئات الصلاة (قيام وركوع وسجود وجلوس وتشهد وتسليم): صور رمزية بلا وجوه ولا ملامح.
export function SalahArt({ kind, stroke, accent, width = 220 }: { kind: string; stroke: string; accent: string; width?: number }) {
  void stroke;
  void accent;
  const scene = SALAH_SCENES[kind] ?? SALAH_SCENES.qiyam;
  return <SceneSvg scene={scene} width={width} label="رسم توضيحي لهيئة من هيئات الصلاة" />;
}
