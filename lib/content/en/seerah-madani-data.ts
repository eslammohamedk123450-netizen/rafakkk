// The Prophet's biography (Seerah), Madinan period: long historical lessons split into chapters. English edition.
// Mirrors lib/content/seerah-madani-data.ts. Format: EN record keyed by Arabic item id.
// Narrative follows Ibn Kathir, "al-Fusul fi Sirat al-Rasul" (the archived copy in data/source/prophet-sira.json); the source is named at the foot of each lesson.
// Quranic quotations: translation of M. M. Pickthall (public domain), read at api.alquran.cloud (edition en.pickthall).
// Battles such as Badr, Uhud and the Trench are given here with their context, causes, outcomes and lessons; the course of the fighting is on the Battles screen of this app.
// No links, chains of narration or source names inside the body text. Western digits.
import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  "seerah-hijrah": {
    "title": "The Hijra and the Building of Madinah",
    "plainLesson": {
      "text": "The Prophet (peace be upon him) left Makkah for Madinah thirteen years after the start of his mission. He stayed at Quba, then entered Madinah on Monday the twelfth of Rabi' al-Awwal. He built his mosque, paired the Emigrants with the Ansar as brothers, and made a written agreement with the Jews of Madinah, so the first state of Islam was founded there."
    },
    "lesson": {
      "text": "The story of the Prophet's Hijra from Makkah to Madinah: preparing to leave, the cave and the story of Suraqa ibn Malik, arriving at Quba and then Madinah, building the Prophet's Mosque, the brotherhood between the Emigrants and the Ansar, and the document by which the Prophet (peace be upon him) made peace with the Jews of Madinah.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "After thirteen years of calling in Makkah, most of the Muslims had already migrated to Madinah. Only the Messenger of Allah (peace be upon him), Abu Bakr and Ali (may Allah be pleased with them), who stayed by his order, remained there, and then permission to migrate came. This lesson tells the story from leaving Makkah to the founding of the state of Madinah: the cave, the road of the Hijra, the arrival, the building of the mosque, the brotherhood, and the agreement with the Jews.",
      "chapters": [
        {
          "title": "Leaving Makkah",
          "paragraphs": [
            "Abu Bakr (may Allah be pleased with him) prepared his own equipment and that of the Messenger of Allah (peace be upon him), waiting for Allah to permit him to leave. On the night the idolaters plotted to strike down the Messenger of Allah, they posted men at his door to kill him when he came out. He came out to them and not one of them saw him. He reached the house of Abu Bakr, and the two of them left at night by a small back door in his house.",
            "They had hired Abdullah ibn Uraqit, a skilled and expert guide to the road to Madinah. They trusted him with this although he was still on the religion of his people, handed him their two mounts, and arranged to meet him at the cave of Thawr after three days. Amir ibn Fuhayra would bring Abu Bakr's sheep to graze near them in the evening, Asma bint Abi Bakr carried provisions to them, and Abdullah ibn Abi Bakr would listen to what was said in Makkah and take the news to them, so they could guard against it."
          ]
        },
        {
          "title": "In the Cave",
          "paragraphs": [
            "When the two were in the cave, Allah hid their news from Quraysh, who did not know where they had gone. The idolaters came looking for them as far as Thawr and passed right by the mouth of the cave, and their feet came close to the Messenger of Allah (peace be upon him) and his companion. Abu Bakr said: Messenger of Allah, if one of them looked at where his feet are, he would see us. The Prophet (peace be upon him) said to him: “Abu Bakr, what do you think of two whose third is Allah?”",
            "Allah revealed about this: “If ye help him not, still Allah helped him when those who disbelieve drove him forth, the second of two; when they two were in the cave, when he said unto his comrade: Grieve not. Lo! Allah is with us. Then Allah caused His peace of reassurance to descend upon him and supported him with hosts ye cannot see, and made the word of those who disbelieved the nethermost, while Allah's Word it was that became the uppermost. Allah is Mighty, Wise.” It is said, and Allah knows best, that a spider spun a web over the mouth of the cave and two doves nested at its entrance.",
            "When the three days were over, Ibn Uraqit came with the two mounts and they rode them, Abu Bakr took Amir ibn Fuhayra up behind him, and the guide of the Banu al-Dil went ahead of them on his camel."
          ]
        },
        {
          "title": "Suraqa and Umm Ma'bad",
          "paragraphs": [
            "Quraysh had offered a hundred camels for either of them. When the Prophet (peace be upon him) and his companion passed the settlement of the Banu Mudlij, Suraqa ibn Malik, chief of the Mudlij, spotted them, mounted his horse and went after them. When he came close, the Messenger of Allah (peace be upon him) prayed against him and the forelegs of his horse sank into the ground. He knew that what struck him came from their prayer, and said: pray to Allah for me, and I promise to turn people back from you. The Messenger of Allah (peace be upon him) prayed for him and he was freed. He asked that a document be written for him, and Abu Bakr wrote it on a piece of leather. Suraqa went back saying to the people: you have been spared this direction. He came as a Muslim in the year of the Farewell Pilgrimage and handed the document to the Messenger of Allah (peace be upon him), who kept to what he had promised him, as he was well fit to do.",
            "On his journey the Messenger of Allah (peace be upon him) also passed the tent of Umm Ma'bad. That night she saw what happened with a famished ewe in a year of drought, which amazed her when he milked plenty of milk from it, and it was one of the things she told her people about that night."
          ]
        },
        {
          "title": "Quba and the Arrival",
          "paragraphs": [
            "The Ansar had heard that he had left Makkah and was heading for them, and every day they went out to the lava field to wait for him. On Monday the twelfth of Rabi' al-Awwal, at the end of thirteen years of his prophethood (peace be upon him), he reached them when the morning was well advanced. The first to see him was a Jewish man, who called out at the top of his voice: O Banu Qayla, here is your good fortune that you have been waiting for. The Ansar went out in their arms and greeted him with the greeting of prophethood.",
            "The Messenger of Allah (peace be upon him) stayed at Quba with Kulthum ibn al-Hidm, and it is also said with Sa'd ibn Khaythama. The Muslims came to greet him, most of them never having seen him, and some took Abu Bakr to be him because of his white hair. When the heat grew strong, Abu Bakr stood up with a cloth to shade the Messenger of Allah (peace be upon him), and then people knew for certain which was the Messenger of Allah, peace and blessings be upon him."
          ]
        },
        {
          "title": "Building the Mosque",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) stayed at Quba for some days, said to be fourteen, and founded the mosque of Quba. Then he rode on, and the Friday prayer overtook him among the Banu Salim ibn Awf, and he prayed it in the mosque in the middle of the valley. The people of the houses he passed asked him to stay with them, and he would say: “Leave her, for she is under orders,” until his camel knelt at the place of his mosque today. It was a drying yard belonging to two orphans. He bought it from them and built a mosque on it, and beside it he built rooms for his household. Abu Ayyub carried his baggage to his house, and the Prophet stayed with him.",
            "As for Ali (may Allah be pleased with him), he stayed on in Makkah just long enough to return the deposits that people had left with the Messenger of Allah (peace be upon him), and then joined him in Madinah."
          ]
        },
        {
          "title": "The Brotherhood and the Agreement",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) paired the Emigrants with the Ansar as brothers. In the early days of Islam they inherited from one another through this brotherhood, ahead of blood relatives. So Islam brought together in one home people whom lineage and homeland had divided, and the Emigrant who had left his wealth and home became the brother of the Ansari who sheltered and supported him.",
            "The Messenger of Allah (peace be upon him) also made peace with the Jews in Madinah and wrote a document about it. Their rabbi Abdullah ibn Salam (may Allah be pleased with him) accepted Islam, while most of them disbelieved. In this way he (peace be upon him) laid down the order of the new Madinah: a mosque to gather the people, a brotherhood to unite the believers, and a written agreement stating the rights and duties of its people. This was the first state of Islam."
          ]
        },
        {
          "title": "Lessons from the Hijra",
          "paragraphs": [
            "The Hijra teaches how to combine taking the means with trust in Allah. The Prophet (peace be upon him) made his preparations: an expert guide, two mounts, provisions and informants to carry news. Then the victory came from Allah, when the pursuers were blinded to the mouth of the cave. In relying on Ibn Uraqit, who was still on the religion of his people, there is a lesson in accepting the skill and trustworthiness of experts even when they differ in religion.",
            "The order of building after arrival is another lesson. He began with the mosque before anything else, and it became the heart of Madinah and the place where its affairs were settled. Then came the brotherhood that removed the divide between Emigrants and Ansar. Then came the written document that fixed people's rights, and that was the foundation of the whole state."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-badr": {
    "title": "The Great Battle of Badr",
    "plainLesson": {
      "text": "In Ramadan of the second year after the Hijra the Prophet (peace be upon him) set out with a little over three hundred men to take a Quraysh caravan returning from Syria. Allah brought the two sides together at Badr without an appointment, and gave the Muslims victory. Seventy of the idolaters were killed and as many captured, and fourteen Muslims were killed. It was the first battle in which Allah separated truth from falsehood."
    },
    "lesson": {
      "text": "The context of the Great Battle of Badr: its cause and the setting out of both sides, the consultation in the Muslim camp, the story of the water and the rain, the night of the seventeenth of Ramadan, the outcome and the matter of the captives, and the lessons. The course of the fighting is on the Battles screen of this app.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "Badr is the greatest battle of early Islam. In it Allah separated truth from falsehood, and its day is called the Day of the Criterion. This lesson gives its context: how the Muslims set out for a caravan and met an army, how the consultation went, what happened on the night of Friday the seventeenth of Ramadan, and then the outcome and lessons. The course of the fighting, its banners and lines, is on the Battles screen of this app.",
      "chapters": [
        {
          "title": "The Caravan and the Setting Out",
          "paragraphs": [
            "In Ramadan of the second year after the Hijra, the Messenger of Allah (peace be upon him) heard that a caravan was coming from Syria with Abu Sufyan Sakhr ibn Harb and thirty or forty men of Quraysh. It was a great caravan carrying a large amount of Quraysh's wealth. He called on the people to set out for it, and left with a little over three hundred men on the eighth of Ramadan, leaving Ibn Umm Maktum in charge of Madinah.",
            "He had only two horses with him and seventy camels, so that two or three men took turns on each camel. The Messenger of Allah (peace be upon him), Ali and Marthad ibn Abi Marthad took turns on one camel. He gave the standard to Mus'ab ibn Umayr, and the banner of the Ansar was in the hand of Sa'd ibn Mu'adh."
          ]
        },
        {
          "title": "The Caravan Escapes and Abu Jahl Insists",
          "paragraphs": [
            "Abu Sufyan heard of the Messenger of Allah's departure (peace be upon him) and his intent against him. He hired Damdam ibn Amr al-Ghifari to go to Makkah and call Quraysh out to defend their caravan. They hurried out and mobilised fully. None of their nobles stayed behind except Abu Lahab, who sent in his place a man who owed him a debt, and no one from the Banu Adi went out with them.",
            "Then Abu Sufyan learned from the tracks of two riders who had come to the water of Badr that they were feeding their camels with fodder from Yathrib, so he turned the caravan onto the coastal road and escaped. He sent to Quraysh to tell them the caravan was safe and to order them to go back. Abu Jahl refused and said: by Allah, we will not go back until we reach the water of Badr and stay there three days, slaughtering camels, eating, drinking wine and having singing girls play for us, so that the Arabs hear of us and fear us forever. Al-Akhnas ibn Shariq turned back with his people, all of the Banu Zuhra, and the rest went on towards Badr."
          ]
        },
        {
          "title": "The Consultation",
          "paragraphs": [
            "When the Messenger of Allah (peace be upon him) heard that Quraysh had come out, he consulted his companions. Many of the Emigrants spoke, and spoke well. Then he asked for their counsel again, meaning the Ansar by what he said. Sa'd ibn Mu'adh (may Allah be pleased with him) spoke up quickly: Messenger of Allah, it seems you mean us. By Allah, if you led us into the sea we would plunge into it with you. March on, Messenger of Allah, with the blessing of Allah. The Prophet (peace be upon him) was delighted and said: “Go forward and rejoice, for Allah has promised me one of the two parties.”",
            "When the companions of the Messenger of Allah (peace be upon him) captured two servants of Quraysh, they had hoped these belonged to Abu Sufyan's caravan, since that was lighter to deal with than fighting an army. The two sides met without an appointment because of the wisdom Allah intended in it."
          ]
        },
        {
          "title": "The Water and the Rain",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) reached the water of Badr before Quraysh and camped at the nearest well there. Al-Hubab ibn al-Mundhir said to him: Messenger of Allah, is this a place Allah has had you stop at, or a place you chose for war and strategy? He said: “It is a place I chose for war and strategy.” He said: then this is not the place. Move on with us until we reach the well nearest to the enemy and camp there. We will fill in the wells behind us, then build a basin over it and fill it, so that we drink and they do not. The Messenger of Allah (peace be upon him) approved of this and did it.",
            "Allah also came between Quraysh and the water with a great rain He sent. It was a calamity for the disbelievers and a favour for the Muslims, for it firmed and packed the ground for them. A shelter was built for the Messenger of Allah (peace be upon him) to stay in."
          ]
        },
        {
          "title": "The Night of the Seventeenth of Ramadan",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) walked around the battlefield pointing to where the leaders of the enemy would fall, one by one, saying: “This is where so-and-so will fall tomorrow, God willing.” Not one of them fell anywhere but where he had said. He spent that night, the night of Friday the seventeenth of Ramadan, praying beside the trunk of a tree.",
            "In the morning, when the fighting grew fierce, he (peace be upon him) pleaded in prayer until his cloak fell from his shoulder and Abu Bakr put it back on him and said: Messenger of Allah, ease off a little in your plea to your Lord, for He will fulfil what He promised you. And he kept saying: “O Allah, if this band is destroyed, You will not be worshipped on earth.” Allah the Exalted said: “When ye sought help of your Lord and He answered you (saying): I will help you with a thousand of the angels, rank on rank.” Then he dozed for a moment and raised his head, saying: “Rejoice, Abu Bakr, this is Gabriel with dust upon his front teeth.” Victory came down, and Allah gave the Muslims the shoulders of the idolaters."
          ]
        },
        {
          "title": "The Outcome",
          "paragraphs": [
            "The total of the Muslims who were present at Badr was a little over three hundred: eighty-six of the Emigrants, sixty-one of the Aws and one hundred and seventy of the Khazraj. The idolaters, as the Messenger of Allah (peace be upon him) said, were between nine hundred and a thousand.",
            "Fourteen Muslims were killed that day: six of the Emigrants, six of the Khazraj and two of the Aws. The first to be killed was Mihja', freed slave of Umar ibn al-Khattab, and some say a man of the Ansar called Haritha ibn Suraqa. Seventy of the idolaters were killed, some say fewer, and as many were taken captive. Among them were Abu Jahl Amr ibn Hisham, Utba and Shayba, sons of Rabi'a, al-Walid ibn Utba and Umayya ibn Khalaf. The Messenger of Allah (peace be upon him) finished with the matter of Badr and the captives in Shawwal, and Allah revealed Surat al-Anfal about it."
          ]
        },
        {
          "title": "The Matter of the Captives",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) consulted his companions about the captives: what should be done with them? Umar ibn al-Khattab advised that they be killed, and Abu Bakr advised ransom. The Messenger of Allah (peace be upon him) inclined to what Abu Bakr said and accepted ransom.",
            "Allah rebuked them somewhat for it, saying: “It is not for any prophet to have captives until he hath made slaughter in the land. Ye desire the lure of this world and Allah desireth (for you) the Hereafter, and Allah is Mighty, Wise.” So the matter of the captives that day became a field for the companions of the Prophet to use their own judgement, sometimes right and sometimes wrong, and then the correction came from above the seven heavens."
          ]
        },
        {
          "title": "Lessons from Badr",
          "paragraphs": [
            "Badr shows the lesson of consultation clearly in two places: the counsel of Sa'd ibn Mu'adh when the Prophet (peace be upon him) wanted the view of the Ansar, and the counsel of al-Hubab ibn al-Mundhir, who distinguished between a place chosen by revelation and a place chosen for war. The Prophet (peace be upon him) accepted his view because he knew the wells better.",
            "It also shows that victory does not come from numbers or equipment. The Muslims went out for a caravan with no plan for a battle, with two horses and seventy camels, and they were given victory over nearly a thousand who had come out in arrogance and to be seen by people. And it shows that prayer is the believer's weapon. The Prophet (peace be upon him) stood the whole night praying, and the victory was from Allah."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-uhud": {
    "title": "The Battle of Uhud",
    "plainLesson": {
      "text": "In Shawwal of the third year after the Hijra, Quraysh came with about three thousand men to avenge their dead at Badr. The Prophet (peace be upon him) went out to Uhud with seven hundred, after Abdullah ibn Ubayy withdrew with three hundred. At first the Muslims prevailed, then most of the archers disobeyed the order, the idolaters' cavalry charged back, and about seventy Muslims were killed, among them Hamza, the Prophet's uncle. The Prophet (peace be upon him) was wounded in the face. It was a battle of testing and a lesson."
    },
    "lesson": {
      "text": "The context of the Battle of Uhud: its cause, the consultation on whether to go out or stay, the withdrawal of Abdullah ibn Ubayy, the story of the archers, what happened when they differed, and the outcome and lessons. The course of the fighting is on the Battles screen of this app.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "Uhud was a battle in which Allah tested His believing servants and put them to the proof, and in which He separated the believers from the hypocrites. This lesson gives its context: why Quraysh came out, how the consultation went in Madinah, what happened with the archers, and then the outcome and lessons. The course of the fighting and its banners is on the Battles screen of this app.",
      "chapters": [
        {
          "title": "Quraysh Prepare for Revenge",
          "paragraphs": [
            "When Allah destroyed the leaders of Quraysh at Badr, Abu Sufyan ibn Harb took the lead among them because their great men were gone. He set about gathering Quraysh and rallying them against the Messenger of Allah (peace be upon him). He assembled nearly three thousand from Quraysh, their allies and the Ahabish, and they brought their women with them so that they would not run away. Then he moved on Madinah and camped near Mount Uhud at a place called Aynayn, in Shawwal of the third year.",
            "Among those who stirred the people up was Abu Amir the monk, who had been leader of the Aws in the Age of Ignorance. When Islam came he openly showed hostility to the Messenger of Allah (peace be upon him) and went to Quraysh to incite them against him, promising to win his people over to them. When he made himself known to them on the day of the fighting, they said to him: may Allah give you no joy, you wicked man."
          ]
        },
        {
          "title": "The Consultation and the Setting Out",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) consulted his companions: should he go out to them, or stay in Madinah? A group of the better companions who had missed Badr rushed to advise going out, and pressed for it. Abdullah ibn Ubayy ibn Salul advised staying in Madinah, and some of the companions agreed with him. The Prophet (peace be upon him) went into his house, put on his armour and came out to them. Those who had pressed had by now changed their minds and said: if you would like to stay in Madinah, do so. He said: “It is not fitting for a prophet who has put on his armour to take it off until he has fought.”",
            "He set out for Uhud with a thousand men. Part of the way along, Abdullah ibn Ubayy withdrew to Madinah with about three hundred. Abdullah ibn Amr ibn Haram, Jabir's father, followed them, rebuking them and urging them to come back, but they refused, and the Prophet (peace be upon him) went on with those who remained."
          ]
        },
        {
          "title": "The Ranks and the Order to the Archers",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) camped in the pass of Uhud, at the near side of the valley, with his back to the mountain. He forbade the people to fight until he gave the order, and gave the standard to Mus'ab ibn Umayr. He reviewed the young men, passing some and sending others back. He passed Samura ibn Jundub and Rafi' ibn Khadij, who were fifteen years old, and turned back Usama ibn Zayd, Zayd ibn Thabit, Abdullah ibn Umar and others of their age, until he passed them at the Trench.",
            "He put Abdullah ibn Jubayr al-Awsi in charge of the archers, who were fifty, and ordered him and his men not to leave their position, and to guard the backs of the Muslims against being attacked from behind. Quraysh drew up their three thousand, among them two hundred horsemen, with Khalid ibn al-Walid on their right wing and Ikrima ibn Abi Jahl on the left."
          ]
        },
        {
          "title": "The Day of Testing",
          "paragraphs": [
            "In the first part of the day the upper hand was with the Muslims, until the idolaters fled back towards their women. When the companions of Abdullah ibn Jubayr saw this they said: the spoils, the spoils! Abdullah ibn Jubayr reminded them of what the Messenger of Allah (peace be upon him) had told them. But they thought the idolaters would not return, and went off after the spoils. The idolaters' horsemen wheeled back and found that gap open, and took advantage of it. What Allah had willed came to pass, and most of the Muslims turned away.",
            "The idolaters reached the Messenger of Allah (peace be upon him). His blessed face was wounded, his front tooth was broken and his helmet was smashed on his head. Mus'ab ibn Umayr was killed in front of him, and he passed the standard to Ali ibn Abi Talib. Satan cried out at the top of his voice: Muhammad has been killed. This took hold in the hearts of many Muslims, until Anas ibn al-Nadr passed some people who had thrown down their arms and said: what will you do with life after him? Get up and die for what he died for. He fought until he was killed, may Allah be pleased with him. The first to recognise the Prophet (peace be upon him) under his helmet was Ka'b ibn Malik, who shouted: Muslims, rejoice, this is the Messenger of Allah! He signalled to him to be quiet, and the Muslims gathered around him and went up with him to the pass."
          ]
        },
        {
          "title": "The Outcome",
          "paragraphs": [
            "About seventy Muslims were martyred that day, among them Hamza, uncle of the Messenger of Allah (peace be upon him), Mus'ab ibn Umayr, Abdullah ibn Jahsh and Shammas ibn Uthman. Four were of the Emigrants and the rest were of the Ansar, may Allah be pleased with them. They were buried in their blood and wounds, and no funeral prayer was said over them that day. Twenty-two of the idolaters were killed.",
            "Some prominent Muslims fled that day, and Allah stated that He had forgiven them. The Almighty said: “Lo! those of you who turned back on the day when the two hosts met, Satan alone it was who caused them to backslide, because of some of that which they have earned. Now Allah hath forgiven them. Lo! Allah is Forgiving, Clement.” Allah mentioned this battle in Surat Al Imran, in His words: “And when thou settedst forth at daybreak from thy housefolk to assign to the believers their positions for the battle, Allah was Hearer, Knower,” and the verses that follow."
          ]
        },
        {
          "title": "Lessons from Uhud",
          "paragraphs": [
            "Uhud teaches obedience in its clearest form. One word about the position of the archers carried a great matter. When the Prophet (peace be upon him) told them not to leave their place and most of them then disobeyed, the advantage they had held at the start of the day turned against them.",
            "It also teaches that testing is a rule on the path of the call, and that a community's wounds are not wasted: through them Allah separated the believer from the hypocrite, forgave those who turned back, and set down its story in His Book as a lesson to be recited until the Hour."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-khandaq": {
    "title": "The Battle of the Trench",
    "plainLesson": {
      "text": "In the fifth year after the Hijra, a group of the Jews of Banu al-Nadir incited Quraysh and Ghatafan to fight the Prophet (peace be upon him), and they came with about ten thousand. The Muslims dug a trench around Madinah on the advice of Salman al-Farisi, the Banu Qurayza broke their agreement, and the believers were tested for a month. Then Allah split the Confederates apart and sent a wind against them, and they left in their rage. Quraysh never came to attack Madinah again."
    },
    "lesson": {
      "text": "The context of the Battle of the Trench: its cause, the digging of the trench on Salman al-Farisi's advice, the Banu Qurayza breaking the agreement, the severity of the siege, the story of Nu'aym ibn Mas'ud, the Confederates leaving with the wind, and the lessons of the battle. The details of the fighting are on the Battles screen of this app.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "The Trench was a battle in which Allah tested His believing servants and shook them, then sent down His help and turned the Confederates back in their rage. This lesson gives its context: how the Confederates gathered, how the trench was made, how the Banu Qurayza broke their agreement and how hard things were, and then how Allah divided them without a long fight. The details of the fighting are on the Battles screen of this app.",
      "chapters": [
        {
          "title": "The Cause of the Battle",
          "paragraphs": [
            "A group of the Jews of Banu al-Nadir, whom the Prophet (peace be upon him) had expelled from Madinah to Khaybar, went out to Quraysh in Makkah. Among their nobles were Sallam ibn Abi al-Huqayq, Sallam ibn Mishkam and Kinana ibn al-Rabi'. They incited Quraysh to fight the Messenger of Allah (peace be upon him) and promised them help, and Quraysh agreed. Then they went to Ghatafan and called them as well, and they agreed too. Quraysh marched out with Abu Sufyan ibn Harb as their leader, and Ghatafan with Uyayna ibn Hisn, about ten thousand men in all.",
            "The battle took place in Shawwal of the fifth year, which is the sound view of the scholars of the campaigns and biography. Ibn Hazm held that it was in the fourth year, citing the hadith of Ibn Umar on the age of admission to fighting, but this argument was challenged by the scholars of the biography."
          ]
        },
        {
          "title": "Digging the Trench",
          "paragraphs": [
            "When the Messenger of Allah (peace be upon him) heard of their march, he ordered the Muslims to dig a trench that would stand between the idolaters and Madinah. This was on the advice of Salman al-Farisi (may Allah be pleased with him). The Muslims worked at it in a hurry before the Confederates attacked, and during the digging there were signs and marks of prophethood that are recorded in the biographies.",
            "When the trench was finished, the idolaters arrived and camped around Madinah, as the Almighty said: “When they came upon you from above you and from below you, and when eyes grew wild and hearts reached to the throats, and ye were imagining vain thoughts concerning Allah.” The Messenger of Allah (peace be upon him) went out and took position behind the trench with three thousand men, according to the sound view. Some say seven hundred, but the scholars of the biography judged that a mistake. They put their backs to Sal', and the women and children were placed in the fortified houses of Madinah."
          ]
        },
        {
          "title": "The Banu Qurayza Break the Agreement",
          "paragraphs": [
            "Huyayy ibn Akhtab of the Banu al-Nadir went to the Banu Qurayza and met their chief Ka'b ibn Asad. He kept on at him until he broke the agreement between himself and the Messenger of Allah (peace be upon him) and sided with the idolaters in fighting him. The Messenger of Allah (peace be upon him) sent Sa'd ibn Mu'adh, Sa'd ibn Ubada, Khawwat ibn Jubayr and Abdullah ibn Rawaha to find out their position for him. He told them that if they had broken it, they should tell him in a hint only, so as not to weaken the Muslims' resolve. When they came back and he asked them, they said: Adal and al-Qara, meaning their betrayal of the companions at al-Raji'.",
            "This weighed heavily on the Muslims. Things grew harder and the danger greater, and they were as Allah the Almighty said: “There were the believers sorely tried, and shaken with a mighty shock.” Hypocrisy appeared and spread, and some of the Banu Haritha asked the Messenger of Allah (peace be upon him) for permission to go to their homes, claiming that they were exposed."
          ]
        },
        {
          "title": "A Month of Siege",
          "paragraphs": [
            "The idolaters stayed besieging the Messenger of Allah (peace be upon him) for a month. There was no fighting between them because the trench stood between them, except that a few horsemen of Quraysh, among them Amr ibn Abd Wudd, forced their way across a narrow part of the trench and called for a duel. Ali ibn Abi Talib fought Amr ibn Abd Wudd and Allah killed him at his hands. This was the first sign of how Allah would defeat them. The Muslims' watchword in that battle was: Ha Mim, they will not be helped.",
            "As the situation dragged on, the Messenger of Allah (peace be upon him) wanted to make peace with Uyayna ibn Hisn and al-Harith ibn Awf, the chiefs of Ghatafan, for a third of the dates of Madinah, so that they would leave with their people. When he consulted Sa'd ibn Mu'adh and Sa'd ibn Ubada, they said: if Allah has ordered you to do this, we hear and obey. If it is something you are doing for our sake, then by Allah we will give them nothing but the sword. We and they were idolaters, and they had no hope of eating a single date of ours except as guests or by buying. Now that Allah has honoured us through you, are we to give them our wealth? He said: it is only something I was doing for your sake. He approved of their view and did nothing of the kind."
          ]
        },
        {
          "title": "Defeat from Allah",
          "paragraphs": [
            "Nu'aym ibn Mas'ud al-Ghatafani came to the Messenger of Allah (peace be upon him) and said: Messenger of Allah, I have accepted Islam, so command me as you wish. He said: “You are only one man, so undermine them for us if you can, for war is deception.” He went to the Banu Qurayza, with whom he had been a companion in the Age of Ignorance and who did not know he had become Muslim. He advised them not to fight with the Confederates until they had given them hostages. Then he went to Quraysh and to his own people, Ghatafan, and told them that the Jews regretted breaking the agreement, and that they were taking hostages from them to hand over to Muhammad and then side with him against them.",
            "When the Confederates sent to the Jews: come out and fight with us, the Jews said: today is the Sabbath, and anyway we will not fight until you send us hostages. Quraysh said: by Allah, Nu'aym ibn Mas'ud told us the truth. And when the Confederates refused to send hostages, the Banu Qurayza said: by Allah, Nu'aym told the truth. So their unity broke and they let each other down."
          ]
        },
        {
          "title": "The Confederates Leave",
          "paragraphs": [
            "Allah sent a wind against Quraysh and those with them, which shook them so that nothing would stay in place for them, no tent and no cooking pot. When they saw this they left that very night. The Messenger of Allah (peace be upon him) had sent Hudhayfa ibn al-Yaman to bring him news of them, and he found them as described and came back at night to tell him they had gone.",
            "In the morning the Messenger of Allah (peace be upon him) went back to Madinah, the people having put down their arms. Allah had turned the Confederates back in their rage, without gaining any good, and had protected the believers from the evil of their scheming. Quraysh never came again to attack Madinah. From then on the Muslims were the ones who prevailed."
          ]
        },
        {
          "title": "Lessons from the Trench",
          "paragraphs": [
            "The Trench teaches accepting a new idea from the one who has it. The Arabs had not known the trench in war until Salman al-Farisi advised it, and the Prophet (peace be upon him) took it because it was right, even though it was not the custom of his people.",
            "It also teaches steadfastness in hardship. Ten thousand gathered against Madinah, those inside it broke their agreement and hypocrisy appeared, yet the believers stayed firm until Allah made a way out for them without their raising a sword in a battle. The victory came through a wind Allah sent and a defeat He cast among their enemies."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  }
};
