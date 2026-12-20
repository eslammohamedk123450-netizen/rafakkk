// English overlay for lib/content/stories-data.ts (the inline stories and the story groups).
// The inline stories are the app's own retellings of the Quranic narratives; this English text
// is our own translation, labeled "translated by Rafeeq Al-Darb" in each story's reference.
// Stories aggregated from other files (story-sira, prophets-stories-data, hadith-stories-data)
// fall back to Arabic until their own overlays land.
import type { DeepPartial } from "@/lib/i18n/localize";
import type { QuranStory, StoryGroup } from "../stories-data";

export const GROUPS_EN: Record<string, DeepPartial<StoryGroup>> = {
  sira: { title: "The Prophet's biography" },
  prophets: { title: "The prophets" },
  quran: { title: "Short Quranic stories" },
  companions: { title: "The Companions" },
  imams: { title: "The imams" },
  hadith: { title: "Stories from the Sunnah" },
  sahabiyat: { title: "The female Companions and the Mothers of the Believers" },
};

export const EN: Record<string, DeepPartial<QuranStory>> = {
  cave: {
    title: "The People of the Cave",
    reference: "Surah Al-Kahf · verses 9-26 · English text translated by Rafeeq Al-Darb",
    pages: [
      { text: "There were young men who believed in their Lord, and Allah increased them in guidance. They asked Allah for His mercy and to set their affair right." },
      { text: "The youths withdrew from their people and what they worshipped besides Allah, and took refuge in the cave. Allah spread His mercy for them and prepared the means of their protection." },
      { text: "Allah caused them to sleep in the cave for many long years, then raised them so they would ask one another how long they had stayed. Some thought they had slept a day or part of a day." },
      { text: "The Quran describes the sun passing by their cave, and how they were turned to the right and to the left, while their dog stretched its forelegs at the cave's entrance." },
      { text: "The youths sent one of them to the city with their money to look for good, lawful food, and they advised him to be gentle and not to draw attention to them." },
      { text: "Allah made the people aware of their news, so they would know that Allah's promise is true and that the Hour is coming. The details of their number remain among the things not to be asserted without knowledge." },
    ],
    lessons: [
      {
        text: "Steadfastness in faith, whatever it costs: young men believed in their Lord and He increased them in guidance, and they withdrew from their people and what they worshipped besides Allah when they feared for their religion. Steadfastness needs a clear decision, and sometimes a quiet withdrawal from an environment that pressures you.",
        application: "If your work or companions pressure you to compromise your religion, set your red line now: what you will never give up, whatever happens, and quietly step away from the environment that breaks you, without quarreling.",
      },
      {
        text: "Turning to Allah before any means: the youths asked Allah for His mercy and to set their affair right, and only then took refuge in the cave, so Allah spread His mercy for them and prepared the means of their protection. Supplication and means together, not means alone.",
        application: "Before any hard step, pray first with a present heart, then take every means. Keep your order fixed: supplication, then work, then trust in Allah, not a whole day of work and only remembering your Lord when you are tired.",
      },
      {
        text: "Humility before what we do not know: the details of the People of the Cave's number became something not to be asserted without knowledge. Not every question must be answered, and admitting the limits of our knowledge is wisdom, not weakness.",
        application: "If you are dragged into an argument over a useless detail, simply say: this I do not know, and return to what benefits. You keep your time and your calm without losing anything.",
      },
    ],
  },
  "musa-khidr": {
    title: "Moses and Al-Khidr",
    reference: "Surah Al-Kahf · verses 60-82 · English text translated by Rafeeq Al-Darb",
    pages: [
      { text: "Moses set out with his boy-servant on a journey to reach the junction of the two seas, and said he would keep walking until he reached the place he meant." },
      { text: "The boy forgot the matter of the fish, and it made its way into the sea in a wondrous manner. So they turned back, retracing their footsteps, until they reached the place." },
      { text: "They found a servant of Allah whom He had given mercy and knowledge. Moses asked to accompany him to learn from what Allah had taught him, and was told he would not be patient with what he would see." },
      { text: "They boarded the ship of poor people who worked at sea, and the righteous servant made a hole in it. Moses objected, then remembered the condition of patience they had agreed upon." },
      { text: "Then the affair of the boy happened, and Moses objected strongly. After that they found a wall about to collapse, and the righteous servant set it upright without asking for any wage." },
      { text: "The righteous servant explained that the ship belonged to poor people, that under the wall was a treasure belonging to two orphans, and that behind every matter was its wisdom. And he told Moses he had not done any of it on his own accord." },
    ],
    lessons: [
      {
        text: "Humility in seeking knowledge: Moses, peace be upon him, traveled a hard journey and said he would keep walking until he arrived, to learn from a servant Allah had given mercy and knowledge. Seeking knowledge takes effort and humility, however high your rank.",
        application: "When you want to learn something, do not wait for it to come to you: ask, travel the extra step, and accept being a student even in front of someone below your status. Knowledge is taken with humility, not with pride.",
      },
      {
        text: "Patience with what you do not understand: Moses objected to the ship, then to the boy, then asked about the wall, and every matter had its wisdom. Not everything that looks bad to you is bad; some good is hidden behind what you dislike.",
        application: "When something painful happens that you do not understand, delay the final judgment: say, perhaps there is good in this that I cannot see, and keep steady on what you must do. With time, part of the wisdom appears.",
      },
      {
        text: "Goodness hidden behind affliction: the damaged ship was saved from a king who seized every ship, and the repaired wall guarded the orphans' treasure. What you dislike today may be the very means of your protection tomorrow.",
        application: "When you lose something small, remember the ship: a small loss may be protecting something greater. Accept, take your lesson, and move on instead of drowning in anger over what has passed.",
      },
    ],
  },
  maryam: {
    title: "Maryam (Mary)",
    reference: "Surah Maryam · verses 16-36 · English text translated by Rafeeq Al-Darb",
    pages: [
      { text: "Maryam withdrew from her people to an eastern place and took a veil apart from them. Allah sent His spirit to her to bring her momentous news." },
      { text: "She was given glad tidings of a pure boy, and she wondered how she could have a child when no man had touched her. The answer came that this is easy for Allah." },
      { text: "Maryam carried the child and withdrew to a faraway place. When the labor pains came, she leaned against the trunk of a palm tree from the intensity of the pain." },
      { text: "She was called not to grieve, and was commanded to shake the palm trunk so fresh ripe dates would fall on her, and to eat, drink, and be comforted." },
      { text: "Maryam returned to her people carrying her child. They were astonished and questioned her, and she pointed to the child as she had been commanded, without entering into argument with them." },
      { text: "Jesus spoke in the cradle by Allah's permission, declaring that he is the servant of Allah, and that he was enjoined with prayer, zakah, and kindness to his mother. And so Maryam's innocence was made clear by a sign from Allah." },
    ],
    lessons: [
      {
        text: "Trust in Allah in hardship: when labor came she leaned against a palm trunk from the intensity of the pain, and the call came to her not to grieve and to shake the trunk so fresh dates would fall. In the hardest moment, relief is closer than you imagine.",
        application: "In moments of severe pressure, take one small practical step instead of surrendering to the pain: drink water, go out and breathe, speak to someone who loves you. Do what is on you, and relief comes from your Lord.",
      },
      {
        text: "Occupying yourself with Allah instead of arguing: she returned to her people carrying her child and they were astonished, so she pointed to the child as commanded and did not argue with them. In situations of accusation, following guidance with confident silence is stronger than a thousand replies.",
        application: "If you are accused of something untrue, you do not have to win every war of words: hold to what is right, stay firm, and let your innocence appear in due time, without anger and without lengthy explanations.",
      },
      {
        text: "Thinking well of Allah's mercy: she was given glad tidings of a pure boy though no man had touched her, and Jesus spoke in the cradle by Allah's permission, and so Maryam's innocence appeared by a sign from Allah. Whoever Allah protects, no road is closed before him.",
        application: "If you feel you are in a position with no human way out, do not cut off your hope: do exactly what is on you, and leave the impossible to your Lord. He is the One who says to a thing 'Be', and it is.",
      },
    ],
  },
  nooh: {
    title: "Nuh (Noah), peace be upon him",
    reference: "Surah Hud · verses 25-48 · English text translated by Rafeeq Al-Darb",
    pages: [
      { text: "Allah sent Nuh to his people to warn them and call them to worship Allah alone. He declared to them that he was a clear warner, come to them before a painful punishment." },
      { text: "The chiefs of his people objected, saying he was only a human like them and that his followers were the weak. Nuh answered that he asked them for no wealth and no reward." },
      { text: "Nuh insisted he would never drive away the believers who followed him. He reminded his people that their account is with Allah, and that he does not possess Allah's treasuries nor know the unseen." },
      { text: "Allah revealed to Nuh to build the ark under His watch, and not to plead with Him about the wrongdoers. Only a few of those who had already believed believed with him." },
      { text: "Allah's command came and the oven gushed, so Nuh carried in the ark those who believed and a pair of every kind. The waves rose until they were like mountains, and his son refused to board with them." },
      { text: "A wave came between Nuh and his son, and he was among the drowned. Then the rain stopped, the earth swallowed its water, the ship settled on Al-Judi, and the command came to disembark in peace." },
    ],
    lessons: [
      {
        text: "Steadfastness in calling to Allah despite mockery: the chiefs of his people objected and said he was only a human like them, and Nuh answered that he asked them for no wealth and no reward. Whoever calls to the truth will be attacked, and steadfastness comes from a sincere intention.",
        application: "If you advise someone in your family or at work and your words meet mockery, do not answer with anger and do not go silent forever: continue calmly and clearly, and make your intention sincere advice, not winning the argument.",
      },
      {
        text: "Mercy toward the believers and never driving them away: Nuh insisted he would not drive away the believers who followed him even when they were described as weak. People with sincere hearts are not extras in your life.",
        application: "Do not measure people by money or position: whoever stands beside you sincerely in hard times is worth more than whoever seeks their own benefit. Keep the sincere ones around you and draw them close.",
      },
      {
        text: "Salvation is by faith, not by lineage: his son refused to board with them, and a wave came between Nuh and his son and he was among the drowned. The people closest to you benefit from their nearness only if they believe for themselves.",
        application: "Your relationship with your Lord is built by your own hand, not by your family name nor by the piety of those around you: your prayer is yours, your supplication is yours, your repentance is yours. Start with yourself today.",
      },
    ],
  },
  yunus: {
    title: "Yunus (Jonah), peace be upon him",
    reference: "Surah Al-Anbiya · verses 87-88, and Surah As-Saffat · verses 139-148 · English text translated by Rafeeq Al-Darb",
    pages: [
      { text: "Yunus was one of the messengers. He left in anger, then made his way to the laden ship." },
      { text: "The people of the ship drew lots, and Yunus was among those on whom the lot fell. He was thrown into the sea, and the whale swallowed him while he was blameworthy." },
      { text: "Yunus called out to his Lord in the layers of darkness, admitting his fault and declaring Allah above every defect. He did not despair of Allah's mercy; he turned to Him alone." },
      { text: "Allah answered his supplication and saved him from the distress. This is how Allah saves the believers when they return to Him with sincerity and humility." },
      { text: "The whale cast him onto the shore while he was sick. And Allah caused a gourd plant to grow over him, as mercy and care for him." },
      { text: "Allah sent him to a hundred thousand people or more, and they believed. So Allah let them enjoy life for a while, and the fruit of returning to Him appeared." },
    ],
    lessons: [
      {
        text: "Never despair of Allah's mercy: Yunus called out to his Lord in the layers of darkness and admitted his fault; he did not despair of Allah's mercy but turned to Him alone. Even in the narrowest place, there is still a way out.",
        application: "Whatever your mistake and however dark your situation, do not say it is over: admit, return, and call upon Allah as Yunus did. The door of repentance is open as long as you are breathing.",
      },
      {
        text: "Admitting the fault is the start of the way out: the whale swallowed him while he was blameworthy, and he called out admitting his fault and declaring Allah above every defect. Salvation began with an honest confession, not with excuses.",
        application: "When you fall into a problem you caused, start with one sentence: I was wrong. Say it to yourself and to your Lord before anyone else. Admission shortens the road instead of lengthening it with justification.",
      },
      {
        text: "Allah's mercy after return: Allah answered his supplication and saved him from the distress, and He caused a gourd plant to grow over him, and He sent him to a hundred thousand or more and they believed. Returning to Allah does not close your story; it opens it.",
        application: "Do not let an old sin define you: come back today and let people see a different version of you. Many who slipped and returned became better than they were before, for Allah loves the one who turns back to Him.",
      },
    ],
  },
  ibrahim: {
    title: "Abraham and the fire",
    reference: "Surah Al-Anbiya · verses 51-71 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        text: "Allah had granted Abraham his rectitude before, and he used to call his father and his people to abandon the worship of idols. He asked them about these statues they kept worshipping.",
      },
      {
        text: "His people said they had found their fathers worshipping them. Abraham made clear that their fathers too had been in manifest error, and that he had brought them the truth.",
      },
      {
        text: "Abraham swore to plot against the idols after his people had gone. He broke the idols into pieces, leaving the biggest of them, as the verses relate.",
      },
      {
        text: "The people returned asking who had done that, and they remembered that their idols cannot speak. Yet they went back to stubbornness instead of accepting the clear proof.",
      },
      {
        text: "They decided to burn Abraham and aid their gods. But Allah commanded the fire to be coolness and safety upon him, and it did not harm him as they intended.",
      },
      {
        text: "They intended a plot against him, but Allah made them the worst losers. And Allah saved him and Lot, bringing them to the land He had blessed for the worlds.",
      },
    ],
    lessons: [
      {
        text: "Reflection instead of imitation: his people said they had found their fathers worshipping the idols, and Abraham made clear that their fathers too had been in manifest error. We found our fathers doing so is not proof of correctness.",
        application: "Review the habits you grew up with: right is right even if it is new to you, and wrong is wrong even if everyone around you does it. Ask yourself honestly: why do I actually do this?",
      },
      {
        text: "Courage in speaking the truth: he broke the idols into pieces and left the biggest of them, and when they returned asking, they remembered that their idols cannot speak. A guiding argument is stronger than a loud voice.",
        application: "When you face widespread falsehood, confront it with reason and evidence, not agitation: one smart question in its moment shakes more than shouting all day, and its effect remains after the voice falls silent.",
      },
      {
        text: "Trust in Allah's protection: they decided to burn him, and Allah commanded the fire to be coolness and safety upon him, and it did not harm him as they intended. Whoever is in Allah's protection, even fire cannot touch him.",
        application: "If you take a right stand and fear its cost, remember that the reckoning is not by appearances alone: stand firm on what is right, and your Lord protects you from what lies outside your calculations.",
      },
    ],
  },
  sulayman: {
    title: "Solomon and the ant",
    reference: "Surah An-Naml · verses 17-19 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        text: "Solomon's hosts of jinn, men, and birds were gathered for him, and they were arranged in ranks. They went on until they came to the valley of the ants.",
      },
      {
        text: "When the army drew near the valley, an ant noticed their approach. She knew the ants had to enter their dwellings quickly.",
      },
      {
        text: "The ant warned the rest of the ants that Solomon and his hosts might crush them without noticing. Her warning was mercy and care for her colony.",
      },
      {
        text: "Solomon heard the ant's words and smiled, laughing at her saying. He knew that Allah had granted him many blessings deserving of thanks.",
      },
      {
        text: "Solomon prayed to his Lord to help him give thanks for His blessing, to grant him success in righteous work that pleases Him, and to admit him by His mercy among His righteous servants.",
      },
    ],
    lessons: [
      {
        text: "Thankfulness for blessings: Solomon knew Allah had granted him many blessings deserving of thanks, so he prayed to his Lord to help him give thanks for His blessing and grant him success in righteous work that pleases Him. The true blessing is to see it and give thanks for it.",
        application: "End your day with a minute of gratitude: name three blessings you saw with your own eyes today, and praise Allah for them. A small habit that changes how you see your whole day.",
      },
      {
        text: "Gentleness with creatures: the ant warned the rest of the ants that Solomon and his hosts might crush them without noticing, and he smiled, laughing at her saying. Even an ant has standing with a devout king.",
        application: "Be tender with those weaker than you: a junior employee, a stray animal, someone in need. True strength is being able to crush and choosing to pass by with mercy.",
      },
      {
        text: "Attentiveness to others' concerns, however small: the ant knew the ants had to enter their dwellings quickly, and her warning was mercy and care for her colony. Responsibility is not a title but a daily practice.",
        application: "At work and at home, warn people of coming danger before it happens, gently and without belittling them. Advice in its time is mercy; silence about it is regret.",
      },
    ],
  },
};
