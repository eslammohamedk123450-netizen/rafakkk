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
  },
  "seerah-ahl-bayt": {
    "title": "The Prophet's Household (peace be upon him)",
    "plainLesson": { "text": "The Prophet (peace be upon him) married Khadija and took no other wife while she lived, until she died three years before the Hijra. He married after her, and nine of his wives, the Mothers of the Believers, survived him. He had seven children, all by Khadija except Ibrahim, whose mother was Mariya the Copt, and all of them died in his lifetime except Fatima (may Allah be pleased with her)." },
    "lesson": { "text": "The household of the Prophet (peace be upon him): his wives, the Mothers of the Believers, and their order; his seven children; his four daughters and their husbands; and the story of his son Ibrahim and the eclipse of the sun on the day he died.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "The house of prophethood was not a house of grandeur and palaces, but of faith, patience and trial. This lesson is about his wives, the Mothers of the Believers (peace be upon him), and his children, who died before him except Fatima (may Allah be pleased with her).",
      "chapters": [
        {
          "title": "Khadija, the mother of the house",
          "paragraphs": [
            "The first of his wives (peace be upon him) was Khadija bint Khuwaylid (may Allah be pleased with her). He married her before prophethood and took no other wife while she lived, and all his children were hers except Ibrahim, who was by Mariya the Copt.",
            "Khadija (may Allah be pleased with her) died three years before the Messenger of Allah (peace be upon him) migrated. Her death came in the same year as the death of his uncle Abu Talib, so losing the two of them was among the hardest things that befell him before the Hijra."
          ]
        },
        {
          "title": "The Mothers of the Believers",
          "paragraphs": [
            "After Khadija he (peace be upon him) married Sawda bint Zam'a, then Aisha bint Abi Bakr, and he married no other virgin, then Hafsa bint Umar, then Zaynab bint Khuzayma, the mother of the poor, who died in his lifetime, then Umm Habiba bint Abi Sufyan, then Umm Salama Hind bint Abi Umayya, then Zaynab bint Jahsh, then Juwayriya bint al-Harith, then Safiyya bint Huyayy ibn Akhtab, then Maymuna bint al-Harith (may Allah be pleased with them all).",
            "Nine of them remained in his marriage until he died and left them, and they are the Mothers of the Believers by the text of the Qur'an: “The Prophet is closer to the believers than their selves, and his wives are (as) their mothers. And the owners of kinship are closer one to another in the ordinance of Allah than (other) believers and the fugitives (who fled from Mecca), except that ye should do kindness to your friends. This is written in the Book (of nature).” [Al-Ahzab: 6] By consensus, they were made forbidden to the nation after him.",
            "Mariya the Copt, the mother of Ibrahim, was given to him as a gift by al-Muqawqis, the ruler of Alexandria, and she was from a village in Egypt. She died in the year 15 after the Hijra, and some say 16, and was buried at al-Baqi (may Allah have mercy on her)."
          ]
        },
        {
          "title": "His children by Khadija",
          "paragraphs": [
            "His eldest son was al-Qasim, for whom he was called Abu al-Qasim. He died in Makkah and was the first of his children to die. Then his brother Abdullah died. He was called at-Tayyib, and some say at-Tahir, and he was born after prophethood and died young. The scholars differ about the number of his sons and their names, a difference the biographers recorded.",
            "When his two sons died in Makkah, al-As ibn Wa'il said: His line has been cut off, he is without posterity. So Allah revealed: “Lo! We have given thee Abundance; So pray unto thy Lord, and sacrifice. Lo! it is thy insulter (and not thou) who is without posterity.” [Al-Kawthar: 1-3] That is, the one who hates you is the one cut off from every good, and so his mention (peace be upon him) and the descendants of his daughters remain until the Day of Judgment."
          ]
        },
        {
          "title": "His four daughters",
          "paragraphs": [
            "His eldest daughter was Zaynab (may Allah be pleased with her). She married Abu al-As ibn ar-Rabi', her maternal cousin, and bore Ali and Umama. She is the one he (peace be upon him) used to carry in prayer: when he prostrated he put her down and when he stood he carried her. On the day she migrated to Madinah she suffered an injury that troubled her until she died in the year 8.",
            "Uthman ibn Affan (may Allah be pleased with him) married Ruqayya. When she died on the day of Badr, having stayed to nurse her at his order (peace be upon him), and being given a share of the spoils and the reward with those at Badr, he married him to her sister Umm Kulthum, so he was called Dhu an-Nurayn. Umm Kulthum died with him in Sha'ban of the year 9 and bore him no children. He (peace be upon him) said of Uthman: If I had a third daughter I would marry her to Uthman.",
            "Fatima was his youngest daughter and the dearest of them to him (may Allah be pleased with her). His cousin Ali ibn Abi Talib married her in Safar of the year 2 after the Hijra, and she bore al-Hasan, al-Husayn, Zaynab and Umm Kulthum. She died about six months after her father."
          ]
        },
        {
          "title": "Ibrahim and the eclipse of the sun",
          "paragraphs": [
            "Mariya the Copt bore Ibrahim in Dhul-Hijja of the year 8 after the Hijra, and he (peace be upon him) rejoiced at him. He used to go to his wet nurse in the uplands of Madinah, take him, kiss him and come back.",
            "Then Ibrahim died at eighteen months, and some say sixteen months. He (peace be upon him) wept for him and said: The eye sheds tears and the heart grieves, and we say only what pleases the Lord, and we are grieved for you, Ibrahim. He was buried at al-Baqi.",
            "The sun was eclipsed on the day he died, and people said: It was eclipsed for the death of Ibrahim. So he (peace be upon him) went up and gave a sermon, and said: The sun and the moon are two signs among the signs of Allah. They are not eclipsed for the death of anyone nor for anyone's life."
          ]
        },
        {
          "title": "Lessons from his household",
          "paragraphs": [
            "He (peace be upon him) was tried in his children as others are tried. His six children died before him, one after another, and his heart was tender and his eye shed tears, and his tongue said only what pleases the Lord.",
            "In his refusing to attribute the eclipse of the sun to the death of his son, at the hardest moment of his grief, is a great lesson: religion is not built on superstition even when emotion is intense, and the truth is spoken in contentment and in pain alike."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Bidaya wa'n-Nihaya"
      ]
    }
  },
  "seerah-kutub": {
    "title": "His Letters to the Kings",
    "plainLesson": { "text": "After the Treaty of Hudaybiyya the Prophet (peace be upon him) sent messengers with letters to the rulers of the earth, calling them to Islam. Heraclius, emperor of Rome, honoured the letter; Khosrow, king of Persia, tore it up and Allah tore up his kingdom; al-Muqawqis, ruler of Alexandria, answered with a gift; and the call reached the Arab governors in Syria, Yamama, Oman and Bahrain." },
    "lesson": { "text": "The messengers carried the Prophet's letters (peace be upon him) to Heraclius, emperor of Rome, and his story with Abu Sufyan; to Khosrow, king of Persia, and how he tore up the letter and was killed; to al-Muqawqis, ruler of Alexandria, and his gift; and to the other Arab kings and governors.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "When the Treaty of Hudaybiyya was made and people were safe from one another, the call turned beyond the Peninsula, and he (peace be upon him) sent his letters to the rulers and governors of the earth, calling them to Allah. This lesson is about those letters and what became of those they reached.",
      "chapters": [
        {
          "title": "When the letters were sent",
          "paragraphs": [
            "The biographers mention that he (peace be upon him) sent his messengers with the letters after the Treaty of Hudaybiyya. Al-Waqidi said: at the end of the year 6, in Dhul-Hijja, after the Hudaybiyya Umra. Others mention that it was after the Battle of Mu'ta, and Ibn Ishaq said: it was between Hudaybiyya and his death (peace be upon him). They do not differ that it began after Hudaybiyya and before the conquest of Makkah.",
            "He wrote to Khosrow and Caesar, to the Negus, and to every tyrant, calling them to Allah. The Negus he wrote to was not the first Negus to whom the Muslims migrated and for whom the Prophet (peace be upon him) prayed."
          ]
        },
        {
          "title": "Heraclius, emperor of Rome",
          "paragraphs": [
            "He (peace be upon him) sent Dihya ibn Khalifa al-Kalbi (may Allah be pleased with him) with his letter to Heraclius, emperor of Rome. It said: In the name of Allah, the Most Gracious, the Most Merciful. From Muhammad, the Messenger of Allah, to Heraclius, the emperor of Rome. Peace be upon whoever follows guidance. To proceed: I call you with the call of Islam. Accept Islam and you will be safe, and Allah will give you your reward twice. But if you turn away, then upon you is the sin of the Arisiyyin.",
            "Abu Sufyan ibn Harb was then trading in Syria during the truce, and Heraclius summoned him and those with him from Quraysh and asked them about the Prophet (peace be upon him): about his lineage, about who followed him, and whether he betrays. Abu Sufyan said: He does not betray, and we are in a period with him in which we do not know what he will do in it. When Heraclius heard his answers he said: If what you say is true, he will soon rule the place under my two feet.",
            "Heraclius honoured the letter and sent a kind reply to his messenger, but he did not enter Islam."
          ]
        },
        {
          "title": "Khosrow, king of Persia",
          "paragraphs": [
            "He (peace be upon him) sent Abdullah ibn Hudhafa as-Sahmi (may Allah be pleased with him) to Khosrow, king of Persia, with a letter calling him to Islam. When Khosrow read the letter he tore it up. When that reached the Prophet (peace be upon him) he said: Allah has torn up his kingdom.",
            "Khosrow wrote to his governor in Yemen, Badhan, ordering him to send two men to bring him the Prophet (peace be upon him). The two men came to Madinah, and he (peace be upon him) told them that Allah had set Khosrow's son Shiruya over him and he had killed him on a night he named for them. They returned and found it as he had said.",
            "What happened to Khosrow was as he (peace be upon him) said: his son killed him, then his sons fought over the kingdom until Persia grew weak, and in that was a glad tiding of what Allah would later open for the Muslims of their lands."
          ]
        },
        {
          "title": "Al-Muqawqis and the other rulers",
          "paragraphs": [
            "He (peace be upon him) sent Hatib ibn Abi Balta'a (may Allah be pleased with him) to al-Muqawqis, ruler of Alexandria, whose name was Juraij ibn Mina. He accepted the letter, honoured Hatib, treated him well as a guest and answered with a gift, among which was the mule Duldul and Mariya the Copt and her sister. Mariya became the mother of Ibrahim, the son of the Prophet (peace be upon him).",
            "He sent Shuja' ibn Wahb (may Allah be pleased with him) to al-Mundhir ibn al-Harith al-Ghassani, ruler of Syria on behalf of Caesar. When he read the letter he said: Who will take my kingdom from me? And he did not accept.",
            "Ibn Ishaq mentions that he sent Sulayt ibn Amr to Hawdha ibn Ali, ruler of Yamama, and al-Ala ibn al-Hadrami to the two rulers of Oman, and some say that al-Ala was sent to al-Mundhir ibn Sawa, king of Bahrain, and Amr ibn al-As was sent to the two rulers of Oman, so the call reached the edges of the whole Peninsula."
          ]
        },
        {
          "title": "Lessons from the letters",
          "paragraphs": [
            "The call of Islam did not remain in the Arabian Peninsula, but reached the world of its day: Rome, Persia, Egypt and Abyssinia. The Treaty of Hudaybiyya, which some people saw as a concession, was the door through which the call went out to the horizons.",
            "In the rulers' replies is a lasting lesson: whoever honours the word of truth and treats its people fairly keeps some good, and whoever is arrogant toward it and tears it up loses his kingdom as he tore it."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Bidaya wa'n-Nihaya"
      ]
    }
  },
  "seerah-hudaybiyyah": {
    "title": "The Treaty of Hudaybiyya",
    "plainLesson": { "text": "In Dhul-Qa'da of the year 6 the Prophet (peace be upon him) set out to perform Umra with 1,400 men according to the soundest reports. Quraysh turned him back, so he made a treaty with them at Hudaybiyya: he would go back that year and perform Umra the next, with a ten-year truce. A group of the Companions disliked this, yet the treaty became one of the greatest victories, and Allah revealed Surat al-Fath about it." },
    "lesson": { "text": "The story of the Treaty of Hudaybiyya: setting out for Umra and being turned back by Quraysh, the mission of Uthman and the Pledge of Ridwan, the terms of the treaty, the Companions' reaction, why it was a victory and not a defeat, and its lessons in statecraft and patience.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "Hudaybiyya was a treaty that many Companions saw that day as humiliation, yet with Allah it was a clear victory, and to the biographers one of the greatest conquests. This lesson tells its story: how the Prophet (peace be upon him) set out for Umra and was turned back, how the Pledge of Ridwan was taken under the tree, what the terms of the treaty were, and how its benefit became clear afterward.",
      "chapters": [
        {
          "title": "Setting out for Umra",
          "paragraphs": [
            "In Dhul-Qa'da of the year 6 the Messenger of Allah (peace be upon him) set out for Umra with a little over a thousand men; it is said 1,500, or 1,400, or 1,300, and whoever claims he went out with only 700 is mistaken. When the idolaters learned of it they gathered their allied tribes and left Makkah to stop him from performing Umra that year, and they sent Khalid ibn al-Walid ahead with their cavalry to Kura' al-Ghamim.",
            "The Messenger of Allah (peace be upon him) took a different road from theirs until he reached Hudaybiyya. He and the idolaters exchanged messages, and he sent word that he had not come to fight anyone but only to perform Umra."
          ]
        },
        {
          "title": "The mission of Uthman and the Pledge of Ridwan",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) sent Uthman ibn Affan to the people of Makkah to tell them he had come for Umra. The idolaters offered Uthman to circle the House, but he refused and said: I will not circle it before the Messenger of Allah (peace be upon him). Uthman was delayed until word reached the Prophet (peace be upon him) that he had been killed. He was roused by this and called his Companions to pledge to fight, and they pledged to him under a tree there, an acacia. The first to pledge was Abu Sinan Wahb ibn Mihsan, and it is said his son Sinan. Salama ibn al-Akwa' pledged three times at his order, and the Prophet (peace be upon him) placed one of his hands on the other and said: And this is for Uthman.",
            "Allah revealed about this: “Allah was well pleased with the believers when they swore allegiance unto thee beneath the tree, and He knew what was in their hearts, and He sent down peace of reassurance on them, and hath rewarded them with a near victory.” [Al-Fath: 18] And he (peace be upon him) said: None of those who pledged under the tree will enter the Fire. This is the Pledge of Ridwan."
          ]
        },
        {
          "title": "The terms of the treaty",
          "paragraphs": [
            "Suhayl ibn Amr came and the Prophet (peace be upon him) made a treaty with him: that he would go back from them that year and perform Umra the next year, that he would enter Makkah only with swords sheathed in their scabbards and would not stay among them more than three days; that the people would be safe from each other for ten years; that whoever wished could enter the pact of the Messenger of Allah (peace be upon him) and whoever wished could enter the pact of Quraysh; and that if any man of them came to him, even a Muslim, he would return him to them, but if any of the Muslims went to them they would not return him.",
            "Allah approved all of that except what He excluded of the believing women who migrated: He forbade returning them to the disbelievers and made them unlawful for them."
          ]
        },
        {
          "title": "The Companions' distress and leaving ihram",
          "paragraphs": [
            "A group of the Companions (may Allah be pleased with them) disliked that treaty, among them Umar ibn al-Khattab. He went back to Abu Bakr, then to the Prophet (peace be upon him), and his answer was as As-Siddiq had answered him: that he is the servant of Allah and His Messenger, Allah will not let him be lost and He is his helper. That came from the depth of their courage and their eagerness to support Islam, but Allah knows best the realities and benefits of things.",
            "When the Prophet (peace be upon him) had finished settling terms with the idolaters he ordered the people to come out of ihram from their Umra. It was hard for them and they held back, hoping it would be revoked, and he was angry. He went in to Umm Salama and told her about it, and she said: Go out yourself, Messenger of Allah, slaughter your sacrificial animal and shave your head, and the people will follow you. He went out and did so, and the people hurried to agree with him and shaved, except Uthman ibn Affan and Abu Qatada, who trimmed, and some of them nearly killed one another from grief."
          ]
        },
        {
          "title": "A victory, not a defeat",
          "paragraphs": [
            "When the Messenger of Allah (peace be upon him) turned back toward Madinah, Allah revealed to him the whole of Surat al-Fath about this, beginning: “Lo! We have given thee (O Muhammad) a signal victory.” [Al-Fath: 1] Abdullah ibn Mas'ud (may Allah be pleased with him) said: You count the conquest to be the conquest of Makkah, but we used to count it as the conquest of Hudaybiyya.",
            "He spoke the truth (may Allah be pleased with him). Allah made this truce a cause of the conquest of Makkah, as will come, and He compensated the Muslims for it with Khaybar, in advance and quickly. During the period of security people were safe from one another and mixed, and more people entered Islam in two years than before, and the Muslims became a state that even its opponents recognized as an equal."
          ]
        },
        {
          "title": "Lessons from Hudaybiyya",
          "paragraphs": [
            "In Hudaybiyya is the lesson of looking at consequences and not at the moment: the surface of the terms was heavy on the Companions' souls until some of them nearly killed one another from grief, and its outcome was the greatest conquest. Not everything souls dislike is bad, and not every immediate gain is a victory.",
            "It also holds the lesson of good counsel from within the household: Umm Salama (may Allah be pleased with her) gave sound advice when the people held back from coming out of ihram, and the Prophet (peace be upon him) acted on it and they followed him. And it teaches that a written, witnessed word protects rights: the treaty was written with its terms and was a proof between the two sides for ten years."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-khaybar": {
    "title": "Khaybar and the Umra of Fulfilment",
    "plainLesson": { "text": "In the year 7 after the Hijra the Prophet (peace be upon him) marched to Khaybar and Allah gave it to him fortress by fortress. He divided half of it among those who attended Hudaybiyya and made peace with the people of Fadak without fighting. Then in Dhul-Qa'da he set out for the Umra of Fulfilment and completed it in three days as he had agreed with Quraysh." },
    "lesson": { "text": "The conquest of Khaybar and its course: the march and siege, dividing the spoils among the people of Hudaybiyya, the arrival of Ja'far ibn Abi Talib from Abyssinia, the story of the poisoned sheep, the peace of Fadak and Wadi al-Qura, then the Umra of Fulfilment. The course of the fighting is in the Battles screen of this app.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "After Hudaybiyya the Prophet (peace be upon him) headed for Khaybar and Allah opened it to him, which was the advance compensation for the year he was turned back. This lesson covers the course of the conquest and what followed: the division, the arrival of the emigrants from Abyssinia, Fadak and Wadi al-Qura, then the Umra of Fulfilment. The course of the fighting and the fortresses is in the Battles screen of this app.",
      "chapters": [
        {
          "title": "The march to Khaybar",
          "paragraphs": [
            "When the Prophet (peace be upon him) returned to Madinah from Hudaybiyya he stayed there until Muharram of the year 7, then set out at its end for Khaybar and left Numayla ibn Abdullah al-Laythi in charge of Madinah. It is reported from Malik ibn Anas that the conquest of Khaybar was in the year 6, but the majority say it was in the year 7.",
            "When he reached it he besieged it fortress by fortress, Allah opening each to him and giving him its spoils, until he had completed it. About twenty of the Muslims (may Allah be pleased with them) were martyred there."
          ]
        },
        {
          "title": "Dividing it among the people of Hudaybiyya",
          "paragraphs": [
            "The Prophet (peace be upon him) took the fifth of Khaybar and divided half of it among the Muslims, and those it was divided among were only those who attended Hudaybiyya. He set aside the other half for his needs and for what might befall the Muslims.",
            "He put the Jews who were there to work on it, after they asked for it in return for the agreement to leave, so that they would work it and the Messenger of Allah (peace be upon him) would have half of what came out of it of fruit or crops. From the spoils he chose Safiyya bint Huyayy ibn Akhtab, who accepted Islam, so he freed her and married her."
          ]
        },
        {
          "title": "The arrival of Ja'far",
          "paragraphs": [
            "During the Khaybar expedition, after the fighting had finished, Ja'far ibn Abi Talib and his companions, those who had remained as emigrants in Abyssinia, came to the Prophet (peace be upon him). With them came Abu Musa al-Ash'ari with a group of the Ash'aris numbering over seventy, and Abu Hurayra and others (may Allah be pleased with them all) arrived, and he gave them from the spoils.",
            "He (peace be upon him) said to Ja'far: I do not know which of the two I am happier about, the conquest of Khaybar or the arrival of Ja'far. When he came to him, he stood and kissed him between the eyes."
          ]
        },
        {
          "title": "The poisoned sheep",
          "paragraphs": [
            "A woman of the Jews of Khaybar, Zaynab bint al-Harith, the wife of Sallam ibn Mishkam, gave the Prophet (peace be upon him) a roasted, poisoned sheep. When he bit into its foreleg, the foreleg told him it was poisoned, so he stopped eating. He called her and questioned her and she admitted it, saying: I wanted, if you were a prophet, that it would not harm you, and if you were someone else, we would be rid of you. He (peace be upon him) pardoned her.",
            "It is said that Bishr ibn al-Bara' ibn Ma'rur was among those who ate from it and died, and so he put her to death for him."
          ]
        },
        {
          "title": "Fadak and Wadi al-Qura",
          "paragraphs": [
            "When the people of Fadak heard what the Messenger of Allah (peace be upon him) had done to the people of Khaybar they sent asking for peace and he accepted. Fadak was among what the Muslims had not charged with horses or camels, so he (peace be upon him) used it where Allah showed him and did not divide it.",
            "He returned to Madinah by Wadi al-Qura and took it, and it is said that he fought there, and Allah knows best."
          ]
        },
        {
          "title": "The Umra of Fulfilment",
          "paragraphs": [
            "In Dhul-Qa'da the Prophet (peace be upon him) set out for the Umra of Fulfilment, which he had agreed upon with Quraysh. Some call it the Umra of Retribution, and both are right. He traveled until he reached Makkah, performed Umra, circled the House and came out of ihram, and after leaving ihram he married Maymuna bint al-Harith, the Mother of the Believers.",
            "When the three days were complete the idolaters sent Ali (may Allah be pleased with him) to say: Leave our town. They had left Makkah when he arrived. So he (peace and blessings be upon him) left, consummated his marriage with Maymuna at Sarif and returned to Madinah, supported and victorious."
          ]
        },
        {
          "title": "Lessons from Khaybar and the Umra of Fulfilment",
          "paragraphs": [
            "In Khaybar the fruit of the Treaty of Hudaybiyya appeared: the truce gave the Muslims a back safe from Quraysh so they could devote themselves to Khaybar, and its spoils were divided only among the people of Hudaybiyya, as fulfilment of the Pledge of Ridwan and honour for those who stood firm on the day of the tree.",
            "In the Umra of Fulfilment the state kept its word to the letter: three days and no more, then leaving when they asked. Keeping the terms that had been bitter yesterday became strength today, and people entered the religion of Allah seeing a state that does not break a contract."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-fath-makkah": {
    "title": "The Conquest of Makkah",
    "plainLesson": { "text": "Quraysh broke the Treaty of Hudaybiyya by helping Banu Bakr against Khuza'a, so the Prophet (peace be upon him) marched on Makkah with ten thousand on the tenth of Ramadan of the year 8. He entered it granting its people safety, circled the House and ordered the images removed from it, returned the key of the Ka'ba to Uthman ibn Talha, and forgave those who had harmed him for years." },
    "lesson": { "text": "The course of the conquest of Makkah: Quraysh breaking the treaty, secret preparation, the night of the fires and Abu Sufyan's amnesty, entering Makkah, the day of the conquest in the Sacred Mosque, what followed in pardon and expeditions, and its lessons. The course of the fighting is in the Battles screen of this app.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "The conquest of Makkah is a landmark in raising the word of Allah and completing His religion, and it is the fruit of the Treaty of Hudaybiyya. This lesson tells it: how Quraysh broke the pact, how the Prophet (peace be upon him) set out in secret, and how he entered Makkah and what he did on the day of the conquest. The details of the fighting at al-Khandama are in the Battles screen of this app.",
      "chapters": [
        {
          "title": "Breaking the pact",
          "paragraphs": [
            "In the year of Hudaybiyya Khuza'a entered the pact of the Messenger of Allah (peace be upon him) and Banu Bakr entered the pact of Quraysh, and people were safe from each other. The term was not complete when Nawfal ibn Mu'awiya ad-Dili, with those of Banu Bakr who obeyed him, attacked Khuza'a by night at a water of theirs called al-Watir, over old blood-feuds from the days of ignorance. Quraysh helped Banu Bakr against Khuza'a with weapons, and some of them joined in secretly, and they killed a man of Khuza'a called Munabbih, so the pact of Quraysh was broken by that.",
            "Amr ibn Salim al-Khuza'i and Budayl ibn Warqa' went with a group of Khuza'a to the Messenger of Allah (peace be upon him), told him what had happened and asked for help. He answered them and gave them the glad tiding of victory. Quraysh regretted it and sent Abu Sufyan to strengthen the pact and extend the term. He entered Madinah and the Prophet (peace be upon him) did not say a word to him, his daughter Umm Habiba would not let him sit on the bed of the Messenger of Allah (peace be upon him), Umar spoke harshly to him, and he went back without achieving anything."
          ]
        },
        {
          "title": "Preparing in secret",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) began preparing to go to Makkah and asked Allah to blind Quraysh to the news, and He answered him. Hatib ibn Abi Balta'a wrote a letter to the people of Makkah informing them of his coming and sent it with a woman. Allah informed His Prophet of it, so he sent Ali, az-Zubayr and al-Miqdad, who brought the woman back from Rawdat Khakh and took the letter from her. Hatib had interpreted it as a benefit to himself, and the Prophet (peace be upon him) accepted his excuse and believed him because he was one of the people of Badr.",
            "He (peace be upon him) set out on the tenth of Ramadan with ten thousand fighters from the Emigrants, the Ansar and the Arab tribes, leaving Abu Ruhm Kulthum ibn Husayn in charge of Madinah. His uncle al-Abbas met him at Dhu al-Hulayfa, or it is said at al-Juhfa, and became Muslim. His cousin Abu Sufyan ibn al-Harith and Abdullah ibn Abi Umayya came as Muslims, Umm Salama interceded for them and he accepted them, and they became Muslims in the fullest sense. He fasted until he reached a water called al-Kadid, then broke his fast after the afternoon prayer on his mount so the people could see, and allowed them to break the fast, then made it firm for them."
          ]
        },
        {
          "title": "The night of the fires",
          "paragraphs": [
            "The Prophet (peace be upon him) camped at Marr az-Zahran and spent the night there, and Allah blinded Quraysh to the news. Abu Sufyan ibn Harb, Budayl ibn Warqa' and Hakim ibn Hizam went out spying, and when they saw the fires they did not recognize them. Al-Abbas rode the mule of the Messenger of Allah (peace be upon him) looking for someone to tell the people of Makkah before morning, and he heard their voices and knew them. He said to Abu Sufyan: Woe to you, this is the Messenger of Allah (peace be upon him) among the people, and the morning of Quraysh is bad! If he gets hold of you he will kill you, but ride behind me and accept Islam. He rode behind him and he took him away.",
            "In the morning the Prophet (peace be upon him) offered him Islam and he accepted. Al-Abbas said: Messenger of Allah, Abu Sufyan loves honour. He (peace be upon him) said: Whoever enters the house of Abu Sufyan is safe, whoever shuts his door is safe, and whoever enters the Sacred Mosque is safe. He ordered al-Abbas to make him stand at the edge of the mountain to see the armies of Islam as they passed him."
          ]
        },
        {
          "title": "Entering Makkah",
          "paragraphs": [
            "The Prophet (peace be upon him) put Abu Ubayda ibn al-Jarrah in charge of the vanguard, Khalid ibn al-Walid on the right wing and az-Zubayr ibn al-Awwam on the left, and he himself was in the center. He had given the banner to Sa'd ibn Ubada, and word reached him that Sa'd had said to Abu Sufyan as he passed: Today is the day of slaughter, today the sanctity is made lawful. So he (peace be upon him) said: Rather this is a day on which the Ka'ba is honoured, and ordered the banner taken from him and given to az-Zubayr, or it is said Ali, which is better known.",
            "Ikrima ibn Abi Jahl, Safwan ibn Umayya and Suhayl ibn Amr had gathered a force at al-Khandama, and Khalid passed by them and fought them. Three of the Muslims were killed and thirteen of the idolaters, and the rest fled. The Messenger of Allah (peace be upon him) entered Makkah riding his she-camel with a helmet on his head, his head nearly touching the front of the saddle in humility before his Lord, the Mighty and Majestic. Some scholars held that it was taken by treaty and not by force because of this general amnesty, and others held that it was taken by force because of what happened at al-Khandama."
          ]
        },
        {
          "title": "The day of the conquest in the Sacred Mosque",
          "paragraphs": [
            "The Prophet (peace be upon him) washed in the house of Umm Hani and prayed eight rak'as, saying the salam after each two; some say it was the forenoon prayer and some the dawn prayer. Then he went to the House and performed the arrival circling without sa'i, called for the key and entered the House, and ordered the images removed and erased from it. Bilal gave the call to prayer that day from the top of the Ka'ba. Then he returned the key to Uthman ibn Talha and confirmed them in the custodianship.",
            "He gave the people general safety except a few named persons whose blood he declared forfeit for what they had done before, some of whom were killed and the rest given safety. On the next day he gave a sermon and explained the sanctity of Makkah, that it was not made lawful for anyone before him and would not be made lawful for anyone after him, and that it had been made lawful to him for an hour of the day, and it is unlawful again after that hour. The conquest was ten nights before the end of Ramadan."
          ]
        },
        {
          "title": "After the conquest",
          "paragraphs": [
            "The Prophet (peace be upon him) sent expeditions to the Arab clans around Makkah calling them to Islam, and sent Khalid to Banu Jadhima. When he called them they said: We have turned away (from our religion), and did not know how to say we have accepted Islam, so he killed them. The Messenger of Allah (peace be upon him) paid their blood-money and disowned what he did to them. He also sent Khalid to al-Uzza, a house venerated by Quraysh, Kinana and all of Mudar, and he destroyed it.",
            "Ikrima ibn Abi Jahl had fled toward Yemen, and his wife Umm Hakim bint al-Harith, who was a Muslim, caught up with him and brought him back under the safety of the Messenger of Allah (peace be upon him), and he became Muslim and a good one. Safwan ibn Umayya fled and Umayr ibn Wahb brought him back under the safety of the Messenger of Allah (peace be upon him), who gave him four months, and before they passed he became Muslim and a good one (may Allah be pleased with him)."
          ]
        },
        {
          "title": "Lessons from the conquest",
          "paragraphs": [
            "In the conquest is the lesson of pardon when one has power: the Prophet (peace be upon him) entered the city that had driven him out and fought him for twenty years and gave its people general safety. He returned the key of the Ka'ba to its people and did not change the custodianship, so his pardon was more likely to win the hearts of the people of Makkah than his sword.",
            "It also shows that keeping a pact and breaking it have different outcomes: Quraysh broke the Treaty of Hudaybiyya and breaking it became the cause of the entry into Makkah, whereas had the pact stood people would have been safe from each other until its term was complete. And it holds the lesson of humility in victory, for the head of the Prophet (peace be upon him) nearly touched the saddle the day he entered."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-hunayn": {
    "title": "Hunayn and Ta'if",
    "plainLesson": { "text": "When news of the conquest of Makkah reached Hawazin, Malik ibn Awf gathered them, and the Prophet (peace be upon him) met them at Hunayn in Shawwal of the year 8. The Muslims turned back at first and then rallied, Allah cast fear into the hearts of Hawazin and they were routed. The Prophet besieged Thaqif at Ta'if, then withdrew to al-Ji'rana, where a delegation of Hawazin came as Muslims and he returned their dependants, who numbered six thousand." },
    "lesson": { "text": "The Battle of Hunayn, the siege of Ta'if and the division at al-Ji'rana: Hawazin's preparation, the day of Hunayn and the steadfastness of the Prophet (peace be upon him), the siege of Ta'if, returning the dependants of Hawazin, winning over the hearts of the chiefs of Quraysh, and lessons of the expedition. The course of the fighting is in the Battles screen of this app.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "Hunayn was an encounter in which numbers pleased their owners and they were tried by it, and then victory came through steadfastness and not through numbers. This lesson is about its course: Hawazin and Thaqif, the day of Hunayn, the siege of Ta'if, and the story of the Hawazin dependants at al-Ji'rana. The details of the fighting are in the Battles screen of this app.",
      "chapters": [
        {
          "title": "Hawazin prepares",
          "paragraphs": [
            "When news of the conquest of Makkah reached Hawazin, Malik ibn Awf an-Nasri gathered them, and Thaqif joined him along with his people Banu Nasr, Banu Jusham, Banu Sa'd ibn Bakr and some of Banu Hilal. They brought their livestock and women along so they would not flee.",
            "Duraid ibn as-Simma, the elder of Banu Jusham, whom they had carried in a litter because of his age, seeking blessing in his opinion, objected to this. He said: If it is for you it will not help you, and if it is against you, a routed man cannot be turned back by anything. He urged them to fight only in their own country, but they refused him and followed the opinion of Malik ibn Awf."
          ]
        },
        {
          "title": "The march and Dhat Anwat",
          "paragraphs": [
            "The Prophet (peace be upon him) sent Abdullah ibn Abi Hadrad al-Aslami to find out the news of the people, and prepared to meet them. He borrowed coats of mail from Safwan ibn Umayya, a hundred or, it is said, four hundred, and borrowed money from him, and marched with the ten thousand who had been with him at the conquest and two thousand of the freed men of Makkah. Safwan attended Hunayn with him while still an idolater. This was in Shawwal of that year, and he left Attab ibn Asid, who was about twenty years old, in charge of Makkah.",
            "On the way he passed a tree the idolaters venerated called Dhat Anwat, and some of them said: Make for us a Dhat Anwat as they have a Dhat Anwat. He said: By Him in whose hand is my soul, you have said as the people of Moses said: Make for us a god as they have gods. You will follow the ways of those before you."
          ]
        },
        {
          "title": "The day of Hunayn",
          "paragraphs": [
            "The Prophet (peace be upon him) reached Hunayn, a downward valley among the valleys of Tihama, where Hawazin had hidden in ambush. They charged the Muslims in the dimness of dawn like one man, and the Muslims fled, none turning to another. Some of them had said: We will not be defeated today for being few. That is the word of Allah: “Allah hath given you victory on many fields and on the day of Huneyn, when ye exulted in your multitude but it availed you naught, and the earth, vast as it is, was straitened for you; then ye turned back in flight.” [At-Tawbah: 25]",
            "The Messenger of Allah (peace be upon him) stood firm and did not flee, with Abu Bakr, Umar, Ali, his uncle al-Abbas and his sons al-Fadl and Qutham, and others. He rode his mule, driving it toward the face of the enemy while al-Abbas held its bridle, and he called out his name, saying: I am the Prophet, there is no lie; I am the son of Abd al-Muttalib. Then he ordered al-Abbas, who had a loud voice, to call: O company of the Ansar, O people of the tree! When the Muslims heard it as they were fleeing they turned back saying: At your service! until about a hundred gathered around him and faced Hawazin. Allah cast fear into their hearts, and he (peace be upon him) threw a handful of pebbles at them and they were routed. The Muslims pursued them, killing and capturing, and he took their property and families."
          ]
        },
        {
          "title": "Awtas and the toll",
          "paragraphs": [
            "Some groups of Hawazin withdrew to Awtas, so the Prophet (peace be upon him) sent Abu Amir al-Ash'ari against them, with his nephew Abu Musa al-Ash'ari carrying the banner of the Muslims. Abu Amir was killed by an arrow, and Abu Musa killed his killer, or it is said his killer became Muslim afterward, and the Prophet (peace be upon him) asked forgiveness for Abu Amir.",
            "Abu Amir was the fourth of four Muslims who were martyred on the day of Hunayn, while a great many of the idolaters were killed. In this expedition he (peace be upon him) said: Whoever kills a man has his spoils."
          ]
        },
        {
          "title": "The siege of Ta'if",
          "paragraphs": [
            "When his army was routed, Malik ibn Awf entered the fortress of Ta'if with Thaqif. The Prophet (peace be upon him) came to them and besieged them, for twenty-odd nights it is said, or for some ten nights. In the Sahih, from Anas ibn Malik, they besieged them for forty days. They held out and defended themselves and killed a number of Muslims with arrows and other things.",
            "The Prophet (peace be upon him) destroyed many of their visible properties and cut their grapevines, and nothing was gained from their stronghold, so he turned away from them and came to al-Ji'rana."
          ]
        },
        {
          "title": "The Hawazin dependants at al-Ji'rana",
          "paragraphs": [
            "A delegation of Hawazin came to him at al-Ji'rana as Muslims before he had divided the spoils, and he gave them the choice between their dependants and their property. They chose the dependants, and he (peace be upon him) said: What belongs to me and to Banu Abd al-Muttalib is yours, and the Emigrants and the Ansar said: What belongs to us belongs to the Messenger of Allah (peace be upon him). Al-Aqra' ibn Habis, Uyayna ibn Hisn and their people refused until he satisfied them and compensated them.",
            "The dependants were returned to Hawazin, six thousand of them, among them ash-Shayma' bint al-Harith of Banu Sa'd, who was his foster sister. He honoured her and gave to her, and she went back to her country, choosing that."
          ]
        },
        {
          "title": "The division and winning hearts",
          "paragraphs": [
            "The Prophet (peace be upon him) divided the spoils among the Muslims and won over a number of the chiefs of Quraysh and others, giving a man a hundred camels or fifty, and giving Safwan ibn Umayya three hundred camels. Some of the Ansar complained, and when it reached him he addressed them alone and reminded them of what Allah had honoured them with, of belief in him and of what Allah had enriched them with after poverty and joined them together after enmity. They were content and their souls were at ease, may Allah be pleased with them.",
            "Dhu al-Khuwaysira at-Tamimi criticized his division, and he (peace be upon him) overlooked it and was forbearing, and forbade the one who intended to kill him. He appointed Malik ibn Awf an-Nasri over those of his people who became Muslim, for he had become Muslim and a good one. Then the Prophet (peace be upon him) performed Umra from al-Ji'rana and returned to Madinah, and Attab ibn Asid led the people in Hajj that year, the first of the Muslim governors to lead the people in Hajj."
          ]
        },
        {
          "title": "Lessons from Hunayn",
          "paragraphs": [
            "In Hunayn is the lesson that numbers do not avail: some Muslims said, We will not be defeated today for being few, and the first thing that happened was a rout, and victory came through the steadfastness of the Prophet (peace be upon him) and those who stood firm with him. So Allah revealed verses that are recited, warning against pride in numbers.",
            "In al-Ji'rana is the lesson of mercy toward families and dependants: he returned six thousand captives to their people with a single word, honoured his foster sister, and won over the hearts of the newly Muslim with gifts until they were firm. So politics in his hands (peace be upon him) was mercy and winning hearts, not collecting and revenge."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-tabuk": {
    "title": "The Expedition of Tabuk",
    "plainLesson": { "text": "In Rajab of the year 9 the Prophet (peace be upon him) called the people to fight the Romans and told them plainly of the expedition so they could prepare. He set out with about thirty thousand for Tabuk in a year of drought and did not meet any fighting, made peace with the lord of Ayla and Ukaydir of Dumat, and returned in Ramadan. It was the last of his expeditions (peace be upon him), and Allah revealed most of Surat at-Tawbah about it." },
    "lesson": { "text": "The expedition of Tabuk, the last of the Prophet's expeditions (peace be upon him): its cause, the Army of Hardship and Uthman's spending, Ali's deputyship over the people of Madinah, the weepers and those who stayed behind, the road through al-Hijr, the peace made at Tabuk, the demolition of the Mosque of Dirar, and its lessons. The course of the march and fighting is in the Battles screen of this app.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "Tabuk was the expedition of hardship and the last expedition of the Prophet (peace be upon him), and most of Surat at-Tawbah was revealed during it. This lesson covers its course: why he announced the expedition openly, how the army prepared, who stayed behind and who repented, and what happened at Tabuk. The details of the march and fighting are in the Battles screen of this app, which has its own lesson.",
      "chapters": [
        {
          "title": "The call to fight the Romans",
          "paragraphs": [
            "When Allah revealed to His Messenger His words about the People of the Book who do not follow the religion of truth until they pay the tribute, the Messenger of Allah (peace be upon him) called on the people of Madinah and the Bedouin around them to fight and informed them of the campaign against the Romans, in Rajab of the year 9.",
            "It was his habit (peace be upon him) never to intend an expedition without hinting at another, except this expedition, for which he told them plainly so they could prepare, because of the strength and number of the enemy. It came when the fruit was ripe in a year of drought, and the Muslims prepared."
          ]
        },
        {
          "title": "The Army of Hardship",
          "paragraphs": [
            "Uthman ibn Affan (may Allah be pleased with him) spent a great deal of money on this army, the Army of Hardship: it is said a thousand dinars, and some say he provided a thousand camels and a hundred horses and equipped them fully so that they lacked not even a hobble or a bridle (may Allah be pleased with him).",
            "He (peace be upon him) marched with about thirty thousand and left Muhammad ibn Maslama in charge of Madinah, or it is said Siba' ibn Urfuta, or Ali ibn Abi Talib, and the sound view is that Ali was his deputy over the women and children. When the hypocrites annoyed him and said that he had left him with the women and children, he caught up with the Messenger of Allah (peace be upon him) and complained to him, and he said: Are you not pleased to be to me as Aaron was to Moses? Except that there is no prophet after me."
          ]
        },
        {
          "title": "The weepers and those who stayed behind",
          "paragraphs": [
            "The women and children stayed behind the Messenger of Allah (peace be upon him), along with those men whom Allah excused, who could not find a mount to ride or provisions to suffice them. Among them were the weepers, seven men who went back weeping because they found nothing to carry them.",
            "Hypocrites stayed behind out of disbelief and stubbornness, about eighty men, and some sinners stayed behind, among them Murara ibn ar-Rabi', Ka'b ibn Malik and Hilal ibn Umayya, and then Allah turned to them in forgiveness fifty nights after the Prophet (peace be upon him) returned."
          ]
        },
        {
          "title": "The road through al-Hijr",
          "paragraphs": [
            "He (peace be upon him) went on and on his way passed al-Hijr, the dwellings of Thamud. He ordered them not to enter the houses of its people unless they were weeping, not to drink except from the well of the she-camel, and that whatever they had kneaded with water from elsewhere they should feed to the camels. He passed through it covering his face."
          ]
        },
        {
          "title": "At Tabuk",
          "paragraphs": [
            "He (peace be upon him) reached Tabuk, where there was a spring trickling a little water, which increased by his blessing. In this expedition the blessing of his prayer was seen in multiplying food until they filled every vessel in the army, and when they were thirsty he prayed to Allah and a cloud came and rained, and they drank until they were satisfied and carried water, then found that it had not passed beyond the army.",
            "When he reached Tabuk he met no fighting, and he saw that their entering the land of Syria in that year would be hard on them, so he decided to return. He made peace with Yuhanna ibn Ru'ba, the lord of Ayla, and sent Khalid ibn al-Walid to Ukaydir, the lord of Dumat. He was brought and he made peace with him too and sent him back."
          ]
        },
        {
          "title": "Demolishing the Mosque of Dirar and returning",
          "paragraphs": [
            "After his return he (peace be upon him) ordered the Mosque of Dirar demolished. Malik ibn ad-Dukhshum, brother of Banu Salim, one of the men of Badr, demolished it, with another man about whom there is disagreement. It is the mosque Allah forbade His Messenger to ever stand in.",
            "His return from this expedition was in Ramadan of the year 9, and Allah revealed most of Surat at-Tawbah about it and rebuked those who stayed behind from him. The Almighty said: “It is not for the townsfolk of Al-Madinah and for those around them of the wandering Arabs so stay behind the messenger of Allah and prefer their lives to his life. That is because neither thirst nor toil nor hunger afflicteth them in the way of Allah, nor step they any step that angereth the disbelievers, nor gain they from the enemy a gain, but a good deed is recorded for them therefor. Lo! Allah loseth not the wages of the good.” [At-Tawbah: 120] Then He said: “And the believers should not all go out to fight. Of every troop of them, a party only should go forth, that they (who are left behind) may gain sound knowledge in religion, and that they may warn their folk when they return to them, so that they may beware.” [At-Tawbah: 122]"
          ]
        },
        {
          "title": "Lessons from Tabuk",
          "paragraphs": [
            "In Tabuk is the lesson of honesty when hardship is severe: the army set out in heat, hardship and distance, and the truthful became distinct from the hypocrite. Whoever stayed behind but was truthful and then repented, like Ka'b ibn Malik, was among those whom Allah accepted after fifty nights.",
            "It also teaches that victory is not measured by a battle: the Prophet (peace be upon him) met no fighting and returned with the peace of the people of Ayla and Dumat and with an awe established for the state on the edges of Syria. So Tabuk was the last of his expeditions, a declaration of the height of the word of Islam."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-wufud": {
    "title": "The Year of Delegations",
    "plainLesson": { "text": "After the conquest of Makkah and Tabuk, delegations came to the Prophet (peace be upon him) one after another, submitting to Islam, and people entered the religion of Allah in crowds, so that the ninth and tenth years were called the Year of Delegations. Among the best known were the delegation of Thaqif and that of Hawazin, and the Prophet (peace be upon him) sent Mu'adh to Yemen and messengers to the rulers of the lands." },
    "lesson": { "text": "The Year of Delegations: how the Arabs entered in crowds after the conquest, the story of the delegation of Thaqif and Urwa ibn Mas'ud, the destruction of al-Lat, the leadership of Uthman ibn Abi al-As, the sending of Mu'adh to Yemen, and lessons of the year.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "After the conquest of Makkah and the expedition of Tabuk the Arab tribes came to Madinah delegation after delegation declaring their Islam, until the last two years of the Prophet's life (peace be upon him) became known as the Year of Delegations. This lesson tells the story of that coming and of the best known delegation: Thaqif, the people of Ta'if.",
      "chapters": [
        {
          "title": "People entering in crowds",
          "paragraphs": [
            "Delegations came in succession to the Messenger of Allah (peace be upon him) in the year 9 and after, submitting to Islam, and they entered the religion of Allah in crowds, as the Almighty said: “When Allah's succour and the triumph cometh,” “And thou seest mankind entering the religion of Allah in troops,” “Then hymn the praises of thy Lord, and seek forgiveness of Him. Lo! He is ever ready to show mercy.” [An-Nasr: 1-3]",
            "He (peace be upon him) sent Mu'adh ibn Jabal to Yemen with Abu Musa al-Ash'ari (may Allah be pleased with them both), and sent messengers to the rulers of the lands calling them to Islam, and the call spread and the word was raised."
          ]
        },
        {
          "title": "Urwa ibn Mas'ud",
          "paragraphs": [
            "Urwa ibn Mas'ud, the chief of Thaqif, had come to the Messenger of Allah (peace be upon him) on his way back from Hunayn and Ta'if before he reached Madinah. He became Muslim and a good one, and asked his permission to go back to his people to call them to Allah, and he permitted him while fearing for him.",
            "When he went back to them and called them to Islam they shot him with arrows and killed him (may Allah be pleased with him). Then they regretted it and saw that they had no power to fight the Messenger of Allah (peace be upon him), so they sent their delegation to him."
          ]
        },
        {
          "title": "The delegation of Thaqif in Madinah",
          "paragraphs": [
            "The delegation of Thaqif came to the Messenger of Allah (peace be upon him) in Ramadan of the year 9, six in number. The first to see them was al-Mughira ibn Shu'ba ath-Thaqafi, who was grazing animals, and he came with them and taught them on the way how to greet him. Abu Bakr as-Siddiq got ahead of al-Mughira and gave the Prophet (peace be upon him) the glad tiding of their coming.",
            "He lodged them in the mosque and set up a tent for them in it. The envoy between them and him was Khalid ibn Sa'id ibn al-As, and food would come to them from the Prophet (peace be upon him) and they would not eat it until Khalid ate before them."
          ]
        },
        {
          "title": "The conditions and the demolition",
          "paragraphs": [
            "The delegation became Muslim and stipulated that their idol al-Lat be left with them and not demolished, but he did not agree. They asked that some prayers be lightened for them, and he did not agree. Then they asked that they not demolish their idol with their own hands, and he agreed to that.",
            "He sent with them Abu Sufyan Sakhr ibn Harb and al-Mughira ibn Shu'ba to demolish it, and it was demolished. The women of Thaqif took it hard and believed that harm would reach them from it, so al-Mughira fell down as if struck when he demolished it, by agreement between him and Abu Sufyan, to give them the impression that it was from it. Then he rose and rebuked and scolded them (may Allah be pleased with him), and they became Muslim and good Muslims."
          ]
        },
        {
          "title": "The youngest as leader",
          "paragraphs": [
            "The Prophet (peace be upon him) made Uthman ibn Abi al-As the imam of Thaqif, one of the six who came to him, though he was the youngest of them, because he saw how keen he was to recite the Qur'an and learn the obligations.",
            "He ordered him to take a muezzin who would not take a wage for his call to prayer, and to pray following the weakest of them. His choosing him despite his youth was a lesson that standing in this call is by knowledge and eagerness, not by age or rank."
          ]
        },
        {
          "title": "Lessons from the Year of Delegations",
          "paragraphs": [
            "In the Year of Delegations is the fruit of long patience: the tribes that fought yesterday came obediently today, among them Thaqif, which had been besieged and had killed their chief Urwa the day before, and Madinah opened its doors to them and brought them near.",
            "In the story of the delegation of Thaqif are the limits of bargaining in religion: the Prophet (peace be upon him) granted them what carried no harm, so he did not make them demolish their idol with their own hands, and he refused what contradicts Tawhid and prayer, so the truth stood firm and hearts came to him afterward."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-hajj-wadaa": {
    "title": "The Farewell Pilgrimage",
    "plainLesson": { "text": "The Prophet (peace be upon him) appointed Abu Bakr as leader of the Hajj in the year 9, then he performed Hajj himself in the year 10, the Farewell Pilgrimage, combining Hajj with Umra, and delivered a great sermon at Arafah heard by about forty thousand of his Companions, and made them witness that he had conveyed the message. Then he returned to Madinah, with Allah having completed His religion for him." },
    "lesson": { "text": "The Farewell Pilgrimage: Abu Bakr leading the Hajj in the year 9 and the revelation of Bara'a, then the Prophet's Hajj (peace be upon him) in the year 10: entering ihram at Dhu al-Hulayfa, entering Makkah, the day of Arafah and its sermon, Muzdalifa and Mina, and the sermon of the second day of the sacrifice.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "The Farewell Pilgrimage is the only Hajj the Prophet (peace be upon him) performed after the Hijra, in which he bade the people farewell and made them witness that he had conveyed. This lesson gives its historical course as it appears in the Seerah, while the rulings of the rites have their own section in the app.",
      "chapters": [
        {
          "title": "The Hajj of as-Siddiq in the year 9",
          "paragraphs": [
            "The Prophet (peace be upon him) sent Abu Bakr as-Siddiq (may Allah be pleased with him) as leader of the Hajj in the year 9, and sent Ali (may Allah be pleased with him) after him with Surat Bara'a: that after this year no idolater may perform Hajj, nor anyone circle the House naked, and that the covenant of anyone who had one be cast back to him, except one with a fixed covenant, whose covenant stands until its term.",
            "So from that year Makkah was cleansed of the rites of the days of ignorance, and the Sacred House was made ready for the Hajj of the Prophet (peace be upon him) in the following year."
          ]
        },
        {
          "title": "Leaving Madinah",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) prayed the noon prayer on Thursday, six days before the end of Dhul-Qa'da of the year 10, in Madinah, then set out with the Muslims with him from the people of Madinah and the Bedouin who had gathered. He prayed the afternoon prayer at Dhu al-Hulayfa two rak'as and spent the night there.",
            "One came to him from his Lord while he was in the valley of al-Aqiq ordering him to say in this Hajj of his: Hajj in Umra. In the morning he told the people, then he washed, prayed two rak'as in the mosque and entered ihram for Hajj and Umra together, combining them, and drove the sacrificial animals from Dhu al-Hulayfa, and ordered whoever had sacrificial animals with him to enter ihram as he had."
          ]
        },
        {
          "title": "Entering Makkah",
          "paragraphs": [
            "He (peace be upon him) went on with the people before him, behind him, to his right and left, nations beyond counting, every one of whom had come to follow him. When he reached Makkah he performed the arrival circling, then ran between as-Safa and al-Marwa, and ordered those who had not driven animals to turn their Hajj into Umra and come fully out of ihram, then enter ihram for Hajj at the time of leaving for Mina.",
            "Ali (may Allah be pleased with him) came from Yemen with a sacrificial animal, and the Prophet (peace be upon him) said to him: With what did you enter ihram? He said: With the same as the Prophet (peace be upon him). He said: I drove the animals and combined. And he included him in his sacrifice, which came to a hundred camels."
          ]
        },
        {
          "title": "The day of Arafah",
          "paragraphs": [
            "He (peace be upon him) went out to Mina and spent the night of Friday, the ninth of Dhul-Hijja, there, then in the morning went on to Arafah and gave a great sermon under an acacia, which about forty thousand of his Companions (may Allah be pleased with them all) attended. He combined the noon and afternoon prayers, then stood at Arafah.",
            "Then he spent the night at Muzdalifa, combining the sunset and night prayers, and in the morning prayed the dawn prayer at its very first time. Then before sunrise he went on to Mina and threw the stones at Jamrat al-Aqaba, sacrificed and shaved, then returned and circled the House with the obligatory circling, which is the circling of Ifada, and then came out of all that had been forbidden to him."
          ]
        },
        {
          "title": "I have conveyed the message",
          "paragraphs": [
            "He (peace be upon him) also gave a great sermon on the second day of the sacrifice, and counselled, warned and cautioned, and made them witness over themselves that he had conveyed the message.",
            "So we testify that he conveyed the message, fulfilled the trust and advised the nation (peace be upon him). Then he headed back to Madinah, Allah having completed His religion for him, and this Hajj was called the Farewell Pilgrimage because he bade the people farewell in it and did not perform Hajj after it."
          ]
        },
        {
          "title": "Lessons from the Farewell Pilgrimage",
          "paragraphs": [
            "In the Farewell Pilgrimage is the picture of the completed nation: the House that twenty years before had been full of idols was circled by about forty thousand who followed the Messenger of Allah (peace be upon him), associating nothing with Allah.",
            "And in it is the trust of conveying to the last breath: he gathered them, made them witness over themselves, and left them on the clear white path, so his last meeting with the people was in the noblest place and the noblest day."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  },
  "seerah-wafat": {
    "title": "The Death of the Prophet (peace be upon him)",
    "plainLesson": { "text": "The Prophet (peace be upon him) fell ill in Rabi' al-Awwal of the year 11 and was ill in the house of Aisha. He ordered Abu Bakr to lead the people in prayer, and he was taken in the forenoon of Monday at the age of sixty-three according to the sound view. He was prayed over by individuals and buried in the room of Aisha (may Allah be pleased with her)." },
    "lesson": { "text": "The last days of the Prophet's life (peace be upon him): the start of his pain, Abu Bakr leading the prayer, the day of his death, Umar's stand and Abu Bakr's sermon, the washing, shrouding and prayer over him, and his burial in the room of Aisha.", "reference": "Sources are listed at the end of the lesson" },
    "lecture": {
      "intro": "The Seerah ends with the death of the Prophet (peace be upon him) in Rabi' al-Awwal of the year 11 after the Hijra. This lesson is about his last days, how the nation took leave of its Prophet, and how Abu Bakr as-Siddiq (may Allah be pleased with him) steadied it.",
      "chapters": [
        {
          "title": "The start of the illness",
          "paragraphs": [
            "After the Farewell Pilgrimage he (peace be upon him) stayed in Madinah for the rest of Dhul-Hijja, Muharram and Safar, then his illness began in the house of Maymuna on a Thursday. It was a pain in his noble head, and what came over him most was headache (peace and blessings be upon him).",
            "Even so he went round his wives until it became hard for him, so he asked their permission to be nursed in the house of Aisha (may Allah be pleased with her) and they allowed him. He stayed ill for twelve days, and it is said fourteen."
          ]
        },
        {
          "title": "Abu Bakr leads the people",
          "paragraphs": [
            "As-Siddiq (may Allah be pleased with him) led the people in prayer by the explicit order of the Prophet (peace be upon him), who had exempted him from the army of Usama, which he had prepared for Syria. The Prophet (peace be upon him) prayed behind as-Siddiq sitting.",
            "The army of Usama had been equipped to fight the Romans, and when the illness came they waited to see what would happen with him (peace be upon him)."
          ]
        },
        {
          "title": "Monday",
          "paragraphs": [
            "He (peace be upon him) was taken in the forenoon of Monday in Rabi' al-Awwal. The well known view is that it was the twelfth of it, and it is said the first, or the second, or otherwise. His age on the day he died was sixty-three according to the sound view, and it is said sixty, and it is said sixty-five.",
            "The calamity of his death was severe (peace be upon him) and the matter was grave. Umar ibn al-Khattab (may Allah be pleased with him) denied it and said: He has not died, and he will return as Moses returned to his people, and the people were in turmoil."
          ]
        },
        {
          "title": "The sermon of as-Siddiq",
          "paragraphs": [
            "Then Abu Bakr (may Allah be pleased with him) came, straightened the crookedness and spoke out with the truth. He addressed the people and recited to them: “Muhammad is but a messenger, messengers (the like of whom) have passed away before him. Will it be that, when he dieth or is slain, ye will turn back on your heels? He who turneth back on his heels doth no hurt to Allah, and Allah will reward the thankful.” [Al Imran: 144] It was as though the people had never heard it before, and there was no one who did not recite it.",
            "Then the Muslims gathered in the Saqifa of Banu Sa'ida, and the matter of the caliphate went to Abu Bakr (may Allah be pleased with him). The Muslims pledged to him there, then he came and the people pledged to him in the general pledge on the pulpit."
          ]
        },
        {
          "title": "The washing and shrouding",
          "paragraphs": [
            "They began to prepare the Messenger of Allah (peace be upon him) and washed him in his shirt. Those who took charge were his uncle al-Abbas, his son Qutham, Ali ibn Abi Talib, Usama ibn Zayd and his freedman Shuqran pouring the water, and Aws ibn Khawli al-Ansari, of the people of Badr, helped (may Allah be pleased with them all).",
            "They shrouded him in three white cotton garments from Sahul, with no shirt among them."
          ]
        },
        {
          "title": "The prayer over him and the burial",
          "paragraphs": [
            "They prayed over him one by one. The first to pray over him was his uncle al-Abbas, then Banu Hashim, then the Emigrants, then the Ansar, then the rest of the people. When the men had finished the boys prayed, then the women.",
            "He (peace be upon him) was buried on Tuesday, or it is said in the last part of the night before Wednesday, in the place where he died, in the room of Aisha (may Allah be pleased with her), which today is inside the Prophet's Mosque in Madinah."
          ]
        },
        {
          "title": "Lessons from the death",
          "paragraphs": [
            "In his death (peace be upon him) is the lesson that men die and the religion remains: Abu Bakr straightened the crookedness with a single verse that reminded the nation that worship is for Allah and no one besides Him.",
            "And in the prayer over him by individuals without an imam is a scene that does not recur: no one wished to step ahead of him even when dead, so the people prayed over him group by group, bidding farewell to the best of those who walked on the earth."
          ]
        }
      ],
      "sources": [
        "Ibn Kathir, al-Fusul fi Sirat al-Rasul"
      ]
    }
  }
};
