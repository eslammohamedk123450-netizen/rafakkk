// English overlay for lib/content/prophets-stories-data.ts (prophets stories, keyed by Arabic id).
// The stories are the app's own retellings from the Quran and authentic hadith; this English text
// is our own translation, labeled "translated by Rafeeq Suly" in each story's reference.
// Quran verses use the Pickthall translation, labeled in each ayah reference.
import type { DeepPartial } from "@/lib/i18n/localize";
import type { QuranStory } from "../stories-data";

export const EN: Record<string, DeepPartial<QuranStory>> = {
  "adam": {
    title: "Adam (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: His creation and honoring - Telling the angels",
        text: "Allah informed His angels that He was appointing a successor on earth. They said: Will You place in it one who will spread corruption and shed blood, while we glorify Your praise and sanctify You? He said: Indeed, I know what you do not know.",
        ayah: {
          text: "And when thy Lord said unto the angels: Lo! I am about to place a viceroy in the earth, they said: Wilt thou place therein one who will do harm therein and will shed blood, while we, we hymn Thy praise and sanctify Thee? He said: Surely I know that which ye know not.",
          reference: "Surah Al-Baqarah · verse 30 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His creation and honoring - Created from clay",
        text: "Allah created Adam from clay with His own hand, and when He had fashioned him and breathed into him of His spirit, He commanded the angels to fall down prostrate before him, honoring him and proclaiming his merit.",
        ayah: {
          text: "So, when I have made him and have breathed into him of My Spirit, do ye fall down, prostrating yourselves unto him.",
          reference: "Surah Al-Hijr · verse 29 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His creation and honoring - Teaching the names",
        text: "And Allah taught Adam all the names, then presented them to the angels, who were unable to name them; Adam told them the names, and the merit of the knowledge Allah gave the son of Adam became clear.",
        ayah: {
          text: "And He taught Adam all the names, then showed them to the angels, saying: Inform Me of the names of these, if ye are truthful.",
          reference: "Surah Al-Baqarah · verse 31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His creation and honoring - Iblis refuses",
        text: "The angels prostrated, all of them together, except Iblis: he refused and was arrogant, and said: I am better than him; You created me from fire and created him from clay.",
        ayah: {
          text: "He said: I am better than him. Thou createdst me of fire, whilst him Thou didst create of clay.",
          reference: "Surah Sad · verse 76 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His creation and honoring - An ancient enmity",
        text: "So Allah expelled him from Paradise and cursed him until the Day of Judgment. Iblis declared his enmity toward Adam and his offspring and vowed to mislead them, and so began an enmity that never ends.",
        ayah: {
          text: "He said: Then go thou forth from hence, for lo! thou art outcast. And lo! the curse shall be upon thee till the Day of Judgment.",
          reference: "Surah Al-Hijr · verses 34-35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His wife and the life in the Garden - The creation of Hawwa",
        text: "Allah created Adam's wife Hawwa (Eve) so that he could find comfort in her. They were the first family in human history, and from them all people descend.",
        ayah: {
          text: "And (unto man): O Adam! Dwell thou and thy wife in the Garden and eat from whence ye will, but come not nigh this tree lest ye become wrong-doers.",
          reference: "Surah Al-A'raf · verse 19 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His wife and the life in the Garden - Dwelling in the Garden",
        text: "Allah settled them in the Garden and permitted them to eat freely of it wherever they wished, and He forbade them a single tree, saying: Do not approach this tree, lest you become wrongdoers.",
        ayah: {
          text: "And We said: O Adam! Dwell thou and thy wife in the Garden, and eat ye freely (of the fruits) thereof where ye will; but come not nigh this tree lest ye become wrong-doers.",
          reference: "Surah Al-Baqarah · verse 35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His wife and the life in the Garden - Complete bliss",
        text: "And Allah secured four guarantees for them in it, saying: You shall not hunger therein nor be naked, and you shall not thirst therein nor suffer the sun's heat.",
        ayah: {
          text: "It is (vouchsafed) unto thee that thou hungerest not therein nor art naked, And that thou thirstest not therein nor art exposed to the sun's heat.",
          reference: "Surah Ta-Ha · verses 118-119 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His wife and the life in the Garden - Allah's command and man's choice",
        text: "Then Allah left the choice to them: He neither compelled them to obey nor forcibly prevented them from disobeying, and with this choice come reward and punishment.",
      },
      {
        title: "Chapter 2: His wife and the life in the Garden - An early warning",
        text: "And before anything else, Allah warned them about Iblis, saying: This is an enemy to you and to your wife, so do not let him drive you both out of the Garden, or you will come to toil.",
        ayah: {
          text: "Therefor we said: O Adam! This is an enemy unto thee and unto thy wife, so let him not drive you both out of the Garden so that thou come to toil.",
          reference: "Surah Ta-Ha · verse 117 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The trial and the repentance - The whisper",
        text: "Satan whispered to them and claimed that the tree would make them angels or immortals, and he swore to them that he was a sincere adviser.",
        ayah: {
          text: "Then Satan whispered to them that he might manifest unto them that which was hidden from them of their shame, and he said: Your Lord forbade you from this tree only lest ye should become angels or become of the immortals.",
          reference: "Surah Al-A'raf · verse 20 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The trial and the repentance - Falling into error",
        text: "So they ate from the tree, and their nakedness became apparent to them, and they began covering themselves with the leaves of the Garden. Adam disobeyed his Lord and went astray.",
        ayah: {
          text: "Then they twain ate thereof, so that their shame became apparent unto them, and they began to hide by heaping on themselves some of the leaves of the Garden. And Adam disobeyed his Lord, so went astray.",
          reference: "Surah Ta-Ha · verse 121 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The trial and the repentance - Confession, not excuses",
        text: "Adam did not argue and did not make excuses; he and his wife admitted their error and said: Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy on us, we will surely be among the losers.",
        ayah: {
          text: "They said: Our Lord! We have wronged ourselves. If thou forgive us not and have not mercy on us, surely we are of the lost!",
          reference: "Surah Al-A'raf · verse 23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The trial and the repentance - Repentance accepted",
        text: "Then Adam received words from his Lord, and He turned to him in forgiveness; indeed, He is the Accepting of Repentance, the Merciful.",
        ayah: {
          text: "Then Adam received from his Lord words (of revelation), and He relented toward him. Lo! He is the relenting, the Merciful.",
          reference: "Surah Al-Baqarah · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The trial and the repentance - A new beginning",
        text: "Then Allah sent them down to the earth to cultivate it, and promised them that whenever guidance came to them from Him, whoever followed His guidance would have no fear, nor would they grieve.",
        ayah: {
          text: "We said: Go down, all of you, from hence; but verily there cometh unto you from Me a guidance; and whoso followeth My guidance, there shall no fear come upon them neither shall they grieve.",
          reference: "Surah Al-Baqarah · verse 38 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: His two sons and his death - The two brothers' offering",
        text: "Adam had two sons, each of whom offered a sacrifice to Allah. It was accepted from the God-fearing one and not from the other, for acceptance is by taqwa, not by the thing offered.",
        ayah: {
          text: "But recite unto them with truth the tale of the two sons of Adam, how they offered each a sacrifice, and it was accepted from the one of them and it was not accepted from the other. (The one) said: I will surely kill thee. (The other) answered: Allah accepteth only from those who ward off (evil).",
          reference: "Surah Al-Ma'idah · verse 27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: His two sons and his death - The brother's threat",
        text: "The other grew angry and said: I will surely kill you. His brother said: Even if you stretch out your hand against me to kill me, I will not stretch out my hand against you to kill you; I fear Allah, Lord of the worlds.",
        ayah: {
          text: "Even if thou stretch out thy hand against me to kill me, I shall not stretch out my hand against thee to kill thee, lo! I fear Allah, the Lord of the Worlds.",
          reference: "Surah Al-Ma'idah · verse 28 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: His two sons and his death - The first crime on earth",
        text: "His soul made the killing of his brother seem fair to him, so he killed him and became one of the losers. This was the first murder in human history.",
        ayah: {
          text: "But (the other's) mind imposed on him the killing of his brother, so he slew him and became one of the losers.",
          reference: "Surah Al-Ma'idah · verse 30 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: His two sons and his death - The raven's lesson",
        text: "Allah sent a raven scratching up the ground to show him how to hide his brother's corpse. He said: Woe to me! Am I unable even to be like this raven? And he became one of the remorseful, but his remorse did not benefit him.",
        ayah: {
          text: "Then Allah sent a raven scratching up the ground, to show him how to hide his brother's naked corpse. He said: Woe unto me! Am I not able to be as this raven and so hide my brother's naked corpse? And he became repentant.",
          reference: "Surah Al-Ma'idah · verse 31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: His two sons and his death - The death of Adam",
        text: "Ibn Kathir mentions, from the reports of the Children of Israel (and Allah knows best their authenticity): Adam lived on after that, teaching his offspring what Allah had taught him. When his death approached, he charged his son Sheeth (Seth), taught him the times of night and day and their worship, and told him that the Flood would come afterward. Then he passed away, peace be upon him.",
      },
    ],
    lessons: [
      {
        text: "Allah's wisdom is above our knowledge: Allah told the angels, I know what you do not know. The angels' question was not an objection but a request to understand.",
        application: "If you do not understand the wisdom behind one of Allah's decrees, trust that He has a wisdom you cannot see right now, and ask in order to learn, not to object.",
      },
      {
        text: "Knowledge is an honor: Allah taught Adam all the names, then presented them to the angels and they could not name them; knowledge was the secret of the son of Adam's honor.",
        application: "Set a fixed time for learning every day, even if small, for knowledge is a means of your honor, not a mere hobby.",
      },
      {
        text: "The danger of pride: Iblis was arrogant and said, I am better than him; You created me from fire and created him from clay. Pride was the first sin by which Allah was disobeyed.",
        application: "If it crosses your mind that you are better than someone, remember Iblis; true merit is by taqwa, not by origin and lineage.",
      },
      {
        text: "Family is a comfort: Allah created Adam's wife Hawwa so that he could find comfort in her; the first family in history was built on tranquility, not on conflict.",
        application: "Make your home a place of comfort and reassurance for your family, not a place of quarreling and strife.",
      },
      {
        text: "Clear limits protect their keeper: Allah permitted them the whole Garden and forbade them a single tree, saying: Do not approach this tree. Whoever knows his limits stays safe.",
        application: "Set clear limits for yourself in whatever harms you; staying away from the first step is easier than resisting the last step.",
      },
      {
        text: "Never feel safe from a declared enemy: Allah warned them, saying: This is an enemy to you and to your wife. A declared enemy is never to be trusted, however much good advice he pretends to give.",
        application: "Do not trust someone who has declared his enmity toward you, however sweet his words, and always remember who your real enemy is.",
      },
      {
        text: "Confession is the door of repentance: Adam did not argue and did not excuse himself; he and his wife admitted the error, then Adam received words from his Lord and He turned to him in forgiveness.",
        application: "When you make a mistake, resist your urge to justify yourself: say I was wrong, without additions, and ask for forgiveness at once.",
      },
      {
        text: "Swearing is the deceiver's tool: Satan claimed the tree would make them angels or immortals and swore he was a sincere adviser; frequent oaths are a mark of deception.",
        application: "Do not be impressed by someone who keeps swearing oaths to convince you of what harms you; look at the deed, not the oath.",
      },
      {
        text: "Repentance is a beginning, not an end: Allah sent them down to the earth to cultivate it, and promised that whoever follows His guidance will have no fear nor grieve.",
        application: "Do not let your mistake dishearten you; whoever repents has a whole new life of good deeds ahead of him.",
      },
      {
        text: "Acceptance is by taqwa: Allah accepted from the God-fearing one and not from the other; acceptance is by taqwa, not by the thing offered, however great it is.",
        application: "Before you offer any deed, ask yourself: am I mindful of Allah in it? Taqwa is the first condition of acceptance.",
      },
      {
        text: "Self-restraint in anger: the righteous brother said, I will not stretch out my hand against you to kill you; I fear Allah, Lord of the worlds. He did not answer evil with its like.",
        application: "When you are angry, hold back your hand and your tongue; the strong one is he who masters himself, not he who wrongs others.",
      },
      {
        text: "Envy is the first evil: the other grew angry and said, I will surely kill you, because Allah had accepted from his brother; envy opened the first door to murder on earth.",
        application: "If you see a blessing with someone else, pray for it to be blessed for him and ask Allah of His bounty, and do not let envy corrupt your heart.",
      },
      {
        text: "A will before departure: when death approached Adam, he charged his son Sheeth and taught him the times of night and day and their worship, keen to leave a righteous successor who would carry knowledge after him.",
        application: "Think about what you will leave behind: knowledge that benefits, or a righteous child who prays for you.",
      },
    ],
  },
  "nuh": {
    title: "Nuh (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: His upbringing and his people - The first messenger to earth",
        text: "After Adam and Sheeth, people remained on tawhid for generations, until the righteous among them died. Then Satan whispered to them to make images to remember them by, and later they worshipped those images instead of Allah. Nuh was the first messenger Allah sent to the people of the earth.",
        ayah: {
          text: "Lo! We sent Noah unto his people (saying): Warn thy people ere the painful doom come unto them.",
          reference: "Surah Nuh · verse 1 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - The people's idols",
        text: "His people worshipped five idols they named Wadd, Suwa', Yaghuth, Ya'uq and Nasr. These were originally the names of righteous men who died; the people made their images and then worshipped them.",
        ayah: {
          text: "And they have said: Forsake not your gods. Forsake not Wadd, nor Suwa', nor Yaghuth and Ya'uq and Nasr.",
          reference: "Surah Nuh · verse 23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - Nuh's mission",
        text: "So Allah sent Nuh among them, from themselves, and he said to them: O my people, worship Allah; you have no god other than Him. I fear for you the punishment of a tremendous Day.",
        ayah: {
          text: "We sent Noah (of old) unto his people, and he said: O my people! Serve Allah. Ye have no other Allah save Him. Lo! I fear for you the retribution of an Awful Day.",
          reference: "Surah Al-A'raf · verse 59 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - The deniers' answer",
        text: "The notables of his people said to him: We see you as only a man like us, and we see that only the lowliest among us follow you, and we see no merit in you over us; rather, we think you are liars.",
        ayah: {
          text: "The chieftains of his folk, who disbelieved, said: We see thee but a mortal like us, and we see not that any follow thee save the most abject among us, without reflection. We behold in you no merit above us - nay, we deem you liars.",
          reference: "Surah Hud · verse 27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - The sincere adviser's answer",
        text: "Nuh answered them as the messengers answer: I convey to you the messages of my Lord and advise you sincerely, and I know from Allah what you do not know. He was eloquent, sincere, and the most knowledgeable of people about Allah.",
        ayah: {
          text: "I convey unto you the messages of my Lord and give good counsel unto you, and know from Allah that which ye know not.",
          reference: "Surah Al-A'raf · verse 62 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call night and day - Long patience",
        text: "Nuh stayed among his people for a thousand years minus fifty, calling them to Allah. Only a few believed with him, yet he never despaired and never abandoned his call.",
        ayah: {
          text: "And verily we sent Noah (as Our messenger) unto his folk, and he continued with them for a thousand years save fifty years; and the flood engulfed them, for they were wrong-doers.",
          reference: "Surah Al-Ankabut · verse 14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call night and day - The arts of calling",
        text: "Nuh said: My Lord, I called my people night and day, and my call only increased them in flight. Whenever I called them so that You would forgive them, they put their fingers in their ears, covered themselves with their garments, persisted, and were most arrogant. Then I called them openly and in secret.",
        ayah: {
          text: "He said: My Lord! Lo! I have called unto my people night and day But all my calling doth but add to their repugnance; And lo! whenever I call unto them that Thou mayst pardon them they thrust their fingers in their ears and cover themselves with their garments and persist (in their refusal) and magnify themselves in pride.",
          reference: "Surah Nuh · verses 5-7 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call night and day - The good news of forgiveness",
        text: "And he said to them: Seek your Lord's forgiveness; He is ever forgiving. He will send the sky upon you in abundant rain, support you with wealth and sons, and make for you gardens and rivers.",
        ayah: {
          text: "And I have said: Seek pardon of your Lord. Lo! He was ever Forgiving. He will let loose the sky for you in plenteous rain, And will help you with wealth and sons, and will assign unto you Gardens and will assign unto you rivers.",
          reference: "Surah Nuh · verses 10-12 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call night and day - The people's persistence",
        text: "But the people persisted in denial and arrogance, saying to one another: Do not abandon your gods. They inherited misguidance generation after generation until it was imprinted on them.",
      },
      {
        title: "Chapter 2: His call night and day - Despairing of them",
        text: "When Nuh despaired of their reform and saw there was no good in them, he supplicated against them, saying: My Lord, leave not one of the disbelievers in the land. If You leave them, they will mislead Your servants and beget none but wicked disbelievers.",
        ayah: {
          text: "And Noah said: My Lord! Leave not one of the disbelievers in the land. If Thou shouldst leave them, they will mislead Thy slaves and will beget none save lewd ingrates.",
          reference: "Surah Nuh · verses 26-27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ship and the Flood - Building the ark",
        text: "Allah revealed to Nuh: Build the ship under Our eyes and by Our inspiration, and do not plead with Me for those who did wrong; they will be drowned. So he began building the ship.",
        ayah: {
          text: "Build the ship under Our eyes and by Our inspiration, and speak not unto Me on behalf of those who do wrong. Lo! they will be drowned.",
          reference: "Surah Hud · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ship and the Flood - The people's mockery",
        text: "Whenever notables of his people passed by him, they mocked him. He said: If you mock us, we will mock you as you mock, and you will soon know upon whom comes a punishment that disgraces him.",
        ayah: {
          text: "And he was building the ship, and every time that chieftains of his people passed him, they made mock of him. He said: Though ye make mock of Us, yet We mock at you even as ye mock; And ye shall know to whom a punishment that will confound him cometh, and upon whom a lasting doom will fall.",
          reference: "Surah Hud · verses 38-39 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ship and the Flood - The oven gushes",
        text: "Until, when Our command came and the oven gushed forth, We said: Load in it two of every kind, a pair, and your family - except those against whom the word has already gone forth - and those who believe. And only a few believed with him.",
        ayah: {
          text: "(Thus it was) till, when Our commandment came to pass and the oven gushed forth water, We said: Load therein two of every kind, a pair (the male and female), and thy household, save him against whom the word hath gone forth already, and those who believe. And but a few were they who believed with him.",
          reference: "Surah Hud · verse 40 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ship and the Flood - Calling his son",
        text: "And the ship sailed with them amid waves like mountains. Nuh called out to his son, who stood apart: O my son, ride with us and do not be with the disbelievers. He said: I will take refuge on a mountain that will protect me from the water. And the wave came between them, so he was among the drowned.",
        ayah: {
          text: "And it sailed with them amid waves like mountains, and Noah cried unto his son - and he was standing aloof - O my son! Come ride with us, and be not with the disbelievers. He said: I shall betake me to some mountain that will save me from the water. (Noah) said: This day there is none that saveth from the commandment of Allah save him on whom He hath had mercy. And the wave came in between them, so he was among the drowned.",
          reference: "Surah Hud · verses 42-43 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ship and the Flood - Not of your family",
        text: "And Nuh called upon his Lord and said: My Lord, my son is of my family, and Your promise is the truth. Allah said: O Nuh, he is not of your family; his conduct is unrighteous. So Nuh apologized to his Lord and sought His forgiveness.",
        ayah: {
          text: "And Noah cried unto his Lord and said: My Lord! Lo! my son is of my household! Surely Thy promise is the truth and Thou are the Most Just of Judges. He said: O Noah! Lo! he is not of thy household; lo! he is of evil conduct, so ask not of Me that whereof thou hast no knowledge. I admonish thee lest thou be among the ignorant. He said: My Lord! Lo! in Thee do I seek refuge (from the sin) that I should ask of Thee that whereof I have no knowledge. Unless Thou forgive me and have mercy on me I shall be among the lost.",
          reference: "Surah Hud · verses 45-47 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Al-Judi and after the Flood - The end of the Flood",
        text: "And it was said: O earth, swallow your water, and O sky, clear away. The water subsided, the matter was concluded, and the ship came to rest on Al-Judi, and it was said: Away with the wrongdoing people.",
        ayah: {
          text: "And it was said: O earth! Swallow thy water and, O sky! be cleared of clouds! And the water was made to subside. And the commandment was fulfilled. And it (the ship) came to rest upon (the mount) Al-Judi and it was said: A far removal for wrongdoing folk!",
          reference: "Surah Hud · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Al-Judi and after the Flood - Coming out in peace",
        text: "And it was said: O Nuh, disembark with peace from Us and blessings upon you and upon communities from those with you. Nuh and the believers with him came out. The verse does not specify their number; it was said they were eighty men with their families, related by Ibn Abbas. And Allah left not one of the disbelievers in the land.",
        ayah: {
          text: "It was said (unto him): O Noah! Go thou down (from the mountain) with peace from Us and blessings upon thee and some nations (that will spring) from those with thee. (There will be other) nations unto whom We shall give enjoyment a long while and then a painful doom from Us will overtake them.",
          reference: "Surah Hud · verse 48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Al-Judi and after the Flood - A grateful servant",
        text: "From Nuh's offspring and those with him came all people after the Flood, and Nuh was a most grateful servant of Allah, practicing all kinds of obedience in heart, word and deed.",
        ayah: {
          text: "(They were) the seed of those whom We carried (in the ship) along with Noah. Lo! he was a grateful slave.",
          reference: "Surah Al-Isra · verse 3 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Al-Judi and after the Flood - Nuh's will",
        text: "When death approached Nuh, he charged his son, saying: I command you with two things and forbid you two things. I command you with La ilaha illa Allah and Subhan Allah wa bihamdihi, and I forbid you shirk and pride.",
      },
      {
        title: "Chapter 4: Al-Judi and after the Flood - Peace be upon Nuh",
        text: "Allah mentioned him in His Book with peace among all peoples until the Day of Resurrection; whoever does good, Allah preserves good praise for him.",
        ayah: {
          text: "Peace be unto Noah among the peoples! Lo! thus do We reward the good. Lo! he is one of Our believing slaves.",
          reference: "Surah As-Saffat · verses 79-81 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Beware the first step: when the righteous died, Satan whispered to the people to make images to remember them by, and later they worshipped them; shirk began with exaggeration in loving the righteous.",
        application: "Watch for small steps that look good but end in falsehood, and ask yourself: where does this road lead me?",
      },
      {
        text: "Do not look down on anyone: the notables of the people said, We see that only the lowliest among us follow you, so they despised Nuh's followers for their poverty, while those followers were nobler before Allah than them.",
        application: "A person's worth with Allah is by his taqwa, not by his money or position, so never belittle anyone for his poverty.",
      },
      {
        text: "Sincere advice is the caller's duty: Allah sent Nuh among them, from themselves, and he said, O my people, worship Allah; you have no god other than Him, and he kept advising them despite their denial.",
        application: "Advise those around you with gentleness and honesty, and do not let their reaction stop you from conveying the message well.",
      },
      {
        text: "Patience that lasts in calling: Nuh stayed among his people a thousand years minus fifty, calling them to Allah, and only a few believed with him, yet he did not lose heart and did not despair.",
        application: "Do not cut off your good work because results are delayed; the outcome is with Allah, and persistence is your part.",
      },
      {
        text: "Varying the approach: Nuh said, I called my people night and day, and my call only increased them in flight, then I called them openly and in secret; he tried every possible road.",
        application: "If one approach does not work in advice or work, try another, and do not repeat what has proven to fail.",
      },
      {
        text: "Istighfar is the key to provision: he said to them, Seek your Lord's forgiveness; He is ever forgiving; He will send the sky upon you in abundant rain and support you with wealth and sons; he linked istighfar to ample provision.",
        application: "Say istighfar often in your day; it is a cause of forgiveness and ample provision together.",
      },
      {
        text: "Working in obedience even if people mock: he kept building the ship while notables of his people passed by and mocked him; their mockery did not turn him away from obeying his Lord.",
        application: "If people mock your commitment to obeying Allah, stand firm; the good end belongs to the God-fearing.",
      },
      {
        text: "Salvation is by faith, not kinship: Nuh called his son, O my son, ride with us and do not be with the disbelievers, but he refused and drowned, and Allah said: O Nuh, he is not of your family.",
        application: "Do not rely on kinship or company to save you; every person is saved by his own deeds and faith.",
      },
      {
        text: "Hastening to istighfar: Nuh apologized to his Lord and sought His forgiveness after asking about his son; the prophets rush to istighfar at every slip.",
        application: "If it becomes clear to you that you did wrong in a situation, apologize and seek forgiveness at once, and do not let pride delay you.",
      },
      {
        text: "Gratitude after deliverance: Nuh and the believers with him came out safe, and Nuh was a most grateful servant of Allah, practicing all kinds of obedience; whoever is delivered from an affliction should give thanks.",
        application: "When a worry or an illness lifts from you, do not settle for joy alone; thank Allah in heart, tongue and deed.",
      },
      {
        text: "The will of tawhid: when death approached Nuh, he charged his son: I command you with La ilaha illa Allah and Subhan Allah wa bihamdihi, and I forbid you shirk and pride.",
        application: "Charge your family with the most precious thing you have: tawhid and dhikr; it is the treasure that never perishes.",
      },
      {
        text: "Good praise remains: Allah mentioned him in His Book with peace among all peoples until the Day of Resurrection; whoever does good, Allah preserves good praise for him on earth.",
        application: "Do what you would want to be remembered for after you; a good reputation is the fruit of good work.",
      },
    ],
  },
  "ibrahim": {
    title: "Ibrahim (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: His upbringing and his people - In an age of ignorance",
        text: "Ibrahim was born in the time of Nimrod ibn Canaan, king of Babylon, a tyrannical king who transgressed in the land. All the people worshipped stars and idols; no monotheist remained on the face of the earth except Ibrahim, his wife, and his nephew Lut.",
      },
      {
        title: "Chapter 1: His upbringing and his people - His father Azar",
        text: "His father Azar was one of the idol makers. Ibrahim said to him: O my father, do you take idols as gods? I see you and your people in clear error.",
        ayah: {
          text: "(Remember) when Abraham said unto his father Azar: Takest thou idols for gods? Lo! I see thee and thy folk in error manifest.",
          reference: "Surah Al-An'am · verse 74 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - The kingdom of the heavens and the earth",
        text: "And Allah showed him the kingdom of the heavens and the earth so that he would be among the certain. He looked at the star, the moon and the sun, and found them all setting, vanishing and going away, so he said: I do not love things that set.",
        ayah: {
          text: "When the night grew dark upon him he beheld a star. He said: This is my Lord. But when it set, he said: I love not things that set. And when he saw the moon uprising, he exclaimed: This is my Lord. But when it set, he said: Unless my Lord guide me, I surely shall become one of the folk who are astray. And when he saw the sun uprising, he cried: This is my Lord! This is greater! And when it set he exclaimed: O my people! Lo! I am free from all that ye associate (with Him).",
          reference: "Surah Al-An'am · verses 76-78 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - I have turned my face",
        text: "Then he declared his faith openly, saying: I have turned my face to Him who created the heavens and the earth, as one upright, and I am not of the idolaters.",
        ayah: {
          text: "Lo! I have turned my face toward Him Who created the heavens and the earth, as one by nature upright, and I am not of the idolaters.",
          reference: "Surah Al-An'am · verse 79 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his people - The firmness of the certain",
        text: "His people argued with him about Allah, and he said: Do you argue with me about Allah when He has guided me? I do not fear what you associate with Him, unless my Lord wills something. So he rebutted their argument with the firmness of the certain.",
        ayah: {
          text: "His people argued with him. He said: Dispute ye with me concerning Allah when He hath guided me? I fear not at all that which ye set up beside Him unless my Lord willeth aught. My Lord includeth all things in His knowledge. Will ye not then remember? How should I fear that which ye set up beside Him, when ye fear not to set up beside Allah that for which He hath revealed unto you no warrant? Which of the two factions hath more right to safety? (Answer me that) if ye have knowledge.",
          reference: "Surah Al-An'am · verses 80-81 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call and the breaking of the idols - Advising his father",
        text: "He called his father with gentleness, saying: O my father, why do you worship what neither hears nor sees nor avails you anything? O my father, do not worship Satan; Satan has always been rebellious against the Most Merciful.",
        ayah: {
          text: "When he said unto his father: O my father! Why worshippest thou that which heareth not nor seeth, nor can in aught avail thee? O my father! Lo! there hath come unto me of knowledge that which came not unto thee. So follow me, and I will lead thee on a right path. O my father! Serve not the devil. Lo! the devil is a rebel unto the Beneficent.",
          reference: "Surah Maryam · verses 42-44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call and the breaking of the idols - The day of the festival",
        text: "The people had a festival on which they went out of the town. Ibrahim stayed behind them and said: I am sick. And they turned their backs and went away from him.",
        ayah: {
          text: "Then said: Lo! I feel sick! And they turned their backs and went away from him.",
          reference: "Surah As-Saffat · verses 89-90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call and the breaking of the idols - Breaking the idols",
        text: "He turned to their gods and said: Do you not eat? What is wrong with you that you do not speak? Then he turned upon them, striking with his right hand, and broke all the idols except their biggest one, so that they might return to it.",
        ayah: {
          text: "Then he reduced them to fragments, all save the chief of them, that haply they might have recourse to it.",
          reference: "Surah Al-Anbiya · verse 58 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call and the breaking of the idols - The confrontation",
        text: "They came to him in haste and said: Was it you who did this to our gods, O Ibrahim? He said: Rather, this biggest one of them did it; ask them, if they can speak.",
        ayah: {
          text: "They said: Is it thou who hast done this to our gods, O Abraham? He said: But this, their chief hath done it. So question them, if they can speak.",
          reference: "Surah Al-Anbiya · verses 62-63 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His call and the breaking of the idols - Admission, then stubbornness",
        text: "They returned to themselves and said: You yourselves are the wrongdoers. Then they hung their heads and said: You know well that these do not speak. They admitted the truth and then stubbornly rejected it.",
        ayah: {
          text: "Then gathered they apart and said: Lo! ye yourselves are the wrong-doers. And they were utterly confounded, and they said: Well thou knowest that these speak not.",
          reference: "Surah Al-Anbiya · verses 64-65 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The fire and the debate - The decision to burn",
        text: "The chiefs of the people gathered and said: Burn him and support your gods, if you will act. Build for him a structure and fling him into the blazing fire.",
        ayah: {
          text: "They said: Build for him a building and fling him in the red-hotfire.",
          reference: "Surah As-Saffat · verse 97 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The fire and the debate - A plot returned",
        text: "They wished to set a snare for him, but Allah made them the lowest. The plotting of all of them failed before a single monotheist youth who put his trust in Allah.",
        ayah: {
          text: "And they wished to set a snare for him, but We made them the greater losers.",
          reference: "Surah Al-Anbiya · verse 70 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The fire and the debate - Coolness and peace",
        text: "They flung him into the great fire, and Allah said: O fire, be coolness and peace upon Ibrahim. It burned nothing of him, and he came out safe while his people watched.",
        ayah: {
          text: "We said: O fire, be coolness and peace for Abraham,",
          reference: "Surah Al-Anbiya · verse 69 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The fire and the debate - Debating the king",
        text: "Nimrod argued with Ibrahim about his Lord. Ibrahim said: My Lord is He who gives life and causes death. The king said: I give life and cause death. Ibrahim said: Allah brings the sun from the east, so bring it from the west. The disbeliever was dumbfounded.",
        ayah: {
          text: "Bethink thee of him who had an argument with Abraham about his Lord, because Allah had given him the kingdom; how, when Abraham said: My Lord is He Who giveth life and causeth death, he answered: I give life and cause death. Abraham said: Lo! Allah causeth the sun to rise in the East, so do thou cause it to come up from the West. Thus was the disbeliever abashed. And Allah guideth not wrongdoing folk.",
          reference: "Surah Al-Baqarah · verse 258 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The fire and the debate - Peace be upon Ibrahim",
        text: "And Allah saved him, and Lut, bringing them to the blessed land, and Allah left upon him good praise among later generations: Peace be upon Ibrahim in every generation.",
        ayah: {
          text: "And We left for him among the later folk (the salutation): Peace be unto Abraham! Thus do We reward the good. Lo! he is one of Our believing slaves.",
          reference: "Surah As-Saffat · verses 108-111 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The emigration and his sons - Emigrating to the Levant",
        text: "Ibrahim emigrated from the land of Babylon to the Levant, and Allah revealed to him: I am making this land for your descendants after you. So he built an altar for Allah in gratitude for this blessing.",
      },
      {
        title: "Chapter 4: The emigration and his sons - Three words",
        text: "The Prophet, peace and blessings be upon him, said: Ibrahim said three words, and in each of them he only deflected from the religion of Allah: he said, I am sick; he said, Rather, this biggest one of them did it; and he said to the king when he wanted his wife: She is my sister.",
      },
      {
        title: "Chapter 4: The emigration and his sons - The birth of Ismail",
        text: "Hajar gave birth to Ismail; it was said Ibrahim was eighty-six years old at the time, and he rejoiced greatly after a long wait.",
      },
      {
        title: "Chapter 4: The emigration and his sons - The vision",
        text: "When Ismail reached the age of striving, Ibrahim said: O my son, I see in a dream that I am sacrificing you; so look, what do you think? He said: O my father, do what you are commanded; you will find me, Allah willing, among the patient.",
        ayah: {
          text: "And when (his son) was old enough to walk with him, (Abraham) said: O my dear son, I have seen in a dream that I must sacrifice thee. So look, what thinkest thou? He said: O my father! Do that which thou art commanded. Allah willing, thou shalt find me of the steadfast.",
          reference: "Surah As-Saffat · verse 102 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The emigration and his sons - The ransom",
        text: "When they had both submitted, and he had laid him down on his forehead, Allah called out to Ibrahim: O Ibrahim, you have fulfilled the vision. And He ransomed him with a tremendous sacrifice: a horned ram that descended upon him from Thabir, and he slaughtered it in place of his son.",
        ayah: {
          text: "Then, when they had both surrendered (to Allah), and he had flung him down upon his face, We called unto him: O Abraham! Thou hast already fulfilled the vision. Lo! thus do We reward the good. Lo! that verily was a clear test. Then We ransomed him with a tremendous victim.",
          reference: "Surah As-Saffat · verses 103-107 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The emigration and his sons - The good news of Ishaq",
        text: "And Allah gave Ibrahim the good news of Ishaq from his wife Sarah while he was an old man, and he fell prostrate to Allah in gratitude. It was said Ismail was thirteen years old that day.",
        ayah: {
          text: "And we gave him tidings of the birth of Isaac, a prophet of the righteous.",
          reference: "Surah As-Saffat · verse 112 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - Hajar and Ismail in Makkah",
        text: "Ibrahim brought Hajar and her son Ismail while she was nursing him, and left them by the House, by a tree above Zamzam, when there was nobody in Makkah and no water in it. Then he supplicated to his Lord for them.",
        ayah: {
          text: "Our Lord! Lo! I have settled some of my posterity in an uncultivable valley near unto Thy holy House, our Lord! that they may establish proper worship; so incline some hearts of men that they may yearn toward them, and provide Thou them with fruits in order that they may be thankful.",
          reference: "Surah Ibrahim · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - Raising the foundations",
        text: "When Ismail grew up, Allah commanded Ibrahim and his son to raise the foundations of the House. Ismail would bring the stones and Ibrahim would build, both saying: Our Lord, accept from us; You are the All-Hearing, the All-Knowing.",
        ayah: {
          text: "And when Abraham and Ishmael were raising the foundations of the House, (Abraham prayed): Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower.",
          reference: "Surah Al-Baqarah · verse 127 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - Ibrahim's supplication",
        text: "And while building, Ibrahim said: Our Lord, raise up among them a messenger from among them who will recite to them Your verses, teach them the Book and wisdom, and purify them; You are the Mighty, the Wise.",
        ayah: {
          text: "Our Lord! And raise up in their midst a messenger from among them who shall recite unto them Thy revelations, and shall instruct them in the Scripture and in wisdom and shall make them grow. Lo! Thou, only Thou, art the Mighty, Wise.",
          reference: "Surah Al-Baqarah · verse 129 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - The intimate friend of Allah",
        text: "Allah took Ibrahim as an intimate friend when He tested him with commands and he fulfilled them. He was asked: By what did my Lord take you as an intimate friend? He said: Because you give people and do not ask them. He was the leader of the upright and the father of the prophets.",
        ayah: {
          text: "And (remember) when his Lord tried Abraham with (His) commands, and he fulfilled them, He said: Lo! I have appointed thee a leader for mankind. (Abraham) said: And of my offspring (will there be leaders)? He said: My covenant includeth not wrong-doers.",
          reference: "Surah Al-Baqarah · verse 124 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - Upright, submitting",
        text: "And Allah cleared him of all shirk; he was upright, submitting to Allah, and was never among the idolaters, nor was he a Jew or a Christian.",
        ayah: {
          text: "Abraham was not a Jew, nor yet a Christian; but he was an upright man who had surrendered (to Allah), and he was not of the idolaters.",
          reference: "Surah Aal Imran · verse 67 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Building the House and the conclusion - The death of Ibrahim",
        text: "Ibrahim was circumcised when he was eighty years old, as in Sahih Muslim. Then he passed away, peace be upon him, leaving descendants among whom were prophethood and the Scripture; every Book sent down after him came upon a prophet from his offspring.",
        ayah: {
          text: "And We bestowed on him Isaac and Jacob, and We established the prophethood and the Scripture among his seed, and We gave him his reward in the world, and lo! in the Hereafter he verily is among the righteous.",
          reference: "Surah Al-Ankabut · verse 27 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Truth before courtesy: he said to his father, I see you and your people in clear error; he opposed his father and his people on the greatest matter for the sake of the truth.",
        application: "Advise your parents and family gently, but never join them in a falsehood that angers Allah.",
      },
      {
        text: "The proof of fitrah: he looked at the star, the moon and the sun and found them all setting and vanishing, so he said, I do not love things that set; what fades away does not deserve worship.",
        application: "Think about what you magnify in your life: does it last or does it fade? The heart deserves only the Everlasting who never perishes.",
      },
      {
        text: "The believer's frankness: he declared his faith openly, saying, I have turned my face to Him who created the heavens and the earth, as one upright, and I am not of the idolaters.",
        application: "Do not fear showing your religion with good manners and confidence; the believer is proud of his tawhid and not ashamed of it.",
      },
      {
        text: "Gentleness with one's parent: he called his father gently, saying, O my father, why do you worship what neither hears nor sees nor avails you anything; he advised him with the kindest words while his father remained in error.",
        application: "When you advise your parents, choose the gentlest and best words; their right is great however much they oppose you.",
      },
      {
        text: "Proof before volume: he broke all the idols except their biggest one, so that they might return to it; he established the proof against them from their own work, not from his words.",
        application: "In dialogue, use questions and evidence instead of shouting; a calm proof convinces more than anger.",
      },
      {
        text: "Stubbornness after knowing: they returned to themselves and said, You yourselves are the wrongdoers, then hung their heads; they knew the truth and then refused it.",
        application: "If the truth becomes clear to you in a discussion, commit to it at once; stubbornness after knowing is the ugliest form of ignorance.",
      },
      {
        text: "Reliance on Allah puts out fire: Allah said, O fire, be coolness and peace upon Ibrahim, and it burned nothing of him; whoever makes Allah with him, no one can harm him.",
        application: "If fear surrounds you, say: Allah is sufficient for me, and rely on Him; the One who put out the fire for His intimate friend is able to suffice you.",
      },
      {
        text: "Proof cuts down the mighty: Ibrahim said, Allah brings the sun from the east, so bring it from the west, and the disbeliever was dumbfounded; the tyrant king was silenced before the proof.",
        application: "Learn the evidences of your religion and understand them; falsehood, however strong it looks, collapses before a single sound proof.",
      },
      {
        text: "Praise that remains: Allah left upon him good praise among later generations: Peace be upon Ibrahim in every generation until the Day of Resurrection.",
        application: "Do what will be remembered well after you; good praise is bought neither with money nor with position.",
      },
      {
        text: "Obedience without hesitation: Ibrahim said, O my son, I see in a dream that I am sacrificing you, and the son said, O my father, do what you are commanded; father and son surrendered the matter to Allah together.",
        application: "When it is clear to you that something pleases Allah, hasten to it, and do not let hesitation steal your life.",
      },
      {
        text: "Consulting one's children: Ibrahim did not hide the vision from his son but said, Look, what do you think? He included him in the greatest decision.",
        application: "Include your children in your decisions and listen to their opinions; that builds responsibility and confidence in them.",
      },
      {
        text: "The ransom comes with sincerity: when they had both submitted and he had laid him down on his forehead, Allah called out to Ibrahim that he had fulfilled the vision, and ransomed him with a tremendous sacrifice; whoever is sincere in intention, Allah spares him.",
        application: "Make your intention sincere for Allah in your deeds; Allah looks at the sincerity of your heart, not the size of what you offer.",
      },
      {
        text: "Work with supplication: Ismail would bring the stones and Ibrahim would build, both saying, Our Lord, accept from us; they combined serious work with asking Allah for acceptance.",
        application: "Complete your work with excellence, then ask Allah for acceptance; work without humility and supplication may be turned back on its doer.",
      },
      {
        text: "Giving without asking: he was asked, By what did my Lord take you as an intimate friend? He said: Because you give people and do not ask them; the friendship was by giving, not taking.",
        application: "Be a giver and do not ask people for much; the upper hand is better than the lower hand.",
      },
      {
        text: "The greatest inheritance: he left descendants among whom were prophethood and the Scripture; every prophet after him was from his children, and that is the merit of raising them on tawhid.",
        application: "The greatest thing you can leave your children is the true religion and righteous work; make them continue the path of good after you.",
      },
    ],
  },
  "yusuf": {
    title: "Yusuf (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: His upbringing and his vision - The son of Yaqub",
        text: "Yusuf ibn Yaqub ibn Ishaq ibn Ibrahim al-Khalil. He grew up in the house of prophethood, and he was the most beloved of his father Yaqub's children to him, for the righteousness, beauty and intelligence he saw in him.",
      },
      {
        title: "Chapter 1: His upbringing and his vision - The amazing vision",
        text: "Yusuf said to his father while he was small: O my father, I saw eleven planets and the sun and the moon; I saw them prostrating to me.",
        ayah: {
          text: "When Joseph said unto his father: O my father! Lo! I saw in a dream eleven planets and the sun and the moon, I saw them prostrating themselves unto me.",
          reference: "Surah Yusuf · verse 4 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his vision - The father's advice",
        text: "Yaqub understood the greatness of the vision and said to his son: O my son, do not relate your vision to your brothers, or they will plot against you; Satan is to man an open enemy.",
        ayah: {
          text: "He said: O my dear son! Tell not thy brethren of thy vision, lest they plot a plot against thee. Lo! Satan is for man an open foe.",
          reference: "Surah Yusuf · verse 5 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his vision - The brothers' envy",
        text: "Yusuf's brothers envied their young brother for their father's love for him, and said: Yusuf and his brother are dearer to our father than we are, though we are a strong group; our father is in clear error.",
        ayah: {
          text: "When they said: Verily Joseph and his brother are dearer to our father than we are, many though we be. Lo! our father is in plain aberration.",
          reference: "Surah Yusuf · verse 8 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His upbringing and his vision - Plotting evil",
        text: "They gathered to consult about him and said: Kill Yusuf, or cast him out to some land, so that your father's favor may be all yours, and after that you may become righteous people.",
        ayah: {
          text: "(One said): Kill Joseph or cast him to some (other) land, so that your father's favour may be all for you, and (that) ye may afterward be righteous folk.",
          reference: "Surah Yusuf · verse 9 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The well and the sale - The brothers' ruse",
        text: "His brothers came to their father asking permission: O our father, why do you not trust us with Yusuf when we are sincere advisers to him? Send him with us tomorrow to enjoy himself and play; we will take good care of him.",
        ayah: {
          text: "They said: O our father! Why wilt thou not trust us with Joseph, when lo! we are good friends to him? Send him with us to-morrow that he may enjoy himself and play. And lo! we shall take good care of him.",
          reference: "Surah Yusuf · verses 11-12 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The well and the sale - In the depth of the well",
        text: "When they took him away, they agreed to place him in the depth of the well, and they threw him into the well alone, a small child. And Allah revealed to him: You will tell them of this deed of theirs when they do not know you.",
        ayah: {
          text: "Then, when they led him off, and were of one mind that they should place him in the depth of the pit, We inspired in him: Thou wilt tell them of this deed of theirs when they know (thee) not.",
          reference: "Surah Yusuf · verse 15 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The well and the sale - The lying shirt",
        text: "They came to their father in the evening weeping, and they brought false blood on his shirt. Yaqub said: Rather, your souls have enticed you to do something; so beautiful patience, and Allah is the One whose help is sought against what you describe.",
        ayah: {
          text: "And they came with false blood on his shirt. He said: Nay, but your minds have beguiled you into something. (My course is) comely patience. And Allah it is Whose help is to be sought in that (predicament) which ye describe.",
          reference: "Surah Yusuf · verse 18 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The well and the sale - Good news! Here is a youth",
        text: "A traveling caravan passed by and sent its water-drawer; he let down his bucket into the well, and Yusuf clung to it. He called out: Good news! Here is a youth! And they concealed him as merchandise to sell.",
        ayah: {
          text: "And there came a caravan, and they sent their waterdrawer. He let down his pail (into the pit). He said: Good luck! Here is a youth. And they hid him as a treasure, and Allah was Aware of what they did.",
          reference: "Surah Yusuf · verse 19 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The well and the sale - A paltry price",
        text: "Yusuf was sold in Egypt for a paltry price, a few counted silver coins; they attached no value to him. The Aziz of Egypt bought him and said to his wife: Receive him honorably.",
        ayah: {
          text: "And they sold him for a low price, a number of silver coins; and they attached no value to him. And he of Egypt who purchased him said unto his wife: Receive him honourably. Perchance he may prove useful to us or we may adopt him as a son. Thus we established Joseph in the land that We might teach him the interpretation of events. And Allah was predominant in His career, but most of mankind know not.",
          reference: "Surah Yusuf · verses 20-21 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Chastity and prison - In the Aziz's house",
        text: "Yusuf grew up honored in the house of Egypt's Aziz, and when he reached his prime, Allah gave him wisdom and knowledge; thus does Allah reward the doers of good.",
        ayah: {
          text: "And when he reached his prime We gave him wisdom and knowledge. Thus We reward the good.",
          reference: "Surah Yusuf · verse 22 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Chastity and prison - The trial",
        text: "And the woman in whose house he was sought to seduce him; she bolted the doors and said: Come! He said: I seek refuge in Allah; my lord has treated me honorably; the wrongdoers never prosper.",
        ayah: {
          text: "And she, in whose house he was, asked of him an evil act. She bolted the doors and said: Come! He said: I seek refuge in Allah! Lo! he is my lord, who hath treated me honourably. Lo! wrong-doers never prosper.",
          reference: "Surah Yusuf · verse 23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Chastity and prison - The shirt from behind",
        text: "They raced to the door, and she tore his shirt from behind, and they found her master at the door. A witness from her own family testified: if his shirt is torn from the front, then she speaks truth and he is of the liars; and if it is torn from behind, then she has lied and he is of the truthful. So his innocence became clear.",
        ayah: {
          text: "(Joseph) said: She it was who asked of me an evil act. And a witness of her own folk testified: If his shirt is torn from before, then she speaketh truth and he is of the liars. And if his shirt is torn from behind, then she hath lied and he is of the truthful.",
          reference: "Surah Yusuf · verses 26-27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Chastity and prison - The women of the city",
        text: "The women of the city heard the news, so she sent for them, prepared a gathering for them, gave each of them a knife, and said: Come out before them! When they saw him they exalted him and cut their hands, saying: Allah forbid! This is no human being; this is none but a gracious angel.",
        ayah: {
          text: "And when she heard of their sly talk, she sent to them and prepared for them a cushioned couch (to lie on at the feast) and gave to every one of them a knife and said (to Joseph): Come out unto them! And when they saw him they exalted him and cut their hands, exclaiming: Allah Blameless! This is no a human being. This is not other than some gracious angel.",
          reference: "Surah Yusuf · verse 31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Chastity and prison - Prison is dearer to me",
        text: "The Aziz's wife insisted and threatened him with prison. Yusuf said: My Lord, prison is dearer to me than what they call me to. So he was imprisoned, innocent, patient, and seeking his reward with Allah.",
        ayah: {
          text: "He said: O my Lord! Prison is more dear than that unto which they urge me, and if Thou fend not off their wiles from me I shall incline unto them and become of the foolish.",
          reference: "Surah Yusuf · verse 33 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - The prison interpretation",
        text: "Two young men entered the prison with him, and they asked him about the interpretation of their dreams. He told them what they would come to before their food arrived, and said: This is part of what my Lord has taught me.",
        ayah: {
          text: "He said: The food which ye are given (daily) shall not come unto you but I shall tell you the interpretation ere it cometh unto you. This is of that which my Lord hath taught me. Lo! I have forsaken the religion of folk who believe not in Allah and are disbelievers in the Hereafter.",
          reference: "Surah Yusuf · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - Calling in prison",
        text: "Yusuf did not forget his call in prison; he said to his two companions: O my fellow prisoners, are many different lords better, or Allah, the One, the Irresistible? What you worship besides Him are only names you have named, you and your fathers.",
        ayah: {
          text: "O my fellow-prisoners! Are divers lords better, or Allah the One, Almighty? Those whom ye worship beside Him are but names which ye have named, ye and your fathers. Allah hath revealed no sanction for them. The decision rests with Allah only, Who hath commanded you that ye worship none save Him. This is the right religion, but most men know not.",
          reference: "Surah Yusuf · verses 39-40 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - The cupbearer forgets",
        text: "One of the two young men was saved and became the king's cupbearer. Yusuf said to him: Mention me to your master. But Satan made him forget to mention it to his master, so Yusuf stayed in prison for some years.",
        ayah: {
          text: "And he said unto him of the twain who he knew would be released: Mention me in the presence of thy lord. But Satan caused him to forget to mention it to his lord, so he (Joseph) stayed in prison for some years.",
          reference: "Surah Yusuf · verse 42 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - The king's dream",
        text: "The king of Egypt saw a dream that troubled him: seven fat cows being eaten by seven lean ones, and seven green ears of grain and others dry. The interpreters were unable to interpret it.",
        ayah: {
          text: "And the king said: Lo! I saw in a dream seven fat kine which seven lean were eating, and seven green ears of corn and other (seven) dry. O notables! Expound for me my vision, if ye can interpret dreams.",
          reference: "Surah Yusuf · verse 43 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - The true interpretation",
        text: "Then the cupbearer remembered Yusuf and sent to him. He interpreted the dream: You will sow seven years diligently, then seven hard years will come that will devour what you prepared for them, then after that will come a year in which people are given rain and in which they press.",
        ayah: {
          text: "He said: Ye shall sow seven years as usual, but that which ye reap, leave it in the ear, all save a little which ye eat. Then after that will come seven hard years which will devour all that ye have prepared for them, save a little of that which ye have stored. Then, after that, will come a year when the people will have plenteous crops and when they will press (wine and oil).",
          reference: "Surah Yusuf · verses 47-49 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The dream and the establishment - Established and trusted",
        text: "The king summoned him and spoke with him, and said: Today you are established and trusted with us. Yusuf said: Set me over the storehouses of the land; I am a skilled custodian. So Allah established him in Egypt.",
        ayah: {
          text: "And the king said: Bring him unto me that I may attach him to my person. And when he had talked with him he said: Lo! thou art to-day in our presence established and trusted. He said: Set me over the storehouses of the land. Lo! I am a skilled custodian.",
          reference: "Surah Yusuf · verses 54-55 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The brothers arrive",
        text: "Yusuf's brothers came to Egypt seeking provisions in the years of drought. They entered before him, and he recognized them while they did not know him; he honored them and prepared their supplies.",
        ayah: {
          text: "And Joseph's brethren came and presented themselves before him, and he knew them but they knew him not.",
          reference: "Surah Yusuf · verse 58 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The cup in the saddlebag",
        text: "When they asked for their brother Binyamin and returned with him, Yusuf placed the drinking-cup in his brother's saddlebag, then a crier announced: O camel-riders, you are thieves! So he kept his brother with him, by Allah's permission.",
        ayah: {
          text: "And when he provided them with their provision, he put the drinking-cup in his brother's saddlebag, and then a crier cried: O camel-riders! Lo! ye are surely thieves!",
          reference: "Surah Yusuf · verse 70 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The shirt and the sight",
        text: "Yaqub went on with his grief until his eyes turned white from sorrow, and he was suppressing his anguish. When the bearer of glad tidings came with Yusuf's shirt and laid it on his face, he saw again, and said: Did I not tell you that I know from Allah what you do not know?",
        ayah: {
          text: "Then, when the bearer of glad tidings came, he laid it on his face and he became a seer once more. He said: Said I not unto you that I know from Allah that which ye know not?",
          reference: "Surah Yusuf · verse 96 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The reunion",
        text: "Yaqub and his family came to Egypt. When they entered before Yusuf, he took his parents to himself and said: Enter Egypt, Allah willing, in safety. And he raised his parents upon the dais, and they fell down prostrate before him.",
        ayah: {
          text: "And when they came in before Joseph, he took his parents unto him, and said: Come into Egypt safe, if Allah will! And he placed his parents on the dais and they fell down before him prostrate, and he said: O my father! This is the interpretation of my dream of old. My Lord hath made it true, and He hath shown me kindness, since He took me out of the prison and hath brought you from the desert after Satan had made strife between me and my brethren. Lo! my Lord is tender unto whom He will. He is the Knower, the Wise.",
          reference: "Surah Yusuf · verses 99-100 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The noble pardon",
        text: "And Yusuf said to his brothers: No blame rests on you today; may Allah forgive you, and He is the Most Merciful of those who show mercy. He pardoned those who had wronged him in his childhood, while he was the powerful king.",
        ayah: {
          text: "He said: Have no fear this day! May Allah forgive you, and He is the Most Merciful of those who show mercy.",
          reference: "Surah Yusuf · verse 92 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The reunion and the pardon - The completion of the blessing",
        text: "And Yusuf said: My Lord, You have given me something of sovereignty and taught me something of the interpretation of events. Creator of the heavens and the earth, You are my Protecting Guardian in this world and the Hereafter; make me die as a Muslim and join me with the righteous.",
        ayah: {
          text: "O my Lord! Thou hast given me (something) of sovereignty and hast taught me (something) of the interpretation of events - Creator of the heavens and the earth! Thou art my Protecting Guardian in the world and the Hereafter. Make me to die muslim (unto Thee), and join me to the righteous.",
          reference: "Surah Yusuf · verse 101 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Keeping quiet about what stirs envy: Yaqub said, O my son, do not relate your vision to your brothers, or they will plot against you; blessings are not to be told to everyone.",
        application: "Do not tell people about every blessing you receive; some hearts cannot bear your joy.",
      },
      {
        text: "Envy corrupts brotherhood: his brothers said, Yusuf and his brother are dearer to our father than we are, though we are a strong group; envy drove them to think ill of their brother.",
        application: "If you feel jealousy toward your brother or friend, pray for him and for the guidance of your own heart; envy consumes its owner before anyone else.",
      },
      {
        text: "A father's insight: Yaqub understood the greatness of the vision and advised his son to keep it quiet; a wise father reads the future and warns his children.",
        application: "Listen to your parents' advice in big matters; their experience sees what you do not see.",
      },
      {
        text: "Patience in affliction: Yaqub said, Rather, your souls have enticed you to do something; so beautiful patience. He resorted to beautiful patience, without panic and without complaining to people.",
        application: "At a calamity, make your complaint to Allah, not to people, and say: beautiful patience, and Allah is the One whose help is sought.",
      },
      {
        text: "Allah is with the wronged: Allah revealed to Yusuf at the bottom of the well, You will tell them of this deed of theirs when they do not know you; He gave him glad tidings of victory while he was in his hardest state.",
        application: "When the world closes in on you, remember Yusuf in the well; relief may be closer than you think.",
      },
      {
        text: "The wrongdoer's loss: Yusuf was sold for a paltry price, a few counted coins, and they attached no value to him; whoever wrongs others gains nothing but crumbs.",
        application: "Do not sell your principles for a paltry price; what angers Allah is worth nothing, whatever its price.",
      },
      {
        text: "Chastity when able: the woman in whose house he was sought to seduce him, and he said, I seek refuge in Allah; my lord has treated me honorably; he fled from indecency while a capable young man.",
        application: "If you are invited to a sin, flee to Allah and remember His blessing upon you; fleeing from temptation is courage, not cowardice.",
      },
      {
        text: "Innocence becomes clear: his shirt was torn from behind, and the shirt testified to his innocence; whoever is truthful with Allah, Allah makes for him proof of his affair.",
        application: "If you are accused while innocent, stand firm on the truth; Allah does not forsake the people of truthfulness.",
      },
      {
        text: "Prison is better than sin: Yusuf said, My Lord, prison is dearer to me than what they call me to; he chose the imprisonment of the body over the sin of the heart.",
        application: "Put Allah's pleasure above every tempting offer; the bitterness of staying away from sin is lighter than the torment of conscience.",
      },
      {
        text: "Calling everywhere: he said to his two companions, O my fellow prisoners, are many different lords better, or Allah, the One, the Irresistible; he called to tawhid while in prison.",
        application: "Do not let a situation pass without a word of good; you never know by which word someone is guided.",
      },
      {
        text: "Preparing for the future: he interpreted the dream, You will sow seven years diligently, then seven hard years will come, and ordered storing the grains for the years of drought.",
        application: "Save in times of plenty for times of need, and do not spend everything you earn.",
      },
      {
        text: "Trustworthiness is the key to establishment: Yusuf said, Set me over the storehouses of the land; I am a skilled custodian; he presented himself by his trustworthiness and knowledge, not by kinship.",
        application: "When you ask for responsibility, present your competence and trustworthiness, not your connections or relatives.",
      },
      {
        text: "Pardoning when able: Yusuf said to his brothers, No blame rests on you today; may Allah forgive you, and He is the Most Merciful of those who show mercy; he pardoned, while the powerful king, those who had wronged him as a child.",
        application: "When you have power over someone who wronged you, pardon him; pardoning is the noblest character of kings and prophets.",
      },
      {
        text: "Certainty does not die: Yaqub said, Did I not tell you that I know from Allah what you do not know? For forty years he kept expecting Allah's relief and never despaired.",
        application: "Never lose your hope in Allah's relief however long the affliction lasts; Allah's promises are never broken.",
      },
      {
        text: "Gratitude for completion: Yusuf said, My Lord, You have given me something of sovereignty and taught me something of the interpretation of events; he praised Allah for the blessing and asked for a good ending.",
        application: "When a blessing is completed for you, praise Allah and ask Him for steadfastness, and always ask Him for a good ending.",
      },
    ],
  },
  "dhul-qarnayn": {
    title: "Dhul-Qarnayn",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The question and the empowerment - Quraysh's question",
        text: "They asked the Prophet, peace and blessings be upon him, about Dhul-Qarnayn, and Allah commanded him to say: I shall recite to you a remembrance of him. Ibn Kathir mentioned that the disbelievers of Makkah sent to the People of the Book to ask what they should test the Prophet with, and they said: ask him about a man who traveled the earth - and the answer came down from Allah.",
        ayah: {
          text: "They will ask thee of Dhu'l-Qarneyn. Say: I shall recite unto you a remembrance of him.",
          reference: "Surah Al-Kahf · verse 83 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The question and the empowerment - Empowerment and the way",
        text: "The Quran did not present his story for amusement, but to show what a powerful ruler should be: We established him in the land and gave him a way to everything. So Allah established him in the land and gave him the means of strength, knowledge and building, and he followed a way, not content with empowerment alone.",
        ayah: {
          text: "Lo! We made him strong in the land and gave him unto every thing a road. And he followed a road",
          reference: "Surah Al-Kahf · verses 84-85 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The question and the empowerment - His name and his time",
        text: "The Quran did not mention his name, his time or his country, and there is an old disagreement about that. It is reported from Ali, may Allah be pleased with him, that he was a servant who advised Allah's people sincerely, and Ibn Kathir transmitted from al-Azraqi and others that he lived in the time of Ibrahim, peace be upon him, and circumambulated the House with him, while Wahb ibn Munabbih said he was a king. These are historical reports we cannot assert, and we stop at what is in the verses.",
      },
      {
        title: "Chapter 1: The question and the empowerment - Reports that are not sound",
        text: "Ibn Kathir cited a hadith claiming he was a young man from Rome who built Alexandria, and he judged it weak and objectionable, saying that most of it is from the reports of the Children of Israel. So in this story we rely only on what is in Surah Al-Kahf and what is authentically reported from the Prophet, peace and blessings be upon him.",
      },
      {
        title: "Chapter 2: The west and justice - To the west of the earth",
        text: "Then he took a road until he reached the furthest point that can be reached on earth toward the west. Ibn Kathir said that reaching the sun's setting place in the sky is impossible, and what storytellers mention of him walking while the sun set behind him are fables with no reality.",
        ayah: {
          text: "Till, when he reached the setting-place of the sun, he found it setting in a muddy spring, and found a people thereabout. We said: O Dhu'l-Qarneyn! Either punish or show them kindness.",
          reference: "Surah Al-Kahf · verse 86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The west and justice - A muddy spring",
        text: "He saw the sun, in his view, setting in a muddy spring - the state of one who reaches the seashore and sees it as if setting into it. The word has two readings: hami'ah, meaning of black mud, and hamiyah, meaning hot, and Ibn Kathir said there is no conflict between them.",
      },
      {
        title: "Chapter 2: The west and justice - The hard choice",
        text: "He found a people there, and Allah said to him: either punish or treat them well. He chose the road of justice, not the road of vengeance: as for him who does wrong, we shall punish him, then he will be brought back to his Lord, who will punish him with an awful punishment. Ibn Kathir explained that the wrongdoing here is persistence in disbelief and polytheism.",
        ayah: {
          text: "He said: As for him who doeth wrong, we shall punish him, and then he will be brought back unto his Lord, Who will punish him with awful punishment! But as for him who believeth and doeth right, good will be his reward, and We shall speak unto him a mild command.",
          reference: "Surah Al-Kahf · verses 87-88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The west and justice - The reward of excellence",
        text: "He made his judgment a balance among people: as for him who believes and does righteousness, for him is the best reward, and we shall speak to him ease from our command. The punishment of the wrongdoer stands, but the door of kindness and facilitation is open to whoever believes and does good.",
        ayah: {
          text: "But as for him who believeth and doeth right, good will be his reward, and We shall speak unto him a mild command.",
          reference: "Surah Al-Kahf · verse 88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The east and a people who hardly understand - To the rising place of the sun",
        text: "Then he followed another way until he reached the rising place of the sun, the furthest point of the earth toward the east, and found it rising on a people for whom We had made no shelter from it.",
        ayah: {
          text: "Then he followed a road Till, when he reached the rising-place of the sun, he found it rising on a people for whom We had appointed no shelter therefrom.",
          reference: "Surah Al-Kahf · verses 89-90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The east and a people who hardly understand - A people without shelter",
        text: "Its meaning, according to Ibn Kathir, is that they had no buildings to shield them and no trees to shade them from the sun's heat. It is reported from the early generations that they lived in burrows or entered shelters when the sun rose - details in which the early scholars differed, with no decisive text about them.",
      },
      {
        title: "Chapter 3: The east and a people who hardly understand - Allah's encompassing knowledge",
        text: "Allah concluded the account of this journey with His words: So it was, and We knew all concerning him - that is, Allah's knowledge encompasses what Dhul-Qarnayn had of power, soldiers and works. Whoever Allah empowers, his work lies open before Allah even if people do not see it.",
        ayah: {
          text: "So (it was). And We knew all concerning him.",
          reference: "Surah Al-Kahf · verse 91 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The east and a people who hardly understand - Between the two barriers",
        text: "Then he followed a third way until he reached between the two barriers - two mountains with a gap between them - and found beyond them a people who could hardly understand speech. Their lack of understanding did not keep him from hearing their complaint and their need.",
        ayah: {
          text: "Then he followed a road Till, when he came between the two mountains, he found upon their hither side a folk that scarce could understand a saying.",
          reference: "Surah Al-Kahf · verses 92-93 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - The complaint of the wronged",
        text: "They said: O Dhul-Qarnayn, Gog and Magog are spreading corruption in the land, and they offered to gather money for him in return for building a barrier between them. Ibn Kathir mentioned that they are two nations from the offspring of Adam, peace be upon him, as established in the two Sahihs.",
        ayah: {
          text: "They said: O Dhu'l-Qarneyn! Lo! Gog and Magog are spoiling the land. So may we pay thee tribute on condition that thou set a barrier between us and them?",
          reference: "Surah Al-Kahf · verse 94 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - Refusing payment",
        text: "He answered them with integrity and uprightness: that in which my Lord has established me is better - what Allah gave me of dominion is better than what you gather for me. He asked them for help with strength, meaning labor and building tools, not money: help me with strength, and I will set a rampart between you and them.",
        ayah: {
          text: "He said: That wherein my Lord hath established me is better (than your tribute). Do but help me with strength (of men), I will set between you and them a bank.",
          reference: "Surah Al-Kahf · verse 95 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - Building the rampart",
        text: "He ordered them to bring him blocks of iron, and when he had leveled the gap between the two mountains he said: blow - until, when he had made it a fire, he said: bring me molten copper to pour over it. He joined iron with copper and made the rampart solid and firm.",
        ayah: {
          text: "Give me pieces of iron - till, when he had levelled up (the gap) between the cliffs, he said: Blow! - till, when he had made it a fire, he said: Bring me molten copper to pour thereon.",
          reference: "Surah Al-Kahf · verse 96 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - Unable to climb or pierce",
        text: "Gog and Magog could not climb over it, nor could they pierce it from below. Ibn Kathir said this shows they had no power over any part of it.",
        ayah: {
          text: "And (Gog and Magog) were not able to surmount, nor could they pierce (it).",
          reference: "Surah Al-Kahf · verse 97 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - This is a mercy from my Lord",
        text: "After completing the work he did not attribute the blessing to himself, but said: this is a mercy from my Lord - a mercy to the people, since He placed a barrier between them and corruption. When the promise of my Lord comes to pass, He will lay it low, level with the ground, and the promise of my Lord is true.",
        ayah: {
          text: "He said: This is a mercy from my Lord; but when the promise of my Lord cometh to pass, He will lay it low, for the promise of my Lord is true. And on that day we shall let some of them surge against others, and the Trumpet will be blown. Then We shall gather them together in one gathering.",
          reference: "Surah Al-Kahf · verses 98-99 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The barrier, and Gog and Magog - The hadith of Zaynab bint Jahsh",
        text: "Al-Bukhari narrated from Zaynab bint Jahsh that the Prophet, peace and blessings be upon him, came to her alarmed, saying: There is no god but Allah; woe to the Arabs from an evil that has drawn near. Today a hole this size has been opened in the rampart of Gog and Magog - and he made a circle with his finger and the one next to it. Zaynab said: O Messenger of Allah, will we be destroyed while there are righteous people among us? He said: yes, if wickedness abounds. The promise is true, and the spread of wickedness is a cause of destruction even when the nation has righteous people in it.",
      },
    ],
    lessons: [
      {
        text: "Empowerment is a responsibility of justice: Allah established him in the land, and he ruled that whoever does wrong is punished and whoever believes and does righteousness has the best reward. True strength is justice, not oppression.",
        application: "If you gain authority over anyone - employees, children or a team - make your rule justice with the one who errs and facilitation with the one who does good, as he did.",
      },
      {
        text: "Begin with the means: Allah gave him a way to everything, so he followed a way, not relying on empowerment alone. Supplication without taking means is laziness in disguise.",
        application: "Break your big goal into small means you can follow: one means every day, for a long road is walked step by step, not wish by wish.",
      },
      {
        text: "Credit belongs to Allah after achievement: after he built the barrier he said, this is a mercy from my Lord, attributing the work neither to his strength nor to his expertise. A great achievement is completed with humility.",
        application: "After every achievement, say it plainly to yourself and to people: this is a mercy from my Lord. Gratitude protects success from pride and makes it a beginning, not an end.",
      },
      {
        text: "We do not build a story on an unsound report: Ibn Kathir judged the hadith that he was a young man from Rome who built Alexandria as weak and objectionable, and said most of it is from the reports of the Children of Israel.",
        application: "Before you pass on religious or historical information, ask: who said it, and is it sound? Precision in transmission is part of trustworthiness.",
      },
      {
        text: "Contentment aids integrity: he answered them with integrity, that in which my Lord has established me is better; he took no money from them and asked for labor and help instead.",
        application: "If you are offered money for a service you can render, consider whether you truly need it, and offer the help you can give before asking for payment.",
      },
      {
        text: "A barrier is no substitute for righteousness: Zaynab asked, will we be destroyed while the righteous are among us? The Prophet, peace and blessings be upon him, said yes, if wickedness abounds. The barrier is a mercy from Allah, but when corruption spreads among people it destroys them.",
        application: "Do not feel secure because righteous people are around you while you stay silent about corruption; be one who enjoins good and forbids evil to the best of your ability.",
      },
      {
        text: "Allah's knowledge encompasses the works of those He empowers: We knew all concerning him - his work lies open before Allah even if people do not see it.",
        application: "Work in people's absence as you work before them; whoever knows that Allah encompasses his work does good in private and in public.",
      },
    ],
  },
  "luqman": {
    title: "Luqman the Wise",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        text: "Allah gave Luqman wisdom, and the first of its keys is: give thanks to Allah. Whoever gives thanks gives thanks only for his own soul, and whoever disbelieves - Allah is Self-Sufficient, Praiseworthy.",
      },
      {
        text: "While exhorting his son, he said: O my dear son, ascribe no partners to Allah; ascribing partners is a tremendous wrong. So the first of the counsels was safeguarding tawhid.",
        ayah: {
          text: "And (remember) when Luqman said unto his son, when he was exhorting him: O my dear son! Ascribe no partners unto Allah. Lo! to ascribe partners (unto Him) is a tremendous wrong -",
          reference: "Surah Luqman · verse 13 · Pickthall translation",
        },
      },
      {
        text: "He reminded him of Allah's command concerning parents: his mother carried him in weakness upon weakness, and that, together with kindness to them, no one is obeyed in disobedience to the Creator, and that he should keep company with his parents in this world with kindness.",
      },
      {
        text: "He said: O my dear son, even if it were the weight of a mustard seed, inside a rock or in the heavens or in the earth, Allah will bring it forth; Allah is Subtle, All-Aware. Not the weight of an atom is hidden from Allah.",
      },
      {
        text: "He said: O my dear son, establish the prayer, enjoin what is right, forbid what is wrong, and persevere whatever befalls you; that is of the steadfast heart of things.",
        ayah: {
          text: "O my dear son! Establish worship and enjoin kindness and forbid iniquity, and persevere whatever may befall thee. Lo! that is of the steadfast heart of things.",
          reference: "Surah Luqman · verse 17 · Pickthall translation",
        },
      },
      {
        text: "And he sealed his counsels with manners: do not turn your cheek away from people, and do not walk through the land exultantly; Allah does not love any arrogant boaster. Be moderate in your walk and lower your voice; the most disagreeable of voices is the voice of donkeys.",
      },
    ],
    lessons: [
      {
        text: "Gratitude is the first wisdom: Allah gave Luqman wisdom, and the first of its keys is to give thanks to Allah; whoever gives thanks gives thanks only for his own soul. Gratitude is not politeness; it is the gate of wisdom.",
        application: "Start your day by naming three blessings with your tongue before you touch your phone; you will notice your mood and your view of the day change within the first week.",
      },
      {
        text: "Kindness without obedience in sin: he reminded him of Allah's command concerning parents, and that, together with kindness to them, no one is obeyed in disobedience to the Creator, and that he should keep company with his parents in this world with kindness. Kindness without shirk, and obedience to Allah without cutting ties.",
        application: "If your parents ask for what angers Allah, refuse gently and firmly: do not cut them off and do not flare up at them; keep them company with kindness while you hold to your limits.",
      },
      {
        text: "Precision in rights: even if it were the weight of a mustard seed, Allah will bring it forth; Allah is Subtle, All-Aware. No right is small before your Lord.",
        application: "Review the small thing before the big one: a coin you took without right, or a word with which you hurt a colleague? Fix the small details; they are what will expose you on the Day of Reckoning.",
      },
    ],
  },
  "talut-jalut": {
    title: "Talut and Jalut",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        text: "The notables of the Children of Israel asked their prophet to raise up a king for them so they could fight in Allah's cause with him. Their prophet said to them: Allah has raised up Talut (Saul) as a king for you.",
        ayah: {
          text: "Their Prophet said unto them: Lo! Allah hath raised up Saul to be a king for you. They said: How can he have kingdom over us when we are more deserving of the kingdom than he is, since he hath not been given wealth enough? He said: Lo! Allah hath chosen him above you, and hath increased him abundantly in wisdom and stature. Allah bestoweth His Sovereignty on whom He will. Allah is All-Embracing, All-Knowing.",
          reference: "Surah Al-Baqarah · verse 247 · Pickthall translation",
        },
      },
      {
        text: "They objected: How can he have kingship over us when we are more deserving of it than he is, and he has not been given ample wealth? He answered them that Allah had chosen him above them and increased him abundantly in knowledge and stature, and Allah gives His kingship to whom He wills.",
      },
      {
        text: "Allah gave them a sign of his kingship: the Ark would come to them, carrying tranquility from their Lord and a remnant of what the house of Musa and the house of Harun left, carried by the angels.",
      },
      {
        text: "On the way, Allah tested them with a river: whoever drinks from it is not of me, and whoever does not taste it is of me, except one who scoops a single scoop with his hand. But they drank from it, except a few of them.",
      },
      {
        text: "When the patient few saw Jalut (Goliath) and his soldiers, they said: How many a small company has overcome a great company by Allah's permission, and Allah is with the patient. And they prayed to their Lord to pour patience upon them, make their feet firm, and grant them victory over the disbelieving people.",
      },
      {
        text: "So they routed them by Allah's permission, and Dawud (David) killed Jalut, and Allah gave him the kingship and wisdom and taught him of what He willed. It was proven that victory is by faith and steadfastness, not by numbers and equipment.",
        ayah: {
          text: "So they routed them by Allah's leave and David slew Goliath; and Allah gave him the kingdom and wisdom, and taught him of that which He willeth. And if Allah had not repelled some men by others the earth would have been corrupted. But Allah is a Lord of Kindness to (His) creatures.",
          reference: "Surah Al-Baqarah · verse 251 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Selection is by competence, not appearance: they objected, How can he have kingship over us? He answered them that Allah had chosen him above them and increased him in knowledge and stature. Leadership is a divine choice by qualifications.",
        application: "When someone is promoted over you at work or in position, ask yourself honestly: does he have the knowledge and capability that qualify him? Admitting another's merit relieves your heart of envy.",
      },
      {
        text: "Small tests reveal the big ones: Allah tested them with a river - whoever drinks from it is not of me - and they drank from it except a few. Obedience in the small thing is the measure of steadfastness in the big thing.",
        application: "Watch yourself in the small commitments: your appointments, your promises, your prayer on time; whoever betrays the small thing will hardly stand firm in the big one.",
      },
      {
        text: "Victory is by steadfastness, not numbers: they said, How many a small company has overcome a great company by Allah's permission, and Allah is with the patient, and they routed them by Allah's permission. Numbers are not the deciding factor.",
        application: "Do not be frightened by small means: focus on your steadfastness, the quality of your work, and your supplication; history and the Quran are full of a few who overcame many.",
      },
    ],
  },
  "ukhdud": {
    title: "The People of the Trench",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        text: "Allah swore by the sky with its constellations, by the Promised Day, and by a witness and what is witnessed, then said: Slain were the people of the trench. So the story began with the greatness of the scene and the greatness of the crime.",
      },
      {
        text: "The trench was a fissure in the ground in which they lit the fire with its fuel, and they seated the believers around it to turn them away from their religion by burning.",
      },
      {
        text: "The wrongdoers sat by the trench watching, and they were themselves witnesses of what they did to the believers. The Quran documented their sitting at the scene of torture.",
        ayah: {
          text: "And were themselves the witnesses of what they did to the believers.",
          reference: "Surah Al-Buruj · verse 7 · Pickthall translation",
        },
      },
      {
        text: "And the believers' only sin in their eyes was that they believed in Allah, the Mighty, the Praiseworthy. They did not wrong them for money or revenge, but for their faith alone.",
      },
      {
        text: "To Him belongs the kingdom of the heavens and the earth, and Allah is Witness over all things. Those who wronged them thought they were far from sight, but Allah was watching them.",
      },
      {
        text: "Allah promised those who persecuted believing men and women and then did not repent the punishment of Hell and the punishment of burning, and He gave glad tidings to those who believe and do righteous deeds of Gardens beneath which rivers flow; that is the great triumph.",
        ayah: {
          text: "Lo! they who persecute believing men and believing women and repent not, theirs verily will be the doom of hell, and theirs the doom of burning.",
          reference: "Surah Al-Buruj · verse 10 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Steadfastness in faith is worth more than life: the believers' only sin in their eyes was that they believed in Allah, the Mighty, the Praiseworthy, and they chose the fire over leaving their religion. True faith deserves sacrifice.",
        application: "When holding to your religion costs you a job or companionship, remember the People of the Trench: whoever loses this world for his religion gains the great triumph.",
      },
      {
        text: "Injustice is documented with Allah: they were themselves witnesses of what they did to the believers, and Allah is Witness over all things. No injustice is forgotten and no scene is lost.",
        application: "If you are wronged and no justice comes in this world, do not burn inside: complain to the One who witnesses everything, and trust that your file is open with the Just One who never wrongs.",
      },
      {
        text: "Repentance erases even major sins: He warned those who persecuted believing men and women and then did not repent; He tied the punishment to abandoning repentance. Even the persecutors had a door, had they repented.",
        application: "However big your sin is, the door of repentance is open: return today before tomorrow, for the punishment is for those who did not repent, not for those who sinned and returned.",
      },
    ],
  },
  "qarun": {
    title: "Qarun",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        text: "Qarun was from the people of Musa, but he transgressed against them. Allah had given him treasures such that their keys would weigh down a band of strong men. His wealth was a sign in its greatness and a trial in its owner.",
      },
      {
        text: "His people advised him: Do not exult, for Allah does not love the exultant. Seek the abode of the Hereafter in what Allah has given you, and do not forget your portion of this world; be kind as Allah has been kind to you, and do not seek corruption in the land.",
        ayah: {
          text: "But seek the abode of the Hereafter in that which Allah hath given thee and neglect not thy portion of the world, and be thou kind even as Allah hath been kind to thee, and seek not corruption in the earth; lo! Allah loveth not corrupters,",
          reference: "Surah Al-Qasas · verse 77 · Pickthall translation",
        },
      },
      {
        text: "Qarun answered with pride: I have been given it only because of knowledge I possess. He forgot that Allah had destroyed before him generations stronger than him in power and greater in accumulation.",
      },
      {
        text: "He went out before his people in his finery, and those who wanted the life of this world said: If only we had the like of what Qarun has been given; he is a man of great fortune. The appearance of wealth dazzled them.",
      },
      {
        text: "Those who had been given knowledge said: Woe to you! Allah's reward is better for whoever believes and does righteousness, and none attains it except the patient. So people split between one dazzled by appearances and one firm on the truth.",
      },
      {
        text: "Then Allah caused the earth to swallow him and his house, and he had no faction to support him against Allah, nor could he save himself. And those who had wished for his place the day before began to say: Ah! Allah extends provision to whom He wills of His servants and restricts it; had Allah not been gracious to us, He would have caused the earth to swallow us.",
      },
    ],
    lessons: [
      {
        text: "Wealth is a blessing and a trial: Allah had given him treasures whose keys would weigh down a band of strong men; his wealth was a sign in its greatness and a trial in its owner. Riches are a test, not a prize.",
        application: "Whenever your income grows, grow your charity and gratitude in the same proportion: make the increase a cause of nearness, not a cause of pride, and fix a set share for good from every gain.",
      },
      {
        text: "Pride in the cause of success is the start of the fall: Qarun answered with pride, I have been given it only because of knowledge I possess, forgetting that Allah had destroyed before him those stronger than him. Crediting yourself is more dangerous than poverty.",
        application: "When you succeed, resist the phrase I did it myself: remember who made it easy for you, who taught you, and who granted you success; shared success lasts, while self-credited success collapses.",
      },
      {
        text: "Comparing yourself to worldly people is a trap: those who wanted the life of this world said, If only we had the like of what Qarun has been given, and those given knowledge said, Woe to you! Allah's reward is better. The wrong comparison steals your contentment.",
        application: "Before you wish for someone's fortune, ask: does he have Allah's pleasure? Compare yourself to the people of the Hereafter, not the people of appearances, and you will find your provision more blessed than you imagine.",
      },
    ],
  },
  "qaryah": {
    title: "The Man of the Ruined Town",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        text: "A man passed by a town that had fallen into utter ruin, and he said in wonder: How will Allah give this town life after its death? So the question was the beginning of a great sign.",
      },
      {
        text: "So Allah made him die for a hundred years, then raised him. This was a practical answer to his question: life and death are in Allah's hand alone.",
      },
      {
        text: "Allah asked him: How long did you tarry? He said: I tarried a day or part of a day. He was told: Nay, you tarried a hundred years. He marveled how centuries had passed over him as if they were hours.",
      },
      {
        text: "He looked at his food and drink, and they had not rotted; and he looked at his donkey, and it was decayed bones. The preservation of the food and the decay of the donkey were two opposite signs in one scene.",
      },
      {
        text: "And he was told: Look at the bones, how We adjust them and then cover them with flesh. He saw with his own eyes how Allah assembles the bones and clothes them with flesh until the donkey stood alive.",
        ayah: {
          text: "Or (bethink thee of) the like of him who, passing by a township which had fallen into utter ruin, exclaimed: How shall Allah give this township life after its death? And Allah made him die a hundred years, then brought him back to life. He said: How long hast thou tarried? (The man) said: I have tarried a day or part of a day. (He) said: Nay, but thou hast tarried for a hundred years. Just look at thy food and drink which have not rotted! Look at thine ass! And, that We may make thee a token unto mankind, look at the bones, how We adjust them and then cover them with flesh! And when (the matter) became clear unto him, he said: I know now that Allah is Able to do all things.",
          reference: "Surah Al-Baqarah · verse 259 · Pickthall translation",
        },
      },
      {
        text: "When it became clear to him, he said: I know that Allah is Able to do all things. He left the experience with the certainty of witnessing after having had the certainty of report.",
      },
    ],
    lessons: [
      {
        text: "Resurrection after death is a reality, not a slogan: he saw with his own eyes how Allah assembles the bones and clothes them with flesh, and when it became clear to him he said, I know that Allah is Able to do all things. The resurrection is not a theoretical idea.",
        application: "Remind yourself daily of death and resurrection - a graveyard visit, or a minute of reflection before sleep; whoever remembers he is returning to Allah chooses his words and deeds with greater care.",
      },
      {
        text: "Centuries with Allah are like hours: he tarried a hundred years and said, I tarried a day or part of a day. Long time is short in Allah's scale, so do not let heedlessness stretch over you.",
        application: "Do not postpone reform for years: years pass quickly however long they are, and the one who lived a hundred years counted them as a day. Start what you intend today, not next holiday.",
      },
      {
        text: "The sincere question is a road to certainty: he said, How will Allah give this town life after its death? and Allah answered him with a sign he witnessed. A question seeking the truth is not weak faith.",
        application: "If you have a question of faith that puzzles you, do not suppress it and do not be shy: ask the people of knowledge and read with sincere seeking; sincere questions end in stronger certainty.",
      },
    ],
  },
  "sulayman": {
    title: "Sulayman (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The inheritance and the kingdom - The son of Dawud",
        text: "Sulayman ibn Dawud, peace be upon them both, grew up in the house of prophethood and kingship in Bayt al-Maqdis (Jerusalem), and Allah gathered for him favors He had not gathered for anyone else: And We bestowed on David Solomon; how excellent a servant, ever turning back to Allah.",
        ayah: {
          text: "And We bestowed on David, Solomon. How excellent a slave! Lo! he was ever turning in repentance (toward Allah).",
          reference: "Surah Sad · verse 30 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The inheritance and the kingdom - Inheriting prophethood",
        text: "When Dawud passed away, Sulayman inherited the prophethood and the kingdom from his father. The Exalted said: And Solomon was David's heir, and he said: O mankind, we have been taught the language of birds and have been given of all things; this is indeed the evident favor.",
        ayah: {
          text: "And We verily gave knowledge unto David and Solomon, and they said: Praise be to Allah, Who hath preferred us above many of His believing slaves! And Solomon was David's heir. And he said: O mankind! Lo! we have been taught the language of birds, and have been given (abundance) of all things. This surely is evident favour.",
          reference: "Surah An-Naml · verses 15-16 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The inheritance and the kingdom - The prayer for a kingdom",
        text: "Sulayman asked his Lord for a great kingdom that no one like him would have, saying: My Lord, forgive me and bestow on me a sovereignty that shall not belong to anyone after me; You are the Bestower. And Allah answered his prayer.",
        ayah: {
          text: "He said: My Lord! Forgive me and bestow on me sovereignty such as shall not belong to any after me. Lo! Thou art the Bestower.",
          reference: "Surah Sad · verse 35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The inheritance and the kingdom - The wind and the jinn subjected",
        text: "So Allah subjected to him the wind, running gently by his command wherever he directed, and the devils: every builder and diver, and others bound in fetters, working for him whatever he wished of prayer chambers, statues, basins like reservoirs, and firm-set cauldrons.",
        ayah: {
          text: "And unto Solomon (We gave) the wind, whereof the morning course was a month's journey and the evening course a month's journey, and We caused the fount of copper to gush forth for him, and (We gave him) certain of the jinn who worked before him by permission of his Lord. And such of them as deviated from Our command, them We caused to taste the punishment of flaming Fire. They made for him what he willed: synagogues and statues, basins like wells and boilers built into the ground. Give thanks, O House of David! Few of My bondmen are thankful.",
          reference: "Surah Saba · verses 12-13 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The inheritance and the kingdom - The great army",
        text: "Ibn Kathir mentions that one day he rode out with his entire army of jinn, men and birds, the birds shading him with their wings from the heat, and over each kind there were captains keeping the front ranks joined to the rear so that none fell behind: And there were gathered to Solomon his armies of jinn, men and birds, and they were set in order.",
        ayah: {
          text: "And there were gathered together unto Solomon his armies of the jinn and humankind, and of the birds, and they were set in battle order;",
          reference: "Surah An-Naml · verse 17 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Wisdom in judgment - The field and the sheep",
        text: "Allah mentioned in His Book a judgment that brought together Dawud and Sulayman, peace be upon them both: And David and Solomon, when they gave judgment concerning the field, when people's sheep had strayed and browsed therein by night, and We were witnesses to their judgment. Allah testified to their judgment and praised them both.",
        ayah: {
          text: "And David and Solomon, when they gave judgment concerning the field, when people's sheep had strayed and browsed therein by night; and We were witnesses to their judgment.",
          reference: "Surah Al-Anbiya · verse 78 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Wisdom in judgment - The incident of the straying sheep",
        text: "Ibn Kathir mentions that the field was a vineyard whose clusters had ripened, and the people's sheep strayed into it by night, grazing loose without a shepherd, and left neither leaf nor cluster of grapes uneaten. The owners of the vineyard came to Dawud complaining about what had happened to their crop.",
      },
      {
        title: "Chapter 2: Wisdom in judgment - Dawud's ruling",
        text: "Dawud, peace be upon him, ruled that the sheep go to the owner of the vineyard in compensation for what they had destroyed, because the value of the sheep equaled what they had ruined of the crop. So the shepherds went out with their dogs, having been ordered to hand over the sheep.",
      },
      {
        title: "Chapter 2: Wisdom in judgment - Sulayman's ruling",
        text: "Sulayman said: Not this, O Prophet of Allah. Hand the vineyard to the owner of the sheep to tend until it returns to what it was, and hand the sheep to the owner of the vineyard to benefit from their offspring, milk and uses. When the vineyard is back to what it was, the vineyard returns to its owner and the sheep return to their people, so neither party's right is lost.",
      },
      {
        title: "Chapter 2: Wisdom in judgment - And We made Solomon understand it",
        text: "Allah told that He made Sulayman understand this case, saying: And We made Solomon understand it, and to each of them We gave judgment and knowledge. Allah praised Sulayman for reaching the most fitting view, and did not blame Dawud; He affirmed judgment and knowledge for them both.",
        ayah: {
          text: "And We made Solomon to understand (the case); and unto each of them We gave judgment and knowledge. And we subdued the hills and the birds to hymn (His) praise along with David. We were the doers (thereof).",
          reference: "Surah Al-Anbiya · verse 79 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - The ant's words",
        text: "He passed with his army through the Valley of the Ants, and an ant said: O ants, enter your dwellings lest Sulayman and his armies crush you without perceiving. Sulayman heard her and smiled, laughing at her words.",
        ayah: {
          text: "Till, when they reached the Valley of the Ants, an ant exclaimed: O ants! Enter your dwellings lest Solomon and his armies crush you, unperceiving.",
          reference: "Surah An-Naml · verse 18 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - A prayer amid joy",
        text: "He was not deluded by his laughter but turned to his Lord, saying: My Lord, arouse me to be thankful for Your favor with which You have favored me and my parents, and to do good that pleases You, and include me by Your mercy among Your righteous servants.",
        ayah: {
          text: "And (Solomon) smiled, laughing at her speech, and said: My Lord, arouse me to be thankful for Thy favour wherewith Thou hast favoured me and my parents, and to do good that shall be pleasing unto Thee, and include me in (the number of) Thy righteous slaves.",
          reference: "Surah An-Naml · verse 19 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - Inspecting the hoopoe",
        text: "He inspected the birds and said: Why do I not see the hoopoe, or is he among the absent? I will surely punish him with a hard punishment or slay him, or he shall bring me a clear excuse. He was a just king, even with his birds.",
        ayah: {
          text: "And he sought among the birds and said: How is it that I see not the hoopoe, or is he among the absent? I verily will punish him with hard punishment or I verily will slay him, or he verily shall bring me a plain excuse.",
          reference: "Surah An-Naml · verses 20-21 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - News of Sheba",
        text: "The hoopoe was not long in coming, and said: I have found out what you have not apprehended, and I come to you from Sheba with sure tidings: I found a woman ruling over them, she has been given of all things, and hers is a mighty throne; I found her and her people prostrating to the sun instead of Allah.",
        ayah: {
          text: "But he was not long in coming, and he said: I have found out (a thing) that thou apprehendest not, and I come unto thee from Sheba with sure tidings. Lo! I found a woman ruling over them, and she hath been given (abundance) of all things, and hers is a mighty throne. I found her and her people worshipping the sun instead of Allah; and Satan maketh their works fairseeming unto them, and debarreth them from the way (of Truth), so that they go not aright;",
          reference: "Surah An-Naml · verses 22-24 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - The message of tawhid",
        text: "So Sulayman wrote to the queen of Sheba a short, wise letter: It is from Sulayman, and it is: In the name of Allah, the Beneficent, the Merciful. Do not exalt yourselves against me, but come to me in submission.",
        ayah: {
          text: "Lo! it is from Solomon, and lo! it is: In the name of Allah, the Beneficent, the Merciful; Exalt not yourselves against me, but come unto me as those who surrender.",
          reference: "Surah An-Naml · verses 30-31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - The mighty throne",
        text: "She offered him a gift, and Sulayman said: Do you offer me wealth? What Allah has given me is better than what He has given you. He asked for her throne to be brought before her arrival, and when he saw it set before him he said: This is of the bounty of my Lord, that He may try me whether I give thanks or am ungrateful.",
        ayah: {
          text: "One with whom was knowledge of the Scripture said: I will bring it thee before thy gaze returneth unto thee. And when he saw it set in his presence, (Solomon) said: This is of the bounty of my Lord, that He may try me whether I give thanks or am ungrateful. Whosoever giveth thanks he only giveth thanks for (the good of) his own soul; and whosoever is ungrateful (is ungrateful only to his own soul's hurt). For lo! my Lord is Absolute in independence, Bountiful.",
          reference: "Surah An-Naml · verse 40 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The ant, the hoopoe and Sheba - Bilqis surrenders",
        text: "When the queen entered the hall made smooth with glass, she thought it a pool and bared her legs; she realized the greatness of his kingdom and said: My Lord, I have wronged myself, and I surrender with Sulayman to Allah, the Lord of the worlds.",
        ayah: {
          text: "It was said unto her: Enter the hall. And when she saw it she deemed it a pool and bared her legs. (Solomon) said: Lo! it is a hall, made smooth, of glass. She said: My Lord! Lo! I have wronged myself, and I surrender with Solomon unto Allah, the Lord of the Worlds.",
          reference: "Surah An-Naml · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The trial and the return - The lightfooted coursers",
        text: "Among Allah's blessings on him was that the lightfooted coursers were shown to him at eventide - horses that stand on three legs with the tip of the fourth hoof raised. He admired them and was engrossed until the sun disappeared behind the curtain, and he said: I have preferred the love of good things to the remembrance of my Lord, until they were taken out of sight. Ibn Kathir mentions that he was occupied with reviewing them until the time of the Asr prayer passed, by forgetfulness, not deliberately.",
        ayah: {
          text: "When there were shown to him at eventide lightfooted coursers And he said: Lo! I have preferred the good things (of the world) to the remembrance of my Lord; till they were taken out of sight behind the curtain.",
          reference: "Surah Sad · verses 31-32 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The trial and the return - Bring them back to me",
        text: "He said: Bring them back to me, and he fell to slashing their legs and necks. The commentators differed about this slashing: some said he hamstrung them and struck their legs and necks in anger for his Lord, because they had occupied him from His remembrance; others said he passed his hand over their manes and fetlocks with their ropes, honoring them. All of that was anger for Allah, not for this world.",
        ayah: {
          text: "(Then he said): Bring them back to me, and fell to slashing (with his sword their) legs and necks.",
          reference: "Surah Sad · verse 33 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The trial and the return - The body on the throne",
        text: "Then Allah tested Sulayman, saying: And verily We tried Solomon, and set upon his throne a mere body; then he repented. Ibn Kathir said: We tested him by stripping him of the kingship once. Many of the early generations said the body was a devil taking shape on his throne, and the commentators cite detailed reports about the story, most of them Israelite tales, many of them objectionable; Ibn Kathir confined himself to the mere recitation and did not assert any of them.",
        ayah: {
          text: "And verily We tried Solomon, and set upon his throne a (mere) body. Then did he repent.",
          reference: "Surah Sad · verse 34 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The trial and the return - Then he repented",
        text: "Then he repented - he returned to his Lord, and to his kingdom, authority and splendor - and said: My Lord, forgive me and bestow on me a sovereignty that shall not belong to anyone after me; You are the Bestower. He began with istighfar, then asked for a kingdom that no human after him would have the like of.",
      },
      {
        title: "Chapter 4: The trial and the return - A gift without reckoning",
        text: "Allah answered his prayer, saying: This is Our gift, so bestow or withhold without reckoning - give whom you will and withhold from whom you will, with no account upon you. It was a complete gift from a generous, all-embracing Lord.",
        ayah: {
          text: "(Saying): This is Our gift, so bestow thou, or withhold, without reckoning.",
          reference: "Surah Sad · verse 39 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Bayt al-Maqdis and the death - Building Al-Aqsa Mosque",
        text: "Ibn Kathir mentions that Sulayman ordered the building of Bayt al-Maqdis, and he built it soundly and renewed its construction; he cultivated Allah's house and raised it to be a place of worship and prayer.",
        ayah: {
          text: "They made for him what he willed: synagogues and statues, basins like wells and boilers built into the ground. Give thanks, O House of David! Few of My bondmen are thankful.",
          reference: "Surah Saba · verse 13 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Bayt al-Maqdis and the death - The three wishes",
        text: "Ibn Kathir mentions in Al-Bidayah wa'l-Nihayah that when Sulayman finished building Bayt al-Maqdis, he asked Allah for three things: judgment that accords with Allah's judgment, a kingdom that shall not belong to anyone after him, and that no man leave his house intending only to pray in this mosque but that he leaves his sin as on the day his mother bore him. Allah gave him the judgment and the kingdom, and we hope Allah has granted this ummah the third.",
      },
      {
        title: "Chapter 5: Bayt al-Maqdis and the death - The work of gratitude",
        text: "When the kingdom and the building were completed for him, Sulayman and his people did not forget the right of the blessing. The Exalted said: Give thanks, O House of David - and few of My servants are truly thankful.",
        ayah: {
          text: "They made for him what he willed: synagogues and statues, basins like wells and boilers built into the ground. Give thanks, O House of David! Few of My bondmen are thankful.",
          reference: "Surah Saba · verse 13 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Bayt al-Maqdis and the death - Death upon the staff",
        text: "Ibn Kathir mentions that Sulayman died while leaning on his staff, and the jinn kept working, thinking him alive, until a creeping creature of the earth gnawed away his staff and he fell. Then the jinn saw clearly that had they known the Unseen, they would not have continued in humiliating toil.",
        ayah: {
          text: "And when We decreed death for him, nothing showed his death to them save a creeping creature of the earth which gnawed away his staff. And when he fell the jinn saw clearly how, if they had known the Unseen, they would not have continued in despised toil.",
          reference: "Surah Saba · verse 14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: Bayt al-Maqdis and the death - Nearness and a happy end",
        text: "After Allah mentioned what He had given Sulayman in this world, He pointed to what He had prepared for him in the Hereafter, saying: And he has favor with Us and a happy journey's end. He retained a righteous remembrance and sincere worship after his death, and he was among those brought near, so his return was good.",
        ayah: {
          text: "And lo! he hath favour with Us, and a happy journey's end.",
          reference: "Surah Sad · verse 40 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Gratitude for the blessing: We have been taught the language of birds and have been given of all things; Sulayman attributed the favor to Allah and was not deluded by the kingdom.",
        application: "Whenever Allah increases you in blessing, increase in gratitude and humility; a blessing is a trust, not a medal of pride.",
      },
      {
        text: "Asking Allah well: My Lord, forgive me and bestow on me a sovereignty that shall not belong to anyone after me; Sulayman began with forgiveness before asking for the kingdom.",
        application: "Start your supplication with your sin before your need; istighfar is the key to an answer.",
      },
      {
        text: "Kingship is service, not luxury: Allah subjected to him the wind running gently by his command wherever he directed, so that he would spread Allah's religion with it, not lord it over people.",
        application: "If you come to have wealth or position, make it a means of serving people and pleasing Allah.",
      },
      {
        text: "Understanding is a gift Allah grants whom He wills: And We made Solomon understand it, and to each of them We gave judgment and knowledge; He singled out Sulayman with the understanding of this case and praised his father with judgment and knowledge.",
        application: "If you disagree with someone on an issue, do not disdain that the right view may be with another; Allah gives understanding to whom He wills, young or old.",
      },
      {
        text: "A beneficial judgment restores what was ruined: hand the vineyard to the owner of the sheep to tend until it returns to what it was; Sulayman looked to repairing the damage and benefiting both parties, not to mere compensation.",
        application: "In a dispute at home or work, do not stop at the first solution that comes to mind; look for one that repairs the damage and benefits both sides together.",
      },
      {
        text: "One who strives and misses is not blamed: and to each of them We gave judgment and knowledge; Dawud's juristic effort did not prevent Allah from affirming judgment and knowledge for him alongside his son who reached the right view.",
        application: "If you put effort into a decision and then the better option becomes clear, take it without embarrassment; the blameworthy one is he who insists on his error, not he who returns to what is right.",
      },
      {
        text: "No vanity with the blessing: My Lord, arouse me to be thankful for Your favor with which You have favored me; Sulayman turned his joy at the ant's words into gratitude and prayer.",
        application: "If news or a success gladdens you, make your first reaction thanking Allah, not vanity.",
      },
      {
        text: "Justice with the weak: Why do I not see the hoopoe, or is he among the absent? The just king held even a small bird in a great army to account.",
        application: "Be just with those under your hand however small their standing; justice is for everyone.",
      },
      {
        text: "The favor is Allah's: This is of the bounty of my Lord, that He may try me whether I give thanks or am ungrateful; Sulayman attributed the miracle to its Lord and did not ascribe it to himself.",
        application: "At every striking success, say: this is of the bounty of my Lord, so that pride does not steal your heart.",
      },
      {
        text: "Trials befall Allah's allies: And verily We tried Solomon, and set upon his throne a mere body; then he repented. He was stripped of the kingship once, then Allah returned it to him through his turning back.",
        application: "If hardship befalls you after ease, know that it is a test, not destruction, and make your concern returning to Allah, not complaining to people.",
      },
      {
        text: "Admitting shortcoming is the first repair: I have preferred the love of good things to the remembrance of my Lord; Sulayman admitted being occupied away from his Lord's remembrance and made himself no excuse.",
        application: "If a duty slips past you because of something you love, admit the shortcoming at once and fix it; making excuses prolongs heedlessness.",
      },
      {
        text: "Turning back makes up for what was missed: My Lord, forgive me and bestow on me a sovereignty that shall not belong to anyone after me; when he returned to his Lord, Allah gave him more than He had taken from him.",
        application: "If you slip, rise at once: apologize, repair, and return to your path; a quick return erases the trace of the fall.",
      },
      {
        text: "Work is the best gratitude: Give thanks, O House of David - in deeds; true gratitude is actions, not words, and few of My servants are truly thankful.",
        application: "Prove your gratitude with a good intention and daily work, not with a word you say while falling short.",
      },
      {
        text: "The Unseen belongs to Allah alone: the jinn saw clearly that had they known the Unseen, they would not have continued in humiliating toil; none knows the Unseen except Allah.",
        application: "Do not believe anyone who claims to know the future and the Unseen; that door is closed except to Allah.",
      },
      {
        text: "A righteous remembrance remains: he retained a righteous remembrance and sincere worship; good work outlives its doer.",
        application: "Plant in your life work that benefits people after your death: knowledge, charity, or a call to good.",
      },
    ],
  },
  "yunus": {
    title: "Yunus (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The call and the angry departure - Ibn Matta",
        text: "Yunus ibn Matta, peace be upon him. Allah sent him to the people of Nineveh in the land of Mosul; they were a numerous people worshipping idols, so he called them to Allah's oneness and to abandon shirk.",
      },
      {
        title: "Chapter 1: The call and the angry departure - The denial",
        text: "They denied him and refused to respond to him. He was patient with them for a time, calling them and warning them of Allah's punishment, and when they persisted in stubbornness, he promised them the punishment.",
      },
      {
        title: "Chapter 1: The call and the angry departure - Leaving without permission",
        text: "Then he left from among them, angry, before Allah permitted him to leave, and that became a trial for him. The Exalted said: And Dhu'n-Nun, when he went off in anger and deemed that We had no power over him.",
        ayah: {
          text: "And (mention) Dhu'n-Nun, when he went off in anger and deemed that We had no power over him, but he cried out in the darkness, saying: There is no Allah save Thee. Be Thou Glorified! Lo! I have been a wrong-doer.",
          reference: "Surah Al-Anbiya · verse 87 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The ship and the drawing of lots - To the laden ship",
        text: "He walked until he boarded a ship full of passengers and loads. The Exalted said: And Jonah was indeed of those sent to warn, when he fled to the laden ship.",
        ayah: {
          text: "And lo! Jonah verily was of those sent (to warn) When he fled unto the laden ship,",
          reference: "Surah As-Saffat · verses 139-140 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The ship and the drawing of lots - The lots",
        text: "When the waves grew violent and the ship feared drowning, the passengers drew lots to lighten the load. The lot fell on Yunus; they repeated it, and it fell on him again, so he was among those rejected.",
        ayah: {
          text: "And then drew lots and was of those rejected;",
          reference: "Surah As-Saffat · verse 141 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The ship and the drawing of lots - Into the sea",
        text: "Yunus was cast into the sea, and Allah commanded a great whale to swallow him while he was blameworthy - having done what deserved blame: and the fish swallowed him while he was blameworthy.",
        ayah: {
          text: "And the fish swallowed him while he was blameworthy;",
          reference: "Surah As-Saffat · verse 142 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: In the belly of the whale - Three darknesses",
        text: "Ibn Kathir mentions that he was in three darknesses: the darkness of night, the darkness of the sea, and the darkness of the whale's belly - in a tightness without a glimmer of light.",
      },
      {
        title: "Chapter 3: In the belly of the whale - The call in the darknesses",
        text: "From that immense tightness, Yunus called upon his Lord: There is no god but You; glory be to You; I have been among the wrongdoers. He admitted his sin and declared Allah's oneness and transcendence.",
        ayah: {
          text: "And (mention) Dhu'n-Nun, when he went off in anger and deemed that We had no power over him, but he cried out in the darkness, saying: There is no Allah save Thee. Be Thou Glorified! Lo! I have been a wrong-doer.",
          reference: "Surah Al-Anbiya · verse 87 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: In the belly of the whale - Glorifying saves",
        text: "The Exalted said: Had he not been one of those who glorify Allah, he would have tarried in its belly till the day when they are raised. He was saved by the blessing of his glorification, his repentance and his admission of sin.",
        ayah: {
          text: "And had he not been one of those who glorify (Allah) He would have tarried in its belly till the day when they are raised;",
          reference: "Surah As-Saffat · verses 143-144 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: In the belly of the whale - Thus We save the believers",
        text: "Then We heard his prayer and saved him from the anguish; and thus do We save the believers. Allah made this story a promise to every believer who is stricken and supplicates.",
        ayah: {
          text: "Then we heard his prayer and saved him from the anguish. Thus we save believers.",
          reference: "Surah Al-Anbiya · verse 88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: In the belly of the whale - The prayer of Dhu'l-Nun",
        text: "The Messenger of Allah, peace and blessings be upon him, said: the prayer of Dhu'l-Nun, while he was in the belly of the whale - There is no god but You; glory be to You; indeed, I was among the wrongdoers - no Muslim man ever prays with it for anything but that Allah answers him. Narrated by al-Tirmidhi (Jami al-Tirmidhi 3505).",
      },
      {
        title: "Chapter 3: In the belly of the whale - Among those who glorify",
        text: "The commentators differed about His words, Had he not been one of those who glorify Allah, he would have tarried in its belly till the day they are raised. Ad-Dahhak, Abu'l-Aliyah, Wahb and Qatadah said: were it not for the work he had done earlier in ease - chosen by Ibn Jarir. Ibn Abbas and a group said: meaning those who pray. And it was said: his glorification inside the whale's belly.",
      },
      {
        title: "Chapter 3: In the belly of the whale - How long he stayed in the belly",
        text: "They differed about how long he stayed in the whale's belly: it was said three days, said by Qatadah; it was said a week, said by Ja'far as-Sadiq; it was said forty days, said by Abu Malik; and ash-Sha'bi said: it swallowed him in the morning and cast him forth in the evening. Allah knows best the length of it.",
      },
      {
        title: "Chapter 4: The return to his people - On the open shore",
        text: "The whale cast him onto the shore while he was sick, weak in body. Ibn Mas'ud said: like a hatchling with no feathers on it. And We cast him on a desert shore while he was sick.",
        ayah: {
          text: "Then We cast him on a desert shore while he was sick;",
          reference: "Surah As-Saffat · verse 145 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The return to his people - The gourd tree",
        text: "And Allah caused a gourd tree to grow above him - a plant shading him, protecting him from the sun's heat and covering his weak body - a mercy from Allah until he regained his strength.",
        ayah: {
          text: "And We caused a tree of gourd to grow above him;",
          reference: "Surah As-Saffat · verse 146 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The return to his people - Returning as a prophet",
        text: "Then Allah sent him to his people once more, about a hundred thousand or more, and they all believed, so Allah gave them comfort for a while.",
        ayah: {
          text: "And We sent him to a hundred thousand (folk) or more And they believed, therefor We gave them comfort for a while.",
          reference: "Surah As-Saffat · verses 147-148 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The return to his people - A saved town",
        text: "If only there had been a community that believed and profited by its belief, as did the folk of Yunus: when they believed, We drew off from them the torment of disgrace in the life of this world and gave them comfort for a while. They were the only town whose faith benefited it before the punishment came down.",
        ayah: {
          text: "If only there had been a community (of all those that were destroyed of old) that believed and profited by its belief as did the folk of Jonah! When they believed We drew off from them the torment of disgrace in the life of the world and gave them comfort for a while.",
          reference: "Surah Yunus · verse 98 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The lesson and the veneration - A counsel of patience",
        text: "And Allah addressed His Prophet Muhammad, peace and blessings be upon him: Wait patiently for your Lord's decree, and do not be like the companion of the fish, who cried out in despair; had favor from his Lord not reached him, he would have been cast into the wilderness reprobate, but his Lord chose him and placed him among the righteous.",
        ayah: {
          text: "But wait thou for thy Lord's decree, and be not like him of the fish, who cried out in despair. Had it not been that favour from his Lord had reached him he surely had been cast into the wilderness while he was reprobate. But his Lord chose him and placed him among the righteous.",
          reference: "Surah Al-Qalam · verses 48-50 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The lesson and the veneration - It is not proper for a servant to say",
        text: "The Prophet, peace and blessings be upon him, said: it is not proper for a servant to say: I am better than Yunus ibn Matta. Narrated by al-Bukhari (Sahih al-Bukhari 3416). What befell Yunus does not diminish his rank; he is a noble prophet among the messengers, and no one may belittle him because of the trial he went through.",
      },
      {
        title: "Chapter 5: The lesson and the veneration - The conclusion",
        text: "So Allah saved Yunus from the anguish, as He said: and thus do We save the believers. He made his story a lesson for every believer who supplicates in hardship, turning back to Allah.",
      },
    ],
    lessons: [
      {
        text: "Patience in calling: when he went off in anger and deemed that We had no power over him; anger hurried him before Allah's permission, and he was tried.",
        application: "If you are worn out by the stubbornness of someone you advise, do not cut off the advice in anger; patience is better than haste.",
      },
      {
        text: "Do not despair of your people: they denied him and refused to respond to him, yet afterward they all believed, by Allah's permission.",
        application: "Do not judge anyone as lost; the one you least expect may be the closest to guidance.",
      },
      {
        text: "Decree precedes scheming: they repeated the lots and they fell on him again; Allah's decree is carried out and is not turned back by human planning.",
        application: "When you want something, take the means, then hand the outcome to Allah; only what is written comes to pass.",
      },
      {
        text: "The supplication of distress: There is no god but You; glory be to You; I have been among the wrongdoers; admitting the sin was the cause of relief.",
        application: "If a distress befalls you, say: There is no god but You; glory be to You; I have been among the wrongdoers, and admit your shortcoming to Allah.",
      },
      {
        text: "Relief is for the believers: then We heard his prayer and saved him from the anguish, and thus do We save the believers; deliverance is a running way of Allah for the people of faith.",
        application: "Trust Allah's promise to His believing servants; no distress lasts for one who is sincere and supplicates.",
      },
      {
        text: "Mercy after the trial: We cast him on a desert shore while he was sick, then Allah caused a gourd tree to grow above him, in mercy to him.",
        application: "When you come out of a severe tightness, watch for Allah's gentleness; after distress come mercy and tranquility.",
      },
      {
        text: "Collective faith is saved: We drew off from them the torment of disgrace in the life of this world; collective repentance pushes away the punishment.",
        application: "Contribute to guiding your family and community with a good word; the faith of the group is salvation for all.",
      },
      {
        text: "Being chosen after repentance: his Lord chose him and placed him among the righteous; Allah raised him after he returned to Him in repentance.",
        application: "Never let a sin you repented from belittle you; the door of being chosen and accepted is open to whoever returns.",
      },
      {
        text: "Work in ease to benefit you in hardship: were it not for the work he had done earlier in ease; his glorification before the affliction was the cause of his deliverance.",
        application: "Set aside a fixed daily portion of worship in your well-being; when hardship strikes you, you will find your work interceding for you.",
      },
      {
        text: "We do not belittle a prophet: it is not proper for a servant to say, I am better than Yunus ibn Matta - despite the trial he went through, he remained a noble prophet among the messengers.",
        application: "When you mention a mistake made by a righteous person who repented of it, do not belittle him for it; he may be better than you with Allah.",
      },
    ],
  },
  "ilyas": {
    title: "Ilyas (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Who Ilyas is and to whom he was sent - A prophet among the messengers",
        text: "Ilyas, peace be upon him, is one of the prophets of the Children of Israel. The Exalted said: And Elias was indeed of those sent to warn. Allah sent him to his people to call them to Allah's oneness.",
        ayah: {
          text: "And lo! Elias was of those sent (to warn),",
          reference: "Surah As-Saffat · verse 123 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Who Ilyas is and to whom he was sent - His mission among the Children of Israel",
        text: "The commentators mention that he was sent among the Children of Israel after Hizqil (Ezekiel), peace be upon them both. His people had come to worship an idol called Baal, so he called them to Allah and forbade them from worshipping anything else.",
      },
      {
        title: "Chapter 1: Who Ilyas is and to whom he was sent - The idol Baal",
        text: "His people had taken a great idol called Baal, worshipping it instead of Allah, so Ilyas strove against them with his call and his denunciation.",
      },
      {
        title: "Chapter 2: The call to tawhid - Will you not fear Allah?",
        text: "Among his denunciations of them was his saying: Will you not ward off evil? - Will you not fear Allah in your worship of other than Him? Taqwa was the basis of his call and the title of his denunciation.",
        ayah: {
          text: "When he said unto his folk: Will ye not ward off (evil)?",
          reference: "Surah As-Saffat · verse 124 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The call to tawhid - The wise denunciation",
        text: "He said to them: Do you call upon Baal and forsake the Best of creators, Allah, your Lord and the Lord of your forefathers? He reminded them of their Creator and the Creator of their fathers.",
        ayah: {
          text: "Will ye cry unto Baal and forsake the Best of creators, Allah, your Lord and Lord of your forefathers?",
          reference: "Surah As-Saffat · verses 125-126 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The denial and the lasting praise - The denial and the threat",
        text: "Then they denied him, and they will surely be arraigned, except Allah's sincere servants: his people denied him, so Allah promised that they would be brought to punishment, and exempted His sincere servants from it.",
        ayah: {
          text: "But they denied him, so they surely will be haled forth (to the doom) Save single-minded slaves of Allah.",
          reference: "Surah As-Saffat · verses 127-128 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The denial and the lasting praise - Praise among later generations",
        text: "Allah praised him in His Book, saying: And We left for him among later generations: Peace be unto Elias! So greeting and peace remain upon Ilyas in every nation that comes after him.",
        ayah: {
          text: "And we left for him among the later folk (the salutation): Peace be unto Elias!",
          reference: "Surah As-Saffat · verses 129-130 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The denial and the lasting praise - Among Our believing servants",
        text: "And He said: Thus do We reward the good; he is one of Our believing servants. Allah concluded his story with his being among the believing, good-doing servants whom He rewards with the best reward.",
        ayah: {
          text: "Lo! thus do We reward the good. Lo! he is one of our believing slaves.",
          reference: "Surah As-Saffat · verses 131-132 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The denial and the lasting praise - Among the righteous",
        text: "Allah mentioned Ilyas in Surah Al-An'am among the righteous prophets: and Zakariya and Yahya and Isa and Ilyas - each one was of the righteous.",
        ayah: {
          text: "And Zachariah and John and Jesus and Elias. Each one (of them) was of the righteous.",
          reference: "Surah Al-An'am · verse 85 · Pickthall translation",
        },
      },
      {
        title: "Who is Ilyas?",
        text: "The early generations disagreed about Ilyas: Qatadah, Ibn Mas'ud and ad-Dahhak said he is Idris, peace be upon them both; Wahb said he is Ilyas ibn Yasin ibn Finhas ibn al-Ayzar ibn Harun ibn Imran. What is established from the Quran is that he is Allah's messenger to the Children of Israel.",
      },
      {
        title: "What is Baal?",
        text: "They disagreed about Baal: many of the early generations said it is the name of an idol they worshipped; some said it is the language of the people of Yemen meaning lord; and some mentioned that it is the idol of the people of a city called Baalbek, west of Damascus. The Quran indicates it was an object of worship they called upon instead of Allah.",
      },
      {
        title: "Chapter 4: What is disputed and what we do not adopt - Reports we do not rely on",
        text: "Some books of tafsir contain lengthy reports about a drought that struck his people for years, and about a horse of fire that raised him to the heaven. The origin of these reports is the People of the Book, and Ibn Kathir said about them that they cannot be asserted as sound - and Allah knows best their authenticity. So we do not narrate them, nor build anything on them; we limit ourselves to what is established in the Quran.",
      },
      {
        title: "Alyasa his successor",
        text: "The commentators mention that Alyasa ibn Akhtub grew up at his hands, and when Ilyas was taken, Alyasa stood in his place among the Children of Israel, calling them to Allah. So Allah made the call continue through the prophets' followers.",
      },
    ],
    lessons: [
      {
        text: "Tawhid is the first call: Do you call upon Baal and forsake the Best of creators? Ilyas began by showing the futility of shirk before anything else.",
        application: "Make Allah's oneness your greatest concern in advising yourself and others; it is the foundation of all good.",
      },
      {
        text: "The proof of divinity: Allah, your Lord and the Lord of your forefathers; he confronted them with the fact that an idol neither creates nor provides.",
        application: "When discussing religion, use simple questions that awaken the fitrah; rational proof is stronger than quarreling.",
      },
      {
        text: "The reward of the sincere: except Allah's sincere servants; sincerity is deliverance on the Day of Presentation.",
        application: "Seek sincerity in every deed, even if your followers are few; the sincere are the winners.",
      },
      {
        text: "Disagreement over details does no harm: the early generations disagreed about Ilyas, while what is established remains that he is Allah's messenger to the Children of Israel; the essential point is greater than the detail.",
        application: "If people disagree over a detail that changes nothing in the religion, do not make it a cause of quarrel; take what is established and agreed upon.",
      },
      {
        text: "Taqwa is the title of the call: Will you not ward off evil? - will you not fear Allah in worshipping other than Him? His first denunciation was strengthening the fear of Allah.",
        application: "Begin advising yourself and others by strengthening the fear of Allah; whoever fears his Lord abandons every evil.",
      },
      {
        text: "Allah succeeds the callers with successors: Alyasa ibn Akhtub grew up at his hands and stood in his place; the call does not die with the caller.",
        application: "Raise someone to continue your path after you: teach your child or your student what you know, for knowledge without an heir is cut off.",
      },
      {
        text: "Reward is of the same kind as the deed: Thus do We reward the good; he is one of Our believing servants; doing good in the call was the cause of the lasting praise.",
        application: "Do good in your work today; your mention among people tomorrow is a fruit of your good-doing, not of praising yourself.",
      },
      {
        text: "We do not build on what is not established: the origin of these reports is the People of the Book, so we do not narrate them nor build anything on them; we limit ourselves to what is established in the Quran.",
        application: "When a wondrous report about the prophets reaches you, ask about its authenticity before passing it on, and hold to what came in the Quran and the authentic Sunnah.",
      },
    ],
  },
  "alyasa": {
    title: "Alyasa (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Allah's praise of him - Among the righteous",
        text: "Alyasa (Elisha), peace be upon him, is one of the prophets of the Children of Israel. Allah mentioned him among those He preferred above the worlds: And Ishmael and Elisha and Jonah and Lot; each one did We prefer above Our creatures.",
        ayah: {
          text: "And Ishmael and Elisha and Jonah and Lot. Each one (of them) did We prefer above (Our) creatures,",
          reference: "Surah Al-An'am · verse 86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Allah's praise of him - Among the chosen",
        text: "Allah praised him with Ismail and Dhul-Kifl, saying: And make mention of Ishmael and Elisha and Dhu'l-Kifl; all are of the chosen. He gathered them in the quality of excellence.",
        ayah: {
          text: "And make mention of Ishmael and Elisha and Dhu'l-Kifl. All are of the chosen.",
          reference: "Surah Sad · verse 48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: His lineage and upbringing - Alyasa ibn Akhtub",
        text: "Muhammad ibn Ishaq said: he is Alyasa ibn Akhtub, and this is the best known of what he is known by in the books of the people of knowledge. Allah mentioned him in His Book twice in the context of praising him.",
      },
      {
        title: "Chapter 2: His lineage and upbringing - The lineage to Yusuf",
        text: "Ibn Asakir said in his history: Alyasa is al-Asbat ibn Adi ibn Shutfam ibn Afrayim ibn Yusuf ibn Yaqub ibn Ishaq ibn Ibrahim al-Khalil; so he was of the offspring of Yusuf the truthful, peace be upon him.",
      },
      {
        title: "Chapter 2: His lineage and upbringing - Those who distinguish between the two",
        text: "Some people of knowledge mentioned a view distinguishing between the Alyasa who accompanied Ilyas and Ibn Akhtub, saying they are two. This is a disagreement about lineage that does not detract from the establishment of his prophethood and Allah's praise of him.",
      },
      {
        title: "Chapter 2: His lineage and upbringing - Upbringing in the house of prophethood",
        text: "What the reports agree on is that he grew up at the hands of Ilyas, peace be upon him; he kept his company and was reared in the house of prophethood. When Allah raised Ilyas, Alyasa succeeded him among his people, and Allah made him a prophet after him.",
      },
      {
        title: "Chapter 3: His succession of Ilyas and his steadfastness - Ilyas's successor",
        text: "People of knowledge mention that he succeeded Ilyas, peace be upon him, among his people, calling the Children of Israel to what his predecessor had been upon: Allah's oneness and obedience to Him.",
      },
      {
        title: "Chapter 3: His succession of Ilyas and his steadfastness - A successor after him",
        text: "Al-Hasan al-Basri said: after Ilyas came Alyasa, peace be upon him, and he remained as long as Allah willed him to remain, calling them to Allah, holding fast to Ilyas's path and law.",
      },
      {
        title: "Chapter 3: His succession of Ilyas and his steadfastness - He did not change or alter",
        text: "Alyasa did not change what his predecessor had been upon, nor did he follow the desires of his people; he called them to Allah's oneness as Ilyas had called them, until Allah took him to Him.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - Appointing during his life",
        text: "Ibn Jarir and Ibn Abi Hatim relate from Mujahid that when Alyasa grew old he said: If only I would appoint a man over the people to work among them during my life, so that I may see how he works. He wanted to test his successor before his departure.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - Three conditions",
        text: "He gathered the people and said: Who will accept three conditions from me so that I appoint him? That he fasts by day, prays by night, and does not get angry. He combined the worship of the body and the worship of the heart.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - A man whom the eye belittles",
        text: "A man stood up whom the eye would belittle for his smallness in their eyes, and said: I will. He said to him: You will fast by day, pray by night, and not get angry? He said: Yes. He dismissed them that day.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - Firmness on the second day",
        text: "He said the like the next day; the people stayed silent and that man stood up and said: I will. So Alyasa appointed him when he saw his truthfulness and his firmness on the condition, and people's belittling of him did not turn him away from him.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - He is Dhu'l-Kifl",
        text: "In Mujahid's narration, that man is Dhu'l-Kifl, so named because he took the matter upon himself and fulfilled it. This is among the matters of disagreement, and Allah knows best.",
      },
      {
        title: "Chapter 4: Testing the successor with the three conditions - The grade of this report",
        text: "This report comes from Mujahid, one of the Successors, narrated by Ibn Jarir and Ibn Abi Hatim; it is not in the Quran. So we take its good meaning without asserting its details. What is established is that Allah praised Alyasa and made him among the virtuous.",
      },
    ],
    lessons: [
      {
        text: "Excellence is Allah's praise: all are of the chosen; the greatest praise is that Allah praises His servant in His Book.",
        application: "Make your goal to be among the chosen with Allah, not among the famous with people.",
      },
      {
        text: "Lineage is honor and work is more honorable: al-Asbat ibn Adi, of the offspring of Yusuf, Yaqub, Ishaq and Ibrahim; prophethood was passed on within the house of prophethood.",
        application: "Be proud of a good origin if you have one, but make your own work speak for you, not your lineage alone.",
      },
      {
        text: "Disagreement over lineages does not detract: some said they are two, and it was said one; what is established is his prophethood and Allah's praise of him in His Book.",
        application: "If scholars disagree over a historical detail, do not busy yourself with it; take what is established and agreed upon and move on.",
      },
      {
        text: "Companionship makes men: he grew up at the hands of Ilyas and was reared in the house of prophethood, so he was worthy of the succession after him.",
        application: "Keep the company of people of goodness and knowledge; companionship is a school that polishes you before you carry responsibility.",
      },
      {
        text: "Holding to the path: holding fast to Ilyas's path and law; he did not initiate a new call but carried what he had received.",
        application: "Adhere to the path of truth that people of righteousness before you were upon, and do not overstep it with an innovation you think is devotion.",
      },
      {
        text: "The standing with Allah is what lasts: all are of the chosen; Allah's praise of His servant is better than the praise of all the worlds combined.",
        application: "Seek Allah's pleasure in the hidden parts of your deeds; if Allah praises you, people's silence will not harm you.",
      },
      {
        text: "Testing before entrusting: to work among them during my life, so that I may see how he works; Alyasa tried his successor during his life before delegating to him.",
        application: "Do not hand responsibility to one you have not tried; make testing in small matters a gateway to great ones.",
      },
      {
        text: "The conditions of leadership are worship and character: fasting by day, praying by night, and not getting angry; he combined the soundness of the body with control of the self.",
        application: "Keep for yourself a daily portion of fasting and night prayer, and guard your anger; these three gather the good of this world and the Hereafter.",
      },
      {
        text: "Never belittle the bearer of truth: a man whom the eye belittles stood up twice until he appointed him; the criterion is truthfulness, not appearance.",
        application: "If people belittle you while you are upon truth, stand firm and do not seek standing with them; Allah raises whom He wills.",
      },
      {
        text: "We weigh reports by their measure: this report comes from Mujahid, one of the Successors, and it is not in the Quran, so we take its good meaning without asserting its details.",
        application: "When a report about the righteous reaches you, benefit from its good meaning, and do not attribute to them what is not established.",
      },
    ],
  },
  "dhulkifl": {
    title: "Dhu'l-Kifl (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The patient guarantor - Among the patient",
        text: "Dhul-Kifl, peace and blessings be upon him: Allah mentioned him with Ismail and Idris, saying: And mention Ishmael, and Idris, and Dhu'l-Kifl; all were of the steadfast. And We brought them into Our mercy; they are among the righteous.",
        ayah: {
          text: "And (mention) Ishmael, and Idris, and Dhu'l-Kifl. All were of the steadfast. And We brought them in unto Our mercy. Lo! they are among the righteous.",
          reference: "Surah Al-Anbiya · verses 85-86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The patient guarantor - Among the chosen",
        text: "And the Exalted said: And make mention of Ishmael and Elisha and Dhu'l-Kifl; all are of the chosen. Allah paired him with the noblest of His creation in excellence.",
        ayah: {
          text: "And make mention of Ishmael and Elisha and Dhu'l-Kifl. All are of the chosen.",
          reference: "Surah Sad · verse 48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The patient guarantor - A prophet or a righteous man?",
        text: "Scholars disagreed about him: it was said he was a prophet among the prophets of the Children of Israel, and it was said he was a righteous man. Ibn Kathir mentioned both views together in his book.",
      },
      {
        title: "Chapter 1: The patient guarantor - The story of the guarantee",
        text: "Ibn Kathir mentions from Abu Musa al-Ash'ari that he said: Dhul-Kifl was not a prophet, but there was a righteous man who would pray a hundred prayers every day. When he died, Dhul-Kifl guaranteed in his place, praying a hundred prayers every day, so he was named Dhul-Kifl (the guarantor).",
      },
      {
        title: "Chapter 1: The patient guarantor - The title of the story",
        text: "Thus guarantee and fulfillment of covenant were the title of his story, and patience in worship his attribute. Allah praised him in His Book twice alongside the great prophets.",
      },
      {
        title: "Chapter 2: The disagreement about his prophethood - The companion of the prophets",
        text: "Ibn Kathir said: the apparent meaning of the context is that he was only paired with the prophets because he was a prophet; Allah mentioned him with Ismail, Idris and Alyasa in His Book.",
      },
      {
        title: "Chapter 2: The disagreement about his prophethood - A just king, an equitable judge",
        text: "Others said: he was only a righteous man, a just king and an equitable judge among the people. Ibn Jarir withheld judgment on this and did not assert.",
      },
      {
        title: "Chapter 2: The disagreement about his prophethood - He guaranteed for his people's prophet",
        text: "Mujahid said: he was a righteous man, not a prophet, who guaranteed to his people's prophet that he would take care of the people's affairs for him, keep them upright for him, and judge between them with justice. He did so, and was named Dhul-Kifl.",
      },
      {
        title: "Chapter 2: The disagreement about his prophethood - It was said: the son of Ayyub",
        text: "It was also said that he was the son of Ayyub, peace be upon him, which is why Ibn Kathir presented his story after the story of Ayyub in his book. Allah knows best what is correct.",
      },
      {
        title: "Chapter 2: The disagreement about his prophethood - What is established from the Quran",
        text: "What is established is that Allah praised him in His Book twice, counting him among the patient and among the chosen. Anything beyond that requires authentication before acceptance.",
      },
      {
        title: "Chapter 3: The wronged old man - Get that man",
        text: "When Alyasa appointed him, Iblis kept saying to the devils: Get that man. He exhausted them, so Iblis said: Leave him to me.",
      },
      {
        title: "Chapter 3: The wronged old man - In the form of an old man",
        text: "Iblis came to him in the form of an old, poor man, at the time he had taken his resting place for the midday nap - he never slept night or day except that one sleep. He knocked on the door. He asked: Who is this? He said: An old man who has been wronged.",
      },
      {
        title: "Chapter 3: The wronged old man - The nap was lost",
        text: "He got up and opened the door, and the man began relating his dispute with his people, dragging it out until the time of departure arrived and the nap was gone. He said to him: When you set out, come to me and I will get your right for you. And he did not get angry.",
      },
      {
        title: "Chapter 3: The wronged old man - The second time",
        text: "Then he returned to him at nap time the next day, and the nap was missed again. Drowsiness weighed on him, and he said to one of his family: Do not let anyone come near this door until I have slept.",
      },
      {
        title: "Chapter 3: The wronged old man - Entering through the opening",
        text: "When entering defeated him, he saw an opening in the house and climbed in through it, and there he was, knocking on the door from inside. The man woke up, and the door was locked just as he had locked it.",
      },
      {
        title: "Chapter 3: The wronged old man - The enemy of Allah",
        text: "He recognized him and said: The enemy of Allah? He said: Yes. You defeated me in everything, so I did what you see to make you angry - but you did not get angry. Allah named him Dhul-Kifl because he guaranteed a matter and fulfilled it.",
      },
      {
        title: "Chapter 3: The wronged old man - A tale from the reports of the early generations",
        text: "This tale is among what scholars related from Mujahid and others of the early generations in the reports of the Children of Israel. The lesson is taken from it about the devil's scheming and the firmness of the righteous, without asserting every detail.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - Ibn Abbas's narration",
        text: "Ibn Abi Hatim relates from Ibn Abbas that he said: there was a judge among the Children of Israel, and death approached him. He said: Who will stand in my place, provided he does not get angry? A man said: I will. He was named Dhul-Kifl.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - The order of his day",
        text: "He would spend his whole night in prayer, then begin the day fasting and judge between the people, with one hour in which he napped. He combined the right of Allah and the right of creation.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - The early generations agreed on that",
        text: "Likewise it was related from Abdullah ibn al-Harith, Muhammad ibn Qays, Ibn Hujayrah and others of the early generations, roughly the same story; the meaning is established with them even where the wording differed.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - The repentant guarantor",
        text: "Imam Ahmad relates from Ibn Umar that the Messenger of Allah, peace and blessings be upon him, told of the Kifl among the Children of Israel, who would not hold back from sin. When he moved toward a woman, she wept and trembled, so he left her and granted her the dinars. He died that very night, and in the morning it was written on his door: Allah has forgiven the Kifl.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - A rare hadith",
        text: "This is a rare hadith that none of the authors of the Six Books transmitted. Ibn Kathir said: the Kifl appears in it without attribution, so perhaps he is another man, not the one mentioned in the Quran - and Allah knows best. The story is mentioned for its lesson, not to assert it.",
      },
      {
        title: "Chapter 4: Fulfilling the guarantee - Fulfillment is the title",
        text: "The story of Dhul-Kifl in all narrations is a story of fulfillment: he guaranteed a matter and fulfilled it, and was patient in worship and judgment, so Allah praised him in His Book.",
      },
    ],
    lessons: [
      {
        text: "Patience is the road to mercy: all were of the steadfast; Allah brought them into His mercy with the righteous.",
        application: "Be patient in obedience and away from sin; the fruit of patience is entering Allah's mercy with the righteous.",
      },
      {
        text: "Fulfilling the guarantee: he was named Dhul-Kifl because he guaranteed the prayer for a righteous man and fulfilled it.",
        application: "If you promise something good or guarantee a matter, fulfill it completely; fulfillment is the way of the righteous.",
      },
      {
        text: "Much prayer is the mark of the people of goodness: he would pray a hundred prayers every day; the righteous man made prayer his preoccupation.",
        application: "Increase voluntary and sunnah prayers around your obligatory ones; prayer is the most beloved deed to Allah.",
      },
      {
        text: "Quranic praise is the greatest medal: he was only paired with the prophets because he was a prophet, on the apparent reading; Allah paired him with them twice.",
        application: "Do not seek praise from people; Allah's praise of you is higher than every medal creation grants.",
      },
      {
        text: "Withholding judgment when in doubt is integrity: some scholars withheld judgment on this and did not assert, leaving the answer to the One who knows.",
        application: "If you are not certain of a matter, say: Allah knows best, and do not force an answer to preserve your standing.",
      },
      {
        text: "Disagreement does not bar emulation: he guaranteed for his people's prophet, or was a prophet himself; both narrations make him a model of fulfillment.",
        application: "Take the lesson from the story even if they disagree over its details; the purpose is action, not exhaustive inquiry.",
      },
      {
        text: "The devil targets the righteous: Get that man; he exhausted them. The righteous person is the sweetest prize for the devil and the hardest upon him.",
        application: "If the devil's whispering increases against you, know that you are on a road that bothers him, so grow firmer and do not yield.",
      },
      {
        text: "Restraining rage is worship: I did what you see to make you angry, but he did not get angry, though his rest was lost time after time.",
        application: "If someone provokes you, remember that the devil wants your anger; restraining your rage defeats him, it is not weakness.",
      },
      {
        text: "Beware the devil's scheming: he came to him through an opening in the house; the devil comes from where the servant does not reckon.",
        application: "Shut the devil's doors against you and keep away from places of suspicion; if he fails with you through one door, he will come through another.",
      },
      {
        text: "Fulfilling covenants is religion: he guaranteed a matter and fulfilled it; he was named after what he fulfilled, not after what he intended.",
        application: "Do not promise what you cannot bear, and if you promise, fulfill even if it is hard; the believer is bound by his conditions.",
      },
      {
        text: "Repentance erases what came before: Allah has forgiven the Kifl; he died upon repentance even after a long life of sin.",
        application: "Never despair of Allah's mercy whatever your sin; return to Him today, for the door of repentance is open.",
      },
      {
        text: "Combining Allah's right and creation's right: his whole night in prayer, and he begins the day fasting, judging between people.",
        application: "Do not be righteous in the mosque and poor in the marketplace; balance your worship and your dealings.",
      },
    ],
  },
  "musa": {
    title: "Musa (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Birth and upbringing in Pharaoh's house - Pharaoh's oppression",
        text: "Pharaoh oppressed the Children of Israel in Egypt: he slaughtered their sons and spared their women. Ibn Kathir mentions that he killed the boys so the strength of the Children of Israel would weaken and they could not resist him. And it was among what Allah decreed that the one who would destroy him would come out of them.",
        ayah: {
          text: "Lo! Pharaoh exalted himself in the earth and made its people castes. A tribe among them he oppressed, killing their sons and sparing their women. Lo! he was of those who work corruption. And We desired to show favour unto those who were oppressed in the earth, and to make them examples and to make them the inheritors,",
          reference: "Surah Al-Qasas · verses 4-5 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Birth and upbringing in Pharaoh's house - Inspiration to Musa's mother",
        text: "When Musa's mother gave birth to him, she feared for him. So Allah inspired her: Suckle him, and when you fear for him, cast him into the river and do not fear nor grieve; We shall bring him back to you and make him one of Our messengers.",
        ayah: {
          text: "And We inspired the mother of Moses, saying: Suckle him and, when thou fearest for him, then cast him into the river and fear not nor grieve. Lo! We shall bring him back unto thee and shall make him (one) of Our messengers.",
          reference: "Surah Al-Qasas · verse 7 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Birth and upbringing in Pharaoh's house - Picked up by Pharaoh's family",
        text: "She placed him in a chest and cast it into the Nile, and the family of Pharaoh picked him up, so that he would become for them an enemy and a sorrow. Pharaoh, Haman and their hosts were ever sinning.",
        ayah: {
          text: "And the family of Pharaoh took him up, that he might become for them an enemy and a sorrow, Lo! Pharaoh and Haman and their hosts were ever sinning.",
          reference: "Surah Al-Qasas · verse 8 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Birth and upbringing in Pharaoh's house - A consolation of the eye",
        text: "Pharaoh's wife Asiya loved him and said: A consolation for me and for you; do not kill him; perhaps he will be of use to us, or we may take him as a son. And they did not perceive what Allah was planning for them.",
        ayah: {
          text: "And the wife of Pharaoh said: (He will be) a consolation for me and for thee. Kill him not. Peradventure he may be of use to us, or we may choose him for a son. And they perceived not.",
          reference: "Surah Al-Qasas · verse 9 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Birth and upbringing in Pharaoh's house - Returned to his mother",
        text: "Musa refused to nurse from the palace's wet nurses, so his sister directed them to a household that would care for him, and Allah returned him to his mother so that her eye would be comforted and she would not grieve, and so that she would know that Allah's promise is true.",
        ayah: {
          text: "So We restored him to his mother that she might be comforted and not grieve, and that she might know that the promise of Allah is true. But most of them know not.",
          reference: "Surah Al-Qasas · verse 13 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Madyan and the fire at the Mount - Leaving Egypt",
        text: "When Musa reached his full strength and maturity, Allah gave him judgment and knowledge. An incident occurred between him and a man from Pharaoh's people, and he killed him by mistake. Fearing Pharaoh's vengeance, he left the city, fearful and watchful.",
        ayah: {
          text: "So he escaped from thence, fearing, vigilant. He said: My Lord! Deliver me from the wrongdoing folk.",
          reference: "Surah Al-Qasas · verse 21 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Madyan and the fire at the Mount - The well of Madyan",
        text: "He headed toward Madyan, saying: Perhaps my Lord will guide me to the right way. When he came to the water of Madyan, he found a crowd of people watering their flocks, and apart from them two women holding theirs back. So he watered for them.",
        ayah: {
          text: "And when he came unto the water of Midian he found there a whole tribe of men, watering. And he found apart from them two women keeping back (their flocks). He said: What aileth you? The two said: We cannot give (our flocks) to drink till the shepherds return from the water; and our father is a very old man.",
          reference: "Surah Al-Qasas · verse 23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Madyan and the fire at the Mount - The prayer of the needy",
        text: "Then he turned aside to the shade and said: My Lord, I am needy of whatever good You send down for me. In his estrangement and want, he supplicated to his Lord the prayer of one who owns nothing but Allah.",
        ayah: {
          text: "So he watered (their flock) for them. Then he turned aside into the shade, and said: My Lord! I am needy of whatever good Thou sendest down for me.",
          reference: "Surah Al-Qasas · verse 24 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Madyan and the fire at the Mount - The righteous old man's house",
        text: "One of the two women came to him, walking shyly, and invited him to her father, a righteous old man. He offered to marry him to one of his two daughters on condition that he hire himself to him for eight pilgrimages; if he completed ten, that would be of his own accord.",
        ayah: {
          text: "He said: Lo! I fain would marry thee to one of these two daughters of mine on condition that thou hirest thyself to me for (the term of) eight pilgrimages. Then if thou completest ten it will be of thine own accord, for I would not make it hard for thee. Allah willing, thou wilt find me of the righteous. He said: That (is settled) between thee and me. Whichever of the two terms I fulfil, there will be no injustice to me, and Allah is Surety over what we say.",
          reference: "Surah Al-Qasas · verses 27-28 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Madyan and the fire at the Mount - The fire and the address",
        text: "When Musa had fulfilled the term and was traveling with his family, he perceived a fire from the side of the Mount. When he reached it, he was called: Blessed is He Who is in the fire and whoever is around it, and glory be to Allah, Lord of the Worlds. And Allah spoke to Musa directly.",
        ayah: {
          text: "Then, when Moses had fulfilled the term, and was travelling with his housefolk, he saw in the distance a fire and said unto his housefolk: Bide ye (here). Lo! I see in the distance a fire; peradventure I shall bring you tidings thence, or a brand from the fire that ye may warm yourselves. And when he reached it, he was called from the right side of the valley in the blessed field, from the tree: O Moses! Lo! I, even I, am Allah, the Lord of the Worlds;",
          reference: "Surah Al-Qasas · verses 29-30 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The message and the miracle of the staff and the hand - In the sacred valley",
        text: "Allah called Musa in the sacred valley of Tuwa: I, even I, am your Lord, so take off your shoes. I, even I, am Allah; there is no god but Me, so serve Me and establish prayer for My remembrance.",
        ayah: {
          text: "Lo! I, even I, am thy Lord, So take off thy shoes, for lo! thou art in the holy valley of Tuwa. And I have chosen thee, so hearken unto that which is inspired. Lo! I, even I, am Allah, There is no Allah save Me. So serve Me and establish worship for My remembrance.",
          reference: "Surah Ta-Ha · verses 12-14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The message and the miracle of the staff and the hand - What is in your right hand?",
        text: "Allah said: And what is that in your right hand, O Musa? He said: This is my staff; I lean on it, I bear down branches for my sheep with it, and I have other uses for it.",
        ayah: {
          text: "And what is that in thy right hand, O Moses? He said: This is my staff whereon I lean, and wherewith I bear down branches for my sheep, and wherein I find other uses.",
          reference: "Surah Ta-Ha · verses 17-18 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The message and the miracle of the staff and the hand - The staff becomes a serpent",
        text: "He said: Cast it down, O Musa. He cast it down, and behold, it was a serpent, gliding. He said: Grasp it and do not fear; We shall return it to its former state.",
        ayah: {
          text: "He said: Cast it down, O Moses! So he cast it down, and lo! it was a serpent, gliding. He said: Grasp it and fear not. We shall return it to its former state.",
          reference: "Surah Ta-Ha · verses 19-21 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The message and the miracle of the staff and the hand - The white hand",
        text: "And thrust your hand within your armpit; it will come out white without harm - another sign, so that We may show you some of Our greater portents. The two signs became for him two proofs of his truthfulness.",
        ayah: {
          text: "And thrust thy hand within thine armpit, it will come forth white without hurt. (That will be) another token. That We may show thee (some) of Our greater portents,",
          reference: "Surah Ta-Ha · verses 22-23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The message and the miracle of the staff and the hand - The great supplication",
        text: "Musa said: My Lord, expand my chest for me, ease my task for me, and loose a knot from my tongue so that they may understand my speech; and appoint for me a helper from my family, Harun, my brother.",
        ayah: {
          text: "(Moses) said: My Lord! relieve my mind And ease my task for me; And loose a knot from my tongue, That they may understand my saying.",
          reference: "Surah Ta-Ha · verses 25-28 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The confrontation with Pharaoh and the magicians' faith - Go, both of you, to Pharaoh",
        text: "Allah commanded Musa and his brother Harun: Go, both of you, to Pharaoh; he has transgressed. And speak to him a gentle word, that perhaps he may heed or fear. Gentleness was the call's first weapon with the harshest of tyrants.",
        ayah: {
          text: "Go, both of you, unto Pharaoh. Lo! he hath transgressed (the bounds). And speak unto him a gentle word, that peradventure he may heed or fear.",
          reference: "Surah Ta-Ha · verses 43-44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The confrontation with Pharaoh and the magicians' faith - The call to tawhid",
        text: "Musa called him to worship Allah alone and to release the Children of Israel with him. Pharaoh argued with him, grew arrogant, accused him of sorcery, and demanded a sign to prove his truthfulness.",
        ayah: {
          text: "And come together unto Pharaoh and say: Lo! we bear a message of the Lord of the Worlds, (Saying): Let the Children of Israel go with us. (Pharaoh) said (unto Moses): Did we not rear thee among us as a child? And thou didst dwell many years of thy life among us, And thou didst that thy deed which thou didst, and thou wast one of the ingrates. He said: I did it then, when I was of those who are astray. Then I fled from you when I feared you, and my Lord vouchsafed me a command and appointed me (of the number) of those sent (by Him). And this is the past favour wherewith thou reproachest me: that thou hast enslaved the Children of Israel. Pharaoh said: And what is the Lord of the Worlds? (Moses) said: Lord of the heavens and the earth and all that is between them, if ye had but sure belief. (Pharaoh) said unto those around him: Hear ye not? He said: Your Lord and the Lord of your fathers. (Pharaoh) said: Lo! your messenger who hath been sent unto you is indeed a madman! He said: Lord of the East and the West and all that is between them, if ye did but understand. (Pharaoh) said: If thou choosest a god other than me, I assuredly shall place thee among the prisoners. He said: Even though I show thee something plain? (Pharaoh) said: Produce it then, if thou art of the truthful!",
          reference: "Surah Ash-Shu'ara · verses 16-31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The confrontation with Pharaoh and the magicians' faith - The day of the festival",
        text: "Pharaoh set an appointment and gathered the magicians from everywhere, and the people came on the day of the festival. The magicians said to Pharaoh: Will there surely be a reward for us if we are the winners? He said: Yes, and you will then be among those brought near to me.",
        ayah: {
          text: "And when the wizards came they said unto Pharaoh: Will there surely be a reward for us if we are the winners? He said: Aye, and ye will then surely be of those brought near (to me).",
          reference: "Surah Ash-Shu'ara · verses 41-42 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The confrontation with Pharaoh and the magicians' faith - Swallowing the ropes and staffs",
        text: "The magicians threw down their ropes and staffs, and through their sorcery it appeared to the people that they were moving. Then Musa threw his staff, and behold, it swallowed what they falsely showed. The truth appeared and what they were doing came to nothing.",
        ayah: {
          text: "Moses said unto them: Throw what ye are going to throw! Then they threw down their cords and their staves and said: By Pharaoh's might, lo! we verily are the winners. Then Moses threw his staff and lo! it swallowed that which they did falsely show.",
          reference: "Surah Ash-Shu'ara · verses 43-45 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The confrontation with Pharaoh and the magicians' faith - The magicians believe",
        text: "The magicians fell down prostrate, saying: We believe in the Lord of the Worlds, the Lord of Musa and Harun. Allah guided those who had practiced sorcery to the truth the moment they stood before it, and they stood firm even when Pharaoh threatened them with death.",
        ayah: {
          text: "And the wizards were flung prostrate, Crying: We believe in the Lord of the Worlds, The Lord of Moses and Aaron.",
          reference: "Surah Ash-Shu'ara · verses 46-48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The signs and the parting of the sea - The nine signs",
        text: "Allah sent upon Pharaoh and his people successive signs: the flood, the locusts, the vermin, the frogs and the blood. With every sign they promised faith, then broke their word.",
        ayah: {
          text: "So We sent against them the flood and the locusts and the vermin and the frogs and the blood - a succession of clear signs. But they were arrogant and became a guilty folk. And when the terror fell on them they cried: O Moses! Pray for us unto thy Lord, because He hath a covenant with thee. If thou removest the terror from us we verily will trust thee and will let the Children of Israel go with thee. But when We did remove from them the terror for a term which they must reach, behold! they broke their covenant.",
          reference: "Surah Al-A'raf · verses 133-135 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The signs and the parting of the sea - Departing by night",
        text: "Then Allah inspired Musa: Take away My slaves by night; you will be pursued. Ibn Kathir mentions that the Children of Israel left while the people of Egypt were in great mourning over their firstborn sons, and Pharaoh and his soldiers set out after them.",
        ayah: {
          text: "And We inspired Moses, saying: Take away My slaves by night, for ye will be pursued. Then Pharaoh sent into the cities summoners,",
          reference: "Surah Ash-Shu'ara · verses 52-53 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The signs and the parting of the sea - Caught at the sea",
        text: "When the two hosts saw each other, Musa's companions said: We are indeed caught. He said: Nay, verily; my Lord is with me; He will guide me. Musa stood firm with the sea before him and the enemy behind him.",
        ayah: {
          text: "And when the two hosts saw each other, those with Moses said: Lo! we are indeed caught. He said: Nay, verily! for lo! my Lord is with me. He will guide me.",
          reference: "Surah Ash-Shu'ara · verses 61-62 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The signs and the parting of the sea - The parting of the sea",
        text: "Allah inspired Musa: Smite the sea with your staff. It parted, and each part was like a great mountain. The Children of Israel crossed on a dry path, fearing no drowning in it.",
        ayah: {
          text: "Then We inspired Moses, saying: Smite the sea with thy staff. And it parted, and each part was as a mountain vast.",
          reference: "Surah Ash-Shu'ara · verse 63 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The signs and the parting of the sea - Pharaoh's destruction",
        text: "Pharaoh and his soldiers pursued them, and Allah drowned them. When drowning overtook him, he said: I believe that there is no god but He in Whom the Children of Israel believe, and I am of those who surrender. It was said to him: Now? When hitherto you have rebelled and been of the wrongdoers?",
        ayah: {
          text: "And We brought the Children of Israel across the sea, and Pharaoh with his hosts pursued them in rebellion and transgression, till, when the (fate of) drowning overtook him, he exclaimed: I believe that there is no Allah save Him in Whom the Children of Israel believe, and I am of those who surrender (unto Him). What! Now! When hitherto thou hast rebelled and been of the wrong-doers?",
          reference: "Surah Yunus · verses 90-91 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The calf, the tablets, and the story of Al-Khidr - Manna and quails",
        text: "After the deliverance, Allah favored the Children of Israel with manna, quails and shade; they would find their provision without toil. But they met the blessing with objection and boredom.",
        ayah: {
          text: "O Children of Israel! We delivered you from your enemy, and we made a covenant with you on the holy mountain's side, and sent down on you the manna and the quails, (Saying): Eat of the good things wherewith We have provided you, and transgress not in respect thereof lest My wrath come upon you: and he on whom My wrath cometh, he is lost indeed.",
          reference: "Surah Ta-Ha · verses 80-81 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The calf, the tablets, and the story of Al-Khidr - The appointment and the tablets",
        text: "Allah appointed for Musa thirty nights and completed them with ten. He ascended Mount Sinai so that his Lord would speak to him and give him the tablets containing the Torah, guidance and mercy.",
        ayah: {
          text: "And when We did appoint for Moses thirty nights (of solitude), and added to them ten, and he completed the whole time appointed by his Lord of forty nights; and Moses said unto his brother, Aaron: Take my place among the people. Do right, and follow not the way of mischief-makers. And when Moses came to Our appointed tryst and his Lord had spoken unto him, he said: My Lord! Show me (Thy Self), that I may gaze upon Thee. He said: Thou wilt not see Me, but gaze upon the mountain! If it stand still in its place, then thou wilt see Me. And when his Lord revealed (His) glory to the mountain He sent it crashing down. And Moses fell down senseless. And when he woke he said: Glory unto Thee! I turn unto Thee repentant, and I am the first of (true) believers.",
          reference: "Surah Al-A'raf · verses 142-143 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The calf, the tablets, and the story of Al-Khidr - The trial of the calf",
        text: "As-Samiri made for the Children of Israel a calf from their ornaments, a body that gave a lowing sound, and they worshipped it instead of Allah in Musa's absence, saying: This is your god and the god of Musa, but he has forgotten.",
        ayah: {
          text: "They said: We broke not tryst with thee of our own will, but we were laden with burdens of ornaments of the folk, then cast them (in the fire), for thus As-Samiri proposed. Then he produced for them a calf, of saffron hue, which gave forth a lowing sound. And they cried: This is your god and the god of Moses, but he hath forgotten.",
          reference: "Surah Ta-Ha · verses 87-88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The calf, the tablets, and the story of Al-Khidr - Musa's anger",
        text: "Musa returned to his people angry and grieved. Ibn Kathir mentions that he cast down the tablets and seized his brother by the head, dragging him toward him. Harun said: Son of my mother! The people judged me weak and almost killed me.",
        ayah: {
          text: "And when Moses returned unto his people, angry and grieved, he said: Evil is that (course) which ye took after I had left you. Would ye hasten on the judgment of your Lord? And he cast down the tablets, and he seized his brother by the head, dragging him toward him. He said: Son of my mother! Lo! the folk did judge me weak and almost killed me. Oh, make not mine enemies to triumph over me and place me not among the evil-doers.",
          reference: "Surah Al-A'raf · verse 150 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The calf, the tablets, and the story of Al-Khidr - The journey of knowledge with Al-Khidr",
        text: "Then Musa set out seeking knowledge from a servant of Allah whom Allah had given mercy from Him and taught knowledge from His presence. He accompanied him on the ship and at the wall, and Musa learned that behind events are wisdoms that do not appear at first glance.",
        ayah: {
          text: "And when Moses said unto his servant: I will not give up until I reach the point where the two rivers meet, though I march on for ages. And when they reached the point where the two met, they forgot their fish, and it took its way into the waters, being free. And when they had gone further, he said unto his servant: Bring us our breakfast. Verily we have found fatigue in this our journey. He said: Didst thou see, when we took refuge on the rock, and I forgot the fish - and none but Satan caused me to forget to mention it - it took its way into the waters by a marvel. He said: This is that which we have been seeking. So they retraced their steps again. Then found they one of Our slaves, unto whom We had given mercy from Us, and had taught him knowledge from Our presence.",
          reference: "Surah Al-Kahf · verses 60-65 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Allah's planning is above the oppressors' planning: the family of Pharaoh picked him up so that he would become an enemy and a sorrow for them; Allah raised him in the house of the one he came to destroy.",
        application: "Do not despair at the scheming of oppressors; Allah turns their plotting against them and grants victory to His allies from where they do not expect.",
      },
      {
        text: "A mother's heart and Allah's promise: We shall bring him back to you and make him one of Our messengers; the promise came true word for word.",
        application: "If Allah inspires your heart with reassurance about a matter, stand firm; Allah's promise is never broken.",
      },
      {
        text: "A wise word saves: a consolation for me and for you; Musa was saved by the word of a righteous woman in a tyrant's palace.",
        application: "Speak good even in a gathering that displeases you; your word may carry an innocent person's deliverance.",
      },
      {
        text: "Seeking Allah's help in estrangement: perhaps my Lord will guide me to the right way; he attached his heart to his Lord while fleeing, not knowing the road.",
        application: "When you enter a new place or begin an unfamiliar matter, start with prayer; it is the truest guide.",
      },
      {
        text: "Serving people with no return: two women holding back their flocks; Musa watered for them while he himself was in need, expecting no reward.",
        application: "Help the needy even if you are needy like them; giving in a time of need is the sincerest charity.",
      },
      {
        text: "Asking Allah, not people: My Lord, I am needy of whatever good You send down for me; he complained his poverty to Allah, not to creation.",
        application: "Make your complaint of need to Allah first; whoever asks Allah is not disappointed, and whoever asks people is humbled.",
      },
      {
        text: "Prayer is the pillar of remembrance: serve Me and establish prayer for My remembrance; the first thing Musa was commanded after tawhid was prayer.",
        application: "Guard your prayer at its time; it is your connection with Allah and your constant remembrance of Him.",
      },
      {
        text: "Trust in Allah's promise: grasp it and do not fear; Musa took the serpent in his hand, reassured by Allah's promise.",
        application: "If Allah commands you something you fear, advance with trust; He Who commands the thing enables you for it.",
      },
      {
        text: "The supplication for hard tasks: My Lord, expand my chest for me; Musa asked for help before the confrontation.",
        application: "Before every great task or difficult situation, repeat this supplication; Allah will expand your chest and ease your affair.",
      },
      {
        text: "Gentleness in the call: Allah said, speak to him a gentle word, that perhaps he may heed or fear - and the one being called was Pharaoh, the most tyrannical of tyrants.",
        application: "Advise the one who wronged you with soft words; a kind word demolishes what harshness cannot.",
      },
      {
        text: "Truth nullifies falsehood: behold, it swallowed what they falsely showed; all the sorcery collapsed in a single moment.",
        application: "Do not fear the glitter of falsehood however great it grows; one round of truth is enough when Allah is with you.",
      },
      {
        text: "Speed in responding to the truth: We believe in the Lord of the Worlds; the magicians believed as soon as the truth became clear to them, without hesitation.",
        application: "When the truth becomes clear to you, follow it at once, and do not delay repentance and return out of fear of people.",
      },
      {
        text: "Certainty when surrounded: my Lord is with me; He will guide me. He saw neither sea nor enemy; he saw his Lord with him.",
        application: "If a problem besieges you from every side, say with certainty: my Lord is with me; He will guide me - and wait for Allah's way out.",
      },
      {
        text: "Faith at the moment of death does not avail: Now? When hitherto you have rebelled and been of the wrongdoers? His faith at drowning was rejected.",
        application: "Hasten to repent while you are in health and wellbeing; do not delay it to a moment when regret does not help.",
      },
      {
        text: "Deliverance is a favor, not an entitlement: the Children of Israel crossed on a dry path; the favor was Allah's upon the believers, not their own cleverness.",
        application: "If you are saved from an ordeal, thank Allah and do not boast of your cleverness; deliverance is from Him alone.",
      },
      {
        text: "The danger of being deluded by blessings: manna, quails and shade; yet the Children of Israel grew bored and objected to the repeated blessing.",
        application: "Thank Allah for the ordinary daily blessings, and never grow weary of Allah's favor however often it repeats.",
      },
      {
        text: "Shirk is the greatest of trials: they said, this is your god and the god of Musa; they worshipped the calf after seeing the sea part for them.",
        application: "Beware of everything that turns your heart from Allah - wealth, desire or following; shirk begins with a small temptation.",
      },
      {
        text: "Humility in seeking knowledge: he sought knowledge from a servant of Allah's servants; Musa's knowledge and rank did not prevent him from seeking more.",
        application: "Do not let your knowledge or position stop you from learning from those below you; knowledge is a sea without a shore.",
      },
    ],
  },
  "dawud": {
    title: "Dawud (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Talut and Jalut - Asking for a king",
        text: "When a prophet came to the Children of Israel after Musa, they asked him to appoint a king for them so they could fight with him in Allah's way. Their prophet said to them: Allah has raised up Talut as a king for you. They objected because he was not a man of wealth and status.",
        ayah: {
          text: "Bethink thee of the leaders of the Children of Israel after Moses, how they said unto a prophet whom they had: Set up for us a king and we will fight in Allah's way. He said: Would ye then refrain from fighting if fighting were prescribed for you? They said: Why should we not fight in Allah's way when we have been driven from our dwellings with our children? Yet, when fighting was prescribed for them, they turned away, all save a few of them. Allah is aware of evil-doers. Their Prophet said unto them: Lo! Allah hath raised up Saul to be a king for you. They said: How can he have kingdom over us when we are more deserving of the kingdom than he is, since he hath not been given wealth enough? He said: Lo! Allah hath chosen him above you, and hath increased him abundantly in wisdom and stature. Allah bestoweth His Sovereignty on whom He will. Allah is All-Embracing, All-Knowing.",
          reference: "Surah Al-Baqarah · verses 246-247 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Talut and Jalut - The sign of the Ark",
        text: "Their prophet told them that the sign of his kingship was that the Ark would come to them, containing reassurance from your Lord and a remnant of what the house of Musa and the house of Harun left behind, the angels bearing it. Indeed in that is a sign for you if you are believers.",
        ayah: {
          text: "And their Prophet said unto them: Lo! the token of his kingdom is that there shall come unto you the ark wherein is peace of reassurance from your Lord, and a remnant of that which the house of Moses and the house of Aaron left behind, the angels bearing it. Lo! herein shall be a token for you if (in truth) ye are believers.",
          reference: "Surah Al-Baqarah · verse 248 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Talut and Jalut - The test at the river",
        text: "When Talut set out with the troops, he said: Allah will try you with a river; whoever drinks from it is not of me, and whoever does not taste it is of me, except one who scoops a scoop with his hand. But they drank from it, all except a few of them.",
        ayah: {
          text: "And when Saul set out with the army, he said: Lo! Allah will try you by (the ordeal of) a river. Whosoever therefore drinketh thereof he is not of me, and whosoever tasteth it not he is of me, save him who taketh (thereof) in the hollow of his hand. But they drank thereof, all save a few of them. And after he had crossed (the river), he and those who believed with him, they said: We have no power this day against Goliath and his hosts. But those who knew that they would meet Allah exclaimed: How many a little company hath overcome a mighty host by Allah's leave! Allah is with the steadfast.",
          reference: "Surah Al-Baqarah · verse 249 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Talut and Jalut - How many a little company",
        text: "When he crossed it, he and those who believed with him, they said: We have no power today against Jalut and his hosts. Those who knew they would meet Allah said: How many a little company has overcome a mighty host by Allah's leave! And Allah is with the patient.",
        ayah: {
          text: "And when Saul set out with the army, he said: Lo! Allah will try you by (the ordeal of) a river. Whosoever therefore drinketh thereof he is not of me, and whosoever tasteth it not he is of me, save him who taketh (thereof) in the hollow of his hand. But they drank thereof, all save a few of them. And after he had crossed (the river), he and those who believed with him, they said: We have no power this day against Goliath and his hosts. But those who knew that they would meet Allah exclaimed: How many a little company hath overcome a mighty host by Allah's leave! Allah is with the steadfast.",
          reference: "Surah Al-Baqarah · verse 249 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Talut and Jalut - The supplication at the encounter",
        text: "When they went into the field against Jalut and his hosts, they said: Our Lord, pour out patience upon us, make our feet firm, and grant us victory over the disbelieving people. They routed them by Allah's leave, and Dawud killed Jalut, and Allah gave him the kingdom and wisdom and taught him of what He willed.",
        ayah: {
          text: "And when they went into the field against Goliath and his hosts they said: Our Lord! Bestow on us endurance, make our foothold sure, and give us help against the disbelieving folk. So they routed them by Allah's leave and David slew Goliath; and Allah gave him the kingdom and wisdom, and taught him of that which He willeth. And if Allah had not repelled some men by others the earth would have been corrupted. But Allah is a Lord of Kindness to (His) creatures.",
          reference: "Surah Al-Baqarah · verses 250-251 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The kingdom, the Psalms and the glorification - The great favor",
        text: "And We gave Dawud favor from Us: Allah gathered for him prophethood, kingship, the Psalms and a beautiful voice. When he recited the Psalms, the mountains and the birds stood glorifying with him: O you hills and birds, echo his psalms of praise.",
        ayah: {
          text: "Bear with what they say, and remember Our bondman David, lord of might, Lo! he was ever turning in repentance (toward Allah). Lo! We subdued the hills to hymn the praises (of their Lord) with him at nightfall and sunrise,",
          reference: "Surah Sad · verses 17-18 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The kingdom, the Psalms and the glorification - Iron made supple",
        text: "And We made iron supple for him, and he crafted coats of mail from it. The Exalted said: Make long coats of mail and measure the links; and do right; I am Seer of what you do.",
        ayah: {
          text: "And assuredly We gave David grace from Us, (saying): O ye hills and birds, echo his psalms of praise! And We made the iron supple unto him, Saying: Make thou long coats of mail and measure the links (thereof). And do ye right. Lo! I am Seer of what ye do.",
          reference: "Surah Saba · verses 10-11 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The kingdom, the Psalms and the glorification - The trial of the litigants",
        text: "Allah tested him with litigants who climbed over the wall of the prayer chamber, and he was startled by them. They said: Do not fear; we are two litigants, one of whom has wronged the other; judge between us with truth, do not be unjust, and guide us to the even path.",
        ayah: {
          text: "And hath the story of the litigants come unto thee? How they climbed the wall into the royal chamber; How they burst in upon David, and he was afraid of them. They said: Be not afraid! (We are) two litigants, one of whom hath wronged the other, therefor judge aright between us; be not unjust; and show us the fair way.",
          reference: "Surah Sad · verses 21-22 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The kingdom, the Psalms and the glorification - The swift return",
        text: "When Dawud realized it was a test from his Lord, he sought forgiveness of his Lord, fell down bowing and repented. So We forgave him that; and he has access to Our presence and a happy journey's end.",
        ayah: {
          text: "(David) said: He hath wronged thee in demanding thine ewe in addition to his ewes, and lo! many partners oppress one another, save such as believe and do good works, and they are few. And David guessed that We had tried him, and he sought forgiveness of his Lord, and he bowed himself and fell down prostrate and repented. So We forgave him that; and lo! he had access to Our presence and a happy journey's end.",
          reference: "Surah Sad · verses 24-25 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The kingdom, the Psalms and the glorification - An ever-returning servant",
        text: "Dawud returned to Allah constantly; Allah described him as awwab - one who constantly turns back in repentance and returns to his Lord in all his states.",
        ayah: {
          text: "Bear with what they say, and remember Our bondman David, lord of might, Lo! he was ever turning in repentance (toward Allah).",
          reference: "Surah Sad · verse 17 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The vicegerency and judging with truth - A viceroy in the earth",
        text: "Allah said to Dawud: O Dawud, We have set you as a viceroy in the earth, so judge between people with truth, and do not follow desire, lest it lead you astray from Allah's way.",
        ayah: {
          text: "(And it was said unto him): O David! Lo! We have set thee as a viceroy in the earth; therefor judge aright between mankind, and follow not desire that it beguile thee from the way of Allah. Lo! those who wander from the way of Allah have an awful doom, forasmuch as they forgot the Day of Reckoning.",
          reference: "Surah Sad · verse 26 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The vicegerency and judging with truth - His judgment in the field",
        text: "Allah mentioned his judgment and his son Sulayman's concerning the field, when the people's sheep strayed into it by night, and We were witnesses to their judgment. We made Sulayman understand the case; and to each of them We gave judgment and knowledge.",
        ayah: {
          text: "And David and Solomon, when they gave judgment concerning the field, when people's sheep had strayed and browsed therein by night; and We were witnesses to their judgment. And We made Solomon to understand (the case); and unto each of them We gave judgment and knowledge. And we subdued the hills and the birds to hymn (His) praise along with David. We were the doers (thereof).",
          reference: "Surah Al-Anbiya · verses 78-79 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The vicegerency and judging with truth - His protective jealousy over his family",
        text: "Ibn Kathir mentions from Abu Hurayrah that the Messenger of Allah, peace and blessings be upon him, said: Dawud, peace be upon him, had strong protective jealousy; whenever he went out, the doors were closed and no one entered upon his family until he returned.",
      },
      {
        title: "Chapter 3: The vicegerency and judging with truth - Strength in worship",
        text: "Dawud combined strength in truth with much worship: he glorified Allah in his kingdom and prayed at night, while the mountains and birds glorified with him. He was a king, a prophet and a devoted worshipper.",
        ayah: {
          text: "Lo! We subdued the hills to hymn the praises (of their Lord) with him at nightfall and sunrise, And the birds assembled; all were turning unto Him. We made his kingdom strong and gave him wisdom and decisive speech.",
          reference: "Surah Sad · verses 18-20 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The vicegerency and judging with truth - His mention in the Quran",
        text: "Allah mentioned him in many places in His Book with praise and favor, and made him an example in combining just kingship, humble worship and sincere repentance.",
        ayah: {
          text: "And thy Lord is Best Aware of all who are in the heavens and the earth. And we preferred some of the prophets above others, and unto David We gave the Psalms.",
          reference: "Surah Al-Isra · verse 55 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - The first to make linked mail",
        text: "Qatadah said: coats of mail before Dawud were plates; he was the first to fashion them as interlocking links. The Exalted said: And We taught him the art of making garments of mail to protect you in your daring; are you then thankful?",
        ayah: {
          text: "And We taught him the art of making garments (of mail) to protect you in your daring. Are ye then thankful?",
          reference: "Surah Al-Anbiya · verse 80 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - Iron like threads",
        text: "Al-Hasan al-Basri and Qatadah said: he did not need to put iron into fire nor strike it with a hammer; he would twist it with his hand like threads. Mujahid said about the words 'measure the links': do not hammer the nail so that it sits loose in the link, nor make it too thick so that it splits it; make it exact.",
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - Self-sufficiency by the work of his hands",
        text: "Ibn Asakir mentions from Wahb ibn Munabbih (and there is discussion about its chain) that Dawud, peace be upon him, used to go out in disguise asking people about himself. An angel in the form of a man met him and said: he is the best of people, except that he eats and feeds his family from the Muslims' treasury. That distressed Dawud, so he asked his Lord to teach him a craft by his own hands through which he could be self-sufficient; so Allah made iron supple for him and taught him the craft of mail.",
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - A coat of mail every day",
        text: "Ibn Shawdhab said: Dawud, peace be upon him, had a coat of mail completed every day and sold it for six thousand dirhams: two thousand for himself and his family, and four thousand with which he fed the Children of Israel bread of hawari flour.",
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - The most beloved fasting and prayer",
        text: "It is established in the two Sahihs that the Messenger of Allah, peace and blessings be upon him, said: The most beloved prayer to Allah is the prayer of Dawud, and the most beloved fasting to Allah is the fasting of Dawud. He slept half the night, stood a third of it and slept a sixth of it; he fasted one day and broke fast the next, and he never fled when he met the enemy.",
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - A mazmur from the mazamir of Dawud's house",
        text: "The Prophet, peace and blessings be upon him, heard Abu Musa al-Ash'ari reciting at night, so he stood listening to his recitation, then said: This one has been given a mazmur from the mazamir of the house of Dawud. It is established in the Sahih.",
      },
      {
        title: "Chapter 4: Lawful earning and gratitude for blessings - Give thanks, O house of Dawud",
        text: "The Exalted said: Give thanks, O house of Dawud! And few of My servants are thankful. Gratitude through work was the way of the house of Dawud.",
        ayah: {
          text: "They made for him what he willed: synagogues and statues, basins like wells and boilers built into the ground. Give thanks, O House of David! Few of My bondmen are thankful.",
          reference: "Surah Saba · verse 13 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Victory is by Allah's leave, not by numbers: how many a little company has overcome a mighty host by Allah's leave; the believing few stood firm against the heedless many.",
        application: "Do not despair because the believers around you are few; victory is in Allah's hand, given to whom He wills.",
      },
      {
        text: "Obedience under trial: they drank from it, all except a few of them; the disobedient fell before the real battle.",
        application: "Guard yourself against minor sins in days of testing; downfall begins with a sin that looks small.",
      },
      {
        text: "The supplication of the encounter: Our Lord, pour out patience upon us, make our feet firm, and grant us victory over the disbelieving people; supplication was their first weapon.",
        application: "Before every exam, confrontation or difficult task, begin with this supplication; Allah will make firm your heart and your footing.",
      },
      {
        text: "Work is gratitude for blessings: I am Seer of what you do; Allah paired gratitude with work, not with the tongue alone.",
        application: "After every blessing, ask yourself: what did I do with it for Allah? True gratitude is righteous work.",
      },
      {
        text: "Returning to Allah after a slip: he sought forgiveness of his Lord, fell down bowing and repented; Dawud hastened to prostration as soon as he realized.",
        application: "If you err, do not justify and do not delay; prostrate to Allah at once and seek forgiveness, for prompt repentance is most beloved to Allah.",
      },
      {
        text: "Constant return is a rank: Allah described him as ever turning in repentance, making his frequent return to Him his greatest title.",
        application: "Keep a daily portion of seeking forgiveness; the ever-returning are the most beloved servants to their Lord.",
      },
      {
        text: "Justice is a responsibility: judge between people with truth; ruling is a trust, not spoils, and do not follow desire lest it lead you astray.",
        application: "If you judge between two people in your home or work, be just even against yourself, and beware of desire swaying you.",
      },
      {
        text: "Praiseworthy jealousy: he had strong protective jealousy; Dawud safeguarded his family and protected their sanctity.",
        application: "Be protectively jealous over your family and their honor in a praiseworthy way, without laxity and without spying; it is part of complete manhood.",
      },
      {
        text: "Position does not distract from worship: he glorified Allah in his kingdom and prayed at night; this world did not keep Dawud from his Lord.",
        application: "However much your preoccupations grow, never leave your daily portion of prayer and remembrance; being busy away from Allah is loss, not success.",
      },
      {
        text: "Perfect your work: measure the links - do not hammer the nail so it sits loose, nor make it too thick so it splits; precision is Allah's guidance to His prophet.",
        application: "Perfect your craft and do not turn it out defective; excellence in work is an act of worship Allah taught His servant.",
      },
      {
        text: "Lawful earning from one's own hands: he asked his Lord to teach him a craft by his own hands for self-sufficiency; the prophet-king ate from his own earnings.",
        application: "Earn your living with your own hands, even in a small job, and never stretch your hand toward what is not lawful for you.",
      },
      {
        text: "Gratitude is action, not words: Give thanks, O house of Dawud; Allah made work the thanks, not the tongue alone.",
        application: "Thank Allah for His blessing on you by using it in His obedience; working with it is the truest thanks.",
      },
      {
        text: "Moderation in worship: he slept half the night, stood a third and slept a sixth; he combined the body's right and the Lord's right.",
        application: "Do not exhaust your body in worship until you grow weary; order your night on Dawud's pattern: sleep and night prayer without excess.",
      },
    ],
  },
  "hud": {
    title: "Hud (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The call to Aad - His lineage",
        text: "Hud, peace be upon him, is Hud ibn Shalikh ibn Arfakhshad ibn Sam ibn Nuh, peace be upon him, as Ibn Kathir mentions. Allah sent him to the people of Aad the First, who lived in al-Ahqaf in Yemen, near Hadramawt.",
      },
      {
        title: "Chapter 1: The call to Aad - Aad the First",
        text: "The people of Aad were the strongest of people in might and building: the people of Iram of the pillars, the like of which was not created in the lands. They grew insolent with the blessing and worshipped idols.",
        ayah: {
          text: "Dost thou not consider how thy Lord dealt with (the tribe of) A'ad, With many-columned Iram, The like of which was not created in the lands;",
          reference: "Surah Al-Fajr · verses 6-8 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call to Aad - The call to tawhid",
        text: "Hud said to them: O my people, worship Allah; you have no god but Him; will you not then fear Him? They answered him harshly: O Hud, you have brought us no clear proof, and we are not going to forsake our gods on your saying.",
        ayah: {
          text: "And unto (the tribe of) A'ad (We sent) their brother, Hud. He said: O my people! Serve Allah! Ye have no other Allah save Him. Lo! ye do but invent. O my people! I ask of you no reward for it. Lo! my reward is the concern only of Him Who made me. Have ye then no sense? And, O my people! Ask forgiveness of your Lord, then turn unto Him repentant; He will cause the sky to rain abundance on you and will add unto you strength to your strength. Turn not away, guilty! They said: O Hud! Thou hast brought us no clear proof and we are not going to forsake our gods on thy (mere) saying, and we are not believers in thee.",
          reference: "Surah Hud · verses 50-53 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call to Aad - No wage for the call",
        text: "He declared to them the sincerity of his intention: O my people, I ask of you no reward for it; my reward is only with Him Who created me; will you not understand?",
        ayah: {
          text: "O my people! I ask of you no reward for it. Lo! my reward is the concern only of Him Who made me. Have ye then no sense?",
          reference: "Surah Hud · verse 51 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call to Aad - The warning of punishment",
        text: "When they persisted, he said to them: Terror and wrath from your Lord have already fallen on you. Do you argue with me over names you and your fathers have named, for which Allah has revealed no authority? Then wait; I am with you among those waiting.",
        ayah: {
          text: "He said: Terror and wrath from your Lord have already fallen on you. Would ye wrangle with me over names which ye have named, ye and your fathers, for which no warrant from Allah hath been revealed? Then await (the consequence), lo! I (also) am of those awaiting (it).",
          reference: "Surah Al-A'raf · verse 71 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dispute and the arrogance - Accused of foolishness",
        text: "The chiefs of his people who disbelieved said to Hud: we see you in foolishness, and we think you are one of the liars. Hud answered them: O my people, there is no foolishness in me; I am a messenger from the Lord of the worlds.",
        ayah: {
          text: "The chieftains of his people, who were disbelieving, said: Lo! we surely see thee in foolishness, and lo! we deem thee of the liars. He said: O my people! There is no foolishness in me, but I am a messenger from the Lord of the Worlds.",
          reference: "Surah Al-A'raf · verses 66-67 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dispute and the arrogance - The promise of prosperity through repentance",
        text: "Hud went on calling them: O my people, ask forgiveness of your Lord, then turn to Him in repentance; He will send the sky upon you in abundant rain and add strength to your strength. Repentance and seeking forgiveness are the key to provision and strength.",
        ayah: {
          text: "And, O my people! Ask forgiveness of your Lord, then turn unto Him repentant; He will cause the sky to rain abundance on you and will add unto you strength to your strength. Turn not away, guilty!",
          reference: "Surah Hud · verse 52 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dispute and the arrogance - Thinking ill of the prophet",
        text: "The people's suspicion grew worse, and they said: we only think that some of our gods have struck you with evil, because you forbade their worship. Hud declared his innocence: I call Allah to witness - and you bear witness - that I am innocent of what you associate with Him.",
        ayah: {
          text: "We say naught save that one of our gods hath possessed thee in an evil way. He said: I call Allah to witness, and do ye (too) bear witness, that I am innocent of (all) that ye ascribe as partners (to Allah)",
          reference: "Surah Hud · verse 54 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dispute and the arrogance - The challenge and the trust in Allah",
        text: "Then he challenged them with a believer's confidence: so plot against me, all of you and your gods, then give me no respite. I have put my trust in Allah, my Lord and your Lord; there is no creature but He holds it by its forelock. My Lord is on a straight path.",
        ayah: {
          text: "Beside Him. So (try to) circumvent me, all of you, give me no respite. Lo! I have put my trust in Allah, my Lord and your Lord. Not an animal but He doth grasp it by the forelock! Lo! my Lord is on a straight path.",
          reference: "Surah Hud · verses 55-56 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dispute and the arrogance - Conveying the message",
        text: "Hud sealed his argument with them: if you turn away, I have conveyed to you what I was sent to you with. My Lord will bring in your place a people other than you, and you will not harm Him at all; my Lord is Guardian over all things.",
        ayah: {
          text: "And if ye turn away, still I have conveyed unto you that wherewith I was sent unto you, and my Lord will set in place of you a folk other than you. Ye cannot injure Him at all. Lo! my Lord is Guardian over all things.",
          reference: "Surah Hud · verse 57 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The barren wind - The promised cloud",
        text: "When they saw the punishment as a dense cloud approaching their valleys, they said: This is a cloud bringing us rain. Nay, it is what you sought to hasten: a wind containing painful torment.",
        ayah: {
          text: "Then, when they beheld it as a dense cloud coming toward their valleys, they said: Here is a cloud bringing us rain. Nay, but it is that which ye did seek to hasten, a wind wherein is painful torment,",
          reference: "Surah Al-Ahqaf · verse 24 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The barren wind - Destroying everything",
        text: "It was a furious, raging wind destroying everything by its Lord's command, and morning found them with nothing to be seen except their dwellings. Thus do We reward the guilty folk.",
        ayah: {
          text: "Destroying all things by commandment of its Lord. And morning found them so that naught could be seen save their dwellings. Thus do We reward the guilty folk.",
          reference: "Surah Al-Ahqaf · verse 25 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The barren wind - Seven nights and eight days",
        text: "Allah unleashed on them the barren wind for seven nights and eight days in succession; you could see the people lying overthrown in it, as if they were hollow trunks of palm trees.",
        ayah: {
          text: "And as for A'ad, they were destroyed by a fierce roaring wind, Which He imposed on them for seven long nights and eight long days so that thou mightest have seen men lying overthrown, as they were hollow trunks of palm-trees.",
          reference: "Surah Al-Haqqah · verses 6-7 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The barren wind - The believers saved",
        text: "Allah saved Hud and those who believed with him by a mercy from Him, and saved them from a harsh punishment; the believers alone were the survivors.",
        ayah: {
          text: "And when Our commandment came to pass We saved Hud and those who believed with him by a mercy from Us; We saved them from a harsh doom.",
          reference: "Surah Hud · verse 58 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The barren wind - A lasting lesson",
        text: "Ibn Kathir mentions that the wind would carry one of their men and slam him into the ground until he died. So Aad became a lesson for those after them; Allah would never have wronged them, but they wronged themselves.",
      },
      {
        title: "Chapter 4: The deliverance and the lasting curse - Like decayed remains",
        text: "When they persisted in denial, the command came: Allah sent upon them the barren wind, which left nothing it came upon without making it like decayed remains - like something destroyed and crumbled.",
        ayah: {
          text: "And in (the tribe of) A'ad (there is a portent) when we sent the fatal wind against them. It spared naught that it reached, but made it (all) as dust.",
          reference: "Surah Adh-Dhariyat · verses 41-42 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance and the lasting curse - A day of lasting misfortune",
        text: "A furious, bitterly cold wind on a day of unbroken misfortune; it plucked people away, lifting one of them until he vanished from sight, then dashing him down on his head, until they were like hollow palm-trunks uprooted.",
        ayah: {
          text: "Lo! We let loose on them a raging wind on a day of constant calamity, Sweeping men away as though they were uprooted trunks of palm-trees.",
          reference: "Surah Al-Qamar · verses 19-20 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance and the lasting curse - Iram of the pillars",
        text: "And that was the first Aad, Iram of the pillars, the like of which was never created in the lands in power, might and great buildings. Their power availed them nothing when Allah's command came.",
        ayah: {
          text: "Dost thou not consider how thy Lord dealt with (the tribe of) A'ad, With many-columned Iram, The like of which was not created in the lands;",
          reference: "Surah Al-Fajr · verses 6-8 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance and the lasting curse - Deliverance by mercy",
        text: "Allah delivered Hud and those who believed with him, by a mercy from Him, and saved them from a harsh punishment. No evil touched the believers and no harm reached them.",
        ayah: {
          text: "And when Our commandment came to pass We saved Hud and those who believed with him by a mercy from Us; We saved them from a harsh doom.",
          reference: "Surah Hud · verse 58 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance and the lasting curse - A lasting curse",
        text: "A curse was made to follow Aad in this world whenever they are mentioned, and on the Day of Resurrection before all witnesses: behold, Aad disbelieved in their Lord; behold, away with Aad, the people of Hud.",
        ayah: {
          text: "And a curse was made to follow them in the world and on the Day of Resurrection. Lo! A'ad disbelieved in their Lord. A far removal for A'ad, the folk of Hud!",
          reference: "Surah Hud · verse 60 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Tawhid is the first message: O my people, worship Allah; you have no god but Him; Hud's first words to his people were the command of tawhid.",
        application: "Begin advising yourself and your family with Allah's oneness and love; it is the foundation of all righteousness.",
      },
      {
        text: "A call without a price: I ask of you no reward for it; Hud's intention was pure for Allah alone.",
        application: "Advise and teach without expecting thanks from anyone, and leave your reward with Allah alone.",
      },
      {
        text: "Power is no substitute for Allah: the people of Iram of the pillars, the like of which was not created in the lands, were destroyed while they were the strongest people of their time.",
        application: "Do not be deluded by the strength of your body, your wealth or your position; true strength lies in obeying Allah.",
      },
      {
        text: "Steadfastness on the truth despite ill suspicion: they accused Hud of foolishness, and he said, there is no foolishness in me; I am a messenger from the Lord of the worlds - the accusation did not turn him from completing his message.",
        application: "If you are accused of what is not in you while you are right, do not busy yourself with clearing every charge: correct the picture calmly, then keep walking and let your fruit speak for you.",
      },
      {
        text: "Seeking forgiveness is the key to relief: Hud called his people to ask their Lord's forgiveness, then turn to Him in repentance, so He would send the sky upon them in abundant rain and add strength to their strength.",
        application: "Give seeking forgiveness a fixed share of your day, morning and evening; it will rest your heart and open your chest, and you will find its mark in the easing of your affairs.",
      },
      {
        text: "Trust in Allah is the believer's fortress: Hud challenged his people - plot against me all together, then give me no respite - and said, I have put my trust in Allah, my Lord and your Lord. Whoever is with Allah does not fear all creation gathering against him.",
        application: "When circumstances or people conspire against you, hand your affair to your Lord and take the means; a trusting heart is too firm to be shaken by the multitude of those lying in wait.",
      },
      {
        text: "Hastening brings ruin: nay, it is what you sought to hasten; they mocked the punishment until they saw it with their own eyes.",
        application: "Do not take lightly the delay of punishment for your sins; Allah's respite is not neglect, so hasten to repent.",
      },
      {
        text: "Salvation is with the believers: Allah saved Hud and those who believed with him by a mercy from Him; righteous company is an ark of salvation.",
        application: "Keep the company of people of faith in your life; in hard times you will be with them in the party of the saved.",
      },
      {
        text: "Wrongdoing destroys its doer: they wronged themselves; Allah did not destroy them unjustly - they were the ones wronging themselves.",
        application: "Examine yourself at every affliction and ask: what sin of mine is in it? Admitting is the first step of reform.",
      },
      {
        text: "Power does not save on the day punishment comes: Aad were Iram of the pillars, the like of which was never created in the lands, yet the wind made them like decayed remains.",
        application: "Do not be deceived by your hold on health, wealth or position; every power passes away. Use what you are in for what pleases Allah before it passes.",
      },
      {
        text: "Deliverance is by Allah's mercy: Allah delivered Hud and those who believed with him by a mercy from Him, and saved them from a harsh punishment - faith is the true ship of deliverance.",
        application: "In hard times, do your duty well, ask Allah for mercy and gentleness, and trust that He never loses whoever takes refuge in Him.",
      },
      {
        text: "An evil end is the consequence of denial: a curse followed them in this world and on the Day of Resurrection - behold, Aad disbelieved in their Lord - so they became a warning, not a model.",
        application: "Think about your lasting trace: do what people will remember you for with good after you are gone, and avoid what leaves its owner an example of warning.",
      },
    ],
  },
  "salih": {
    title: "Salih (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Thamud and the she-camel of Allah - Their brother Salih",
        text: "Allah sent Salih, peace be upon him, to the people of Thamud, who lived in al-Hijr between the Hijaz and the Levant, dwelling in houses they carved from the mountains in security. He said to them: O my people, worship Allah; you have no god but Him.",
        ayah: {
          text: "And to (the tribe of) Thamud (We sent) their brother Salih. He said: O my people! Serve Allah. Ye have no other Allah save Him. A wonder from your Lord hath come unto you. Lo! this is the camel of Allah, a token unto you; so let her feed in Allah's earth, and touch her not with hurt lest painful torment seize you.",
          reference: "Surah Al-A'raf · verse 73 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Thamud and the she-camel of Allah - A reminder of blessings",
        text: "And remember when He made you successors after Aad and settled you in the earth; you take castles in its plains and carve the mountains into dwellings. So remember Allah's bounties and do not act wickedly in the earth, spreading corruption.",
        ayah: {
          text: "And remember how He made you viceroys after A'ad and gave you station in the earth. Ye choose castles in the plains and hew the mountains into dwellings. So remember (all) the bounties of Allah and do not evil, making mischief in the earth.",
          reference: "Surah Al-A'raf · verse 74 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Thamud and the she-camel of Allah - Asking for a sign",
        text: "The luxurious among his people asked for a sign by which they might believe him, so Allah brought out for them the she-camel from the rock: a great, ten-month-pregnant she-camel, a dazzling sign.",
        ayah: {
          text: "Naught hindereth Us from sending portents save that the folk of old denied them. And We gave Thamud the she-camel - a clear portent save to warn.",
          reference: "Surah Al-Isra · verse 59 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Thamud and the she-camel of Allah - The rule of the she-camel",
        text: "Salih said to them: This is the she-camel of Allah, a sign for you; leave her to feed in Allah's earth and do not touch her with harm, lest a painful torment seize you. She has a turn to drink, and you have a turn to drink on a known day.",
        ayah: {
          text: "He said: (Behold) this she-camel. She hath the right to drink (at the well), and ye have the right to drink, (each) on an appointed day. And touch her not with ill lest there come on you the retribution of an awful day.",
          reference: "Surah Ash-Shu'ara · verses 155-156 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Thamud and the she-camel of Allah - Two parties in the city",
        text: "A group of the oppressed believed with him, while the arrogant chieftains disbelieved and said: We are disbelievers in what you believe in. The people became two disputing parties.",
        ayah: {
          text: "The chieftains of his people, who were scornful, said unto those whom they despised, unto such of them as believed: Know ye that Salih is one sent from his Lord? They said: Lo! In that wherewith he hath been sent we are believers. Those who were scornful said: Lo! in that which ye believe we are disbelievers.",
          reference: "Surah Al-A'raf · verses 75-76 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hamstringing of the she-camel and the earthquake - The final warning",
        text: "Thamud tolerated the she-camel for a time, then grew weary of her. Nine persons in the city who spread corruption and did not reform conspired against her and hamstrung the she-camel, defying their Lord's command.",
        ayah: {
          text: "And there were in the city nine persons who made mischief in the land and reformed not.",
          reference: "Surah An-Naml · verse 48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hamstringing of the she-camel and the earthquake - Insolence toward Salih",
        text: "They said: O Salih, bring upon us what you threaten us with, if you are indeed of those sent. They challenged him with the punishment in mockery after killing the sign he had brought them.",
        ayah: {
          text: "So they hamstrung the she-camel, and they flouted the commandment of their Lord, and they said: O Salih! Bring upon us that thou threatenest if thou art indeed of those sent (from Allah).",
          reference: "Surah Al-A'raf · verse 77 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hamstringing of the she-camel and the earthquake - The earthquake and the Cry",
        text: "The earthquake seized them, and morning found them prostrate in their dwellings. The affair of Thamud ended in three days, as Salih, peace be upon him, had warned them.",
        ayah: {
          text: "So the earthquake seized them, and morning found them prostrate in their dwelling-place.",
          reference: "Surah Al-A'raf · verse 78 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hamstringing of the she-camel and the earthquake - The prophet's farewell",
        text: "He turned away from them and said: O my people, I have delivered to you my Lord's message and advised you sincerely, but you do not love sincere advisers. He left from among them, grieving over their obstinacy.",
        ayah: {
          text: "And (Salih) turned from them and said: O my people! I delivered my Lord's message unto you and gave you good advice, but ye love not good advisers.",
          reference: "Surah Al-A'raf · verse 79 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hamstringing of the she-camel and the earthquake - The lesson of al-Hijr",
        text: "Ibn Kathir mentions that the Prophet, peace and blessings be upon him, passed by al-Hijr in the year of Tabuk and forbade his companions from entering upon the people who incurred wrath unless they were weeping, fearing that what befell them might befall his companions.",
        ayah: {
          text: "And the dwellers in Al-Hijr denied (Our) messengers. And we gave them Our revelations, but they were averse to them. And they used to hew out dwellings from the hills, (wherein they dwelt) secure. But the (Awful) Cry overtook them at the morning hour, And that which they were wont to count as gain availed them not.",
          reference: "Surah Al-Hijr · verses 80-84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The plot of the nine and its end - The heads of corruption",
        text: "In the city of Thamud there were nine men who worked corruption in the land and did not set things right; they were the nobles and chiefs of the people, the very ones who conspired to hamstring the she-camel.",
        ayah: {
          text: "And there were in the city nine persons who made mischief in the land and reformed not.",
          reference: "Surah An-Naml · verse 48 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The plot of the nine and its end - The night alliance",
        text: "Then they turned to Salih himself: they swore and pledged to one another by Allah: we will surely attack him and his family by night, then we will say to his heir: we did not witness the destruction of his family, and we are truthful.",
        ayah: {
          text: "They said: Swear one to another by Allah that we verily will attack him and his household by night, and afterward we will surely say unto his friend: We witnessed not the destruction of his household. And lo! we are truthtellers.",
          reference: "Surah An-Naml · verse 49 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The plot of the nine and its end - A plot they do not perceive",
        text: "They plotted their plot in secret, and Allah plotted against them while they did not perceive; Allah countered their plot and turned the circle against them.",
        ayah: {
          text: "So they plotted a plot: and We plotted a plot, while they perceived not.",
          reference: "Surah An-Naml · verse 50 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The plot of the nine and its end - The end of the plot",
        text: "So look how the end of their plot was: Allah destroyed them and their people all together; those are their houses, lying empty because of their wrongdoing. In that is a sign for people who know.",
        ayah: {
          text: "Then see the nature of the consequence of their plotting, for lo! We destroyed them and their people, every one. See, yonder are their dwellings empty and in ruins because they did wrong. Lo! herein is indeed a portent for a people who have knowledge.",
          reference: "Surah An-Naml · verses 51-52 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The plot of the nine and its end - The deliverance of the God-fearing",
        text: "Allah delivered those who believed and used to fear Him; what struck the plotters did not strike them, and Salih and those with him came out from among them safe.",
        ayah: {
          text: "And we saved those who believed and used to ward off (evil).",
          reference: "Surah An-Naml · verse 53 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The thunderbolt and the lasting lesson - Too proud for the truth",
        text: "Thamud denied the warnings and said: is it a mortal man, one of us, that we should follow? Then we would be in error and madness. Has the Reminder been cast upon him from among us? Rather, he is an insolent liar.",
        ayah: {
          text: "(The tribe of) Thamud rejected warnings For they said; Is it a mortal man, alone among us, that we are to follow? Then indeed we should fall into error and madness. Hath the remembrance been given unto him alone among us? Nay, but he is a rash liar.",
          reference: "Surah Al-Qamar · verses 23-25 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The thunderbolt and the lasting lesson - The overwhelming calamity",
        text: "Thamud and Aad denied the Striking Calamity. As for Thamud, they were destroyed by the overpowering blast - the Cry that silenced them, as Qatadah said and Ibn Jarir chose; and it was said it means their transgression and sins.",
        ayah: {
          text: "(The tribes of) Thamud and A'ad disbelieved in the judgment to come. As for Thamud, they were destroyed by the lightning.",
          reference: "Surah Al-Haqqah · verses 4-5 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The thunderbolt and the lasting lesson - The thunderbolt of humiliation",
        text: "Allah guided Thamud and made the truth clear to them on their prophet's tongue, but they preferred blindness to guidance and hamstrung the she-camel, so the thunderbolt of the punishment of humiliation seized them for what they used to earn.",
        ayah: {
          text: "And as for Thamud, We gave them guidance, but they preferred blindness to the guidance, so the bolt of the doom of humiliation overtook them because of what they used to earn.",
          reference: "Surah Fussilat · verse 17 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The thunderbolt and the lasting lesson - The deliverance of the believers",
        text: "Allah delivered those who believed and used to fear Him from among them; no evil touched them and no harm from it reached them. Allah saved them for their faith and their piety.",
        ayah: {
          text: "And We delivered those who believed and used to keep their duty to Allah.",
          reference: "Surah Fussilat · verse 18 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The thunderbolt and the lasting lesson - Away with Thamud",
        text: "Allah sealed their story: behold, Thamud disbelieved in their Lord; behold, away with Thamud. Their dwellings became a lesson for whoever passes by them until the Day of Judgment.",
        ayah: {
          text: "As though they had not dwelt there. Lo! Thamud disbelieved in their Lord. A far removal for Thamud!",
          reference: "Surah Hud · verse 68 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Gratitude for blessings is obedience: remember Allah's bounties and do not act wickedly in the earth; Salih paired remembering the blessing with abandoning corruption.",
        application: "Remember Allah's blessings on you every day, and know that preserving them comes through obeying Him and leaving disobedience.",
      },
      {
        text: "Signs do not benefit the obstinate: the she-camel from the rock only increased them in persistence in disbelief.",
        application: "Do not hang your faith on requesting miracles; the Quran in your hands is the greatest sign for whoever ponders it.",
      },
      {
        text: "Stand with truth even if its people are few: the arrogant chieftains disbelieved, while truth was with the sincere weak.",
        application: "Do not look for truth in the number of supporters but in its evidence, and be with it even if you are alone.",
      },
      {
        text: "An evil end for the obstinate: they hamstrung the she-camel, defying their Lord's command; it was the last sin before the swift punishment.",
        application: "If you disobey, do not persist in sin and defy the punishment; stopping at the first sin is salvation.",
      },
      {
        text: "The sincere adviser has cleared himself: I have delivered my Lord's message and advised you sincerely; Salih's conscience was clear after he fulfilled the trust completely.",
        application: "If you advise someone you love and they do not accept, you have done your duty; do not carry the guilt of their rejection on your heart.",
      },
      {
        text: "Taking heed from the punished: the people who incurred wrath, unless they were weeping; places narrate the lesson to people of hearts.",
        application: "Make the stories of those before you a mirror for your heart, and weep from the fear of Allah when you pass by mention of His punishment.",
      },
      {
        text: "Corruption starts at the heads: in the city there were nine men who worked corruption in the land and did not set things right, and they were the people's nobles - when leaders corrupt, the masses follow them.",
        application: "Watch whose opinions you take: a corrupt leader drags his group with him. Review the sources of your big decisions, and let your measure be the speaker's truthfulness, not his fame.",
      },
      {
        text: "The wrongdoers' plot recoils on them: they swore by Allah to attack him and his family by night, and Allah plotted against them while they did not perceive - their scheming came back upon their own necks.",
        application: "Do not think secret scheming hides its effect from its doer: whoever plots evil has its outcome return upon him. Hand your affair to Allah, and do not answer scheming with scheming.",
      },
      {
        text: "The empty dwellings are a lesson: Allah destroyed them and their people all together; those are their houses, lying empty because of their wrongdoing - in that is a sign for people who know.",
        application: "When you read of the destruction of wrongdoers or pass by their ruins, do not pass like the curious: ask yourself what builds my house and what ruins it.",
      },
      {
        text: "Pride against the truth is a cause of destruction: they said, is it a mortal man, one of us, that we should follow? Then we would be in error and madness - they scorned the truth because the one who brought it to them was a human like them.",
        application: "Never scorn advice because the one giving it is an ordinary person like you; hear the truth from any tongue it comes on, and do not make the carrier's rank your measure for accepting his words.",
      },
      {
        text: "Preferring blindness to guidance: Allah guided Thamud, but they preferred blindness to guidance, so the thunderbolt of the punishment of humiliation seized them for what they used to earn.",
        application: "When you know what is right and then find yourself drawn to something else, stop: the most dangerous moment is choosing what comforts you over what repairs you. Write the truth down and commit to it before you negotiate with yourself.",
      },
      {
        text: "Deliverance belongs to the God-fearing: Allah delivered those who believed and used to fear Him; no evil touched them and no harm from the punishment reached them.",
        application: "Seek deliverance through your small daily work: truthfulness, honesty, and piety in private. Deliverance needs no noise; it needs quiet steadiness.",
      },
    ],
  },
  "lut": {
    title: "Lut (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The call in Sodom - The son of Ibrahim's brother",
        text: "Lut ibn Haran ibn Tarikh, peace be upon him, the son of Ibrahim al-Khalil's brother, believed in him and emigrated with him. Then Allah sent him to the people of Sodom and its towns, who were people of evil and corruption.",
      },
      {
        title: "Chapter 1: The call in Sodom - An abomination no one preceded them in",
        text: "They committed an abomination that no one in the worlds had preceded them in, they cut off the road, and they practiced evil in their gatherings. Lut denounced them in the strongest terms.",
        ayah: {
          text: "For come ye not in unto males, and cut ye not the road (for travellers), and commit ye not abomination in your meetings? But the answer of his folk was only that they said: Bring Allah's doom upon us if thou art a truthteller!",
          reference: "Surah Al-Ankabut · verse 29 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call in Sodom - The patient call",
        text: "He said to them: O my people, worship Allah; you have no god but Him; I fear for you the punishment of a tremendous day. He called them to tawhid and to the purity of the fitrah.",
        ayah: {
          text: "When their brother Lot said unto them: Will ye not ward off (evil)? Lo! I am a faithful messenger unto you, So keep your duty to Allah and obey me.",
          reference: "Surah Ash-Shu'ara · verses 161-163 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call in Sodom - The people's answer",
        text: "The only answer of his people was that they said: Expel the household of Lut from your town; they are people who would keep clean. They made his purity a crime deserving expulsion.",
        ayah: {
          text: "But the answer of his folk was naught save that they said: Expel the household of Lot from your township, for they (forsooth) are folk who would keep clean!",
          reference: "Surah An-Naml · verse 56 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The call in Sodom - Steadfastness",
        text: "Lut endured their harm for long years, with only a few believing with him, and his house alone was the house of Islam in the entire city.",
      },
      {
        title: "Chapter 2: The messengers between Ibrahim and Lut - Messengers on their way to Lut's people",
        text: "The angels passed by Ibrahim, peace be upon him, on their way to the people of Lut. He asked them about the matter they had come for, and they told him they were sent to a criminal people, whose punishment would be stones of clay, marked with your Lord, for the transgressors.",
        ayah: {
          text: "(Abraham) said: And (afterward) what is your errand, O ye sent (from Allah)? They said: Lo! we are sent unto a guilty folk, That we may send upon them stones of clay, Marked by thy Lord for (the destruction of) the wanton.",
          reference: "Surah Adh-Dhariyat · verses 31-34 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The messengers between Ibrahim and Lut - Ibrahim pleads",
        text: "When fear left Ibrahim and the glad tidings reached him, he began to plead with the angels about the people of Lut. Allah described him as forbearing, tender-hearted, ever-turning - a man of patience and mercy who returned often to his Lord.",
        ayah: {
          text: "And when the awe departed from Abraham, and the glad news reached him, he pleaded with Us on behalf of the folk of Lot. Lo! Abraham was mild, imploring, penitent.",
          reference: "Surah Hud · verses 74-75 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The messengers between Ibrahim and Lut - Lut is in it",
        text: "The angels told Ibrahim they were going to destroy the people of that town because its people had been wrongdoers. Ibrahim said: but Lut is in it. They reassured him that they knew best who was in it, and that Lut and his family would be saved - except his wife.",
        ayah: {
          text: "And when Our messengers brought Abraham the good news, they said: Lo! we are about to destroy the people of that township, for its people are wrong-doers. He said: Lo! Lot is there. They said: We are best aware of who is there. We are to deliver him and his household, all save his wife, who is of those who stay behind.",
          reference: "Surah Al-Ankabut · verses 31-32 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The messengers between Ibrahim and Lut - Your Lord's command has come",
        text: "Then came the decisive answer: O Ibrahim, turn away from this pleading; your Lord's command has come, and the punishment is coming to them and cannot be turned back by anyone.",
        ayah: {
          text: "(It was said) O Abraham! Forsake this! Lo! thy Lord's commandment hath gone forth, and lo! there cometh unto them a doom which cannot be repelled.",
          reference: "Surah Hud · verse 76 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The messengers between Ibrahim and Lut - Except the family of Lut",
        text: "In Surah Al-Hijr the same question and answer recur: what is your errand, O you who are sent? We are sent to a criminal people - except the family of Lut; we will save them all, except his wife, whom Allah decreed to be among those left behind in the punishment.",
        ayah: {
          text: "He said: And afterward what is your business, O ye messengers (of Allah)? They said: We have been sent unto a guilty folk, (All) save the family of Lot. Them we shall deliver every one, Except his wife, of whom We had decreed that she should be of those who stay behind.",
          reference: "Surah Al-Hijr · verses 57-60 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The guests and the people's attack - Guests at sunset",
        text: "When the angels came to Lut in the form of handsome young men at sunset, he feared that if he did not host them, someone else would. He was distressed by them and felt powerless, saying: This is a distressful day.",
        ayah: {
          text: "And when Our messengers came unto Lot, he was distressed and knew not how to protect them. He said: This is a distressful day.",
          reference: "Surah Hud · verse 77 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The guests and the people's attack - The people's assault",
        text: "His people came rushing toward him. He said: O my people, here are my daughters; they are purer for you. Fear Allah and do not disgrace me concerning my guests. Is there not among you one upright man?",
        ayah: {
          text: "And his people came unto him, running towards him - and before then they used to commit abominations - He said: O my people! Here are my daughters! They are purer for you. Beware of Allah, and degrade me not in (the person of) my guests. Is there not among you any upright man?",
          reference: "Surah Hud · verse 78 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The guests and the people's attack - Did we not forbid you?",
        text: "Their answer was neither acceptance nor shame; they replied to him: did we not forbid you from protecting people? They paid no heed to his advice.",
        ayah: {
          text: "They said; Have we not forbidden you from (entertaining) anyone?",
          reference: "Surah Al-Hijr · verse 70 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The guests and the people's attack - If only I had power over you",
        text: "When Lut saw their persistence and his chest grew tight, he said: if only I had power over you, or could take refuge in a strong support. He showed his human weakness before a people who would not be deterred, yet he never stopped advising them.",
        ayah: {
          text: "He said: Would that I had strength to resist you or had some strong support (among you)!",
          reference: "Surah Hud · verse 80 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The guests and the people's attack - Wandering blindly in their intoxication",
        text: "Allah described the people's state at that hour: in their intoxication, wandering blindly - in their heedlessness and error, stumbling in confusion. The warnings did not benefit them, nor did Lut's advice.",
        ayah: {
          text: "By thy life (O Muhammad) they moved blindly in the frenzy of approaching death.",
          reference: "Surah Al-Hijr · verse 72 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - The promise of relief",
        text: "When matters grew severe, the angels said: O Lut, we are messengers of your Lord; they shall not reach you. Travel with your family in a part of the night, and let none of you turn around except your wife; what strikes them will strike her.",
        ayah: {
          text: "(The messengers) said: O Lot! Lo! we are messengers of thy Lord; they shall not reach thee. So travel with thy people in a part of the night, and let not one of you turn round - (all) save thy wife. Lo! that which smiteth them will smite her (also). Lo! their tryst is (for) the morning. Is not the morning nigh?",
          reference: "Surah Hud · verse 81 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - Deliverance at dawn",
        text: "Allah sent upon the people of Lut a storm of stones pelting them - except the family of Lut, whom He saved at dawn, in the last part of the night: a favor from Allah; thus does He reward whoever gives thanks.",
        ayah: {
          text: "The folk of Lot rejected warnings. Lo! We sent a storm of stones upon them (all) save the family of Lot, whom We rescued in the last watch of the night, As grace from Us. Thus We reward him who giveth thanks.",
          reference: "Surah Al-Qamar · verses 33-35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - The Cry and the overturning of the city",
        text: "When Our command came, We made its uppermost its lowest and rained upon it stones of hard clay, one after another, marked in the providence of your Lord. And they are never far from the wrongdoers.",
        ayah: {
          text: "So when Our commandment came to pass We overthrew (that township) and rained upon it stones of clay, one after another, Marked with fire in the providence of thy Lord (for the destruction of the wicked). And they are never far from the wrong-doers.",
          reference: "Surah Hud · verses 82-83 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - Lut's wife",
        text: "Allah made Lut's wife an example for those who disbelieve: she was under one of His righteous servants, but betrayed him, and nothing availed her against Allah; she was told: enter the Fire with those who enter. Companionship with a prophet did not benefit her.",
        ayah: {
          text: "Allah citeth an example for those who disbelieve: the wife of Noah and the wife of Lot, who were under two of Our righteous slaves yet betrayed them so that they (the husbands) availed them naught against Allah and it was said (unto them): Enter the Fire along with those who enter.",
          reference: "Surah At-Tahrim · verse 10 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - The messenger saved, the others destroyed",
        text: "Allah bore witness that Lut was one of the messengers, that He saved him and all his family except an old woman who remained among the doomed, and then He destroyed the others. And He addressed people: you pass by them in the morning and by night; will you not reason?",
        ayah: {
          text: "And lo! Lot verily was of those sent (to warn). When We saved him and his household, every one, Save an old woman among those who stayed behind; Then We destroyed the others. And lo! ye verily pass by (the ruin of) them in the morning And at night-time; have ye then no sense?",
          reference: "Surah As-Saffat · verses 133-138 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The deliverance, the punishment, and the lesson - A lesson and a sign",
        text: "Ibn Kathir mentions that their city became a lesson, an exemplary punishment, an admonition and a sign of Allah's power and greatness, and a proof of His mercy toward His believing servants in saving them from destruction.",
        ayah: {
          text: "Lo! herein is indeed a portent, yet most of them are not believers. And lo! thy Lord, He is indeed the Mighty, the Merciful.",
          reference: "Surah Ash-Shu'ara · verses 174-175 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Abomination must be denounced: they committed an abomination no one in the worlds had preceded them in, and Lut never stayed silent about their evil.",
        application: "Do not grow used to an evil because it has become common; abomination does not lose its ugliness by the number of its doers.",
      },
      {
        text: "Purity is the fitrah: they are people who would keep clean; they made chastity a defect, and that is a corruption of the fitrah.",
        application: "Never be ashamed of your purity and chastity even if people mock you; purity is Allah's fitrah upon which He created people.",
      },
      {
        text: "A believing house, even if alone: the house of Islam in the entire city; Lut's house stood firm alone amid the flood of corruption.",
        application: "Build your house on faith even if everything around you is corrupt; one righteous house remains a witness for Allah.",
      },
      {
        text: "The caller's mercy toward people: Allah described him as forbearing, tender-hearted, ever-turning - Ibrahim kept pleading with the angels about Lut's people while his heart was merciful toward creation.",
        application: "Be merciful to people and keep praying for their guidance as long as prayer has room; never rejoice at anyone's ruin.",
      },
      {
        text: "No one can turn back the decisive command: your Lord's command has come, and the punishment is coming to them and cannot be turned back - there is no escape from a decree carried out.",
        application: "Seize the time of respite for repentance and repair before it runs out; no one can turn back what Allah has willed.",
      },
      {
        text: "Protecting the guest and the weak: fear Allah and do not disgrace me concerning my guests; Lut stood defending his guests with all he had.",
        application: "Honor your guest and protect whoever seeks refuge with you; protection and neighborliness are among the noblest morals.",
      },
      {
        text: "Human weakness does not diminish prophethood: he said, if only I had power over you or could take refuge in a strong support - Lut showed his human weakness and never stopped advising them.",
        application: "When your options narrow, admit your weakness and seek help from Allah and from the righteous, and do not abandon the truth.",
      },
      {
        text: "Heedlessness blinds one to warnings: Allah described the people's state as wandering blindly in their intoxication - the warnings did not benefit them, nor did Lut's advice.",
        application: "Hear advice before heedlessness hardens your heart, and review yourself whenever someone alerts you.",
      },
      {
        text: "Salvation lies in obeying the command: travel with your family in a part of the night and let none of you turn around; those saved were saved by precise obedience.",
        application: "When Allah commands you something, carry it out as it came; salvation is hidden in the details of obedience.",
      },
      {
        text: "The end of wrongdoing is near: they are never far from the wrongdoers; their dwellings remain a lesson for everyone who walks their path.",
        application: "Know that Allah's way with the corrupt is one in every age; do not let the enjoyment of this worldly life deceive you.",
      },
      {
        text: "The company of the righteous does not help without faith: she betrayed him, and nothing availed her against Allah - companionship with a prophet did not benefit her.",
        application: "Do not rely on the righteousness of a relative or friend; build your own faith and your own work.",
      },
      {
        text: "Gratitude is the reason for reward: a favor from Allah, and thus does He reward whoever gives thanks - the deliverance of Lut's family was a pure favor.",
        application: "Thank Allah for your deliverance from every hardship, and say alhamdulillah whenever He turns harm away from you.",
      },
    ],
  },
  "shuaib": {
    title: "Shu'ayb (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The orator of the prophets in Madyan - The orator of the prophets",
        text: "Shu'ayb, peace be upon him, was an Arab prophet whom Allah sent to the people of Madyan, the companions of the thicket. Some of the early generations called him the Orator of the Prophets, for his eloquence and the loftiness of his expression in calling his people. A hadith is related about this title with weakness in its chain, so we are content that it is a description some of the early generations gave of his eloquence, and we do not attribute it to the Prophet, peace and blessings be upon him.",
      },
      {
        title: "Chapter 1: The orator of the prophets in Madyan - A trustworthy messenger",
        text: "In Surah Ash-Shu'ara, Allah mentions his call to his people: that he is a trustworthy messenger calling them to fear Allah and obey His messenger, asking them no wage for his call - his wage is with the Lord of the worlds.",
        ayah: {
          text: "When Shu'eyb said unto them: Will ye not ward off (evil)? Lo! I am a faithful messenger unto you, So keep your duty to Allah and obey me. And I ask of you no wage for it; my wage is the concern only of the Lord of the Worlds.",
          reference: "Surah Ash-Shu'ara · verses 177-180 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The orator of the prophets in Madyan - Tawhid first",
        text: "He began with what every prophet began with: O my people, worship Allah; you have no god but Him; a clear proof has come to you from your Lord.",
        ayah: {
          text: "And unto Midian (We sent) their brother, Shu'eyb. He said: O my people! Serve Allah. Ye have no other Allah save Him. Lo! a clear proof hath come unto you from your Lord; so give full measure and full weight and wrong not mankind in their goods, and work not confusion in the earth after the fair ordering thereof. That will be better for you, if ye are believers.",
          reference: "Surah Al-A'raf · verse 85 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The orator of the prophets in Madyan - The corruption of the scales",
        text: "They used to give short measure and short weight and withhold people's goods. He said to them: Give full measure and full weight in justice, do not withhold from people their goods, and do not spread corruption in the earth.",
        ayah: {
          text: "And unto Midian (We sent) their brother Shu'eyb. He said: O my people! Serve Allah. Ye have no other Allah save Him! And give not short measure and short weight. Lo! I see you well-to-do, and lo! I fear for you the doom of a besetting Day. O my people! Give full measure and full weight in justice, and wrong not people in respect of their goods. And do not evil in the earth, causing corruption.",
          reference: "Surah Hud · verses 84-85 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The orator of the prophets in Madyan - What Allah leaves is better",
        text: "He advised them sincerely: That which Allah leaves with you is better for you, if you are believers; and I am not a keeper over you. The lawful, wholesome provision Allah leaves for you is better than the unlawful you take.",
        ayah: {
          text: "That which Allah leaveth with you is better for you if ye are believers; and I am not a keeper over you.",
          reference: "Surah Hud · verse 86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The orator of the prophets in Madyan - The mockery of the arrogant",
        text: "The chieftains of his people who were arrogant said: We will surely drive you out, O Shuaib, and those who believe with you, from our town, unless you return to our religion. They threatened him with expulsion or apostasy.",
        ayah: {
          text: "The chieftains of his people, who were scornful, said: Surely we will drive thee out, O Shu'eyb, and those who believe with thee, from our township, unless ye return to our religion. He said: Even though we hate it?",
          reference: "Surah Al-A'raf · verse 88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - Does your prayer command you?",
        text: "They answered his advice with mockery: does your prayer command you that we abandon what our fathers worshipped, or that we stop doing as we please with our wealth? They made religion a shackle on money and trade, and sneered at him by calling him forbearing and right-minded.",
        ayah: {
          text: "They said: O Shu'eyb! Doth thy way of prayer command thee that we should forsake that which our fathers (used to) worship, or that we (should leave off) doing what we will with our own property. Lo! thou art the mild, the guide to right behaviour.",
          reference: "Surah Hud · verse 87 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - Sitting on the roads",
        text: "He forbade them from cutting off the ways and frightening travelers, and reminded them of Allah's blessing when He multiplied them after they were few. Ibn Kathir related from the early generations that they used to sit on the roads, taking tithes from travelers' wealth and barring people from Allah's way.",
        ayah: {
          text: "Lurk not on every road to threaten (wayfarers), and to turn away from Allah's path him who believeth in Him, and to seek to make it crooked. And remember, when ye were but few, how He did multiply you. And see the nature of the consequence for the corrupters!",
          reference: "Surah Al-A'raf · verse 86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - Two parties and one judgment",
        text: "Then he made clear to them that people had split over him: a party that believed in what he was sent with and a party that did not believe. He ordered them to be patient until Allah judged between them - and He is the best of judges.",
        ayah: {
          text: "And if there is a party of you which believeth in that wherewith I have been sent, and there is a party which believeth not, then have patience until Allah judge between us. He is the Best of all who deal in judgment.",
          reference: "Surah Al-A'raf · verse 87 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - We do not understand much of what you say",
        text: "They answered him with a turning-away of the heart: we do not understand much of what you say, and we see you weak among us; were it not for your clan, we would have stoned you. They did not fear Allah; they dreaded nothing but his tribe.",
        ayah: {
          text: "They said: O Shu'eyb! We understand not much of that thou tellest, and lo! we do behold thee weak among us. But for thy family, we should have stoned thee, for thou art not strong against us.",
          reference: "Surah Hud · verse 91 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - Is my clan dearer to you than Allah?",
        text: "He answered them with the answer of one confident in his Lord: is my clan dearer to you than Allah, whom you have cast behind your backs? He made clear to them that fearing the tribe while neglecting Allah's command was the root of their misguidance.",
        ayah: {
          text: "He said: O my people! Is my family more to be honoured by you than Allah? and ye put Him behind you, neglected! Lo! my Lord surroundeth what ye do.",
          reference: "Surah Hud · verse 92 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The dialogue of reform with the affluent - Act according to your power",
        text: "He sealed the dialogue with a warning: act according to your power; I am acting. You will come to know whom a humiliating punishment will reach and who is a liar. And watch; I am watching with you.",
        ayah: {
          text: "And, O my people! Act according to your power, lo! I (too) am acting. Ye will soon know on whom there cometh a doom that will abase him, and who it is that lieth. And watch! Lo! I am a watcher with you.",
          reference: "Surah Hud · verse 93 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: I do not differ with you - steadfastness in the religion - Example before words",
        text: "Shuaib said to them: I do not wish to do behind your backs what I forbid you from; I only desire reform as far as I am able. My welfare is only in Allah; in Him I trust and to Him I turn.",
        ayah: {
          text: "He said: O my people! Bethink you: if I am (acting) on a clear proof from my Lord and He sustaineth me with fair sustenance from Him (how can I concede aught to you)? I desire not to do behind your backs that which I ask you not to do. I desire naught save reform so far as I am able. My welfare is only in Allah. In Him I trust and unto Him I turn (repentant).",
          reference: "Surah Hud · verse 88 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: I do not differ with you - steadfastness in the religion - A reminder of the towns of the deniers",
        text: "He warned them of the fate of those before them: O my people, do not let your enmity with me drive you to sin, so that what befell the people of Nuh, the people of Hud or the people of Salih befalls you; and the people of Lut are not far from you.",
        ayah: {
          text: "And, O my people! Let not the schism with me cause you to sin so that there befall you that which befell the folk of Noah and the folk of Hud, and the folk of Salih; and the folk of Lot are not far off from you.",
          reference: "Surah Hud · verse 89 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: I do not differ with you - steadfastness in the religion - Seeking forgiveness and returning",
        text: "He concluded his advice: Ask forgiveness of your Lord, then turn to Him in repentance; my Lord is Merciful, Loving. He opened for them both doors: seeking forgiveness and repentance.",
        ayah: {
          text: "Ask pardon of your Lord and then turn unto Him (repentant). Lo! my Lord is Merciful, Loving.",
          reference: "Surah Hud · verse 90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: I do not differ with you - steadfastness in the religion - Even if we are unwilling",
        text: "When they gave him and the believers the choice between expulsion and returning to their creed, he answered: even if we are unwilling? They said they would be fabricating lies against Allah if they returned, and that they would only return if Allah willed; upon Allah they relied, praying: our Lord, open between us and our people with the truth, for You are the best of openers.",
        ayah: {
          text: "We should have invented a lie against Allah if we returned to your religion after Allah hath rescued us from it. It is not for us to return to it unless Allah our Lord should (so) will. Our Lord comprehendeth all things in knowledge. In Allah do we put our trust. Our Lord! Decide with truth between us and our folk, for Thou art the best of those who make decision.",
          reference: "Surah Al-A'raf · verse 89 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: I do not differ with you - steadfastness in the religion - The losers, in their claim",
        text: "Their chiefs urged one another: if you follow Shu'ayb, you will surely be losers. They called obeying the prophet a loss - and the true loss was in denying him.",
        ayah: {
          text: "But the chieftains of his people, who were disbelieving, said: If ye follow Shu'eyb, then truly ye shall be the losers.",
          reference: "Surah Al-A'raf · verse 90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The destruction and the deliverance - The earthquake",
        text: "Then came the seizure they had hastened: the earth shook beneath them, and they fell lifeless in their homes. Their punishment was of the same kind as their terror-mongering: they had threatened their prophet with expulsion, and the earthquake seized them.",
        ayah: {
          text: "So the earthquake seized them and morning found them prostrate in their dwelling-place.",
          reference: "Surah Al-A'raf · verse 91 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The destruction and the deliverance - The Cry",
        text: "When they persisted, the Cry seized those who wronged, and morning found them prostrate in their dwellings, as though they had never dwelt there. Behold, a far removal for Madyan, even as Thamud had been removed afar!",
        ayah: {
          text: "And when Our commandment came to pass We saved Shu'eyb and those who believed with him by a mercy from Us; and the (Awful) Cry seized those who did injustice, and morning found them prostrate in their dwellings, As though they had not dwelt there. A far removal for Midian, even as Thamud had been removed afar!",
          reference: "Surah Hud · verses 94-95 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The destruction and the deliverance - The day of the shade",
        text: "In Surah Ash-Shu'ara, they asked him to bring down upon them fragments of the sky, so the punishment of the Day of the Shade seized them. The commentators mention that a severe heat struck them, then a cloud shaded them which they thought was relief; these are details the commentators transmitted with no Quranic text for them. What is established is that it was the punishment of a tremendous day.",
        ayah: {
          text: "But they denied him, so there came on them the retribution of the day of gloom. Lo! it was the retribution of an awful day. Lo! herein is indeed a portent; yet most of them are not believers. And lo! thy Lord! He is indeed the Mighty, the Merciful.",
          reference: "Surah Ash-Shu'ara · verses 189-191 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The destruction and the deliverance - Are they one community?",
        text: "Some commentators said the companions of the thicket were a community other than the people of Madyan. Ibn Kathir held them to be one community, because Allah described both groups with giving short measure, and mentioned at each place the punishment fitting its context: the earthquake, the Cry and the Shade. The matter is one of disagreement among scholars.",
        ayah: {
          text: "And the dwellers in the wood indeed were evil-doers. So we took vengeance on them; and lo! they both are on a high-road plain to see.",
          reference: "Surah Al-Hijr · verses 78-79 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The destruction and the deliverance - Shuaib and the believers saved",
        text: "When Our command came, We saved Shuaib and those who believed with him by a mercy from Us, while those who denied Shuaib were lost, as though they had never dwelt there. The end of truthfulness was salvation, and the end of denial was destruction.",
        ayah: {
          text: "Those who denied Shu'eyb became as though they had not dwelt there. Those who denied Shu'eyb, they were the losers. So he turned from them and said: O my people! I delivered my Lord's messages unto you and gave you good advice; then how can I sorrow for a people that rejected (truth)?",
          reference: "Surah Al-A'raf · verses 92-93 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Honesty in dealings is religion: give full measure and full weight in justice; Shuaib made fairness in trade part of tawhid.",
        application: "Give people their due in buying, selling, wages and work; cheating in money is ingratitude for the blessing.",
      },
      {
        text: "A little lawful is better: what Allah leaves with you is better for you; what is lawful for you, though little, is better than abundant unlawful wealth.",
        application: "Be content with wholesome provision even if small; Allah's blessing in it suffices you beyond excesses of tainted earnings.",
      },
      {
        text: "Steadfastness before threats: we will surely drive you out, O Shuaib, and those who believe with you, from our town; Shuaib and those with him stood firm on their religion.",
        application: "Do not abandon truth out of fear of threat or mockery; the outcome belongs to the God-fearing.",
      },
      {
        text: "Religion regulates money and dealings: they said, does your prayer command you that we abandon what our fathers worshipped, or that we stop doing as we please with our wealth? Their response objected to religion governing how they used money.",
        application: "Review your dealings and earnings on the scale of justice, and do not separate your worship from how you earn and spend.",
      },
      {
        text: "Mocking the righteous is a sign of a bankrupt argument: they called him forbearing and right-minded in mockery; when they could not answer, they resorted to ridicule and threats.",
        application: "When someone mocks you for holding to the truth, know that he found no answer, and do not let his mockery make you retreat.",
      },
      {
        text: "Fearing people is no substitute for fearing Allah: is my clan dearer to you than Allah, whom you have cast behind your backs? They respected the tribe and did not respect Allah's command.",
        application: "Do not put the approval of the group, the family or colleagues ahead of what you know to be the truth.",
      },
      {
        text: "Callers act first: I do not wish to do behind your backs what I forbid you from; Shuaib was the first to practice what he commanded.",
        application: "Never command anyone a good until you begin it yourself; words without action rebound on their speaker.",
      },
      {
        text: "The door of repentance is open: my Lord is Merciful, Loving; Shuaib offered mercy to his people even while warning them.",
        application: "However great your sin, return to Allah; He is Merciful toward His servants and Loving to them, and He loves their repentance.",
      },
      {
        text: "Allah's way with the deniers: a far removal for Madyan, even as Thamud had been removed afar; denying nations follow one another into destruction.",
        application: "Read the history of the deniers to know that today's injustice meets the fate of yesterday's injustice; so keep to the path of the believers.",
      },
      {
        text: "The wrongdoer's punishment matches his deed: they threatened their prophet with expulsion and intimidation, and the earthquake seized them; they asked for fragments of the sky, and the punishment of the Day of the Shade seized them.",
        application: "Remember that whatever harm you sow for people will come back to you; choose for yourself what you would love to befall you.",
      },
      {
        text: "Allah delivers those who believe in Him by His mercy: when Our command came, We saved Shu'ayb and those who believed with him by a mercy from Us - deliverance came from Him, not from the believers' strength or numbers.",
        application: "In hard times, seek deliverance from Allah alone, and take the means while relying on Him.",
      },
      {
        text: "Distinguish the established from the disputed: in what the commentators transmitted about the Day of the Shade there are details with no text for them; what is established is that it was the punishment of a tremendous day.",
        application: "Distinguish between reports that are established and what people transmit without evidence, and build your convictions only on what is established.",
      },
    ],
  },
  "idris": {
    title: "Idris (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The truthful one raised high - A truthful prophet",
        text: "Idris, peace be upon him, is among the first prophets after Adam. The Exalted said: And make mention in the Scripture of Idris; he was a saint, a prophet. Allah gathered for him truthfulness and prophethood together.",
        ayah: {
          text: "And make mention in the Scripture of Idris. Lo! he was a saint, a prophet;",
          reference: "Surah Maryam · verse 56 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The truthful one raised high - The high station",
        text: "And the Exalted said: And We raised him to high station. Allah raised him to Himself, and Ibn Kathir mentions that he was raised without dying, as Isa, peace be upon him, was raised.",
        ayah: {
          text: "And We raised him to high station.",
          reference: "Surah Maryam · verse 57 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The truthful one raised high - Among the patient",
        text: "Allah praised him with Ismail and Dhul-Kifl, saying: And Ishmael, and Idris, and Dhu'l-Kifl; all were of the steadfast. And We brought them into Our mercy; they are among the righteous.",
        ayah: {
          text: "And (mention) Ishmael, and Idris, and Dhu'l-Kifl. All were of the steadfast. And We brought them in unto Our mercy. Lo! they are among the righteous.",
          reference: "Surah Al-Anbiya · verses 85-86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The truthful one raised high - Of Adam's offspring",
        text: "Scholars mention that he was of the offspring of Adam, peace be upon him, before Nuh. He called people to Allah's oneness and worship, and he was the first to write with the pen and the first to sew garments and wear sewn clothes.",
      },
      {
        title: "Chapter 1: The truthful one raised high - His mention in Allah's Book",
        text: "Allah immortalized his mention in the Quran in two places with praise, and placed him in the company of the righteous whom He brought into His mercy.",
      },
      {
        title: "Chapter 2: The disagreement about his ascension - The commentators' views",
        text: "The commentators disagreed about the meaning of the raising: Mujahid said Idris was raised without dying, as Isa, peace be upon him, was raised; Ibn Abbas said in one narration that he was raised to the sixth heaven and died there; and al-Hasan and others said the high station means Paradise.",
      },
      {
        title: "Chapter 2: The disagreement about his ascension - In the fourth heaven",
        text: "It is established in the Sahih that the Messenger of Allah, peace and blessings be upon him, when he was taken on the Night Journey, passed by Idris in the fourth heaven. That confirms the Exalted's words: And We raised him to high station.",
      },
      {
        title: "Chapter 2: The disagreement about his ascension - Ka'b al-Ahbar's story",
        text: "Ibn Kathir mentions a story from the reports of Ka'b al-Ahbar: that Allah inspired Idris that He raises for him every day the like of the deeds of all the children of Adam, so he wished to increase in deeds, and an angel carried him between its wings to the fourth heaven, where his soul was taken.",
      },
      {
        title: "Chapter 2: The disagreement about his ascension - The scholars' ruling on the story",
        text: "Ibn Kathir said about this story that it is among the Israelite tales, and some of it is objectionable - and Allah knows best. No creed is established by it; some of it may be true and some of it may be of what was distorted.",
      },
      {
        title: "Chapter 2: The disagreement about his ascension - What is established about the raising",
        text: "What is established is that Allah raised Idris to a high station, and that our Prophet, peace and blessings be upon him, saw him in the fourth heaven. Anything beyond that requires authentication before acceptance.",
      },
      {
        title: "Chapter 3: The glorifying tailor - A prophet's trade",
        text: "Ibn Abbas mentions that Idris was a tailor who worked with his hands. His work did not prevent him from being a truthful prophet; he ate from the lawful earnings of his own hands.",
      },
      {
        title: "Chapter 3: The glorifying tailor - Glorification with every stitch",
        text: "He never drove a needle without saying: Glory be to Allah. He mixed his work with remembrance, until he would reach evening with no one on earth better in deeds than him.",
      },
      {
        title: "Chapter 3: The glorifying tailor - Work does not conflict with prophethood",
        text: "In this is proof that manual work does not diminish its doer: Allah taught Dawud the craft of mail, and he worked with his hands while being a prophet-king. The prophets are examples in good earning.",
      },
      {
        title: "Chapter 3: The glorifying tailor - The blessing of remembrance in earning",
        text: "When Idris combined work and glorification, his work surpassed the work of all the people of the earth. Remembrance does not distract from work; it blesses it and multiplies its reward.",
      },
      {
        title: "Chapter 3: The glorifying tailor - Sincerity is the scale of work",
        text: "The secret of his excellence was not the number of stitches alone, but his sincerity in his work and his remembrance of his Lord during it. Allah weighed his work by acceptance, not by count.",
      },
      {
        title: "Chapter 4: The truthful one among the patient - Truthfulness",
        text: "Allah described Idris as a saint, a prophet. The siddiq is one who has reached the utmost in truthfulness in word, belief and deed, and Allah gathered for him with truthfulness the station of prophethood.",
      },
      {
        title: "Chapter 4: The truthful one among the patient - Patience is his title",
        text: "Allah counted him among the patient with Ismail and Dhul-Kifl; patience was his attribute in Allah's Book, and he only called his people with patience and forbearance.",
      },
      {
        title: "Chapter 4: The truthful one among the patient - Entering into mercy",
        text: "And He said: And We brought them into Our mercy; they are among the righteous. Allah concluded their account with mercy and righteousness; whoever is patient enters Allah's mercy with the righteous.",
      },
      {
        title: "Chapter 4: The truthful one among the patient - The two places of praise",
        text: "Allah mentioned him in the Quran in two places with praise: in Surah Maryam with truthfulness and the high station, and in Surah Al-Anbiya with patience and mercy. He gathered for him the honor of mention and a good outcome.",
      },
      {
        title: "Chapter 4: The truthful one among the patient - A model for callers",
        text: "Idris was a model in the truthfulness of the call and the patience of the caller, and in that Allah compensates His servant with elevation in this world and the Hereafter, even if his supporters are few.",
      },
    ],
    lessons: [
      {
        text: "Truthfulness is the road to prophethood: he was a saint, a prophet; he combined complete truthfulness with prophethood.",
        application: "Keep to truthfulness in the smallest and greatest of your words; it is the road to high ranks with Allah.",
      },
      {
        text: "Patience enters into mercy: all were of the steadfast; Idris was among the people of patience and mercy.",
        application: "Be patient in obedience and away from sin; the fruit of patience is entering Allah's mercy.",
      },
      {
        text: "Benefiting people is part of faith: the first to write with the pen; he taught people what benefits them.",
        application: "Teach people the good you excel at; your benefit to creation is charity from your knowledge.",
      },
      {
        text: "The established is the criterion: And We raised him to high station, and the Prophet, peace and blessings be upon him, saw him in the fourth heaven; whatever is beyond the established is from Israelite tales.",
        application: "If you hear reports about the unseen, hold to what is established in the Quran and the Sahih, and do not build your certainty on circulating tales.",
      },
      {
        text: "Israelite tales are suspended: from the reports of Ka'b al-Ahbar, some of it objectionable - and Allah knows best; it is not asserted and no creed is built on it.",
        application: "When narrations differ, ask first: where is the established? Make it your limit; what lies beyond it is possibility, not creed.",
      },
      {
        text: "The commentators' disagreement is ijtihad: raised without dying, or it was said he died in the sixth heaven, or it was said Paradise; all are ijtihad views without infallibility.",
        application: "Do not scoff at a matter scholars disagreed over; say: these are ijtihad views, and take from them what the evidence supports.",
      },
      {
        text: "Remembrance does not hinder work: he never drove a needle without saying Glory be to Allah; he combined earning and glorification, and Allah blessed his work.",
        application: "Keep your tongue moist with remembrance while you work: on your commute, in your kitchen, while driving; remembrance does not hinder, it blesses.",
      },
      {
        text: "Manual work is honor: he was a tailor working with his hands, and that did not prevent him from being a truthful prophet.",
        application: "Never look down on your manual trade however small; honor lies in excellence and sincerity, not in the job title.",
      },
      {
        text: "Sincerity is the scale of deeds: no one on earth was better in deeds than him - for his sincerity and remembrance, not the number of his stitches.",
        application: "Weigh your work by your sincerity, not its amount: one page with a present heart is better than a large volume without presence.",
      },
      {
        text: "Truthfulness is the road to elevation: he was a saint, a prophet; Allah gathered for him truthfulness and prophethood, then elevation to a high station.",
        application: "Be truthful in small matters before great ones; the rank of the truthful is built by repeated daily truthfulness.",
      },
      {
        text: "Patience is the key to mercy: And We brought them into Our mercy; they are among the righteous; Allah made patience a door to His mercy.",
        application: "When matters close in on you, be patient, and remember that patience is the mark of those Allah brought into His mercy.",
      },
      {
        text: "A good mention is survival: Allah mentioned him in the Quran in two places with praise; his name is still recited until the Hour.",
        application: "Leave a sincere trace by which people remember you: a well-done work or a word of truth; a good mention is its owner's survival.",
      },
    ],
  },
  "ismail": {
    title: "Ismail (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The birth and the emigration to Makkah - The glad tidings of a forbearing boy",
        text: "Ismail, peace be upon him, is the firstborn of Ibrahim al-Khalil. Allah gave him tidings of a forbearing boy, and Hajar bore him. He was the object of his father's love and the joy of his heart.",
        ayah: {
          text: "So We gave him tidings of a gentle son.",
          reference: "Surah As-Saffat · verse 101 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The birth and the emigration to Makkah - Emigration to a valley without cultivation",
        text: "Allah commanded Ibrahim to emigrate with Ismail and his mother Hajar to the mountains of Faran in Makkah, a valley without cultivation. He left them there with a skin of dates and a waterskin, saying: Our Lord, I have settled some of my posterity in an uncultivable valley near Your sacred House.",
        ayah: {
          text: "Our Lord! Lo! I have settled some of my posterity in an uncultivable valley near unto Thy holy House, our Lord! that they may establish proper worship; so incline some hearts of men that they may yearn toward them, and provide Thou them with fruits in order that they may be thankful.",
          reference: "Surah Ibrahim · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The birth and the emigration to Makkah - Hajar's sa'i",
        text: "When the water ran out, the child grew thirsty, so his mother ran between Safa and Marwa seven times seeking water, until the caller called her and Zamzam appeared. She drank and nursed her child, and her sa'i became a rite for Muslims until the Day of Resurrection.",
      },
      {
        title: "Chapter 1: The birth and the emigration to Makkah - The water of Zamzam",
        text: "Allah caused the spring of Zamzam to gush forth for her at Ismail's feet. Ibn Kathir mentions that Jibril, peace be upon him, struck the ground with his wing and the water appeared. She said: Zam zam - gather and do not overflow - so it was named Zamzam.",
      },
      {
        title: "Chapter 1: The birth and the emigration to Makkah - Growing up in the desert",
        text: "Ismail grew up in Makkah, and the tribe of Jurhum settled among them; he learned Arabic from them and married among them. He became the father of the naturalized Arabs, and from his offspring came the seal of the prophets, Muhammad, peace and blessings be upon him.",
      },
      {
        title: "Chapter 2: The tremendous sacrifice and the keeping of the promise - The vision",
        text: "When Ismail was old enough to strive with him, Ibrahim said: O my dear son, I have seen in a dream that I must sacrifice you; so look, what do you think? The vision was revelation from Allah and a tremendous test.",
        ayah: {
          text: "And when (his son) was old enough to walk with him, (Abraham) said: O my dear son, I have seen in a dream that I must sacrifice thee. So look, what thinkest thou? He said: O my father! Do that which thou art commanded. Allah willing, thou shalt find me of the steadfast.",
          reference: "Surah As-Saffat · verse 102 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The tremendous sacrifice and the keeping of the promise - The obedient son's answer",
        text: "Ismail said: O my father, do what you are commanded; you will find me, Allah willing, among the patient. He submitted to Allah's command and his father's command completely.",
        ayah: {
          text: "And when (his son) was old enough to walk with him, (Abraham) said: O my dear son, I have seen in a dream that I must sacrifice thee. So look, what thinkest thou? He said: O my father! Do that which thou art commanded. Allah willing, thou shalt find me of the steadfast.",
          reference: "Surah As-Saffat · verse 102 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The tremendous sacrifice and the keeping of the promise - The submission",
        text: "When they had both surrendered and he flung him down upon his face, We called to him: O Ibrahim, you have already fulfilled the vision; thus do We reward the good; indeed this was a clear test.",
        ayah: {
          text: "Then, when they had both surrendered (to Allah), and he had flung him down upon his face, We called unto him: O Abraham! Thou hast already fulfilled the vision. Lo! thus do We reward the good. Lo! that verily was a clear test.",
          reference: "Surah As-Saffat · verses 103-106 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The tremendous sacrifice and the keeping of the promise - The ransom",
        text: "And We ransomed him with a tremendous victim: Allah sent down a ram as a ransom for Ismail, and the sacrifice became a lasting sunnah in the nation of Muhammad, peace and blessings be upon him.",
        ayah: {
          text: "Then We ransomed him with a tremendous victim.",
          reference: "Surah As-Saffat · verse 107 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The tremendous sacrifice and the keeping of the promise - True to his promise",
        text: "Allah praised Ismail: And make mention in the Scripture of Ishmael; he was a keeper of his promise, and he was a messenger, a prophet. He enjoined prayer and almsgiving upon his people, and was acceptable in the sight of his Lord.",
        ayah: {
          text: "And make mention in the Scripture of Ishmael. Lo! he was a keeper of his promise, and he was a messenger (of Allah), a prophet. He enjoined upon his people worship and almsgiving, and was acceptable in the sight of his Lord.",
          reference: "Surah Maryam · verses 54-55 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Raising the foundations of the House - Building the House",
        text: "Ibrahim and Ismail built the House and raised its foundations - the foundations being its pillars and base. While building, they would say: Our Lord, accept from us; You, only You, are the Hearer, the Knower.",
        ayah: {
          text: "And when Abraham and Ishmael were raising the foundations of the House, (Abraham prayed): Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower.",
          reference: "Surah Al-Baqarah · verse 127 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Raising the foundations of the House - Work with supplication",
        text: "Ibrahim and Ismail combined building and supplication, working and asking Allah for acceptance: Our Lord, accept from us; You, only You, are the Hearer, the Knower. This teaches us that the worker asks Allah to accept his work.",
        ayah: {
          text: "And when Abraham and Ishmael were raising the foundations of the House, (Abraham prayed): Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower.",
          reference: "Surah Al-Baqarah · verse 127 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Raising the foundations of the House - Make us submissive to You",
        text: "They said: Our Lord, make us submissive to You - surrendered to Your command, humbled in obedience to You, associating no one with You in obedience - and of our seed a nation submissive to You.",
        ayah: {
          text: "Our Lord! And make us submissive unto Thee and of our seed a nation submissive unto Thee, and show us our ways of worship, and relent toward us. Lo! Thou, only Thou, art the Relenting, the Merciful.",
          reference: "Surah Al-Baqarah · verse 128 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Raising the foundations of the House - Show us our rites",
        text: "They said: And show us our ways of worship and relent toward us; You, only You, are the Relenting, the Merciful. They asked Allah to teach them the rites of Hajj and worship and to relent toward them.",
        ayah: {
          text: "Our Lord! And make us submissive unto Thee and of our seed a nation submissive unto Thee, and show us our ways of worship, and relent toward us. Lo! Thou, only Thou, art the Relenting, the Merciful.",
          reference: "Surah Al-Baqarah · verse 128 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Raising the foundations of the House - An answered prayer",
        text: "They said: Our Lord, raise up in their midst a messenger from among them who will recite to them Your revelations, teach them the Scripture and wisdom, and purify them. Allah answered their prayer and sent Muhammad, peace and blessings be upon him, among the unlettered of Ismail's offspring.",
        ayah: {
          text: "Our Lord! And raise up in their midst a messenger from among them who shall recite unto them Thy revelations, and shall instruct them in the Scripture and in wisdom and shall make them grow. Lo! Thou, only Thou, art the Mighty, Wise.",
          reference: "Surah Al-Baqarah · verse 129 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Purifying the House and proclaiming the Hajj - Assigning the site of the House",
        text: "And when We prepared for Ibrahim the place of the House - We guided him to it, handed it over to him and permitted him to build it - saying: Ascribe nothing as partner to Me. The House was founded from its first day on Allah's oneness and His worship alone, without partner.",
        ayah: {
          text: "And (remember) when We prepared for Abraham the place of the (holy) House, saying: Ascribe thou no thing as partner unto Me, and purify My House for those who make the round (thereof) and those who stand and those who bow and make prostration.",
          reference: "Surah Al-Hajj · verse 26 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Purifying the House and proclaiming the Hajj - Purify My House",
        text: "And purify My House for those who make the round, those who stand, and those who bow and prostrate. Allah commanded Ibrahim to purify the House from idols and impurities so that Allah alone would be worshipped in it.",
        ayah: {
          text: "And (remember) when We prepared for Abraham the place of the (holy) House, saying: Ascribe thou no thing as partner unto Me, and purify My House for those who make the round (thereof) and those who stand and those who bow and make prostration.",
          reference: "Surah Al-Hajj · verse 26 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Purifying the House and proclaiming the Hajj - Proclaim among mankind",
        text: "And proclaim the pilgrimage among mankind: call out to them, inviting them to the Hajj of this House We commanded you to build. He said: O Lord, how can I reach the people when my voice does not carry to them? It was said: Call out, and the conveyance is upon Us.",
        ayah: {
          text: "And proclaim unto mankind the pilgrimage. They will come unto thee on foot and on every lean camel; they will come from every deep ravine,",
          reference: "Surah Al-Hajj · verse 27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Purifying the House and proclaiming the Hajj - They will come to you on foot",
        text: "Ibrahim stood and called out: O people, your Lord has taken a House, so make pilgrimage to it. It is said that the mountains humbled themselves until the voice reached the ends of the earth: they will come to you on foot and on every lean camel; they will come from every deep ravine.",
        ayah: {
          text: "And proclaim unto mankind the pilgrimage. They will come unto thee on foot and on every lean camel; they will come from every deep ravine,",
          reference: "Surah Al-Hajj · verse 27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Purifying the House and proclaiming the Hajj - A House of resort for people",
        text: "The House became a qibla for people and a place of resort; they make pilgrimage to it from everywhere in response to Ibrahim's call. Allah made his call continue among people until the Day of Resurrection.",
      },
    ],
    lessons: [
      {
        text: "Reliance on Allah with striving: seven times between Safa and Marwa; she combined taking the means with reliance on Allah.",
        application: "Work hard and pursue your means, with your heart attached to Allah, not to the means.",
      },
      {
        text: "Relief after hardship: Allah caused the spring of Zamzam to gush at Ismail's feet; relief came after the effort reached its limit.",
        application: "When matters close in on you, do not despair; Allah's opening comes after the tightest hardship.",
      },
      {
        text: "Righteous work remains a rite: her sa'i became a rite for Muslims until the Day of Resurrection; Allah immortalized her patience in His religion.",
        application: "Make your obedience a door of good that people follow after you; its reward remains for you as long as it remains.",
      },
      {
        text: "Submission to his Lord: you will find me, Allah willing, among the patient; Ismail put obedience to Allah above his own desire.",
        application: "When Allah's command is established for you, submit to it even against your desire; happiness lies in submission.",
      },
      {
        text: "The ransom is mercy: Allah sent down a ram as a ransom for Ismail; Allah made the outcome of the test nothing but good and mercy.",
        application: "Be patient in Allah's tests; His compensation is better than what you lost, and its outcome more beautiful than you thought.",
      },
      {
        text: "Keeping promises is a trait of the prophets: he was a keeper of his promise, and he was a messenger, a prophet; Allah made promise-keeping the title of His praise of him.",
        application: "Fulfill every promise you make, however small; keeping promises is among the morals of the prophets.",
      },
      {
        text: "Supplication with work: Our Lord, accept from us; You, only You, are the Hearer, the Knower; they built the House while asking Allah to accept the work.",
        application: "Do your work with excellence, then ask Allah to accept it; acceptance comes from Allah, not from people.",
      },
      {
        text: "Praying for offspring: and of our seed a nation submissive to You; Ibrahim and Ismail prayed for their children and descendants to be upright.",
        application: "Pray for your children to be righteous and guided; a parent's prayer for their child is among the greatest gifts they give.",
      },
      {
        text: "Asking for knowledge and purification: teach them the Scripture and wisdom and purify them; they asked for their descendants knowledge, guidance and purification of souls.",
        application: "Seek for yourself and your family beneficial knowledge and good character; they are the best inheritance.",
      },
      {
        text: "Tawhid is the foundation of the House: ascribe nothing as partner to Me; the House was founded from its first day on Allah's oneness and His worship alone.",
        application: "Make tawhid the foundation of your home and your life; attach your heart to none but Allah.",
      },
      {
        text: "Conveyance is upon Allah: call out, and the conveyance is upon Us; Allah commanded Ibrahim to call out even though he could not carry his voice.",
        application: "Convey good with what you are able, and do not belittle your effort; outcomes are in Allah's hand.",
      },
      {
        text: "The call's effect endures: they will come to you on foot and on every lean camel from every deep ravine; people have been answering Ibrahim's call for thousands of years.",
        application: "Plant good today and its effect will remain after you; righteous work extends its benefit to generations.",
      },
    ],
  },
  "ishaq": {
    title: "Ishaq (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The glad tidings and the hospitality - Honored guests",
        text: "Our messengers came to Ibrahim with good news - they were the angels. They said: Peace! He answered: Peace, be upon you, and without delay brought a roasted calf: he went quickly and brought them hospitality, a calf from the cattle.",
        ayah: {
          text: "And Our messengers cam unto Abraham with good news. They said: Peace! He answered: Peace! and delayed not to bring a roasted calf.",
          reference: "Surah Hud · verse 69 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the hospitality - Do not fear",
        text: "When he saw their hands did not reach for the calf, he mistrusted them and conceived a fear of them, because angels have no appetite for food and do not eat it. When he saw them turning away from it, he feared them. They said to him: Do not fear; we are sent to the people of Lut.",
        ayah: {
          text: "And when he saw their hands reached not to it, he mistrusted them and conceived a fear of them. They said: Fear not! Lo! we are sent unto the folk of Lot.",
          reference: "Surah Hud · verse 70 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the hospitality - Doubled glad tidings",
        text: "The angels gave Ibrahim's wife tidings of Ishaq, and after Ishaq, Yaqub - a child for her who would have a child, offspring and descendants, for Yaqub is the son of Ishaq.",
        ayah: {
          text: "And his wife, standing by laughed when We gave her good tidings (of the birth) of Isaac, and, after Isaac, of Jacob.",
          reference: "Surah Hud · verse 71 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the hospitality - A barren old woman",
        text: "His wife came forward with a loud cry, smote her face - struck her forehead with her hand in amazement - and said: a barren old woman! How shall I give birth when I am an old woman, and was barren even in my youth, never conceiving?",
        ayah: {
          text: "Then his wife came forward, making moan, and smote her face, and cried: A barren old woman!",
          reference: "Surah Adh-Dhariyat · verse 29 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the hospitality - Do you wonder at Allah's command?",
        text: "Ibrahim's wife wondered at these glad tidings and said: woe is me! Shall I bear a child when I am an old woman, and this my husband is an old man? The angels answered her: do you wonder at Allah's command? Allah's mercy and His blessings be upon you, people of the house; indeed, He is Praiseworthy, Glorious.",
        ayah: {
          text: "She said: Oh woe is me! Shall I bear a child when I am an old woman, and this my husband is an old man? Lo! this is a strange thing! They said: Wonderest thou at the commandment of Allah? The mercy of Allah and His blessings be upon you, O people of the house! Lo! He is Owner of Praise, Owner of Glory!",
          reference: "Surah Hud · verses 72-73 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the hospitality - A prophet among the righteous",
        text: "And We gave him tidings of Ishaq, a prophet among the righteous - who would become a prophet among the righteous - and We blessed him and Ishaq. And of their seed are some who do good, and some who plainly wrong themselves.",
        ayah: {
          text: "And we gave him tidings of the birth of Isaac, a prophet of the righteous. And We blessed him and Isaac. And of their seed are some who do good, and some who plainly wrong themselves.",
          reference: "Surah As-Saffat · verses 112-113 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Prophethood in Ibrahim's offspring - Ishaq a prophet",
        text: "Ishaq was born to Ibrahim when he was an old man. And We gave him Ishaq and Yaqub; each of them We made a prophet, and We placed prophethood and the Scripture in their offspring.",
        ayah: {
          text: "So, when he had withdrawn from them and that which they were worshipping beside Allah, We gave him Isaac and Jacob. Each of them We made a prophet. And we gave them of Our mercy, and assigned to them a high and true renown.",
          reference: "Surah Maryam · verses 49-50 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Prophethood in Ibrahim's offspring - Prophethood and the Scripture in his offspring",
        text: "Then Allah made clear that He bestowed on Ibrahim Ishaq and Yaqub, placed prophethood and the Scripture in his offspring, gave him his reward in this world, and that in the Hereafter he is among the righteous.",
        ayah: {
          text: "And We bestowed on him Isaac and Jacob, and We established the prophethood and the Scripture among his seed, and We gave him his reward in the world, and lo! in the Hereafter he verily is among the righteous.",
          reference: "Surah Al-Ankabut · verse 27 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Prophethood in Ibrahim's offspring - The revelation to Ishaq",
        text: "Allah told His prophet Muhammad, peace and blessings be upon him, that He revealed to him as He revealed to Nuh and the prophets after him, and revealed to Ibrahim, Ismail, Ishaq, Yaqub and the Tribes - so Ishaq is among those to whom Allah revealed.",
        ayah: {
          text: "Lo! We inspire thee as We inspired Noah and the prophets after him, as We inspired Abraham and Ishmael and Isaac and Jacob and the tribes, and Jesus and Job and Jonah and Aaron and Solomon, and as We imparted unto David the Psalms;",
          reference: "Surah An-Nisa · verse 163 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Prophethood in Ibrahim's offspring - An added gift",
        text: "Allah bestowed on Ibrahim Ishaq, and Yaqub as an additional gift beyond what he asked, and made each of them righteous.",
        ayah: {
          text: "And We bestowed upon him Isaac, and Jacob as a grandson. Each of them We made righteous.",
          reference: "Surah Al-Anbiya · verse 72 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: Prophethood in Ibrahim's offspring - Leaders guiding by Our command",
        text: "Allah made them leaders guiding by Our command, and revealed to them the doing of good works, the establishment of prayer and the giving of zakah; and they were worshippers of Him. So they were models in word and in deed.",
        ayah: {
          text: "And We made them chiefs who guide by Our command, and We inspired in them the doing of good deeds and the right establishment of worship and the giving of alms, and they were worshippers of Us (alone).",
          reference: "Surah Al-Anbiya · verse 73 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The religion of the fathers - The creed of the fathers",
        text: "In the prison of Egypt, Yusuf, peace be upon him, said: I follow the creed of my fathers, Ibrahim, Ishaq and Yaqub; it is not for us to associate anything with Allah. So Ishaq stands in the chain of tawhid, which he inherited from his father and passed on to his son.",
        ayah: {
          text: "And I have followed the religion of my fathers, Abraham and Isaac and Jacob. It never was for us to attribute aught as partner to Allah. This is of the bounty of Allah unto us (the seed of Abraham) and unto mankind; but most men give not thanks.",
          reference: "Surah Yusuf · verse 38 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The religion of the fathers - Faith in what was sent down to Ishaq",
        text: "Allah commanded His prophet to say: we believe in Allah and in what was sent down to us and what was sent down to Ibrahim, Ismail, Ishaq, Yaqub and the Tribes. Faith in what was revealed to Ishaq is part of the believers' faith.",
        ayah: {
          text: "Say (O Muhammad): We believe in Allah and that which is revealed unto us and that which was revealed unto Abraham and Ishmael and Isaac and Jacob and the tribes, and that which was vouchsafed unto Moses and Jesus and the prophets from their Lord. We make no distinction between any of them, and unto Him we have surrendered.",
          reference: "Surah Al-Imran · verse 84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The religion of the fathers - We make no distinction between any of them",
        text: "Allah repeated this meaning in Surah Al-Baqarah: say: we believe in Allah and what was sent down to us and what was sent down to Ibrahim, Ismail, Ishaq, Yaqub and the Tribes; we make no distinction between any of them, and to Him we submit. The believer affirms all the prophets.",
        ayah: {
          text: "Say (O Muslims): We believe in Allah and that which is revealed unto us and that which was revealed unto Abraham, and Ishmael, and Isaac, and Jacob, and the tribes, and that which Moses and Jesus received, and that which the prophets received from their Lord. We make no distinction between any of them, and unto Him we have surrendered.",
          reference: "Surah Al-Baqarah · verse 136 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The religion of the fathers - They were neither Jews nor Christians",
        text: "The Quran answered those who attribute Ibrahim, Ismail, Ishaq, Yaqub and the Tribes to Judaism or Christianity: say: do you know best, or does Allah? Allah's judgment stands over their religion.",
        ayah: {
          text: "Or say ye that Abraham, and Ishmael, and Isaac, and Jacob, and the tribes were Jews or Christians? Say: Do ye know best, or doth Allah? And who is more unjust than he who hideth a testimony which he hath received from Allah? Allah is not unaware of what ye do.",
          reference: "Surah Al-Baqarah · verse 140 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The chosen virtuous ones - Possessors of strength and insight",
        text: "Allah commanded His prophet to remember His servants Ibrahim, Ishaq and Yaqub, and described them as possessors of hands and vision - people of strength in action and insight in religion.",
        ayah: {
          text: "And make mention of Our bondmen, Abraham, Isaac and Jacob, men of parts and vision.",
          reference: "Surah Sad · verse 45 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The chosen virtuous ones - The pure remembrance of the Home",
        text: "Then He made clear that He purified them with a pure quality: the remembrance of the Home. Their hearts were attached to the Hereafter, not to this world.",
        ayah: {
          text: "Lo! We purified them with a pure thought, remembrance of the Home (of the Hereafter).",
          reference: "Surah Sad · verse 46 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The chosen virtuous ones - The chosen virtuous",
        text: "And He bore witness that with Him they are among the chosen virtuous; they received their election from their Lord, not from people.",
        ayah: {
          text: "Lo! in Our sight they are verily of the elect, the excellent.",
          reference: "Surah Sad · verse 47 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The chosen virtuous ones - The noble, son of the noble",
        text: "The Prophet, peace and blessings be upon him, said: the noble one, son of the noble one, son of the noble one, son of the noble one: Yusuf ibn Yaqub ibn Ishaq ibn Ibrahim, peace be upon them - narrated by al-Bukhari. He made Ishaq a noble link between Ibrahim and Yaqub.",
      },
    ],
    lessons: [
      {
        text: "Generous hospitality is the character of the prophets: he delayed not to bring a roasted calf; he went quickly and brought them hospitality without hesitation or delay.",
        application: "Honor your guest and hasten to him with what you can; hospitality is the trait of the noble.",
      },
      {
        text: "Glad tidings remove fear: he conceived a fear of them, and they said: do not fear; they did not let fear settle in his heart but reassured him, then gave him good news.",
        application: "If you see someone afraid, reassure them with a truthful word; removing their fear is among the most beautiful kindness.",
      },
      {
        text: "Allah's power is not limited by means: she said, a barren old woman - how shall I give birth when I am old? Allah granted her Ishaq despite her age and her husband's age.",
        application: "Never cut off your hope in Allah even if the means fail; He gives whom He wills what He wills.",
      },
      {
        text: "A pure lineage is a blessing: each of them We made a prophet; prophethood ran in Ibrahim's successive offspring.",
        application: "Thank Allah if you grew up in a righteous home, and strive to pass faith on to your children as the prophets passed it on.",
      },
      {
        text: "Leadership by example: Allah made them leaders guiding by Our command - they were models in word and in deed.",
        application: "Be an example to those around you through your work before your words; people learn from what they see.",
      },
      {
        text: "Reward in this world and the Hereafter: and We gave him his reward in this world, and in the Hereafter he is among the righteous - Allah joined both rewards for him.",
        application: "Do righteous deeds and do not rush their fruit; giving in this world and the Hereafter is in Allah's hand.",
      },
      {
        text: "Tawhid handed down: I follow the creed of my fathers, Ibrahim, Ishaq and Yaqub - faith passed from generation to generation.",
        application: "Anchor faith in your home through example and kind speech, so it passes to those after you.",
      },
      {
        text: "Faith in all the prophets: we make no distinction between any of them, and to Him we submit - the believer affirms all the prophets.",
        application: "Love every prophet Allah sent, and speak well of them all.",
      },
      {
        text: "Strength and insight together: possessors of hands and vision - people of strength in action and insight in religion.",
        application: "Join diligence in work with a correct understanding of religion; a good intention needs knowledge.",
      },
      {
        text: "The Hereafter was their concern: He purified them with a pure quality, the remembrance of the Home - their hearts were attached to the Hereafter, not to this world.",
        application: "Make the Hereafter your greatest concern without leaving this world; whoever works for his Hereafter, Allah sets his world right.",
      },
    ],
  },
  "yaqub": {
    title: "Yaqub (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: His lineage and the house of prophethood - Yaqub is Israel",
        text: "Yaqub ibn Ishaq, peace be upon them both, is Israel, to whom the Children of Israel trace their lineage. Ibn Kathir mentions his noble lineage: Yaqub ibn Ishaq ibn Ibrahim al-Khalil, peace be upon them all.",
      },
      {
        title: "Chapter 1: His lineage and the house of prophethood - Praise for the family of Yaqub",
        text: "The Exalted said to Yusuf: And He will perfect His grace upon you and upon the family of Yaqub, as He perfected it upon your forefathers, Ibrahim and Ishaq. Your Lord is Knower, Wise.",
        ayah: {
          text: "Thus thy Lord will prefer thee and will teach thee the interpretation of events, and will perfect His grace upon thee and upon the family of Jacob as He perfected it upon thy forefathers, Abraham and Isaac. Lo! thy Lord is Knower, Wise.",
          reference: "Surah Yusuf · verse 6 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: His lineage and the house of prophethood - The house of prophethood",
        text: "The family of Yaqub was a house of prophethood and faith; among them were prophets and righteous people, and in their offspring were all the prophets of the Children of Israel until Isa ibn Maryam, peace be upon him.",
      },
      {
        title: "Chapter 1: His lineage and the house of prophethood - What Israel forbade himself",
        text: "Allah mentioned Israel - who is Yaqub - saying: all food was lawful for the Children of Israel except what Israel forbade himself, before the Torah was sent down. He is the father of the Children of Israel, to whom they trace themselves.",
        ayah: {
          text: "All food was lawful unto the Children of Israel, save that which Israel forbade himself, (in days) before the Torah was revealed. Say: Produce the Torah and read it (unto us) if ye are truthful.",
          reference: "Surah Al-Imran · verse 93 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The trial of losing Yusuf and his brother - A father's fear for his son",
        text: "When Yaqub's sons asked that Yusuf go with them, he said: it grieves me that you take him, and I fear the wolf will eat him while you are heedless of him. They said: if the wolf eats him while we are a band, then we are losers indeed.",
        ayah: {
          text: "He said: Lo! in truth it saddens me that ye should take him with you, and I fear less the wolf devour him while ye are heedless of him. They said: If the wolf should devour him when we are (so strong) a band, then surely we should have already perished.",
          reference: "Surah Yusuf · verses 13-14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The trial of losing Yusuf and his brother - The pledge before Allah",
        text: "When they asked for his brother Binyamin, he said: I will not send him with you until you give me a solemn pledge before Allah that you will bring him back to me, unless you are surrounded. When they gave him their pledge, he said: Allah is Trustee over what we say.",
        ayah: {
          text: "He said: I will not send him with you till ye give me an undertaking in the name of Allah that ye will bring him back to me, unless ye are surrounded. And when they gave him their undertaking he said: Allah is the Warden over what we say.",
          reference: "Surah Yusuf · verse 66 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The trial of losing Yusuf and his brother - Separate gates",
        text: "He advised them not to enter by one gate but by separate gates, saying: I can avail you nothing against Allah; judgment belongs to Allah alone. Upon Him I rely, and upon Him let the reliant rely. So he took the means and entrusted the matter to Allah.",
        ayah: {
          text: "And he said: O my sons! Go not in by one gate; go in by different gates. I can naught avail you as against Allah. Lo! the decision rests with Allah only. In Him do I put my trust, and in Him let all the trusting put their trust.",
          reference: "Surah Yusuf · verse 67 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The trial of losing Yusuf and his brother - A man of knowledge",
        text: "When they entered as their father had commanded them, it availed them nothing against Allah; it was only a need in Yaqub's soul that he fulfilled. And Allah bore witness that he was a man of knowledge for what Allah had taught him.",
        ayah: {
          text: "And when they entered in the manner which their father had enjoined, it would have naught availed them as against Allah; it was but a need of Jacob's soul which he thus satisfied; and lo! he was a lord of knowledge because We had taught him; but most of mankind know not.",
          reference: "Surah Yusuf · verse 68 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The complaint and the search - O my sorrow for Yusuf",
        text: "When Binyamin was detained, he said to his sons: rather, your souls have contrived something for you; so comely patience. Perhaps Allah will bring them all to me. And he turned away from them, saying: O my sorrow for Yusuf - and his eyes turned white from grief, for he was suppressing his anguish.",
        ayah: {
          text: "(And when they came unto their father and had spoken thus to him) he said: Nay, but your minds have beguiled you into something. (My course is) comely patience! It may be that Allah will bring them all unto me. Lo! He, only He, is the Knower, the Wise. And he turned away from them and said: Alas, my grief for Joseph! And his eyes were whitened with the sorrow that he was suppressing.",
          reference: "Surah Yusuf · verses 83-84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The complaint and the search - The complaint to Allah",
        text: "Allah tested Yaqub with the loss of his son Yusuf for long years. He said: I only complain of my distress and anguish to Allah, and I know from Allah what you do not know. He was patient with beautiful patience until relief came to him.",
        ayah: {
          text: "He said: I expose my distress and anguish only unto Allah, and I know from Allah that which ye know not.",
          reference: "Surah Yusuf · verse 86 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The complaint and the search - Go and seek news",
        text: "Yaqub urged his sons to go through the land seeking news of Yusuf and his brother Binyamin, saying: O my sons, go and ascertain concerning Yusuf and his brother, and do not despair of Allah's relief. Seeking news (tahassus) is used for good, while spying (tajassus) is used for evil.",
        ayah: {
          text: "Go, O my sons, and ascertain concerning Joseph and his brother, and despair not of the Spirit of Allah. Lo! none despaireth of the Spirit of Allah save disbelieving folk.",
          reference: "Surah Yusuf · verse 87 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The complaint and the search - Yusuf's shirt",
        text: "Yusuf said to his brothers: Go with this shirt of mine and lay it on my father's face; he will become a seer again - Yaqub had gone blind from much weeping - and bring me all your family, all the sons of Yaqub.",
        ayah: {
          text: "Go with this shirt of mine and lay it on my father's face, he will become (again) a seer; and come to me with all your folk.",
          reference: "Surah Yusuf · verse 93 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The complaint and the search - I truly sense Yusuf's scent",
        text: "When the caravan departed from Egypt, Yaqub said to those of his sons who remained with him: I truly sense Yusuf's scent, though you call me a dotard. The wind stirred and carried the shirt's scent to him.",
        ayah: {
          text: "When the caravan departed their father had said: Truly I am conscious of the breath of Joseph, though ye call me dotard.",
          reference: "Surah Yusuf · verse 94 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The reunion and the final counsel - Ask forgiveness for our sins",
        text: "When the bearer of glad tidings came, he laid the shirt on Yaqub's face and his sight was restored. His sons said, gently toward him: O our father, ask forgiveness of our sins for us; we were sinful. He said: I shall ask forgiveness for you of my Lord; He is the Forgiving, the Merciful - and he deferred them to the time before dawn.",
        ayah: {
          text: "They said: O our father! Ask forgiveness of our sins for us, for lo! we were sinful. He said: I shall ask forgiveness for you of my Lord. Lo! He is the Forgiving, the Merciful.",
          reference: "Surah Yusuf · verses 97-98 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The reunion and the final counsel - He raised his parents upon the throne",
        text: "Yaqub and his family set out from the land of Canaan heading for Egypt. When Yusuf was told of their approach, he went out to meet them, and raised his parents upon the throne, and they fell down before him prostrate. He said: O my father, this is the interpretation of my dream of old; my Lord has made it true.",
        ayah: {
          text: "And when they came in before Joseph, he took his parents unto him, and said: Come into Egypt safe, if Allah will! And he placed his parents on the dais and they fell down before him prostrate, and he said: O my father! This is the interpretation of my dream of old. My Lord hath made it true, and He hath shown me kindness, since He took me out of the prison and hath brought you from the desert after Satan had made strife between me and my brethren. Lo! my Lord is tender unto whom He will. He is the Knower, the Wise.",
          reference: "Surah Yusuf · verses 99-100 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The reunion and the final counsel - The will of Ibrahim and Yaqub",
        text: "Ibrahim enjoined this upon his sons, and so did Yaqub: O my sons, Allah has chosen the religion for you, so do not die except as those who have surrendered. The greatest will was steadfastness upon Islam until death.",
        ayah: {
          text: "The same did Abraham enjoin upon his sons, and also Jacob, (saying): O my sons! Lo! Allah hath chosen for you the (true) religion; therefore die not save as men who have surrendered (unto Him).",
          reference: "Surah Al-Baqarah · verse 132 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The reunion and the final counsel - The question at the deathbed",
        text: "When death approached Yaqub, he gathered his sons and asked them: What will you worship after me? They said: We shall worship your God, the God of your fathers Ibrahim, Ismail and Ishaq, One God, and to Him we have surrendered.",
        ayah: {
          text: "Or were ye present when death came to Jacob, when he said unto his sons: What will ye worship after me? They said: We shall worship thy god, the god of thy fathers, Abraham and Ishmael and Isaac, One Allah, and unto Him we have surrendered.",
          reference: "Surah Al-Baqarah · verse 133 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The reunion and the final counsel - A nation that has passed away",
        text: "Those are a people who have passed away; theirs is what they earned, and yours is what you earn, and you will not be asked about what they used to do. Every nation has its deeds, and every person has their own reckoning.",
        ayah: {
          text: "Those are a people who have passed away. Theirs is that which they earned, and yours is that which ye earn. And ye will not be asked of what they used to do.",
          reference: "Surah Al-Baqarah · verse 134 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "The completion of blessing is faith: He will perfect His grace upon you and upon the family of Yaqub; the greatest blessing is guidance, not wealth.",
        application: "Count your guidance and your righteous home as Allah's greatest blessings on you, and thank Him for them with obedience.",
      },
      {
        text: "Taking the means with reliance on Allah: I can avail you nothing against Allah; upon Him I rely - he took the means and entrusted the matter to Allah.",
        application: "Take the means as best you can, then leave the outcome to Allah; reliance is the heart's work alongside the hand's work.",
      },
      {
        text: "Comely patience: rather, your souls have contrived something for you; so comely patience - he complained only to Allah.",
        application: "When harm befalls you, be patient without grumbling, and do not multiply complaints to people.",
      },
      {
        text: "Complaint is to Allah: I only complain of my distress and anguish to Allah; he did not complain to people but to the Creator of people.",
        application: "When your grief intensifies, pour it into your supplication and prayer; complaining to Allah brings relief and no disgrace.",
      },
      {
        text: "Certainty in Allah's promise: I know from Allah what you do not know; he was certain of relief in a time of despair.",
        application: "Strengthen your certainty in Allah in hardship, and tell yourself: relief is near however long the wait.",
      },
      {
        text: "Do not despair of Allah's relief: O my sons, go and ascertain concerning Yusuf and his brother, and do not despair of Allah's relief; he roused them, gave them hope, and ordered them not to cut off their hope in Allah.",
        application: "However long your need has been absent, seek it earnestly and do not despair; relief with Allah is near.",
      },
      {
        text: "Admitting error is the first repentance: O our father, ask forgiveness of our sins for us; we were sinful; the sons admitted their error and asked their father to seek forgiveness for them.",
        application: "If you err, admit it and seek forgiveness at once, and do not be too proud to apologize to the one you wronged.",
      },
      {
        text: "Allah's promise is true: O my father, this is the interpretation of my dream of old; my Lord has made it true; the vision came true after years of patience and trial.",
        application: "Be patient and do not rush to interpret your circumstances; Allah's promise is true however long it takes.",
      },
      {
        text: "The will for steadfastness on the religion: O my sons, Allah has chosen the religion for you, so do not die except as those who have surrendered; the greatest will a father leaves his sons is steadfastness on Islam.",
        application: "Bequeath to your family the most precious thing you own: steadfastness on Allah's religion; it is the inheritance that never perishes.",
      },
    ],
  },
  "ayyub": {
    title: "Ayyub (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The great trial - His lineage and wealth",
        text: "Ayyub (Job), peace be upon him, is of the offspring of Ishaq ibn Ibrahim al-Khalil. Ibn Kathir mentions that he was of the Romans, and he had much wealth, family and children; then Allah tested him in all of that.",
      },
      {
        title: "Chapter 1: The great trial - Losing wealth and children",
        text: "He lost all his wealth, his children died, and he was afflicted in his body, until it was said that he remained in the trial for eighteen years, and nothing of his body remained sound except his heart and tongue, with which he remembered Allah.",
      },
      {
        title: "Chapter 1: The great trial - Nothing sound remained but his heart",
        text: "He was afflicted in his body until no spot the size of a needle's prick remained sound except his heart and tongue; he remembered Allah with his heart and kept mentioning Him with his tongue.",
        ayah: {
          text: "And Job, when he cried unto his Lord, (saying): Lo! adversity afflicteth me, and Thou art Most Merciful of all who show mercy.",
          reference: "Surah Al-Anbiya · verse 83 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The great trial - Abandoned by near and far",
        text: "His trial lasted until near and far abandoned him, and he was cast onto one of the town's refuse heaps for that entire period, and no one remained with him except his wife.",
        ayah: {
          text: "And make mention (O Muhammad) of Our bondman Job, when he cried unto his Lord (saying): Lo! the devil doth afflict me with distress and torment.",
          reference: "Surah Sad · verse 41 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The great trial - A wife who kept his affection",
        text: "His wife kept her affection for him because of her faith in Allah and His messenger; she served people for wages, fed him and tended him for about eighteen years.",
        ayah: {
          text: "And make mention (O Muhammad) of Our bondman Job, when he cried unto his Lord (saying): Lo! the devil doth afflict me with distress and torment.",
          reference: "Surah Sad · verse 41 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The length of the trial and his patience - How long did the trial last?",
        text: "Scholars disagreed about the length of Ayyub's trial: it is related from Wahb ibn Munabbih that he remained in the trial for three years, no more and no less; it was said seven years and some months; and it was said eighteen years. These are transmitted reports with no certainty in them.",
      },
      {
        title: "Chapter 2: The length of the trial and his patience - If you would call upon your Lord",
        text: "It is related that he was told: If only you would call upon your Lord to relieve you? He said: I lived seventy years healthy; is it too much for Allah that I be patient for Him seventy years? He weighed the duration of wellbeing against the duration of patience.",
      },
      {
        title: "Chapter 2: The length of the trial and his patience - I do not know what you say",
        text: "Ibn Kathir mentions that his companions said to him: If there were good in you, Allah would not have afflicted you with this. Ayyub said: I do not know what you say, but I do know that Allah tests His servant to make his reward great.",
      },
      {
        title: "Chapter 2: The length of the trial and his patience - Patience without panic",
        text: "Despite the length of the trial, he did not panic, nor was he displeased, nor did he call against Allah's decree. His speech with his Lord was: My Lord, adversity has afflicted me, and You are the Most Merciful of all who show mercy.",
        ayah: {
          text: "And Job, when he cried unto his Lord, (saying): Lo! adversity afflicteth me, and Thou art Most Merciful of all who show mercy.",
          reference: "Surah Al-Anbiya · verse 83 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The relief and the recovery - The answer",
        text: "Then We heard his prayer and removed the adversity he suffered, and gave him his household and the like of them along with them, a mercy from Us and a remembrance for the worshippers. Allah compensated him with a family like his family, together with them.",
        ayah: {
          text: "Then We heard his prayer and removed that adversity from which he suffered, and We gave him his household (that he had lost) and the like thereof along with them, a mercy from Our store, and a remembrance for the worshippers;",
          reference: "Surah Al-Anbiya · verse 84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The relief and the recovery - Strike the ground with your foot",
        text: "Allah said to him: Strike the ground with your foot; this is a cool bath and a refreshing drink. He commanded him to strike the ground with his foot, and a cold spring gushed forth; he bathed from it and drank, and was healed by Allah's permission.",
        ayah: {
          text: "(And it was said unto him): Strike the ground with thy foot. This (spring) is a cool bath and a refreshing drink.",
          reference: "Surah Sad · verse 42 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The relief and the recovery - Family and wealth return",
        text: "And We bestowed on him his household and therewith the like thereof, a mercy from Us and a memorial for people of understanding. His family and wealth returned many times over, and his health came back complete.",
        ayah: {
          text: "And We bestowed on him (again) his household and therewith the like thereof, a mercy from Us, and a memorial for men of understanding.",
          reference: "Surah Sad · verse 43 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The relief and the recovery - Fulfilling the oath",
        text: "He had sworn to strike his wife over a matter, so Allah commanded him to take a branch in his hand and strike with it, and not break his oath. We found him steadfast; how excellent a servant! He was ever turning in repentance.",
        ayah: {
          text: "And (it was said unto him): Take in thine hand a branch and smite therewith, and break not thine oath. Lo! We found him steadfast, how excellent a slave! Lo! he was ever turning in repentance (to his Lord).",
          reference: "Surah Sad · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The relief and the recovery - A remembrance for worshippers",
        text: "His story became a lasting lesson for every afflicted person, and a reminder for worshippers that patience is the key to relief, and that Allah's compensation is better and more lasting.",
      },
      {
        title: "Chapter 4: The praise and the reward - We found him steadfast",
        text: "Allah bore witness to Ayyub's patience in His Book, saying: We found him steadfast; He praised him and confirmed for him the testimony of patience.",
        ayah: {
          text: "And (it was said unto him): Take in thine hand a branch and smite therewith, and break not thine oath. Lo! We found him steadfast, how excellent a slave! Lo! he was ever turning in repentance (to his Lord).",
          reference: "Surah Sad · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The praise and the reward - An excellent servant, ever returning",
        text: "How excellent a servant! He was ever turning in repentance - returning to Allah constantly, much in remembrance, repentance and turning back, in prosperity and adversity.",
        ayah: {
          text: "And (it was said unto him): Take in thine hand a branch and smite therewith, and break not thine oath. Lo! We found him steadfast, how excellent a slave! Lo! he was ever turning in repentance (to his Lord).",
          reference: "Surah Sad · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The praise and the reward - Among the good-doers",
        text: "Allah counted him among those of His servants whom He guided: and of his seed, Dawud and Sulayman and Ayyub and Yusuf and Musa and Harun; thus do We reward the good.",
        ayah: {
          text: "And We bestowed upon him Isaac and Jacob; each of them We guided; and Noah did We guide aforetime; and of his seed (We guided) David and Solomon and Job and Joseph and Moses and Aaron. Thus do We reward the good.",
          reference: "Surah Al-An'am · verse 84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The praise and the reward - Who can have enough of Your mercy?",
        text: "When Allah restored Ayyub to health, He rained upon him locusts of gold, and he began gathering them with his hand into his garment. He was asked: O Ayyub, have you not had enough? He said: O Lord, who can have enough of Your mercy? Narrated in the two Sahihs.",
      },
    ],
    lessons: [
      {
        text: "Complaining with courtesy: My Lord, adversity has afflicted me, and You are the Most Merciful of all who show mercy; he complained without objection and without accusation.",
        application: "Complain to your Lord about what is in you with the prophets' courtesy: no panic and no objection, and say: You are the Most Merciful of all who show mercy.",
      },
      {
        text: "Trial is elevation, not punishment: I know that Allah tests His servant to make his reward great; he read the trial with a believer's eyes.",
        application: "If you are afflicted, do not assume it is always a punishment; it may be an elevation that purifies you and magnifies your reward.",
      },
      {
        text: "Contentment with Allah's decree: I lived seventy years healthy, so is it too much for Allah that I be patient for Him seventy years? Ayyub weighed the duration of wellbeing against the duration of patience.",
        application: "Remember Allah's blessings on you in times of affliction; the wellbeing that passed is greater than the hardship that remains.",
      },
      {
        text: "Loyalty in hardship: his wife kept her affection for him because of her faith in Allah; she served him and was patient with him for long years.",
        application: "Be loyal to your family in their hardship before their ease; true affection shows in difficult times.",
      },
      {
        text: "Remembrance is the afflicted one's companion: nothing of him remained sound except his heart and tongue with which he remembered Allah; remembrance was his support in his trial.",
        application: "Increase your remembrance of Allah in distress; it is the heart's companion and its relief.",
      },
      {
        text: "Compensation comes from Allah: We removed the adversity and gave him his household and the like of them along with them, a mercy from Us; the compensation was many times the loss.",
        application: "If you lose something and are patient, wait for Allah's compensation; He never breaks His promise.",
      },
      {
        text: "Relief after patience is a law: a mercy from Us and a memorial for people of understanding; Ayyub's relief was made a lesson for every person of understanding.",
        application: "Read Ayyub's story at every affliction, and learn that relief is a written decree that comes after patience.",
      },
      {
        text: "Gentleness in fulfilling oaths: strike with it and do not break your oath; He opened a kind way out of his oath for him.",
        application: "If you swear an oath about something then see that something else is better, look for its lawful way out, and do not let the oath lock good away.",
      },
      {
        text: "Allah's testimony to patience: We found him steadfast; how excellent a servant! He was ever turning in repentance; Allah praised His servant with the finest praise.",
        application: "Work so that Allah bears witness to you with good; His praise is the greatest medal.",
      },
      {
        text: "Turning back in every state: he was ever turning in repentance - returning to Allah in prosperity and adversity; wellbeing did not distract him from his Lord.",
        application: "Return to Allah in your ease just as you return to Him in your hardship.",
      },
      {
        text: "Gratitude knows no satiety: O Lord, who can have enough of Your mercy? When he recovered from the trial, he could not have enough of his Lord's mercy.",
        application: "Never have enough of thanking Allah's blessings however great they are; increase in praise for them every day.",
      },
    ],
  },
  "harun": {
    title: "Harun (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The prophet minister - Musa's brother",
        text: "Harun (Aaron), peace be upon him, is Musa's brother, older than him in age and more eloquent in tongue; so Musa asked his Lord to make him a partner in his affair, as a minister and a helper.",
        ayah: {
          text: "Appoint for me a henchman from my folk, Aaron, my brother.",
          reference: "Surah Ta-Ha · verses 29-30 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The prophet minister - The prayer for partnership",
        text: "Musa said: Appoint for me a minister from my folk - Harun, my brother - confirm my strength with him, and let him share my task, that we may glorify You much and remember You much; indeed, You are ever Seer of us.",
        ayah: {
          text: "Appoint for me a henchman from my folk, Aaron, my brother. Confirm my strength with him And let him share my task, That we may glorify Thee much And much remember Thee.",
          reference: "Surah Ta-Ha · verses 29-34 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The prophet minister - The prayer answered",
        text: "Allah answered and said: You are granted your request, O Musa; and We bestowed upon him of Our mercy his brother Harun, a prophet - joining brotherhood, prophethood and ministry.",
        ayah: {
          text: "And We bestowed upon him of Our mercy his brother Aaron, a prophet (likewise).",
          reference: "Surah Maryam · verse 53 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The prophet minister - Steadfast on the day of the calf",
        text: "When Musa left for the appointed tryst and the Children of Israel worshipped the calf, Harun stood alone saying: O my people, you are only being seduced by it; your Lord is the Most Merciful, so follow me and obey my order. They defied him and nearly killed him.",
        ayah: {
          text: "And Aaron indeed had told them beforehand: O my people! Ye are but being seduced therewith, for lo! your Lord is the Beneficent, so follow me and obey my order.",
          reference: "Surah Ta-Ha · verse 90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The prophet minister - His innocence",
        text: "When Musa returned and seized his brother's head, Harun said: O son of my mother, do not clutch my beard nor my head; I feared you would say: you caused division among the Children of Israel and did not wait for my word. So he made his excuse and his innocence clear.",
        ayah: {
          text: "He said: O son of my mother! Clutch not my beard nor my head! I feared lest thou shouldst say: Thou hast caused division among the Children of Israel, and hast not waited for my word.",
          reference: "Surah Ta-Ha · verse 94 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The eloquent supporter - More eloquent than me",
        text: "Musa said to his Lord: my brother Harun is more eloquent than me in speech, so send him with me as a helper to confirm me; I fear they will call me a liar - that is, a supporter and strengthener of my affair who speaks for me.",
        ayah: {
          text: "My brother Aaron is more eloquent than me in speech. Therefor send him with me as a helper to confirm me. Lo! I fear that they will give the lie to me.",
          reference: "Surah Al-Qasas · verse 34 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The eloquent supporter - The knot on the tongue",
        text: "The commentators mention that there was a lisp in Musa's tongue from a burning coal placed on his tongue when he was small; so he asked his Lord: and untie the knot from my tongue, that they may understand my speech - and he asked for the minister from his folk.",
      },
      {
        title: "Chapter 2: The eloquent supporter - We will strengthen your arm with your brother",
        text: "Allah answered his prayer and said: We will strengthen your arm with your brother, and give you both authority, so they cannot reach you; by Our signs, you two and those who follow you will be the winners.",
        ayah: {
          text: "He said: We will strengthen thine arm with thy brother, and We will give unto you both power so that they cannot reach you for Our portents. Ye twain, and those who follow you, will be the winners.",
          reference: "Surah Al-Qasas · verse 35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The eloquent supporter - The greatest favor",
        text: "Some of the early generations said: no one did a greater favor to his brother than Musa did to Harun, peace be upon them both, for he interceded for him until Allah made him a prophet and a messenger with him to Pharaoh and his chiefs.",
      },
      {
        title: "Chapter 2: The eloquent supporter - A minister",
        text: "The Almighty said: We verily gave Musa the Scripture and placed with him his brother Harun as a minister - that is, a prophet who assists, supports and aids him; Pharaoh and his soldiers denied them both.",
        ayah: {
          text: "We verily gave Moses the Scripture and placed with him his brother Aaron as henchman.",
          reference: "Surah Al-Furqan · verse 35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - Angry and grieved",
        text: "When Musa returned to his people angry and grieved - and grief here is the most intense anger - he said: evil is what you did in my place after I left; would you hasten your Lord's command? And he cast down the tablets and seized his brother's head, dragging him toward him.",
        ayah: {
          text: "And when Moses returned unto his people, angry and grieved, he said: Evil is that (course) which ye took after I had left you. Would ye hasten on the judgment of your Lord? And he cast down the tablets, and he seized his brother by the head, dragging him toward him. He said: Son of my mother! Lo! the folk did judge me weak and almost killed me. Oh, make not mine enemies to triumph over me and place me not among the evil-doers.",
          reference: "Surah Al-A'raf · verse 150 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - Disagreement about casting the tablets",
        text: "The apparent context is that he cast the tablets out of anger at his people - this is the view of the majority of scholars, early and late. A strange view is related from Qatadah which the scholars rejected, saying it deserves rejection, as though he took it from some of the People of the Book.",
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - They judged me weak",
        text: "Harun said in excuse: O son of my mother, the people judged me weak and nearly killed me; so do not make the enemies gloat over me, and do not place me with the wrongdoing folk. He said 'son of my mother' so it would be gentler and more effective with him - and he was his full brother by father and mother.",
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - We will remain devoted to it",
        text: "The people had said to Harun when he forbade them: we will by no means cease to be devoted to it until Musa returns to us. They defied him, fought him and nearly killed him.",
        ayah: {
          text: "They said: We shall by no means cease to be its votaries till Moses return unto us.",
          reference: "Surah Ta-Ha · verse 91 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - What held you back?",
        text: "Musa asked him: O Harun, what held you back when you saw them go astray from following me? Did you disobey my order? He had instructed him when he went to the tryst: take my place among my people, act rightly, and do not follow the way of the corrupters.",
        ayah: {
          text: "He (Moses) said: O Aaron! What held thee back when thou didst see them gone astray, That thou followedst me not? Hast thou then disobeyed my order?",
          reference: "Surah Ta-Ha · verses 92-93 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The tryst and the trial of the calf - My Lord, forgive me and my brother",
        text: "When Musa was certain of his brother's innocence, he said: my Lord, forgive me and my brother, admit us into Your mercy, for You are the Most Merciful of all who show mercy. The Prophet (peace and blessings be upon him) said: may Allah have mercy on Musa; one who sees is not like one who is told.",
        ayah: {
          text: "He said: My Lord! Have mercy on me and on my brother; bring us into Thy mercy, Thou the Most Merciful of all who show mercy.",
          reference: "Surah Al-A'raf · verse 151 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: O sister of Harun - Likened to the righteous",
        text: "Allah relates, on the tongues of Maryam's people when she brought them the infant: O sister of Harun - that is, O one who resembles Harun in worship - your father was not a wicked man, nor was your mother unchaste. They reproached her with the house of righteousness she came from.",
        ayah: {
          text: "O sister of Aaron! Thy father was not a wicked man nor was thy mother a harlot.",
          reference: "Surah Maryam · verse 28 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: O sister of Harun - Disagreement about who is meant",
        text: "It was said: the one meant is Harun, Musa's brother, and she was of his offspring; and it was said: a righteous man among them named Harun, to whom she was compared in worship. Muhammad ibn Ka'b al-Qurazi said she was truly the sister of Harun, Musa's brother; Ibn Kathir rejected this view and said it is pure error.",
      },
      {
        title: "Chapter 4: O sister of Harun - The answer from the Sunnah",
        text: "The answer came from the Sunnah: the Prophet (peace and blessings be upon him) sent al-Mughirah ibn Shu'bah to Najran, and they asked him about her. He said: he told them that people used to name themselves after the prophets and righteous who came before them. Narrated by Muslim, al-Tirmidhi and al-Nasa'i; al-Tirmidhi said it is hasan sahih.",
      },
      {
        title: "Chapter 4: O sister of Harun - The beloved Harun",
        text: "Qatadah said: Harun was a righteous man beloved among his clan - not Harun, Musa's brother, but another Harun - and he mentioned that forty thousand people followed his funeral the day he died, all of them named Harun.",
      },
      {
        title: "Chapter 4: O sister of Harun - Among the good-doers",
        text: "Allah counted Harun among those guided of the offspring of Nuh and Ibrahim, saying: and Musa and Harun - thus do We reward the good-doers; so his reward is the reward of the good-doers.",
        ayah: {
          text: "And We bestowed upon him Isaac and Jacob; each of them We guided; and Noah did We guide aforetime; and of his seed (We guided) David and Solomon and Job and Joseph and Moses and Aaron. Thus do We reward the good.",
          reference: "Surah Al-An'am · verse 84 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: O sister of Harun - The conclusion",
        text: "Thus Harun, peace be upon him, was a minister to his brother and a prophet among the prophets; he was patient through his people's trial, Allah cleared him of what they accused him of, and his name was immortalized in Allah's Book among the virtuous and righteous.",
      },
    ],
    lessons: [
      {
        text: "Asking for a righteous helper: and let him share my task - he asked for partnership in good, not solitary action.",
        application: "Seek for every good deed a companion to help you; hand in hand is stronger for obedience.",
      },
      {
        text: "Steadfastness alone: Harun stood saying, O my people, you are only being seduced by it, and your Lord is the Most Merciful; he did not fear the fewness of believers with him.",
        application: "Stand with the truth even if you are alone; your station with Allah is not measured by the number of supporters.",
      },
      {
        text: "Correcting error without agitation: do not clutch my beard nor my head - he calmed his brother before making his excuse clear.",
        application: "If your brother is angry with you, begin by calming him, then explain the truth; anger does not hear an excuse.",
      },
      {
        text: "Seeking help from strong family: send him with me as a helper to confirm me - Musa asked for his brother as a helper, not a stranger's aid.",
        application: "In your great work, seek help from your righteous family and relatives; a righteous brother is a support that does not betray.",
      },
      {
        text: "The favor of supplication: the greatest favor to his brother - Musa interceded for his brother until he became a prophet and messenger with him.",
        application: "Pray for your brothers and family for every good; your supplication for them is a favor greater than money spent on them.",
      },
      {
        text: "Victory belongs to the people of the signs: you two and those who follow you will be the winners - the outcome is for the messengers and their followers, not for tyrants.",
        application: "If you are with the truth and its people, never fear the multitude of falsehood; victory belongs to those who follow the messengers.",
      },
      {
        text: "Anger for Allah, not for whim: he returned to his people angry and grieved - Musa's anger was for Allah's religion, not for himself.",
        application: "When you get angry, examine: am I angry for Allah or for myself? Anger for the truth is praiseworthy; anger from whim is blameworthy.",
      },
      {
        text: "Excusing oneself truthfully: the people judged me weak and nearly killed me - he explained his state without arrogance or stubbornness.",
        application: "When someone who loves you blames you, explain your excuse truthfully; affection does not prevent stating the facts.",
      },
      {
        text: "Reckoning after clarification: my Lord, forgive me and my brother - once his brother's innocence was clear, he asked forgiveness for him.",
        application: "Do not judge anyone before hearing them; once their truthfulness is clear, treat them well as Musa treated his brother.",
      },
      {
        text: "A role model honors the lineage: O sister of Harun - she was attributed to the righteous man because of her righteousness; this is a medal for the people of worship.",
        application: "Make your conduct an honor for whoever is attributed to you; people attach a righteous person's kin to his origin.",
      },
      {
        text: "Naming after the righteous is an old practice: they used to name themselves after the prophets and righteous before them, as the truthful and trusted one told us.",
        application: "Name your children after the prophets and the righteous; a good name is good news and a prayer.",
      },
      {
        text: "The reward matches the deed: thus do We reward the good-doers - excellence is the way to be counted among them by Allah.",
        application: "Excel in your prayer, your speech and your work, so that you are written with Allah among the ranks of the good-doers.",
      },
    ],
  },
  "zakariya": {
    title: "Zakariya (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The guardianship of Maryam - The guardianship of Maryam",
        text: "Zakariya, peace be upon him, was among the prophets of the Children of Israel. He took charge of Maryam bint Imran after her father; whenever he entered her sanctuary he found provision with her. He said: O Maryam, whence comes this to you? She said: it is from Allah; Allah provides for whom He wills without account.",
        ayah: {
          text: "And her Lord accepted her with full acceptance and vouchsafed to her a goodly growth; and made Zachariah her guardian. Whenever Zachariah went into the sanctuary where she was, he found that she had food. He said: O Mary! Whence cometh unto thee this (food)? She answered: It is from Allah. Allah giveth without stint to whom He will.",
          reference: "Surah Al-Imran · verse 37 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The guardianship of Maryam - Competing for her guardianship",
        text: "Allah mentioned that the people cast their pens to know which of them would take charge of Maryam, and they quarreled over it, until the matter ended with Zakariya's guardianship of her.",
        ayah: {
          text: "This is of the tidings of things hidden. We reveal it unto thee (Muhammad). Thou wast not present with them when they threw their pens (to know) which of them should be the guardian of Mary, nor wast thou present with them when they quarrelled (thereupon).",
          reference: "Surah Al-Imran · verse 44 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hidden prayer - A prayer in the sanctuary",
        text: "In that very sanctuary, when he saw provision with Maryam from beyond all means, his heart moved to supplication: there and then Zakariya called upon his Lord, saying: my Lord, grant me from Yourself a goodly offspring; indeed, You are the Hearer of supplication.",
        ayah: {
          text: "Then Zachariah prayed unto his Lord and said: My Lord! Bestow upon me of Thy bounty goodly offspring. Lo! Thou art the Hearer of Prayer.",
          reference: "Surah Al-Imran · verse 38 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hidden prayer - The hidden prayer",
        text: "When he saw Allah's favor upon Maryam, his heart softened and he asked his Lord for offspring. The Almighty said: a mention of your Lord's mercy to His servant Zakariya, when he cried unto his Lord with a cry in secret.",
        ayah: {
          text: "A mention of the mercy of thy Lord unto His servant Zachariah. When he cried unto his Lord a cry in secret,",
          reference: "Surah Maryam · verses 2-3 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hidden prayer - A weak man's whisper to his Lord",
        text: "He said: my Lord, my bones have grown feeble and my head glistens with grey hair, and I have never been wretched in my prayer to You, my Lord. I fear my kinsfolk after me, and my wife is barren; so grant me from Yourself a successor.",
        ayah: {
          text: "Saying: My Lord! Lo! the bones of me wax feeble and my head is shining with grey hair, and I have never been unblest in prayer to Thee, my Lord. Lo! I fear my kinsfolk after me, since my wife is barren. Oh, give me from Thy presence a successor",
          reference: "Surah Maryam · verses 4-5 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The hidden prayer - Do not leave me alone",
        text: "The Almighty said in another place: and Zakariya, when he cried to his Lord: my Lord, do not leave me alone, though You are the best of inheritors. He joined in his supplication the request for a child with praise of Allah as the best of inheritors.",
        ayah: {
          text: "And Zachariah, when he cried unto his Lord: My Lord! Leave me not childless, though Thou art the Best of inheritors.",
          reference: "Surah Al-Anbiya · verse 89 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The glad tidings and the sign - The glad tidings in the sanctuary",
        text: "The angels called to him as he stood praying in the sanctuary: Allah gives you glad tidings of Yahya, confirming a word from Allah, lordly, chaste, and a prophet of the righteous.",
        ayah: {
          text: "And the angels called to him as he stood praying in the sanctuary: Allah giveth thee glad tidings of (a son whose name is) John, (who cometh) to confirm a word from Allah lordly, chaste, a prophet of the righteous.",
          reference: "Surah Al-Imran · verse 39 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The glad tidings and the sign - Wonder at the tidings",
        text: "When Zakariya heard the glad tidings, he wondered that a child could come from him at such an age. He said: my Lord, how can I have a son when my wife is barren and I have reached infirm old age? Ibn Kathir mentions that the angel answered him: your Lord says, it is easy for Me - that is, simple and easy for Allah.",
        ayah: {
          text: "He said: My Lord! How can I have a son when my wife is barren and I have reached infirm old age?",
          reference: "Surah Maryam · verse 8 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The glad tidings and the sign - I created you before, when you were nothing",
        text: "Then the angel reminded him of something more wondrous than what he asked about: and I created you before, when you were nothing. The One who brought you into being from nothingness is able to grant you a child despite your old age and your wife's barrenness.",
        ayah: {
          text: "He said: So (it will be). Thy Lord saith: It is easy for Me, even as I created thee before, when thou wast naught.",
          reference: "Surah Maryam · verse 9 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: The glad tidings and the sign - The sign of silence",
        text: "He said: my Lord, appoint for me a sign - a mark by which my soul finds rest and my heart is at peace. He said: your sign is that you shall not speak to people for three days except by gestures - that is, you withhold your tongue from speech while you are sound and healthy, with no illness or defect.",
        ayah: {
          text: "He said: My Lord! Appoint a token for me. (The angel) said: The token unto thee (shall be) that thou shalt not speak unto mankind three days except by signs. Remember thy Lord much, and praise (Him) in the early hours of night and morning.",
          reference: "Surah Al-Imran · verse 41 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Gratitude and the answer - Coming out to his people",
        text: "He came out to his people from the sanctuary where he had been given the tidings of the child, and signaled to them - a quiet gesture - to glorify their Lord morning and evening, in keeping with what he was commanded during those three days: abundant remembrance of and gratitude to Allah.",
        ayah: {
          text: "Then he came forth unto his people from the sanctuary, and signified to them: Glorify your Lord at break of day and fall of night.",
          reference: "Surah Maryam · verse 11 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Gratitude and the answer - A household racing in good deeds",
        text: "Then We heard his prayer and bestowed upon him Yahya, and adjusted his wife for him. Ibn Abbas and Mujahid said: she had been barren and could not give birth, then she gave birth. Indeed, they used to race one another in good deeds, calling upon Us in longing and in fear, and they were humble before Us.",
        ayah: {
          text: "Then We heard his prayer, and bestowed upon him John, and adjusted his wife (to bear a child) for him. Lo! they used to vie one with the other in good deeds, and they cried unto Us in longing and in fear, and were submissive unto Us.",
          reference: "Surah Al-Anbiya · verse 90 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Gratitude and the answer - A carpenter working with his hands",
        text: "Zakariya, peace be upon him, was a worshipping prophet who worked at his handcraft; the Prophet, peace and blessings be upon him, said: Zakariya was a carpenter. Narrated by Muslim (Sahih Muslim 2379).",
      },
    ],
    lessons: [
      {
        text: "Prayer does not grow old: and I have never been wretched in my prayer to You, my Lord - he called upon his Lord in his old age, certain of an answer.",
        application: "Never despair of supplication however old you grow or long you wait; Allah never disappoints one who calls upon Him.",
      },
      {
        text: "The hidden prayer is the sincerest: when he cried unto his Lord with a cry in secret - the whisper between him and his Lord was the door to glad tidings.",
        application: "Keep a hidden supplication for yourself in the depths of night; what is between you and Allah alone is answered fastest.",
      },
      {
        text: "The favor shown to the righteous awakens hope: Allah provides for whom He wills without account - when Zakariya saw Maryam's provision, he asked for its like.",
        application: "When you see Allah's blessing on a righteous person, do not envy him; instead ask Allah to grant you its like.",
      },
      {
        text: "Nothing is too great for Allah: your Lord says, it is easy for Me - producing a child from an old man and his barren wife is simple and easy for Allah; the One who brought Adam into being from nothingness can do what is less than that.",
        application: "When your wait for a need grows long, do not measure it by your weak means; ask your Lord and think well of Him.",
      },
      {
        text: "The heart seeks reassurance: he said, my Lord, appoint for me a sign - a mark by which my soul finds rest and my heart is at peace; asking for the sign so the heart grows more tranquil is the way of His prophets.",
        application: "When long-awaited news comes to you, thank Allah, and take from His worship that which settles your heart.",
      },
      {
        text: "Gratitude is timely worship: he signaled to them to glorify their Lord morning and evening - Zakariya made gratitude for the blessing into glorification morning and evening, and his household used to race in good deeds and call upon Allah in longing and fear.",
        application: "Give every blessing you receive a daily remembrance by which you give thanks; begin your day and your evening with glorification.",
      },
      {
        text: "The honor of working with one's hands: Zakariya was a carpenter; prophethood did not keep him from his handcraft.",
        application: "Never be ashamed of an honorable job you earn by your own hands; the prophets worked and earned.",
      },
    ],
  },
  "yahya": {
    title: "Yahya (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: The glad tidings and the name - The angels' glad tidings",
        text: "The angels gave Zakariya glad tidings of Yahya while he stood praying in the sanctuary: Allah gives you glad tidings of Yahya, confirming a word from Allah, lordly, chaste, and a prophet of the righteous. So the tidings gathered that he would be a lord, chaste, and a prophet among the righteous.",
        ayah: {
          text: "And the angels called to him as he stood praying in the sanctuary: Allah giveth thee glad tidings of (a son whose name is) John, (who cometh) to confirm a word from Allah lordly, chaste, a prophet of the righteous.",
          reference: "Surah Al-Imran · verse 39 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: The glad tidings and the name - A name no one had before",
        text: "O Zakariya, We give you glad tidings of a boy whose name is Yahya; We have given that name to no one before. Qatadah, Ibn Jurayj and Ibn Zayd said: no one before him was named by this name; Mujahid said: We made no equal for him.",
        ayah: {
          text: "(It was said unto him): O Zachariah! Lo! We bring thee tidings of a son whose name is John; we have given the same name to none before (him).",
          reference: "Surah Maryam · verse 7 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The Scripture and wisdom as a child - Take the Scripture with strength",
        text: "When the promised boy came into being, Allah taught him the Scripture - the Torah that the Children of Israel used to study among themselves - saying to him: O Yahya, take the Scripture with strength, that is, with earnestness, diligence and effort; and We gave him wisdom as a child - understanding, knowledge and resolve while he was small and young.",
        ayah: {
          text: "(And it was said unto his son): O John! Hold fast the Scripture. And we gave him wisdom when a child,",
          reference: "Surah Maryam · verse 12 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The Scripture and wisdom as a child - Among the righteous",
        text: "Allah mentioned Yahya in Surah Al-An'am among the righteous prophets: and Zakariya and Yahya and Isa and Ilyas - each one was of the righteous.",
        ayah: {
          text: "And Zachariah and John and Jesus and Elias. Each one (of them) was of the righteous.",
          reference: "Surah Al-An'am · verse 85 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: His qualities: compassion, purity, and kindness - Compassion from Us, and purity",
        text: "Allah bestowed on Yahya compassion from Himself - Ibn Abbas said: mercy from Us; Ikrimah said: love upon him - and purity, meaning cleanliness from sins; and he was devout, fearing Allah and acting in obedience to Him.",
        ayah: {
          text: "And compassion from Our presence, and purity; and he was devout,",
          reference: "Surah Maryam · verse 13 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: His qualities: compassion, purity, and kindness - Dutiful toward his parents",
        text: "When Allah mentioned his obedience to his Lord, He followed it with mention of his obedience to his parents and his kindness to them: dutiful toward his parents, and never arrogant or rebellious - he kept far from disrespect in word, deed, command and prohibition.",
        ayah: {
          text: "And dutiful toward his parents. And he was not arrogant, rebellious.",
          reference: "Surah Maryam · verse 14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Peace be upon him - Peace in the three moments",
        text: "The reward for these beautiful qualities: peace on him the day he was born, the day he dies, and the day he is raised alive. Sufyan ibn Uyaynah said: creation is most forlorn in three moments - the day one is born, the day one dies, and the day one is raised; Allah singled Yahya out for peace in them.",
        ayah: {
          text: "Peace on him the day he was born, and the day he dieth and the day he shall be raised alive!",
          reference: "Surah Maryam · verse 15 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: Peace be upon him - The meeting on the Night Journey",
        text: "In the authentic hadith of the Night Journey, when the Prophet, peace and blessings be upon him, reached the second heaven, he met Isa and Yahya, and they said to him: welcome, O brother and prophet. Narrated by al-Bukhari (Sahih al-Bukhari 3207).",
      },
    ],
    lessons: [
      {
        text: "Knowledge is taken with earnestness: O Yahya, take the Scripture with strength - with earnestness, diligence and effort; understanding, knowledge and resolve are a gift Allah gives to whoever turns to His Book, even one young in age.",
        application: "Never belittle your young age or little experience; take what you learn with earnestness and diligence every day.",
      },
      {
        text: "Kindness to parents is the companion of obedience to Allah: dutiful toward his parents, and never arrogant or rebellious - Allah joined for Yahya obedience to his Lord with obedience to his parents, and he kept far from disrespect in word and deed.",
        application: "Review your bond with your parents today: a kind word or a small service, and avoid what displeases them.",
      },
      {
        text: "Safety comes from Allah: peace on him the day he was born, the day he dies, and the day he is raised alive - Allah grants safety to His friends in the most forlorn moments, so one is born safe, dies safe and is raised safe.",
        application: "Live in obedience to Allah and you will be among the people of safety on the day you meet Him; do not fear a tomorrow that belongs to Allah.",
      },
      {
        text: "The prophets are brothers: they said to him, welcome, O brother and prophet - the Prophet, peace and blessings be upon him, met Yahya and Isa with the meeting of brotherhood.",
        application: "Treat the people of goodness with brotherhood and a warm welcome; a kind word when meeting is among the prophets' manners.",
      },
    ],
  },
  "isa": {
    title: "Isa (peace be upon him)",
    reference: "The Quran and Stories of the Prophets · Ibn Kathir · English text translated by Rafeeq Suly",
    pages: [
      {
        title: "Chapter 1: Maryam bint Imran - The vow of Imran's wife",
        text: "Imran's wife said: my Lord, I have vowed to You what is in my womb, dedicated to Your service; accept it from me. When she delivered her, she said: my Lord, I have delivered a female, and I have named her Maryam, and I seek refuge with You for her and her offspring from Satan the accursed.",
        ayah: {
          text: "(Remember) when the wife of 'Imran said: My Lord! I have vowed unto Thee that which is in my belly as a consecrated (offering). Accept it from me. Lo! Thou, only Thou, art the Hearer, the Knower! And when she was delivered she said: My Lord! Lo! I am delivered of a female - Allah knew best of what she was delivered - the male is not as the female; and lo! I have named her Mary, and lo! I crave Thy protection for her and for her offspring from Satan the outcast.",
          reference: "Surah Al-Imran · verses 35-36 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Maryam bint Imran - Maryam's election",
        text: "Allah chose Maryam bint Imran, purified her, and chose her above the women of the worlds. She grew up in the sanctuary as a worshipper, and Zakariya, peace be upon him, took charge of her.",
        ayah: {
          text: "And when the angels said: O Mary! Lo! Allah hath chosen thee and made thee pure, and hath preferred thee above (all) the women of creation.",
          reference: "Surah Al-Imran · verse 42 · Pickthall translation",
        },
      },
      {
        title: "Chapter 1: Maryam bint Imran - Be devoutly obedient to your Lord",
        text: "The angels said to Maryam: O Maryam, be devoutly obedient to your Lord, prostrate yourself, and bow with those who bow. She was a worshipper, devoutly obedient, before the great glad tidings came to her.",
        ayah: {
          text: "O Mary! Be obedient to thy Lord, prostrate thyself and bow with those who bow (in worship).",
          reference: "Surah Al-Imran · verse 43 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The glad tidings and the birth - The glad tidings of the Trustworthy Spirit",
        text: "When she withdrew from her people to an eastern place, Allah sent her Jibril, peace be upon him, who appeared to her as a well-formed man. She said: I seek refuge in the Most Merciful from you, if you are God-fearing. He said: I am only the messenger of your Lord, to bestow on you a pure boy.",
        ayah: {
          text: "And had chosen seclusion from them. Then We sent unto her Our Spirit and it assumed for her the likeness of a perfect man. She said: Lo! I seek refuge in the Beneficent One from thee, if thou art Allah-fearing. He said: I am only a messenger of thy Lord, that I may bestow on thee a faultless son.",
          reference: "Surah Maryam · verses 17-19 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The glad tidings and the birth - His name is the Messiah",
        text: "The angels also gave her glad tidings: Allah gives you glad tidings of a word from Him whose name is the Messiah, Isa son of Maryam, eminent in this world and the Hereafter, and one of those brought near; he will speak to people in the cradle and in maturity, and is one of the righteous. She said: my Lord, how can I have a child when no man has touched me? He said: so it is; Allah creates what He wills; when He decrees a matter, He only says to it: Be - and it is.",
        ayah: {
          text: "(And remember) when the angels said: O Mary! Lo! Allah giveth thee glad tidings of a word from him, whose name is the Messiah, Jesus, son of Mary, illustrious in the world and the Hereafter, and one of those brought near (unto Allah). He will speak unto mankind in his cradle and in his manhood, and he is of the righteous. She said: My Lord! How can I have a child when no mortal hath touched me? He said: So (it will be). Allah createth what He will. If He decreeth a thing, He saith unto it only: Be! and it is.",
          reference: "Surah Al-Imran · verses 45-47 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The glad tidings and the birth - The word of Allah",
        text: "She said: how can I have a boy when no man has touched me and I have not been unchaste? He said: so it is; your Lord says, it is easy for Me - and so that We make him a sign for people and a mercy from Us; and it was a matter decreed. He is the word of Allah and a spirit from Him, the servant of Allah and His messenger.",
        ayah: {
          text: "She said: How can I have a son when no mortal hath touched me, neither have I been unchaste? He said: So (it will be). Thy Lord saith: It is easy for Me. And (it will be) that We may make of him a revelation for mankind and a mercy from Us, and it is a thing ordained.",
          reference: "Surah Maryam · verses 20-21 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The glad tidings and the birth - The labor pains",
        text: "She conceived him and withdrew with him to a distant place. The labor pains brought her to the trunk of a palm tree; she said: would that I had died before this and been a thing forgotten, utterly forgotten.",
        ayah: {
          text: "And she conceived him, and she withdrew with him to a far place. And the pangs of childbirth drove her unto the trunk of the palm-tree. She said: Oh, would that I had died ere this and had become a thing of naught, forgotten!",
          reference: "Surah Maryam · verses 22-23 · Pickthall translation",
        },
      },
      {
        title: "Chapter 2: The glad tidings and the birth - The fresh ripe dates",
        text: "One from beneath her called to her: do not grieve; your Lord has placed beneath you a streamlet. And shake the trunk of the palm tree toward you; it will drop fresh ripe dates upon you. So eat, and drink, and be comforted.",
        ayah: {
          text: "Then (one) cried unto her from below her, saying: Grieve not! Thy Lord hath placed a rivulet beneath thee, And shake the trunk of the palm-tree toward thee, thou wilt cause ripe dates to fall upon thee. So eat and drink and be consoled. And if thou meetest any mortal, say: Lo! I have vowed a fast unto the Beneficent, and may not speak this day to any mortal.",
          reference: "Surah Maryam · verses 24-26 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - The return to her people",
        text: "She brought him to her people, carrying him. They said: O Maryam, you have brought a strange thing! O sister of Harun, your father was not a wicked man, nor was your mother unchaste. They accused her falsely, though she was the truthful one.",
        ayah: {
          text: "Then she brought him to her own folk, carrying him. They said: O Mary! Thou hast come with an amazing thing. O sister of Aaron! Thy father was not a wicked man nor was thy mother a harlot.",
          reference: "Surah Maryam · verses 27-28 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - Pointing to the infant",
        text: "She pointed to him. They said: how can we speak to one who is in the cradle, an infant? Maryam fell silent and referred the matter to Allah's great sign.",
        ayah: {
          text: "Then she pointed to him. They said: How can we talk to one who is in the cradle, a young boy?",
          reference: "Surah Maryam · verse 29 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - I am the servant of Allah",
        text: "The infant spoke: I am the servant of Allah; He has given me the Scripture and made me a prophet. He has made me blessed wherever I am, and has enjoined upon me prayer and zakah as long as I live.",
        ayah: {
          text: "He spake: Lo! I am the slave of Allah. He hath given me the Scripture and hath appointed me a Prophet, And hath made me blessed wheresoever I may be, and hath enjoined upon me prayer and almsgiving so long as I remain alive,",
          reference: "Surah Maryam · verses 30-31 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - Kindness and peace",
        text: "And dutiful to my mother; He has not made me arrogant or wretched. Peace is upon me the day I was born, the day I die, and the day I am raised alive. So he cleared his mother, exonerated himself, and affirmed his servitude to Allah.",
        ayah: {
          text: "And (hath made me) dutiful toward her who bore me, and hath not made me arrogant, unblest. Peace on me the day I was born, and the day I die, and the day I shall be raised alive!",
          reference: "Surah Maryam · verses 32-33 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - The word of truth",
        text: "The Almighty said: such is Isa, son of Maryam - the word of truth about which they dispute. It is not for Allah to take a son; glory be to Him! When He decrees a matter, He only says to it: Be - and it is.",
        ayah: {
          text: "Such was Jesus, son of Mary: (this is) a statement of the truth concerning which they doubt. It befitteth not (the Majesty of) Allah that He should take unto Himself a son. Glory be to Him! When He decreeth a thing, He saith unto it only: Be! and it is.",
          reference: "Surah Maryam · verses 34-35 · Pickthall translation",
        },
      },
      {
        title: "Chapter 3: Speaking in the cradle - Those who spoke in the cradle",
        text: "The Prophet, peace and blessings be upon him, reported that Isa was the first mentioned of those who spoke in the cradle, saying: only three spoke in the cradle: Isa, the child of Jurayj's companion, and an infant who was nursing when a handsome rider passed by. Narrated by al-Bukhari (Sahih al-Bukhari 3436).",
      },
      {
        title: "Chapter 4: The message and the signs - Teaching the Scripture",
        text: "Allah sent him to the Children of Israel as a messenger, teaching him the Scripture, wisdom, the Torah and the Gospel, and calling them to worship Allah alone, with no partner.",
        ayah: {
          text: "And He will teach him the Scripture and wisdom, and the Torah and the Gospel, And will make him a messenger unto the Children of Israel, (saying): Lo! I come unto you with a sign from your Lord. Lo! I fashion for you out of clay the likeness of a bird, and I breathe into it and it is a bird, by Allah's leave. I heal him who was born blind, and the leper, and I raise the dead, by Allah's leave. And I announce unto you what ye eat and what ye store up in your houses. Lo! herein verily is a portent for you, if ye are to be believers. And (I come) confirming that which was before me of the Torah, and to make lawful some of that which was forbidden unto you. I come unto you with a sign from your Lord, so keep your duty to Allah and obey me. Lo! Allah is my Lord and your Lord, so worship Him. That is a straight path.",
          reference: "Surah Al-Imran · verses 48-51 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The message and the signs - The dazzling signs",
        text: "Allah supported him with signs by His permission: you heal the blind and the leper, and raise the dead, by My permission; and you tell them what they eat and what they store in their houses. In that is a sign for you, if you are believers.",
        ayah: {
          text: "And will make him a messenger unto the Children of Israel, (saying): Lo! I come unto you with a sign from your Lord. Lo! I fashion for you out of clay the likeness of a bird, and I breathe into it and it is a bird, by Allah's leave. I heal him who was born blind, and the leper, and I raise the dead, by Allah's leave. And I announce unto you what ye eat and what ye store up in your houses. Lo! herein verily is a portent for you, if ye are to be believers.",
          reference: "Surah Al-Imran · verse 49 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The message and the signs - Allah's blessing upon him",
        text: "Allah reminded Isa of His blessing upon him and his mother: remember My favor upon you and upon your mother, when I supported you with the Holy Spirit, so that you spoke to people in the cradle and in maturity; and when I taught you the Scripture, wisdom, the Torah and the Gospel; and when you fashioned from clay the shape of a bird by My permission, and healed the blind and the leper by My permission; and when you brought forth the dead by My permission.",
        ayah: {
          text: "When Allah saith: O Jesus, son of Mary! Remember My favour unto thee and unto thy mother; how I strengthened thee with the holy Spirit, so that thou spakest unto mankind in the cradle as in maturity; and how I taught thee the Scripture and Wisdom and the Torah and the Gospel; and how thou didst shape of clay as it were the likeness of a bird by My permission, and didst blow upon it and it was a bird by My permission, and thou didst heal him who was born blind and the leper by My permission; and how thou didst raise the dead by My permission; and how I restrained the Children of Israel from (harming) thee when thou camest unto them with clear proofs, and those of them who disbelieved exclaimed: This is naught else than mere magic;",
          reference: "Surah Al-Ma'idah · verse 110 · Pickthall translation",
        },
      },
      {
        title: "Chapter 4: The message and the signs - The table",
        text: "The disciples asked him: can your Lord send down to us a table from the heaven? He said to them: fear Allah, if you are believers. They said: we want to eat from it and have our hearts reassured. So Isa called upon his Lord to send it down, and Allah said: I am sending it down to you; but whoever of you disbelieves afterward, I will punish him with a punishment with which I have not punished anyone in the worlds.",
        ayah: {
          text: "When the disciples said: O Jesus, son of Mary! Is thy Lord able to send down for us a table spread with food from heaven? He said: Observe your duty to Allah, if ye are true believers. (They said:) We wish to eat thereof, that we may satisfy our hearts and know that thou hast spoken truth to us, and that thereof we may be witnesses. Jesus, son of Mary, said: O Allah, Lord of us! Send down for us a table spread with food from heaven, that it may be a feast for us, for the first of us and for the last of us, and a sign from Thee. Give us sustenance, for Thou art the Best of Sustainers. Allah said: Lo! I send it down for you. And whoso disbelieveth of you afterward, him surely will I punish with a punishment wherewith I have not punished any of (My) creatures.",
          reference: "Surah Al-Ma'idah · verses 112-115 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The disciples, the plot, and the raising - The disciples",
        text: "The disciples believed with him and said: we believe in Allah; bear witness that we are those who submit. Our Lord, we believe in what You sent down and we follow the messenger, so write us down among those who bear witness.",
        ayah: {
          text: "But when Jesus became conscious of their disbelief, he cried: Who will be my helpers in the cause of Allah? The disciples said: We will be Allah's helpers. We believe in Allah, and bear thou witness that we have surrendered (unto Him). Our Lord! We believe in that which Thou hast revealed and we follow him whom Thou hast sent. Enrol us among those who witness (to the truth).",
          reference: "Surah Al-Imran · verses 52-53 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The disciples, the plot, and the raising - Allah's helpers",
        text: "Allah called the believers to be His helpers, as Isa said to the disciples: who are my helpers for Allah? The disciples said: we are Allah's helpers. So a party of the Children of Israel believed, and a party disbelieved; and We supported those who believed against their enemy, and they became the victors.",
        ayah: {
          text: "O ye who believe! Be Allah's helpers, even as Jesus son of Mary said unto the disciples: Who are my helpers for Allah? They said: We are Allah's helpers. And a party of the Children of Israel believed, while a party disbelieved. Then We strengthened those who believed against their foe, and they became the uppermost.",
          reference: "Surah As-Saff · verse 14 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The disciples, the plot, and the raising - Allah out-plots the plotters",
        text: "When the Children of Israel schemed against him: they plotted, and Allah plotted - and Allah is the best of plotters. Allah saved him from their evil and raised him to Himself.",
        ayah: {
          text: "And they (the disbelievers) schemed, and Allah schemed (against them): and Allah is the best of schemers.",
          reference: "Surah Al-Imran · verse 54 · Pickthall translation",
        },
      },
      {
        title: "Chapter 5: The disciples, the plot, and the raising - The raising",
        text: "When Allah said: O Isa, I am taking you, raising you to Myself, and purifying you from those who disbelieved; and I am making those who followed you above those who disbelieved until the Day of Resurrection. They did not kill him and did not crucify him, but it was made to appear so to them; rather, Allah raised him to Himself - and Allah is Mighty, Wise.",
        ayah: {
          text: "And because of their saying: We slew the Messiah, Jesus son of Mary, Allah's messenger - they slew him not nor crucified him, but it appeared so unto them; and lo! those who disagree concerning it are in doubt thereof; they have no knowledge thereof save pursuit of a conjecture; they slew him not for certain. But Allah took him up unto Himself. Allah was ever Mighty, Wise.",
          reference: "Surah An-Nisa · verses 157-158 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The servant of Allah and His messenger - The Messiah, Allah's messenger",
        text: "Allah made Isa's reality clear: the Messiah, Isa son of Maryam, is only Allah's messenger and His word, which He cast unto Maryam, and a spirit from Him. So believe in Allah and His messengers; Allah is only one God - glory be to Him, above having a son.",
        ayah: {
          text: "O People of the Scripture! Do not exaggerate in your religion nor utter aught concerning Allah save the truth. The Messiah, Jesus son of Mary, was only a messenger of Allah, and His word which He conveyed unto Mary, and a spirit from Him. So believe in Allah and His messengers, and say not \"Three\" - Cease! (it is) better for you! - Allah is only One Allah. Far is it removed from His Transcendent Majesty that He should have a son. His is all that is in the heavens and all that is in the earth. And Allah is sufficient as Defender.",
          reference: "Surah An-Nisa · verse 171 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The servant of Allah and His messenger - I only told them what You commanded me",
        text: "In the Hereafter, Allah will ask Isa: did you tell people to take you and your mother as two gods besides Allah? He will say: glory be to You! It is not for me to say what I have no right to. I only told them what You commanded me: worship Allah, my Lord and your Lord.",
        ayah: {
          text: "And when Allah saith: O Jesus, son of Mary! Didst thou say unto mankind: Take me and my mother for two gods beside Allah? he saith: Be glorified! It was not mine to utter that to which I had no right. If I used to say it, then Thou knewest it. Thou knowest what is in my mind, and I know not what is in Thy Mind. Lo! Thou, only Thou, art the Knower of Things Hidden? I spake unto them only that which Thou commandedst me, (saying): Worship Allah, my Lord and your Lord. I was a witness of them while I dwelt among them, and when Thou tookest me Thou wast the Watcher over them. Thou art Witness over all things.",
          reference: "Surah Al-Ma'idah · verses 116-117 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The servant of Allah and His messenger - The glad tidings of Ahmad",
        text: "Isa gave the Children of Israel glad tidings of the prophet who would come after him: I am Allah's messenger to you, confirming what is before me of the Torah, and bringing glad tidings of a messenger who comes after me, whose name is Ahmad.",
        ayah: {
          text: "And when Jesus son of Mary said: O Children of Israel! Lo! I am the messenger of Allah unto you, confirming that which was (revealed) before me in the Torah, and bringing good tidings of a messenger who cometh after me, whose name is the Praised One. Yet when he hath come unto them with clear proofs, they say: This is mere magic.",
          reference: "Surah As-Saff · verse 6 · Pickthall translation",
        },
      },
      {
        title: "Chapter 6: The servant of Allah and His messenger - The closest of people to Isa",
        text: "The Prophet, peace and blessings be upon him, said: I am the closest of people to Isa son of Maryam in this world and the Hereafter; the prophets are paternal brothers - their mothers differ, but their religion is one. Narrated by al-Bukhari (Sahih al-Bukhari 3443). And in Muslim's narration: and there is no prophet between me and him (Sahih Muslim 2365).",
      },
      {
        title: "Chapter 6: The servant of Allah and His messenger - His descent at the end of time",
        text: "The Prophet, peace and blessings be upon him, reported that Isa will descend at the end of time as a just judge, saying: by the One in whose hand my soul is, the son of Maryam is about to descend among you as a just judge; and wealth will overflow until no one accepts it, until a single prostration becomes better than the world and all it holds. Narrated by al-Bukhari (Sahih al-Bukhari 3448). And Abu Hurayrah recited: there is none of the People of the Book but will surely believe in him before his death.",
        ayah: {
          text: "There is not one of the People of the Scripture but will believe in him before his death, and on the Day of Resurrection he will be a witness against them -",
          reference: "Surah An-Nisa · verse 159 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Seeking refuge when afraid: I seek refuge in the Most Merciful from you, if you are God-fearing - she turned to Allah the moment she saw what alarmed her.",
        application: "At every fright or doubtful matter, say: I seek refuge in the Most Merciful from you; seeking refuge is the believer's fortress.",
      },
      {
        text: "The matter is easy for Allah: your Lord says, it is easy for Me - what means fail to do, Allah's command makes easy.",
        application: "Do not measure Allah's mercy by human measures; with Him every difficulty is easy.",
      },
      {
        text: "Care in hardship: so eat, and drink, and be comforted - Allah fed her in her hardest moments and calmed her heart.",
        application: "Trust that Allah's provision reaches you in your hardest times, and read in them His words: so eat, and drink, and be comforted.",
      },
      {
        text: "Servitude is an honor: I am the servant of Allah - he began with the noblest description, refuting the claim of divinity from himself.",
        application: "Be proud that you are Allah's servant; it is the highest station the prophets and messengers reached.",
      },
      {
        text: "Vindication comes from Allah: she pointed to him - Maryam referred the matter to Allah's great sign, and Allah spoke for her through her infant's tongue.",
        application: "If you are accused while innocent, think well of Allah and stand firm; He undertakes the defense of His friends.",
      },
      {
        text: "Be - and it is: He only says to it, Be - and it is. He created Isa without a father, as He created Adam without father or mother.",
        application: "Attach your faith to Allah's absolute power; nothing escapes Him in the earth or in the heaven.",
      },
      {
        text: "The signs are by Allah's permission: you heal the blind and the leper, and raise the dead, by My permission - by My permission is repeated so it is known that the credit is Allah's alone.",
        application: "When you see good flowing at your hands, remember it is by Allah's permission, not your strength.",
      },
      {
        text: "The disciples are Allah's helpers: so write us down among those who bear witness - they supported Allah's religion though few in number.",
        application: "Be one of the helpers of Allah's religion with your knowledge, your wealth and your tongue, even when those who turn away are many.",
      },
      {
        text: "Deliverance when plotted against: they plotted, and Allah plotted - their scheming failed, and Allah raised His prophet to Himself.",
        application: "When plotters scheme against you, trust that Allah is the best of plotters, and keep your account with Allah, not with people.",
      },
      {
        text: "Blessings are to be remembered: remember My favor upon you and upon your mother - Allah reminded Isa of what He bestowed on him so the credit remains Allah's alone.",
        application: "Name three blessings upon you every day and say alhamdulillah; remembrance grows gratitude.",
      },
      {
        text: "Support is action: as Isa said to the disciples, who are my helpers for Allah? - faith shows in supporting the truth.",
        application: "Look for a good deed by which you support the truth: teaching someone ignorant, reconciling two people, or a kind word.",
      },
      {
        text: "The prophets are brothers: the prophets are paternal brothers - their mothers differ, but their religion is one.",
        application: "Respect all the prophets and belittle none of them; they are the people of one message.",
      },
      {
        text: "The worth of prostration: until a single prostration becomes better than the world and all it holds - worshipping Allah is the greatest thing a person owns.",
        application: "Put your prayer before your busyness, and give today's prostration more humility than yesterday's.",
      },
    ],
  },
};
