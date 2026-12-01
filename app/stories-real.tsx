import { SectionBrowser } from "@/components/section-browser";
import { STORIES_REAL_SECTIONS } from "@/lib/content/stories-real-sections";

export default function StoriesRealScreen() {
  return (
    <SectionBrowser
      sections={STORIES_REAL_SECTIONS}
      title="سلوكيات الفرد والمجتمع"
      subtitle="عبر من وقائع حدّث بها النبي صلى الله عليه وسلم، ونصّ القصة حرفيًا من صحيح البخاري."
      footer="القصص من صحيح البخاري، والتطبيق على حياتك بتفهمه مع عالم، وفي أي مسألة دينية اسأل عالمًا"
    />
  );
}
