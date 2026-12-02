// أنواع الرسمات المتاحة لموضوعات قسم الصغار (الرسم نفسه في components/kids-art.tsx).
export const KIDS_ART_KINDS = [
  "prayer", "parents", "honesty", "manners",
  "wudu", "adhkar", "friends", "clean", "animals", "thanks", "teacher", "exam",
] as const;
export type KidsArtKind = (typeof KIDS_ART_KINDS)[number];
