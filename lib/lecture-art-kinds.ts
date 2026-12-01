// أنواع الرسمات المتاحة لفصول الدروس التاريخية (الرسم نفسه في components/lecture-art.tsx).
export const LECTURE_ART_KINDS = [
  "citadel", "city", "mosque", "book", "scroll", "swords", "ship", "coins",
  "crown", "scales", "map", "cannon", "bridge", "wheat", "lamp", "pen",
] as const;
export type LectureArtKind = (typeof LECTURE_ART_KINDS)[number];
