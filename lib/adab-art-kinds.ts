// أنواع الرسمات المتاحة لموضوعات قسم الآداب (الرسم نفسه في components/adab-art.tsx).
export const ADAB_ART_KINDS = [
  "eating", "drinking", "sleep", "salam", "home-door",
  "majlis", "mosque", "travel", "sick", "neighbors", "dress",
] as const;
export type AdabArtKind = (typeof ADAB_ART_KINDS)[number];
