import { SectionBrowser } from "@/components/section-browser";
import { KIDS_AUDIO_BASE_URL, KIDS_STORIES_AUDIO } from "@/lib/content/kids-stories-audio";
import { KIDS_STORIES_SECTIONS } from "@/lib/content/kids-stories-sections";

export default function KidsStoriesScreen() {
  return (
    <SectionBrowser
      sections={KIDS_STORIES_SECTIONS}
      title="قصص للأطفال"
      subtitle="قصص قصيرة بلغة بسيطة يقرؤها الأب أو الأم لأطفالهم، وبعضها بصوت هادئ قبل النوم، من القرآن وصحيح السنة والسيرة، وفي آخر كل قصة عبرة."
      footer="قصص مأخوذة من نصوص القرآن وصحيح السنة والسيرة كما في المراجع أسفل كل قصة"
      topicAudio={KIDS_STORIES_AUDIO}
      audioBaseUrl={KIDS_AUDIO_BASE_URL}
    />
  );
}
