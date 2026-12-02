// English edition of the Seerah timeline (lib/content/seerah-timeline.ts), keyed by event id.
// Facts follow the Arabic file, which is built on Ibn Kathir (al-Fusul fi Sirat al-Rasul and al-Bidaya wa'n-Nihaya). Hijri dates are approximate.
import type { DeepPartial } from "@/lib/i18n/localize";
import type { SeerahTimelineEvent } from "../seerah-timeline";

export const EN: Record<string, DeepPartial<SeerahTimelineEvent>> = {
  "tl-mawlid": { date: "The Year of the Elephant, about 53 years before the Hijra", title: "The Birth", description: "He (peace be upon him) was born in Makkah in the Year of the Elephant and grew up an orphan in the care of his grandfather, then his uncle Abu Talib." },
  "tl-bathah": { date: "At the age of forty, 13 years before the Hijra", title: "The Mission and the Start of Revelation", description: "Revelation came to him in the cave of Hira, and the call began in Makkah in secret, then openly." },
  "tl-hisar": { date: "About 3 years before the Hijra", title: "The Siege in the Valley and the Road to Madinah", description: "Quraysh besieged Banu Hashim in the valley for years, then came the two pledges, the Night Journey and the Hijra to Madinah." },
  "tl-hijrah": { date: "Year 1 after the Hijra", title: "The Hijra and the Building of Madinah", description: "He (peace be upon him) migrated to Madinah, built the mosque, joined the Emigrants and the Ansar as brothers and made a pact among its people." },
  "tl-badr": { date: "Ramadan, year 2 after the Hijra", title: "The Great Battle of Badr", description: "The first major encounter with Quraysh, in which Allah gave the Muslims victory though they were few." },
  "tl-uhud": { date: "Shawwal, year 3 after the Hijra", title: "Uhud", description: "A day on which the Muslims were tried after Badr, with lessons and steadfastness." },
  "tl-khandaq": { date: "Shawwal, year 5 after the Hijra", title: "The Trench and the Confederates", description: "The confederates allied against Madinah, so the Muslims dug the trench and held firm until Allah turned them back." },
  "tl-hudaybiyyah": { date: "Dhul-Qa'da, year 6 after the Hijra", title: "The Treaty of Hudaybiyya", description: "He set out to perform Umra and the idolaters turned him back, so the Treaty of Hudaybiyya was made, which Allah called a manifest victory." },
  "tl-kutub": { date: "After Hudaybiyya, years 6 and 7", title: "The Letters to the Kings", description: "He sent his messengers with letters to Heraclius, Khosrow, al-Muqawqis and others, calling them to Islam." },
  "tl-khaybar": { date: "Year 7 after the Hijra", title: "The Conquest of Khaybar", description: "Allah opened the fortresses of Khaybar after Hudaybiyya, and its people made an agreement over the land and the harvest share." },
  "tl-fath": { date: "Ramadan, year 8 after the Hijra", title: "The Conquest of Makkah", description: "Quraysh broke the treaty, so he (peace be upon him) conquered Makkah, entered it in humility and pardoned its people." },
  "tl-hunayn": { date: "Shawwal, year 8 after the Hijra", title: "Hunayn", description: "A day on which the Muslims were pleased with their numbers and were tried, then Allah made His Prophet and those with him steadfast." },
  "tl-ibrahim": { date: "Born in year 8, died in year 10", title: "Ibrahim and the Eclipse of the Sun", description: "His son Ibrahim was born and he rejoiced, then he died young and the Prophet wept for him and denied that the eclipse of the sun was for his death." },
  "tl-tabuk": { date: "Rajab, year 9 after the Hijra", title: "Tabuk", description: "His last expedition, made in a time of hardship to Tabuk, where he met no enemy and made peace with the people of the frontier towns." },
  "tl-wufud": { date: "Year 9 after the Hijra", title: "The Year of Delegations", description: "After the conquest of Makkah and Tabuk, delegations of the Arabs came to him from everywhere, and people entered the religion of Allah in crowds." },
  "tl-hajj": { date: "Dhul-Hijja, year 10 after the Hijra", title: "The Farewell Pilgrimage", description: "He (peace be upon him) performed one Hajj, and gave a sermon to the people at Arafah and said: Have I not conveyed?" },
  "tl-wafat": { date: "Rabi' al-Awwal, year 11 after the Hijra", title: "The Death", description: "He fell ill in Rabi' al-Awwal, was ill in Aisha's house, and was taken in the forenoon of Monday at the age of sixty-three." },
};
