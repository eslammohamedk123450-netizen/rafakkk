import type { FamilySection } from "./family-data";
import { HALAL_TOPICS } from "./halal-data";

const byId = (ids: string[]) => ids.map((id) => HALAL_TOPICS.find((topic) => topic.id === id)!);

export const HALAL_SECTIONS: FamilySection[] = [
  { id: "halal-dhabaih", title: "الذبائح واللحوم", description: "شروط الذكاة والتسمية عند الذبح، وما يؤكل وما لا يؤكل من الحيوان، والحيوانات البحرية.", topics: byId(["dhakah-tasmiya", "ma-yukal", "bahriyyat", "lahm-mustawrad"]) },
  { id: "halal-atima", title: "الأطعمة والمشروبات", description: "الأطعمة المصنعة والمضافات والجيلاتين، والخمر والمخدرات، والتدخين، وأسئلة المطاعم اليومية.", topics: byId(["masnuat-jelatin", "khamr-mukhaddarat", "tadkhin"]) },
  { id: "halal-libas", title: "اللباس والزينة", description: "أحكام اللباس والزينة والتشبه، والذهب والحرير للرجال.", topics: byId(["libas-zina", "dhahab-harir"]) },
];
