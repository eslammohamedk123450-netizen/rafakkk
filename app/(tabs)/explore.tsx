import { Linking, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";

type ExploreItem = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  route?: Href;
  action?: "mosques";
  comingSoon?: boolean;
};

type ExploreGroup = { title: string; subtitle: string; icon: ExploreItem["icon"]; items: ExploreItem[] };

// أقسام المزيد مجمعة تحت عناوين صغيرة ليسهل الوصول، والبحث يغطي كل الأقسام.
type TranslateFn = ReturnType<typeof useLanguage>["t"];

const buildGroups = (t: TranslateFn): ExploreGroup[] => [
  {
    title: "القرآن والحديث والأذكار",
    subtitle: "الأحاديث والقصص والأسماء والأدعية",
    icon: "book-cross",
    items: [
    { title: "مكتبة الأحاديث", subtitle: "أحاديث موثقة حسب الموضوع مع البحث", icon: "book-open-page-variant", route: "/hadith" },
    { title: "الأربعون النووية بشرح مبسط", subtitle: "اثنان وأربعون حديثًا: المعنى وما يُستفاد وكيف تطبّقه في يومك", icon: "book-open-page-variant-outline", route: "/arbaeen" },
    { title: "علوم الحديث", subtitle: "الصحيح والحسن والضعيف والجرح والتعديل وكتب الحديث ودرجاتها", icon: "check-decagram", route: "/mustalah" },
    { title: "القصص الإسلامية", subtitle: "قصص الأنبياء والسيرة والصحابة والأئمة وقصص من السنة", icon: "book-heart-outline", route: "/islamic-stories" },
    { title: "أسماء الله الحسنى", subtitle: "الأسماء التسعة والتسعون، لكل اسم تأمل", icon: "star-crescent", route: "/asma" },
    { title: t("explore.sabrStories.title"), subtitle: t("explore.sabrStories.subtitle"), icon: "heart-multiple-outline", route: "/sabr-stories" },
    { title: "دعاء الأنبياء", subtitle: "أدعية الأنبياء وأدعية المؤمنين في القرآن مع معناها من تفسير ابن كثير", icon: "message-star-outline", route: "/prophets-duas" },
    { title: "قصص القرآن من غير الأنبياء", subtitle: "قصص ليست للأنبياء: صاحب الجنتين وأصحاب الفيل وغيرهم", icon: "book-open-page-variant", route: "/qisas-quran" },
    { title: "مسار الأطفال", subtitle: "أدعية وآداب وقصص في تبويبات للصغار", icon: "human-child", route: "/kids-track" },
    { title: "قصص للأطفال", subtitle: "قصص قصيرة بلغة بسيطة يقرؤها الأب أو الأم لأطفالهم، من القرآن والسنة", icon: "teddy-bear", route: "/kids-stories" },
    { title: "وصايا القرآن", subtitle: "وصايا لقمان والأنعام والإسراء وآداب الحجرات مع معناها من تفسير ابن كثير", icon: "script-text-outline", route: "/wasaya" },
    { title: "أذكار ودعاء المواقف", subtitle: "أذكار وأدعية لمواقف اليوم من حصن المسلم والأحاديث الصحيحة", icon: "hands-pray", route: "/situations" },
    { title: "علوم القرآن والتجويد", subtitle: "نزول القرآن وجمعه والمكي والمدني وأسباب النزول وأحكام التجويد وآداب التلاوة وفضل السور", icon: "book-open-variant", route: "/quran-sciences" },
    { title: "تعريف بسور القرآن", subtitle: "نزول كل سورة وموضوعها وفضلها مما ثبت في الصحيحين", icon: "book-open-page-variant-outline", route: "/surah-intros" },
    { title: t("explore.tadabbur.title"), subtitle: t("explore.tadabbur.subtitle"), icon: "thought-bubble-outline", route: "/tadabbur" },
    { title: "احفظ وتعلّم", subtitle: "خطة حفظ أحاديث وأذكار وآيات بمراجعة وتذكير", icon: "brain", route: "/memorize" },
    { title: "دفتر الشكر والدعاء", subtitle: "اكتب نعم الله عليك ودعواتك على جهازك فقط، مع تذكير بمراجعتها", icon: "notebook-heart-outline", route: "/journal" },
    { title: "خطة الختم والورد", subtitle: "اختم المصحف على ٣٠ أو ٦٠ أو ٩٠ يومًا بورد يومي متابع من المصحف", icon: "book-check-outline", route: "/khatma" },
    { title: "ملفي وشاراتي ودعوة صديق", subtitle: "شارات إنجازك ورابط دعوتك ورمز QR وملفك على جهازك فقط", icon: "account-heart-outline", route: "/profile" },
    { title: "معلومات سريعة", subtitle: "أرقام وحقائق من المصحف والأذكار مع اختبار قصير", icon: "lightbulb-on-outline", route: "/facts" },
    { title: "تحديات الطاعة", subtitle: "صلة الرحم والصدقة والاستغفار وبر الوالدين لمدة ٧ أو ٣٠ يومًا بعلامة يومية وسلسلة", icon: "flag-checkered", route: "/challenges" },
    { title: "اختبار العائلة", subtitle: "أسئلة من القرآن والسيرة والفقه الميسر بنقاط ومستويات ولاعبين متناوبين", icon: "account-group", route: "/quiz" },
    ],
  },
  {
    title: "العبادات",
    subtitle: "الصلاة والطهارة والصيام والزكاة والحج والرقية",
    icon: "hands-pray",
    items: [
      { title: "المسارات التعليمية", subtitle: "خطط من ٧ و١٤ و٣٠ يومًا: المسلم الجديد، الصلاة من الصفر، الحياة الأسرية، وعادات القرآن للأطفال", icon: "map-marker-path", route: "/paths" },
      { title: "المسلم الجديد: أول خطوات في الإسلام", subtitle: "معنى الشهادتين وأول وضوء وأول صلاة وأول رمضان والتعامل مع الأهل، دروس كاملة مرتبة", icon: "star-crescent", route: "/new-muslim" },
      { title: "الطهارة والصلاة", subtitle: "الوضوء والغسل والتيمم خطوة بخطوة برسومات", icon: "water-outline", route: "/tahara" },
      { title: "الصلاة تفصيليًا", subtitle: "السهو والسفر والمرض والجمعة والجماعة والسنن من فتاوى دار الإفتاء", icon: "mosque-outline", route: "/prayer-detail" },
      { title: "أحكام الأعذار", subtitle: "الحيض والنفاس والاستحاضة وقضاء الصوم", icon: "hand-wash-outline", route: "/excuses" },
      { title: "متتبع الصيام", subtitle: "الاثنين والخميس والأيام البيض وعرفة وعاشوراء وست شوال، مع تذكير وعدّ للأيام التي صمتها", icon: "calendar-check", route: "/fasting-tracker" },
      { title: "عداد قضاء الصلوات", subtitle: "أدخل عدد الفوائت، وأنقص عند كل قضاء، وتابع المتبقي والتاريخ المتوقع للانتهاء", icon: "counter", route: "/qada-prayers" },
      { title: "الصيام وشهر رمضان", subtitle: "آيات الصيام وأحكامه وفضل رمضان وليلة القدر، من القرآن وتفسير ابن كثير", icon: "moon-waning-crescent", route: "/siyam" },
      { title: "رمضان والصيام والأعياد", subtitle: "الصيام والتراويح وليلة القدر وزكاة الفطر والعيد والأضحية", icon: "weather-night", route: "/ramadan" },
      { title: "شهور الهجرة ومواسم الطاعة", subtitle: "المحرم ورجب وشعبان والعشر الأواخر وعشر ذي الحجة وست شوال والأيام البيض", icon: "calendar-star", route: "/seasons" },
      { title: "دليل الزكاة", subtitle: "على من تجب والزروع والمصارف، مع حاسبة بسيطة وروابط لدروس الزكاة في المدرسة", icon: "hand-heart-outline", route: "/zakat" },
      { title: "الزكاة وتزكية المال", subtitle: "آيات الإنفاق والزكاة والصدقة وتزكية المال، من القرآن", icon: "cash-multiple", route: "/zakat-quran" },
      { title: "الحج والعمرة والمناسك", subtitle: "الإحرام والطواف والسعي وعرفة والرمي والهدي والفدية", icon: "airplane-takeoff", route: "/hajj" },
      { title: "الحج والعمرة من القرآن", subtitle: "بيت الله والمناسك والشعائر وحكمتها، من القرآن", icon: "map-marker-path", route: "/hajj-quran" },
      { title: "الحلال والحرام في الطعام واللباس", subtitle: "الذبائح واللحوم والبحريات والمضافات والعطور والذهب والحرير", icon: "silverware-fork-knife", route: "/halal" },
      { title: "الرقية الشرعية", subtitle: "الرقية والتحصين بنصوص القرآن وصحيح البخاري ومسلم وفتاوى دار الإفتاء", icon: "shield-check-outline", route: "/ruqya" },
    ],
  },
  {
    title: "الآخرة والقلب",
    subtitle: "الجنائز والموت وعلامات الساعة وأحوال القلب",
    icon: "weather-sunset",
    items: [
      { title: "رحلة الآخرة", subtitle: "البعث والحشر والحساب والحوض والصراط والشفاعة والجنة والنار", icon: "weather-sunset", route: "/akhira" },
      { title: "الجنائز والآخرة وأحوال القلب", subtitle: "الغسل والصلاة والدفن والتعزية والقبر والميزان والتوبة والتوكل والشكر", icon: "grave-stone", route: "/afterlife" },
      { title: "علامات الساعة", subtitle: "العلامات الصغرى والكبرى بالترتيب من أحاديث البخاري ومسلم", icon: "timer-sand", route: "/signs" },
      { title: "أركان الإيمان والعقيدة", subtitle: "الأركان الستة والتوحيد والملائكة والكتب والرسل والقدر والغيب", icon: "star-crescent", route: "/arkan" },
      { title: "أخلاق القلوب", subtitle: "الخوف والرجاء والرضا والصبر وسائر أعمال القلوب من فتاوى دار الإفتاء ومقالاتها", icon: "heart-outline", route: "/heart" },
    ],
  },
  {
    title: "الأسرة والحياة اليومية",
    subtitle: "البيت والزواج والأولاد والآداب والتعامل مع الناس",
    icon: "account-group",
    items: [
      { title: "الأسرة والمجتمع", subtitle: "حسن العشرة وتربية الأبناء وبر الوالدين والتعامل مع الناس", icon: "account-group-outline", route: "/family" },
      { title: "الخطوبة والزواج", subtitle: "المهر والقائمة ورضا البنت والولي", icon: "ring", route: "/marriage" },
      { title: "الطلاق والخلع والعدة", subtitle: "شروط الطلاق والطلاق البدعي والخلع والعدة والنفقة والحضانة والرجعة وحقوق المطلقة", icon: "gavel", route: "/divorce" },
      { title: "شرح المواريث", subtitle: "آيات المواريث وموانع الإرث وما يخرج من التركة والخلاف بين العلماء", icon: "scale-balance", route: "/mawarith" },
      { title: "الأيمان والنذور", subtitle: "حكم اليمين وأنواعها وكفارتها واليمين الغموس والنذر والوفاء به", icon: "hand-heart-outline", route: "/aiman" },
      { title: "رعاية الطفل", subtitle: "حقوق الطفل والرضاعة والتسمية والعقيقة وتعليمه العبادة", icon: "baby-carriage", route: "/childcare" },
      { title: "أحكام المولود", subtitle: "الأذان والتحنيك والتسمية والعقيقة والختان والرضاعة والدعاء للمولود", icon: "baby", route: "/newborn" },
      { title: "عبادات الأطفال", subtitle: "نتعلم الصلاة والصيام والذكر: الوضوء خطوة خطوة والصلاة والصيام التدريجي والأذكار وآداب المسجد", icon: "hands-pray", route: "/kids-worship" },
      { title: "بيت الأخلاق والمودة", subtitle: "الرفق والسلام والتعاون والكرم وضبط الغضب", icon: "home-heart", route: "/home-ethics" },
      { title: "الآداب", subtitle: "آداب الطعام والشراب والنوم والسلام والبيت والمسجد والسفر وعيادة المريض والجار", icon: "human-greeting-variant", route: "/adab" },
      { title: "حفظ اللسان", subtitle: "الصدق والكذب والغيبة والنميمة والإصلاح بين الناس", icon: "message-alert-outline", route: "/tongue" },
      { title: "الرحمة بالخلق", subtitle: "الرفق بالحيوان والذبح الرحيم والماء والشجر والبيئة والضعفاء والخادم والجار", icon: "hand-heart", route: "/mercy" },
      { title: "سلوكيات الفرد والمجتمع", subtitle: "عبر وقصص من الواقع من صحيح البخاري: التوبة والأمانة والرحمة والكرم", icon: "book-heart", route: "/stories-real" },
      { title: "التعامل مع الناس وحل المشكلات", subtitle: "الديون والحسد والخصام وسوء الظن والأمانة والعهد من فتاوى دار الإفتاء", icon: "account-multiple-outline", route: "/people" },
      { title: "قضايا وفتاوى معاصرة", subtitle: "العملات الرقمية والبنوك والتأمين والعمل أونلاين والألعاب الإلكترونية وغيرها من فتاوى دار الإفتاء", icon: "scale-balance", route: "/muasara" },
      { title: "المال الحديث", subtitle: "البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية من فتاوى دار الإفتاء", icon: "cash-multiple", route: "/modern-money" },
      { title: "الإسلام والتقنية ووسائل التواصل", subtitle: "الغيبة على الإنترنت والخصوصية والتصوير والألعاب والشائعات وإدمان الهاتف والتعامل مع الغرباء والربح من الإنترنت", icon: "web", route: "/tech" },
      { title: "أحكام السفر والغربة", subtitle: "قصر الصلاة وصيام المسافر والجمعة والزكاة والأضحية والإقامة في بلد غريب وآداب الغربة", icon: "airplane", route: "/travel" },
      { title: "الصحة والإسعافات", subtitle: "الحروق والغصة والغرق ونوبة الصرع وإصابات الرأس", icon: "medical-bag", route: "/health" },
      { title: "أسئلة يسألها غير المسلمين", subtitle: "الله والمسيح ومريم والجهاد والحجاب وتعدد الزوجات والحدود وانتشار الإسلام", icon: "comment-question-outline", route: "/questions" },
      { title: "مشكلتك", subtitle: "اختر مشكلتك ويظهر لك الجواب", icon: "lifebuoy", route: "/problems" },
      { title: "قبل أن تقدم", subtitle: "موقف أنت مقبل عليه؟ راجع الدروس الموثقة قبل أن تبدأ", icon: "clipboard-check-outline", route: "/before-act" },
    ],
  },
  {
    title: "العلم والتاريخ",
    subtitle: "المدرسة الدينية والعلوم والسير والحضارات والأديان",
    icon: "compass-outline",
    items: [
      { title: "المدرسة الدينية", subtitle: "العبادات والقلب والمعاملات والصحة والجنائز والعلم من القرآن والسنة", icon: "school", route: "/school" },
      { title: "العلوم", subtitle: "أقسام العلوم الشرعية والعقلية والكونية من مقدمة ابن خلدون", icon: "atom", route: "/science" },
      { title: "القواعد الفقهية الميسرة", subtitle: "الأمور بمقاصدها واليقين لا يزول بالشك وغيرهما: المعنى والدليل والتطبيق", icon: "scale-balance", route: "/qawaid" },
      { title: "أسئلة الشباب بأدب", subtitle: "الإيمان والقدر والعلم والحجاب والاختلاط ومن تسأل عند الإشكال", icon: "help-circle-outline", route: "/youth" },
      { title: "السيرة النبوية", subtitle: "دروس مقسمة إلى فصول في سيرة النبي صلى الله عليه وسلم من المولد إلى الوفاة", icon: "book-open-page-variant-outline", route: "/seerah" },
      { title: "شمائل النبي ﷺ وأخلاقه", subtitle: "كرمه وحلمه وتواضعه ووفاؤه ومعاملته لأهله وللأطفال", icon: "heart-pulse", route: "/shamail" },
      { title: "سير الأعلام والشخصيات", subtitle: "دروس مقسمة إلى فصول في سير الخلفاء الراشدين وكبار الصحابة والأئمة", icon: "account-star-outline", route: "/personalities" },
      { title: "الصحابيات", subtitle: "أم عطية الأنصارية وأسماء بنت عميس وأم حرام بنت ملحان: سير نساء الصحابة من الصحيحين والبداية والنهاية", icon: "account-heart-outline", route: "/sahabiyat" },
      { title: "القادة والأبطال", subtitle: "صلاح الدين وقطز وطارق بن زياد وابن بطوطة وسعد بن أبي وقاص وخالد بن الوليد وفتح المدائن", icon: "shield-sword-outline", route: "/figures" },
      { title: "العلماء المسلمون", subtitle: "الخوارزمي وابن الهيثم والرازي وابن سينا والبيروني وجابر بن حيان", icon: "flask-outline", route: "/scientists" },
      { title: "الدول الإسلامية عبر التاريخ", subtitle: "الأمويون والعباسيون والفاطميون والسلاجقة والأيوبيون والمغول والعثمانيون والحروب الصليبية", icon: "castle", route: "/states" },
      { title: "معارك ومحطات فاصلة", subtitle: "مؤتة وتبوك واليمامة والقادسية واليرموك وفتح مصر وفتح الأندلس وحطين وعين جالوت وفتح القسطنطينية", icon: "sword-cross", route: "/battles" },
      { title: "الثقافات والحضارات", subtitle: "مراكز العلم وعلماء الأمم ومقارنات بين الثقافات", icon: "earth", route: "/cultures" },
      { title: "الدول والحضارات", subtitle: "محاضرات تاريخية في فصول: اليونان وغيرها", icon: "bank", route: "/civilizations" },
      { title: "الأديان والملل", subtitle: "تعريفات ثقافية محايدة من تفسير ابن كثير وفهرست ابن النديم", icon: "book-open-variant", route: "/religions" },
    ],
  },
  {
    title: "أدواتي",
    subtitle: "الصلاة والمساجد والمفضلة والإنجازات والإعدادات",
    icon: "tools",
    items: [
      { title: "أدوات الصلاة", subtitle: "المواقيت والقبلة والتقويم في مكان واحد", icon: "clock-time-four-outline", route: "/(tabs)/prayer" },
      { title: "عدّاد الأذكار اليومي", subtitle: "أهداف يومية من السنة بعدّاد يلمسه إصبعك", icon: "counter", route: "/adhkar-counter" },
      { title: "خطة ختم رمضان", subtitle: "وزّع ما بقي من المصحف على أيام الشهر الباقية", icon: "book-open-page-variant-outline", route: "/ramadan-khatma" },
      { title: "حاسبة المواريث المبسطة", subtitle: "تقدير استرشادي لأنصبة الورثة الأقربين", icon: "scale-balance", route: "/mawarith-calc" },
      { title: "المساجد القريبة", subtitle: "افتح البحث عن المساجد حول موقعك", icon: "mosque", action: "mosques" },
      { title: "المفضلة", subtitle: "الأذكار والأحاديث التي احتفظت بها", icon: "heart-outline", route: "/(tabs)/favorites" },
      { title: "إنجازاتي", subtitle: "راجع تقدمك وسجلاتك", icon: "chart-box-outline", route: "/(tabs)/achievements" },
      { title: "الإعدادات", subtitle: "إدارة الموقع والمواقيت والتنبيهات", icon: "cog-outline", route: "/settings" },
    ],
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { store } = useAppStore();
  const { colors } = useSulyTheme();

  const openItem = async (item: ExploreItem) => {
    if (item.comingSoon) return;
    if (item.route) { router.push(item.route); return; }
    if (item.action === "mosques") {
      if (!store.location) { router.push("/settings"); return; }
      const query = encodeURIComponent(`mosques near ${store.location.latitude},${store.location.longitude}`);
      try { await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`); }
      catch { /* Keep the current screen if Maps is unavailable. */ }
    }
  };

  return (
    <AppScreen>
      <ScreenHeading title="المزيد" subtitle="خدمات وأقسام التطبيق" />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700", textAlign: startAlign() }}>ابدأ من المكان الذي تحتاجه</Text>
        <Text style={{ color: colors.muted, lineHeight: 21, textAlign: startAlign() }}>الخدمات المتاحة تفتح أقسام التطبيق مباشرة، والميزات التي لم تكتمل موضّح أنها قيد الإعداد.</Text>
      </SulyCard>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="ابحث في كل التطبيق"
        onPress={() => router.push("/search" as never)}
        style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", gap: 10, borderRadius: 19, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.surface, padding: 14, opacity: pressed ? 0.75 : 1 })}
      >
        <MaterialCommunityIcons name="magnify" size={24} color={colors.gold} />
        <Text style={{ color: colors.muted, fontSize: 14, textAlign: startAlign(), flex: 1 }}>ابحث في الأقسام والأحاديث والقصص</Text>
      </Pressable>
      {buildGroups(t).map((group) => (
        <View key={group.title} style={{ gap: 10 }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, marginTop: 8 }}>
            <MaterialCommunityIcons name={group.icon} size={22} color={colors.gold} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 18, fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{group.title}</Text>
              <Text style={{ color: colors.muted, fontSize: 11.5, textAlign: startAlign() }}>{group.subtitle}</Text>
            </View>
          </View>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 10 }}>
          {group.items.map((item) => (
            <Pressable
              key={item.title}
              disabled={!!item.comingSoon}
              onPress={() => void openItem(item)}
              accessibilityRole={item.comingSoon ? "text" : "button"}
              style={({ pressed }) => ({
                width: "48%",
                minHeight: 126,
                borderRadius: 19,
                borderWidth: 1,
                borderColor: item.comingSoon ? colors.border : colors.gold + "66",
                backgroundColor: colors.surface,
                padding: 13,
                justifyContent: "space-between",
                opacity: item.comingSoon ? 0.62 : pressed ? 0.75 : 1,
              })}
            >
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                <MaterialCommunityIcons name={item.icon} size={23} color={colors.gold} />
              </View>
              <View style={{ alignItems: "flex-end", gap: 4 }}>
                <Text style={{ color: colors.text, fontSize: 14, fontWeight: "800", textAlign: startAlign() }}>{item.title}</Text>
                <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: startAlign() }}>{item.comingSoon ? "قريبًا" : item.subtitle}</Text>
              </View>
            </Pressable>
          ))}
        </View>
        </View>
      ))}
    </AppScreen>
  );
}
