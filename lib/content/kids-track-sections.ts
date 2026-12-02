import type { FamilySection } from "./family-data";
import { KIDS_TRACK_DUAS } from "./kids-track-duas";
import { KIDS_TRACK_MANNERS } from "./kids-track-manners";

export const KIDS_TRACK_DUA_SECTIONS: FamilySection[] = [
  { id: "kids-track-duas", title: "أدعية الطفل", description: "أدعية قصيرة للبيت والمسجد والطعام والنوم والأحوال، مع موضع كل دعاء، من مصدر مسمى.", topics: KIDS_TRACK_DUAS },
];

export const KIDS_TRACK_MANNERS_SECTIONS: FamilySection[] = [
  { id: "kids-track-manners", title: "آداب الطفل", description: "أخلاق وآداب طعام وشراب وسلام وبرّ بالوالدين من كلام النبي صلى الله عليه وسلم كما هو، في فصول قصيرة.", topics: KIDS_TRACK_MANNERS },
];
