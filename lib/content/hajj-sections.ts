import type { FamilySection } from "./family-data";
import { HAJJ_TOPICS } from "./hajj-data";
import { HAJJ_FIQH_TOPICS } from "./hajj-fiqh-data";

const byId = (ids: string[]) => ids.map((id) => HAJJ_TOPICS.find((topic) => topic.id === id)!);

export const HAJJ_SECTIONS: FamilySection[] = [
  { id: "hajj-shurut", title: "شروط الحج وزيارة المدينة", description: "معنى الاستطاعة وشروط وجوب الحج، واستحباب زيارة أهل البقيع بعد المناسك.", topics: byId(["istitaa", "ziyarat-madina"]) },
  { id: "hajj-fadl-adab", title: "فضل الحج وآدابه", description: "فضل الحج وحِكمه ومقاصده، والآداب التي يتحلى بها الحاج في المناسك.", topics: byId(["hikam-hajj", "adab-hajj"]) },
  { id: "hajj-days", title: "خطوات الحج يومًا بيوم", description: "أنواع الحج، ثم أعمال أيام التروية وعرفة ومزدلفة والنحر والتشريق مرتبة.", topics: byId(["types", "tarwiya", "arafa-day", "muzdalifa-steps", "nahr-day", "tashreeq"]) },
  { id: "hajj-umra", title: "العمرة", description: "حكم العمرة وسننها وأوقاتها وأركانها وتكرارها، وما يباح للمتمتع، وفضل مكة.", topics: byId(["umra-hukm", "umra-sunan", "umra-awqat", "umra-arkan", "mutamatti-bayn", "takrar-umra", "fadl-makka", "umra-baad-hajj", "tamattu-inqitaa", "taghyir-nusuk", "hadiri-haram"]) },
  { id: "hajj-ihram", title: "الإحرام والتلبية", description: "لباس الإحرام للرجل والمرأة، وصيغة التلبية، ومحظورات الإحرام.", topics: byId(["ihram-clothes", "ghusl-ihram", "miqat-madina", "mawaqit", "ihram-makka", "ihram-qabl-miqat", "miqat-niyaba", "talbiya", "mahzurat"]) },
  { id: "hajj-tawaf-sai", title: "الطواف والسعي", description: "كيفية الطواف وواجباته، والسعي بين الصفا والمروة، والزحام والاستراحة.", topics: byId(["tawaf", "rakataa-tawaf", "tawaf-adwar", "qudum-arafa", "tawaf-wajibat", "sai", "crowd", "anwaa-tawaf"]) },
  { id: "hajj-arafa-muz", title: "عرفة ومزدلفة", description: "وقت الوقوف بعرفة وحال النائم والمغمى عليه، وحكم المبيت بمزدلفة.", topics: byId(["wuquf", "mabit"]) },
  { id: "hajj-ramy-hady", title: "الرمي والهدي والتحلل", description: "التوكيل في الرمي ومن فاته الرمي، والهدي ووقته والأكل منه، والتحلل وطواف الوداع.", topics: byId(["tawkil", "ramy-sabaa", "missed-ramy", "hady-time", "hady-eat", "tahallul", "wada", "udhiya"]) },
  { id: "hajj-fidya", title: "الفدية والأخطاء", description: "وقت دم الفدية، واللبس نسيانًا، وتغطية الرأس للبرد، وتعدد الكفارات.", topics: byId(["fidya-time", "nasi", "cover-head", "multi-kaffara"]) },
  { id: "hajj-women", title: "المرأة والحج", description: "النقاب، والحيض أثناء الطواف، وسفر المرأة، وحلق شعر المرأة.", topics: byId(["niqab", "hayd-tawaf", "shak", "safar", "hair", "wada-haid"]) },
  { id: "hajj-problems", title: "مشكلات شائعة", description: "الحج عن الغير ومن مال غير الميت، وتعدد الحج عن ميت واحد، والجمع بين الحج والعمرة عن ميتين، والاقتراض أو الدين قبل الحج.", topics: byId(["niyaba", "loan", "mal-ghayr", "hajjatan", "hajj-umra-maytan", "tamattu-niyaba", "qasr-hajj"]) },
  { id: "hajj-fiqh", title: "مسائل الحج", description: "مسائل مفصلة في الحج من فتاوى دار الإفتاء المصرية", topics: HAJJ_FIQH_TOPICS },
];
