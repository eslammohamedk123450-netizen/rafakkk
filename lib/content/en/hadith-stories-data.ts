// English overlay for lib/content/hadith-stories-data.ts.
// The Arabic story pages are verbatim hadith texts (isnad stripped); this English text is our own
// translation, labeled "translated by Rafeeq Al-Darb" in each story's reference. The app's grading and
// source naming stay as they are in the Arabic. Quran verses inside pages use the Pickthall
// translation, labeled in the ayah reference.
import type { DeepPartial } from "@/lib/i18n/localize";
import type { QuranStory } from "../stories-data";

export const EN: Record<string, DeepPartial<QuranStory>> = {
  "ghulam-rahib": {
    title: "The Boy and the Monk",
    reference: "Sahih Muslim · hadith 3005 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "The king and the sorcerer",
        text: "There was a king among those who came before you, and he had a sorcerer. When the sorcerer grew old, he said to the king: I have grown old, so send me a boy to teach him sorcery. The king sent him a boy to teach, and on the boy's way there was a monk. The boy sat with him and heard his words, and they pleased him. Whenever he went to the sorcerer he would pass by the monk and sit with him, and when he came to the sorcerer, the sorcerer would beat him. He complained of that to the monk, who said: When you fear the sorcerer, say: my family kept me. And when you fear your family, say: the sorcerer kept me.",
      },
      {
        title: "The great beast",
        text: "While things were like that, he came upon a great beast that was blocking the people's way. He said: Today I will know whether the sorcerer is better or the monk is better. He took a stone and said: O Allah, if the affair of the monk is dearer to You than the affair of the sorcerer, then kill this beast so the people may pass. He threw it and killed the beast, and the people went on. He came to the monk and told him, and the monk said to him: O my son, today you are better than me. Your affair has reached what I see, and you will be tried. If you are tried, do not point to me.",
      },
      {
        title: "I do not heal anyone",
        text: "The boy used to cure the blind from birth and the leper, and to treat the people of all their ailments. A courtier of the king who had gone blind heard of him and came to him with many gifts, saying: Everything here is yours if you heal me. He said: I do not heal anyone; it is only Allah who heals. If you believe in Allah, I will supplicate Allah and He will heal you. So he believed in Allah, and Allah healed him. He came to the king and sat with him as he used to sit, and the king said to him: Who restored your sight? He said: My Lord. He said: And do you have a lord other than me? He said: My Lord and your Lord is Allah. So the king seized him and kept torturing him until he pointed to the boy. The boy was brought, and the king said to him: O my son, your sorcery has reached the point that you cure the blind from birth and the leper, and you do this and that. He said: I do not heal anyone; it is only Allah who heals. So he seized him and kept torturing him until he pointed to the monk. The monk was brought and told: Turn back from your religion. He refused, so the king called for a saw, placed the saw on the parting of his head, and split him until his two halves fell apart. Then the king's courtier was brought and told: Turn back from your religion. He refused, so the saw was placed on the parting of his head and he was split with it until his two halves fell apart. Then the boy was brought and told: Turn back from your religion. He refused.",
      },
      {
        title: "The mountain and the sea",
        text: "So the king handed him to a group of his companions and said: Take him to such-and-such a mountain, climb the mountain with him, and when you reach its peak, if he turns back from his religion, fine; otherwise throw him down. They took him and climbed the mountain with him, and he said: O Allah, suffice me against them in whatever way You will. The mountain shook with them and they fell, and the boy came walking back to the king. The king said to him: What did your companions do? He said: Allah sufficed me against them. So the king handed him to another group of his companions and said: Take him, carry him in a ship, and when you are in the middle of the sea, if he turns back from his religion, fine; otherwise throw him in. They took him, and he said: O Allah, suffice me against them in whatever way You will. The ship capsized with them and they drowned, and the boy came walking back to the king. The king said to him: What did your companions do? He said: Allah sufficed me against them.",
      },
      {
        title: "In the name of Allah, the Lord of the boy",
        text: "The boy said to the king: You will not kill me until you do what I command you. He said: And what is it? He said: Gather the people in one open place, crucify me on a trunk, then take an arrow from my quiver, place the arrow in the bow, and say: In the name of Allah, the Lord of the boy. Then shoot me, for if you do that, you will kill me. So the king gathered the people in one open place and crucified him on a trunk, then took an arrow from his quiver, placed the arrow in the bow, and said: In the name of Allah, the Lord of the boy. Then he shot him, and the arrow struck his temple. The boy put his hand on his temple where the arrow was, and died. The people said: We believe in the Lord of the boy, we believe in the Lord of the boy, we believe in the Lord of the boy.",
        ayah: {
          text: "(Self-)destroyed were the owners of the ditch Of the fuel-fed fire, When they sat by it, And were themselves the witnesses of what they did to the believers. They had naught against them save that they believed in Allah, the Mighty, the Owner of Praise, Him unto Whom belongeth the Sovereignty of the heavens and the earth; and Allah is of all things the Witness.",
          reference: "Surah Al-Buruj · verses 4-9 · Pickthall translation",
        },
      },
      {
        title: "The People of the Ditch",
        text: "The king was approached and told: Do you see what you were afraid of? By Allah, what you feared has befallen you: the people have believed. So he ordered ditches at the mouths of the roads, and they were dug, and fires were lit in them, and he said: Whoever does not turn back from his religion, throw him into it, or it was said to him: leap into it. They did so, until a woman came with a baby of hers, and she hesitated to fall into it. The boy said to her: O mother, be patient, for you are upon the truth.",
      },
    ],
    lessons: [
      {
        text: "Steadfastness on the truth: the boy was tried with the mountain, then the sea, then the arrow, and he never turned back from his religion, until through him all the people of the town believed.",
        application: "Hold to the truth even if you are alone, for your steadfastness may be the reason those around you are guided.",
      },
      {
        text: "The power of supplication: the boy was saved from neither the mountain nor the sea except by his supplication: O Allah, suffice me against them in whatever way You will. Supplication proved stronger than every plot.",
        application: "Begin your hard situations with supplication, and hand your affair to Allah; He will suffice you against what worries you.",
      },
      {
        text: "Attributing merit to Allah: the boy said to the blind man: I do not heal anyone; it is only Allah who heals. He was not deceived by the gift given to him.",
        application: "Attribute the merit to Allah in everything you do well; humility preserves the blessing and keeps self-admiration away from you.",
      },
    ],
  },
  "jurayj": {
    title: "Jurayj the worshipper",
    reference: "Sahih Muslim · hadith 2550 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "Three spoke in the cradle",
        text: "Only three spoke in the cradle: Jesus son of Mary, the companion of Jurayj, and Jurayj was a worshipping man who built a hermitage and stayed in it.",
      },
      {
        title: "O Lord, my mother or my prayer",
        text: "His mother came to him while he was praying and said: O Jurayj. He said: O Lord, my mother or my prayer. He went on with his prayer, and she left. The next day she came to him while he was praying and said: O Jurayj. He said: O Lord, my mother or my prayer. He went on with his prayer, and she left. The next day she came to him while he was praying and said: O Jurayj. He said: O Lord, my mother or my prayer. He went on with his prayer, and she said: O Allah, do not let him die until he looks at the faces of the prostitutes.",
      },
      {
        title: "The plot",
        text: "The Children of Israel talked among themselves about Jurayj and his worship, and there was a prostitute famed for her beauty. She said: If you wish, I will tempt him for you. She offered herself to him, but he did not turn to her. So she went to a shepherd who used to take shelter at his hermitage, enabled him from herself, and he lay with her. She became pregnant, and when she gave birth she said: It is from Jurayj.",
      },
      {
        title: "The infant clears Jurayj",
        text: "The people came to him, dragged him down, demolished his hermitage, and began beating him. He said: What is the matter with you? They said: You committed adultery with this prostitute and she gave birth from you. He said: Where is the baby? They brought him, and he said: Leave me until I pray. He prayed, and when he finished he came to the baby, poked his belly, and said: O boy, who is your father? He said: So-and-so the shepherd. The people turned to Jurayj, kissing him and rubbing against him for blessing, and said: We will rebuild your hermitage out of gold. He said: No; rebuild it out of clay as it was. And they did.",
      },
      {
        title: "Another infant speaks",
        text: "While a baby was nursing from his mother, a man passed by riding a fine beast, with a handsome appearance. His mother said: O Allah, make my son like this one. The baby left the breast, turned to him, looked at him, and said: O Allah, do not make me like him. Then he turned back to his breast and began to nurse. The narrator said: It is as if I am looking at the Messenger of Allah, peace and blessings be upon him, mimicking his nursing with his index finger in his mouth, sucking on it. He said: And they passed by a slave girl whom they were beating, saying: You committed adultery, you stole. And she was saying: Allah is sufficient for me, and He is the best disposer of affairs. His mother said: O Allah, do not make my son like her. He left the nursing, looked at her, and said: O Allah, make me like her. At that they went over the conversation between them. She said: A good-looking man passed by and I said: O Allah, make my son like him, and you said: O Allah, do not make me like him. Then they passed by this slave woman while they were beating her and saying: You committed adultery, you stole, and I said: O Allah, do not make my son like her, and you said: O Allah, make me like her. He said: That man was a tyrant, so I said: O Allah, do not make me like him. And as for this one, they say to her: you committed adultery, when she did not, and: you stole, when she did not, so I said: O Allah, make me like her.",
      },
    ],
    lessons: [
      {
        text: "The greatness of a mother's right: Jurayj was occupied with his prayer instead of answering his mother and said: O Lord, my mother or my prayer, three times. She supplicated against him and he was tried, and in that is a lesson about a mother's station.",
        application: "Answer your parents when they call you, and put kindness to them first in your time before anything occupies you.",
      },
      {
        text: "Allah relieves the wronged: Jurayj asked the infant: O boy, who is your father, and he spoke and cleared him. Whoever takes refuge in Allah, Allah makes a way out for him.",
        application: "If you are wronged or falsely accused, be patient and take refuge in Allah, and never despair of His relief however severe the trial.",
      },
      {
        text: "The danger of thinking ill of people: the people accused Jurayj with no proof, and said to the innocent slave girl: you committed adultery when she did not, and you stole when she did not, and so they fell into slander.",
        application: "Think well of people and accuse no one without evidence, for a single word can destroy an innocent person's name.",
      },
    ],
  },
  "ashab-ghar": {
    title: "The People of the Cave (the three trapped men)",
    reference: "Sahih al-Bukhari · hadith 3465 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "Trapped in the cave",
        text: "While three men from those who came before you were walking, rain struck them, so they took shelter in a cave, and it closed in on them. They said to one another: By Allah, nothing will save you but sincerity. Let each man among you supplicate with what he knows he was sincere in. One of them said: O Allah, if You know that I had a hired worker who worked for me for a measure of rice, then left and abandoned it, and that I took that measure and planted it, until from its yield I bought cows, and that he came to me asking for his wage and I said: Go to those cows and drive them away, and he said: I only have a measure of rice with you, and I said to him: Go to those cows, for they are from that measure, so he drove them away - if You know that I did that out of fear of You, then relieve us. And the rock moved aside for them. Then the next one said: O Allah, if You know that",
      },
      {
        title: "Dutiful to his parents",
        text: "I had two elderly parents, and I used to come to them every night with milk from my sheep. One night I was late for them, and I came while they had fallen asleep, with my family and children crying out from hunger. I used to",
      },
      {
        title: "Until dawn rose",
        text: "never give them to drink until my parents drank. I disliked waking them, and I disliked leaving them to come down for their drink, so I kept waiting until dawn rose. If You know that I did that out of fear of You, then relieve us. And the rock moved aside for them, until they could see the sky. Then the next one said: O Allah, if You know that",
      },
      {
        title: "Complete chastity",
        text: "I had a cousin who was among the most beloved of people to me, and I desired her, but she refused unless I brought her a hundred dinars. I sought them until I could, and I brought them to her and handed them to her, and she gave me access to herself. When I sat between her legs, she said: Fear Allah and do not break the seal except by its right. So I stood up and left the hundred dinars,",
      },
      {
        title: "The relief",
        text: "If You know that I did that out of fear of You, then relieve us. And Allah relieved them, and they came out.",
      },
    ],
    lessons: [
      {
        text: "Seeking nearness to Allah through righteous deeds: the three sought nearness through deeds of pure sincerity - the worker's trust, kindness to parents, and chastity - and Allah relieved them after the rock had closed in on them.",
        application: "Mention your good deeds when you supplicate and seek nearness to Allah through them; sincere deeds are a key to relief.",
      },
      {
        text: "Kindness to parents: the man gave his parents their drink before his own family and children, and said: I would not give them to drink until my parents drank, and his kindness was the cause of his rescue.",
        application: "Put kindness to your parents first in your day, before your other concerns; kindness to them is a cause of relief in this world and the next.",
      },
      {
        text: "Chastity when able: when his cousin gave him access, she said: Fear Allah and do not break the seal except by its right, and he stood up and left the money while he was in greatest need of it.",
        application: "Leave what does not please Allah even when it is within your reach, and remember that He sees you in secret as in public.",
      },
    ],
  },
  "thalatha-mubtala": {
    title: "The leper, the bald man, and the blind man",
    reference: "Sahih al-Bukhari · hadith 3464 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "The angel and the three",
        text: "There were three among the Children of Israel: a leper, a bald man, and a blind man. Allah willed to test them, so He sent an angel to them. The angel came to the leper and said: What thing is dearest to you? He said: A good complexion and good skin, for people have found me repulsive. So he wiped him and it left him, and he was given a good complexion and good skin. He said: Which wealth is dearest to you? He said: Camels - or he said: cows; the narrator doubted this, for one of the leper and the bald man said camels and the other said cows - so he was given a she-camel ten months pregnant, and he said: May you be blessed in it.",
      },
      {
        title: "Healing and wealth",
        text: "Then he came to the bald man and said: What thing is dearest to you? He said: Good hair, and that this leave me, for people have found me repulsive. So he wiped him and it left, and he was given good hair. He said: Which wealth is dearest to you? He said: Cows. So he gave him a pregnant cow and said: May you be blessed in it. Then he came to the blind man and said: What thing is dearest to you? He said: That Allah restore my sight so I may see the people. So he wiped him, and Allah restored his sight. He said: Which wealth is dearest to you? He said: Sheep. So he gave him a breeding ewe. These two bore young and this one sired, until one had a valley of camels, one had a valley of cows, and one had a valley of sheep.",
      },
      {
        title: "The leper's test",
        text: "Then the angel came to the leper in his former form and appearance and said: A poor man whose means have been cut off on my journey; I have no way to reach my destination today except by Allah, then by you. I ask you by the One who gave you the good complexion, the good skin, and the wealth, for a camel to carry me on my journey. The man said: The obligations are many. The angel said: It seems I know you. Were you not a leper whom people found repulsive, poor, and then Allah gave you? He said: I inherited this wealth from forefather after forefather. The angel said: If you are lying, may Allah return you to what you were.",
      },
      {
        title: "The bald man's test",
        text: "And he came to the bald man in his former form and appearance and said to him the like of what he had said to the first, and the man answered him the like of what the first had answered. So he said: If you are lying, may Allah return you to what you were.",
      },
      {
        title: "The blind man's test",
        text: "And he came to the blind man in his former form and said: A poor man and a traveler whose means have been cut off on my journey; I have no way to reach my destination today except by Allah, then by you. I ask you by the One who restored your sight, for a sheep to carry me on my journey. He said: I was blind and Allah restored my sight, and poor and He enriched me, so take whatever you wish. By Allah, I will not be hard on you today over anything you take for Allah. The angel said: Keep your wealth; you were only being tested. Allah is pleased with you and displeased with your two companions.",
      },
    ],
    lessons: [
      {
        text: "Acknowledging the blessing: the blind man said: I was blind and Allah restored my sight, and poor and He enriched me. He acknowledged Allah's blessing and paid its due in giving.",
        application: "Praise Allah for His blessings on you and pay their due in giving, for gratitude protects blessings from vanishing.",
      },
      {
        text: "The loss of miserliness: the leper and the bald man turned the beggar away and claimed the wealth was inheritance, so he said to them: If you are lying, may Allah return you to what you were.",
        application: "Be quick to give before the needy have to ask, and never forget the day you were poor and in need.",
      },
      {
        text: "Wealth is a test: Allah made riches a trial for the three, and the angel said to the blind man: Keep your wealth; you were only being tested. A blessing is an examination, not spoils.",
        application: "Look at your money and health as a temporary trust, and ask yourself every day how you are thanking Allah for them.",
      },
    ],
  },
  "qatel-miah": {
    title: "The one who killed a hundred souls",
    reference: "Sahih al-Bukhari · hadith 3470 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Ninety-nine people", text: "Among the Children of Israel there was a man who had killed ninety-nine people. Then he went out asking, and came to a monk and asked him: Is there repentance for me? He said: No." },
      { title: "The monk and the question", text: "So he killed him, and kept on asking, until a man said to him: Go to such-and-such a village." },
      { title: "Death on the road", text: "Death overtook him on the way, and he leaned his chest toward it," },
      { title: "The angels dispute", text: "and the angels of mercy and the angels of punishment disputed over him. Allah revealed to this village to draw near, and revealed to that village to move away," },
      { title: "A handspan of mercy", text: "and He said: Measure the distance between them. He was found to be closer to this one by a handspan, and he was forgiven." },
    ],
    lessons: [
      {
        text: "The door of repentance is open: among the Children of Israel was a man who had killed ninety-nine people, then went out asking. He did not despair of Allah's mercy but sought the way out.",
        application: "Never despair of repentance, however great the sin; start today with a sincere step toward Allah.",
      },
      {
        text: "The danger of ruling without knowledge: the man asked a monk: Is there repentance for me? and he said no, so his ignorance drove the man to despair and he killed him.",
        application: "Take your religion only from trustworthy people of knowledge, for an answer without knowledge can destroy both the answerer and the asker.",
      },
      {
        text: "Migrating to a righteous environment: a man told him: Go to such-and-such a village, and he died on his way to it, so the sincerity of his resolve was the cause of his forgiveness.",
        application: "Draw near to the environment that helps you obey Allah; a sincere resolve earns you the reward of arrival even if you never arrive.",
      },
    ],
  },
  "salama-akwa": {
    title: "Salamah ibn al-Akwa",
    reference: "Sahih Muslim · hadith 1807 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "The water of Al-Hudaybiyyah",
        text: "We arrived at Al-Hudaybiyyah with the Messenger of Allah, peace and blessings be upon him, and we were fourteen hundred, and the well there held fifty sheep that it could not water. The Messenger of Allah sat on the rim of the well and either supplicated or spat into it, and it gushed forth, so we watered and drew water. Then the Messenger of Allah",
      },
      {
        title: "The pledge under the tree",
        text: "called us to the pledge of allegiance at the foot of the tree. I was the first of the people to pledge to him. Then he kept taking pledges until, when he was in the middle of the people, he said: Pledge, O Salamah. I said: I already pledged to you, O Messenger of Allah, among the first of the people. He said: And again. The Messenger of Allah saw me unarmed - meaning he had no weapon - so he gave me a small shield or a large one. Then he kept taking pledges until, when he was among the last of the people, he said: Will you not pledge to me, O Salamah? I said: I already pledged to you, O Messenger of Allah, among the first of the people and among the middle of them. He said: And again. So I pledged to him a third time. Then he said to me: O Salamah, where is the small or large shield I gave you? I said: O Messenger of Allah, my uncle Amir met me unarmed, so I gave it to him. The Messenger of Allah laughed and said: You are like the one of whom the earlier people said: O Allah, bring me a beloved who is dearer to me than myself. Then the polytheists sent us offers of peace, until some of us walked among others and we made peace.",
      },
      {
        title: "The four from Makkah",
        text: "I was a follower of Talhah ibn Ubaydullah: I watered his horse, rubbed it down, served him, and ate from his food, and I had left my family and property, emigrating to Allah and His Messenger. When we and the people of Makkah made peace and some of us mixed with others, I came to a tree, cleared away its thorns, and lay down at its base. Four polytheists from the people of Makkah came to me and began speaking ill of the Messenger of Allah. I hated them, so I moved to another tree, and they hung up their weapons and lay down. While they were like that, a caller called out from the bottom of the valley: O Emigrants, the son of Zunaym has been killed! I drew my sword and rushed at those four while they were asleep, and I took their weapons and made them a bundle in my hand. Then I said: By the One who honored the face of Muhammad, no one of you raises his head without me striking the one that holds his eyes. Then I brought them, driving them, to the Messenger of Allah. And my uncle Amir came with a man from Al-Abalat called Mikraz, leading him to the Messenger of Allah on a covered horse, among seventy of the polytheists. The Messenger of Allah looked at them and said: Let them be; theirs will be the beginning of treachery and its return. So the Messenger of Allah pardoned them, and Allah revealed: {And He it is Who withheld their hands from you and your hands from them in the valley of Makkah after He had given you victory over them} - the whole verse. Then we set out back to Madinah and camped at a place where a mountain stood between us and Banu Lihyan, who were polytheists. The Messenger of Allah asked forgiveness for whoever would climb this mountain tonight, as a lookout for the Prophet and his companions. Salamah said: I climbed it that night two or three times. Then we arrived in Madinah, and the Messenger of Allah sent",
      },
      {
        title: "Ya sabahah!",
        text: "his camels with Rabah, the servant of the Messenger of Allah, and I was with him, and I went out with him on Talhah's horse to take it to pasture with the camels. When morning came, Abd al-Rahman al-Fazari had raided the camels of the Messenger of Allah, driven them all off, and killed their herdsman. I said: O Rabah, take this horse and deliver it to Talhah ibn Ubaydullah, and tell the Messenger of Allah that the polytheists have raided his herd. Then I stood on a hill facing Madinah and called out three times: Ya sabahah!",
      },
      {
        title: "Salamah's pursuit",
        text: "Then I went out after the people, shooting them with arrows and chanting: I am the son of al-Akwa, and today is the day of the sucklings. I would catch up with one of them and plant an arrow in his saddle until the arrowhead reached his shoulder, and I would say: Take that, and I am the son of al-Akwa, and today is the day of the sucklings. By Allah, I kept shooting them and hamstringing their mounts, and whenever a horseman came back at me I went to a tree, sat at its base, then shot him and hamstrung his mount. When the mountain narrowed and they entered its narrows, I climbed the mountain and began pelting them down with stones. I kept on like that, following them, until every camel Allah had created of the herd of the Messenger of Allah was left behind my back, and they had left it between me and them. Then I followed them, shooting, until they had thrown away more than thirty cloaks and thirty spears, lightening their loads, and they threw nothing away without me piling stones over it as markers for the Messenger of Allah and his companions to know them by.",
      },
      {
        title: "On top of the hill",
        text: "Until they came to a narrow pass, where a man called so-and-so ibn Badr al-Fazari had reached them, and they sat to take their morning meal, and I sat on top of a hill. Al-Fazari said: What is this I see? They said: We have suffered from this one; by Allah, he has not left us since daybreak, shooting at us, until he took everything in our hands. He said: Let four of you go up to him. Four of them climbed up the mountain toward me, and when they were close enough to speak, I said: Do you know me? They said: No, and who are you? I said: I am Salamah ibn al-Akwa. By the One who honored the face of Muhammad, I pursue no man of you without catching him, and no man of you pursues me and catches me. One of them said: I think so. They went back, and I did not leave my place until I saw the horsemen of the Messenger of Allah threading through the trees. The first of them was al-Akhram al-Asadi, behind him Abu Qatadah al-Ansari, and behind him al-Miqdad ibn al-Aswad al-Kindi. I grabbed al-Akhram's bridle as they turned in retreat and said: O Akhram, beware of them, do not let them cut you off until the Messenger of Allah and his companions catch up. He said: O Salamah, if you believe in Allah and the Last Day, and know that Paradise is true and the Fire is true, do not stand between me and martyrdom. So I let him go. He and Abd al-Rahman met: Abd al-Rahman hamstrung al-Akhram's horse and stabbed him and killed him, and moved to al-Akhram's horse, then Abu Qatadah, the horseman of the Messenger of Allah, caught up with Abd al-Rahman, stabbed him and killed him. By the One who honored the face of Muhammad, I followed them, running on my feet, until I could see none of the companions of Muhammad behind me nor even their dust, until, before sunset, they turned aside to a ravine with water in it called Dhu Qarad to drink from it, being thirsty. They saw me running behind them, and I drove them away from it, and they did not taste a drop of it. They went out and pressed hard into a mountain pass, and I ran and caught up with a man of them and planted an arrow in the sinew of his shoulder, and I said: Take that, and I am the son of al-Akwa, and today is the day of the sucklings. He said: May his mother lose him - his Akwa this early morning! I said: Yes, O enemy of yourself, your Akwa this early morning. And they abandoned two horses at the pass, and I brought them, driving them, to the Messenger of Allah. Then Amir caught up with me with a small skin holding a little milk and a skin holding water; I performed ablution and drank. Then I came to the Messenger of Allah while he was at the water from which I had driven them away. The Messenger of Allah had taken those camels and everything I had recovered from the polytheists, every spear and cloak, and Bilal had slaughtered a she-camel from the camels I had recovered from the people and was roasting its liver and hump for the Messenger of Allah. I said: O Messenger of Allah, let me pick a hundred men from the people and follow the raiders, so no informant of them remains without me killing him. The Messenger of Allah laughed until his molars showed in the light of the fire, then said: O Salamah, do you think you would have done it? I said: Yes, by the One who honored you. He said: They are now being fed in the land of Ghatafan. Then a man from Ghatafan came and said: So-and-so slaughtered a camel for them, and when they lifted its hide they saw dust, and they said: The people have come upon you, and they fled. When morning came, the Messenger of Allah said: Our best horseman today was Abu Qatadah, and our best footman was Salamah. Then the Messenger of Allah gave me two shares: the share of the horseman and the share of the footman, combining them both for me. Then the Messenger of Allah seated me behind him on Al-Adba as we returned to Madinah. While we were walking, a man of the Ansar",
      },
      {
        title: "The race and Khaybar",
        text: "who could not be outrun at a run kept saying: Is there a racer to Madinah? Is there a racer? He kept repeating it. When I heard his words, I said: Will you not honor a noble one, nor stand in awe of an honorable one? He said: No, unless it be the Messenger of Allah. I said: O Messenger of Allah, may my father and mother be sacrificed for you, let me race the man. He said: If you wish. I said: Come on then, and I tucked up my legs, leapt and ran. I let him lead a hill or two to save my breath, then I ran after him, and let him lead a hill or two, then I pressed on until I caught him and struck him between the shoulders, saying: You have been beaten, by Allah. He said: I think so. So I beat him to Madinah. By Allah, we stayed only three nights before setting out to Khaybar with the Messenger of Allah. My uncle Amir began chanting for the people: By Allah, were it not for Allah we would not have been guided, nor given charity, nor prayed; and we are not independent of Your favor; so make firm our feet when we meet, and send down tranquility upon us. The Messenger of Allah said: Who is this? He said: I am Amir. He said: May your Lord forgive you. And whenever the Messenger of Allah asked forgiveness for a particular man, that man was martyred. So Umar ibn al-Khattab called out from his camel: O Prophet of Allah, would that you had let us enjoy Amir. When we arrived at Khaybar, their king Marhab came out, brandishing his sword and saying: Khaybar knows that I am Marhab, fully armed, a tried champion when wars approach and blaze. My uncle Amir went out to him and said: Khaybar knows that I am Amir, fully armed, a venturing champion. They exchanged two strikes: Marhab's sword landed on Amir's shield, and Amir went low for him, and his own sword came back on him and cut his own knee, and his soul was in that wound. Salamah said: I came out and heard some of the Prophet's companions saying: Amir's deed is void; he killed himself. I came to the Prophet weeping and said: O Messenger of Allah, they say Amir's deed is void. The Messenger of Allah said: Who said that? I said: Some of your companions. He said: The one who said that lies; rather, he has his reward twice. Then he sent me to Ali, who had sore eyes, saying: I will give the banner to a man who loves Allah and His Messenger, or whom Allah and His Messenger love. I came to Ali and brought him, leading him while his eyes were sore, until I brought him to the Messenger of Allah. He spat in his eyes and he was cured, and he gave him the banner. Marhab came out and said: Khaybar knows that I am Marhab, fully armed, a tried champion when wars approach and blaze. Ali said: I am the one my mother named Haydarah, like a lion of thickets with a fearsome look; I repay them with a full measure. Then he struck Marhab's head and killed him, and the conquest came at his hands.",
      },
    ],
    lessons: [
      {
        text: "Hastening to obedience: Salamah hastened and said: I already pledged to you, O Messenger of Allah, among the first of the people, then pledged among the middle and the last. His eagerness bore witness to his love.",
        application: "Hasten to good before you are asked, and let your love for Allah show in how quickly you obey Him.",
      },
      {
        text: "Individual initiative in supporting the truth: Salamah called out 'Ya sabahah!', then went out after the people alone, shooting them with arrows until he recovered what they had taken.",
        application: "Start with the ability you have when you see wrong; sincere individual action makes a great difference.",
      },
      {
        text: "Pardoning when able: the Prophet pardoned the seventy polytheists and said: Let them be; theirs will be the beginning of treachery and its return. Clemency wins hearts more than punishment.",
        application: "When you have power over someone who wronged you, remember the merit of pardon; many a pardon has opened a hardened heart.",
      },
    ],
  },
  "amr-abasa": {
    title: "The Islam of Amr ibn Abasah",
    reference: "Sahih Muslim · hadith 832 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "Restlessness in the days of ignorance",
        text: "While I was still in the days of ignorance, I used to think that the people were in error and were upon nothing, while they worshipped idols. Then I heard of a man in Makkah who was telling news, so I mounted my camel and went to him. The Messenger of Allah, peace and blessings be upon him, was in hiding, with his people emboldened against him.",
      },
      {
        title: "What are you?",
        text: "I moved carefully until I entered upon him in Makkah, and I said to him: What are you? He said: I am a prophet. I said: And what is a prophet? He said: Allah has sent me. I said: And with what did He send you? He said: He sent me with joining the ties of kinship, breaking the idols, and that Allah be worshipped alone with nothing associated with Him. I said to him: And who is with you on this? He said: A free man and a slave. With him that day were Abu Bakr and Bilal, among those who had believed in him.",
      },
      {
        title: "Return to your family",
        text: "I said: I will follow you. He said: You cannot do that on this day of yours. Do you not see my situation and the situation of the people? But return to your family, and when you hear that I have prevailed, come to me.",
      },
      {
        title: "Coming to Madinah",
        text: "So I went back to my family, and the Messenger of Allah arrived in Madinah while I was among my family. I kept seeking news and asking people after he arrived in Madinah, until some men from the people of Yathrib, from the people of Madinah, came to me. I said: What has this man who came to Madinah done? They said: The people are hastening to him, and his people had wanted to kill him but could not. So I came to Madinah and entered upon him and said: O Messenger of Allah, do you recognize me? He said: Yes, you are the one who met me in Makkah. I said: Indeed. Then I said: O Prophet of Allah,",
      },
      {
        title: "Tell me about the prayer",
        text: "tell me what Allah has taught you that I do not know. Tell me about the prayer. He said: Pray the morning prayer, then refrain from prayer until the sun rises and climbs high, for it rises when it rises between the two horns of a devil, and at that time the disbelievers prostrate to it. Then pray, for prayer is witnessed and attended, until the shadow stands upright with the spear. Then refrain from prayer, for at that time Hell is stoked. When the shade turns, pray, for prayer is witnessed and attended, until you pray the afternoon prayer. Then refrain from prayer until the sun sets, for it sets between the two horns of a devil, and at that time the disbelievers prostrate to it. I said: O Prophet of Allah,",
      },
      {
        title: "Ablution and the forgiveness of sins",
        text: "and ablution, tell me about it. He said: There is no man among you who brings his ablution water near, rinses his mouth, sniffs water in and blows it out, without the sins of his face, his mouth and his nostrils falling away. Then, when he washes his face as Allah has commanded him, the sins of his face fall from the edges of his beard with the water. Then he washes his arms to the elbows, and the sins of his hands fall from his fingertips with the water. Then he wipes his head, and the sins of his head fall from the ends of his hair with the water. Then he washes his feet to the ankles, and the sins of his feet fall from his toes with the water. Then, if he stands and prays, praising Allah, extolling Him, and glorifying Him with what He deserves, and empties his heart for Allah, he turns away from his sin as he was the day his mother bore him. Amr ibn Abasah narrated this hadith to Abu Umamah, the companion of the Messenger of Allah, and Abu Umamah said to him: O Amr ibn Abasah, consider what you are saying: is all this given to a man in a single sitting? Amr said: O Abu Umamah, my age has grown great, my bones have grown thin, and my term has drawn near; I have no need to lie about Allah or about the Messenger of Allah. Had I heard it from the Messenger of Allah only once, or twice, or three times - until he counted seven times - I would never have narrated it, but I heard it more than that.",
      },
    ],
    lessons: [
      {
        text: "Searching for the truth: Amr thought the people were in error and upon nothing while they worshipped idols. He was not content with that, and rode his camel searching for guidance.",
        application: "Do not settle for what you found your people upon if it contradicts the truth; search for guidance even if it costs you effort.",
      },
      {
        text: "Gradual steps and wisdom: the Prophet ordered him: Return to your family until you hear that I have prevailed, and he waited patiently until he came to Madinah.",
        application: "Work wisely within your circumstances, and take of obedience what you can today until Allah opens tomorrow for you.",
      },
      {
        text: "The effect of ablution and prayer: the Prophet told him that whoever performs ablution well, then stands and prays, emptying his heart for Allah, turns away from his sin as on the day his mother bore him.",
        application: "Perfect your ablution and your prayer, and make every prayer a new beginning that washes away the sins before it.",
      },
    ],
  },
  "hudaybiyyah": {
    title: "The Treaty of Al-Hudaybiyyah",
    reference: "Sahih al-Bukhari · hadith 2731 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "Khalid ibn al-Walid at Al-Ghamim",
        text: "The Messenger of Allah, peace and blessings be upon him, set out at the time of Al-Hudaybiyyah, and when they were partway along the road the Prophet said: Khalid ibn al-Walid is at Al-Ghamim with cavalry of Quraysh as a vanguard, so take the right-hand way. By Allah, Khalid was not aware of them until they were upon the dust of the army, and he rode off at a gallop to warn Quraysh. The Prophet traveled on",
      },
      {
        title: "The blessing of Al-Qaswa",
        text: "until, when he was at the mountain pass from which they would descend upon them, his she-camel knelt down. The people said: Get up, get up. She refused, and they said: Al-Qaswa has become stubborn, Al-Qaswa has become stubborn. The Prophet said: Al-Qaswa has not become stubborn, and that is not her habit; rather, the One who held back the elephant has held her back. Then he said: By the One in Whose hand is my soul, they will not ask me for any arrangement in which they honor the sanctities of Allah without me granting it to them. Then he urged her on, and she leapt up.",
      },
      {
        title: "The water of Al-Hudaybiyyah and Budayl",
        text: "He turned aside from them until he camped at the farthest part of Al-Hudaybiyyah, at a pit with little water which the people scooped out bit by bit. The people did not leave it long before they had drained it, and thirst was complained of to the Messenger of Allah. He pulled an arrow from his quiver and ordered them to place it in it, and by Allah, it kept gushing with plenty for them until they moved on from it. While they were like that, Budayl ibn Warqa al-Khuza'i came with some men of his people from Khuza'ah, and they were the store of sincere advice for the Messenger of Allah among the people of Tihamah. He said: I left Ka'b ibn Lu'ayy and Amir ibn Lu'ayy camped at the watering places of Al-Hudaybiyyah, with them their milch camels with young, and they will fight you and bar you from the House. The Messenger of Allah said: We have not come to fight anyone; we have only come to perform umrah. War has worn Quraysh down and harmed them. If they wish, I will grant them a period, and they will leave me alone with the people. If I prevail, then if they wish to enter into what the people have entered, they may; and if not, they will have caught their breath. And if they refuse, then by the One in Whose hand is my soul, I will fight them for this affair of mine until my neck is severed, and Allah will surely carry out His command. Budayl said: I will convey to them what you say.",
      },
      {
        title: "Urwah ibn Mas'ud",
        text: "He went until he came to Quraysh and said: We have come to you from this man, and we heard him say something; if you wish us to present it to you, we will. Their foolish ones said: We have no need for you to tell us anything about him. But their men of judgment said: Bring what you heard him say. He said: I heard him say such and such, and he told them what the Prophet had said. Then Urwah ibn Mas'ud stood and said: O people, am I not as a father to you? They said: Yes. He said: And are you not as children to me? They said: Yes. He said: Do you suspect me of anything? They said: No. He said: Do you not know that I called out the people of Ukaz, and when they held back from me, I came to you with my family, my children, and whoever obeyed me? They said: Yes. He said: This man has offered you a reasonable arrangement; accept it, and let me go to him. They said: Go to him. He came to him and began speaking to the Prophet, and the Prophet said to him something like what he had said to Budayl. At that Urwah said: O Muhammad, tell me: if you exterminate your own people, have you heard of any of the Arabs who destroyed his own folk before you? And if it goes the other way, then by Allah, I see faces, and I see a mixed crowd of people who are likely to flee and leave you. Abu Bakr said to him: ... Would we flee from him and leave him? Urwah said: Who is that? They said: Abu Bakr. He said: By the One in Whose hand is my soul, were it not for a favor I owed you that I have not repaid, I would have answered you. Then he went on speaking to the Prophet, and whenever he spoke he took hold of the Prophet's beard. Al-Mughirah ibn Shu'bah was standing at the Prophet's head with a sword and a helmet on, and whenever Urwah reached his hand toward the Prophet's beard, al-Mughirah struck his hand with the scabbard of the sword and said: Keep your hand away from the beard of the Messenger of Allah. Urwah raised his head and said: Who is this? They said: Al-Mughirah ibn Shu'bah. He said: O treacherous one, am I not the one striving to make amends for your treachery? Al-Mughirah had accompanied a people in the days of ignorance, killed them, and taken their money; then he came and accepted Islam, and the Prophet said: As for your Islam, I accept it; as for the money, I have nothing to do with it. Then Urwah began to observe the Prophet's companions with his eyes. He said: By Allah, the Messenger of Allah never spat out any spittle without it falling into the palm of one of them, who would rub it on his face and skin; and when he commanded them, they hastened to his command; and when he performed ablution, they nearly fought over the water he had used; and when he spoke, they lowered their voices in his presence; and they did not stare hard at him, out of reverence for him. Urwah returned to his companions and said: O people, by Allah, I have been sent as envoy to kings, and to Caesar, Chosroes, and the Negus, and by Allah, I have never seen a king whose companions revere him as the companions of Muhammad revere Muhammad. By Allah, he never spat out any spittle without it falling into the palm of one of them, who would rub it on his face and skin; and when he commands them, they hasten to his command; and when he performs ablution, they nearly fight over the water he used; and when he speaks, they lower their voices in his presence; and they do not stare hard at him, out of reverence for him. And he has offered you a reasonable arrangement, so accept it.",
      },
      {
        title: "Writing the treaty",
        text: "A man from Banu Kinanah said: Let me go to him. They said: Go to him. When he overlooked the Prophet and his companions, the Messenger of Allah said: This is so-and-so, and he is from a people who venerate the sacrificial camels, so send them out to him. They were sent out to him, and the people received him chanting the talbiyah. When he saw that, he said: Glory be to Allah, it is not right that these people be barred from the House. When he returned to his companions he said: I saw the sacrificial camels garlanded and marked, and I do not think they should be barred from the House. Then a man of them called Mikraz ibn Hafs stood and said: Let me go to him. They said: Go to him. When he overlooked them, the Prophet said: This is Mikraz, and he is a wicked man. He began speaking to the Prophet, and while he was speaking to him, Suhayl ibn Amr came. Ma'mar said: Ayyub told me from Ikrimah that when Suhayl ibn Amr came, the Prophet said: Your affair has been made easy for you. Ma'mar said: Az-Zuhri said in his hadith: Then Suhayl ibn Amr came and said: Come, write a document between us and you. The Prophet called for the scribe, and the Prophet said: In the name of Allah, the Most Gracious, the Most Merciful. Suhayl said: As for 'the Most Gracious', by Allah, I do not know what it is; but write: In Your name, O Allah, as you used to write. The Muslims said: By Allah, we will not write it except: In the name of Allah, the Most Gracious, the Most Merciful. The Prophet said: Write: In Your name, O Allah. Then he said: This is what Muhammad, the Messenger of Allah, has agreed upon. Suhayl said: By Allah, if we knew you were the Messenger of Allah, we would not have barred you from the House nor fought you; but write: Muhammad ibn Abdullah. The Prophet said: By Allah, I am indeed the Messenger of Allah even if you deny me. Write: Muhammad ibn Abdullah. Az-Zuhri said: That was because of his saying: They will not ask me for any arrangement in which they honor the sanctities of Allah without me granting it to them. The Prophet said to him: On condition that you leave the way clear between us and the House, so we may circumambulate it. Suhayl said: By Allah, the Arabs shall not say that we were taken by pressure; rather, that will be next year. So he wrote it. Then Suhayl said:",
      },
      {
        title: "Abu Jandal",
        text: "And on condition that no man of ours comes to you, even if he is upon your religion, without you returning him to us. The Muslims said: Glory be to Allah, how can he be returned to the polytheists when he has come as a Muslim? While they were like that, Abu Jandal ibn Suhayl ibn Amr entered, rattling in his chains, having escaped from the bottom of Makkah, until he threw himself among the Muslims. Suhayl said: This one, O Muhammad, is the first thing I make a pact with you over: that you return him to me. The Prophet said: We have not finished the document yet. He said: Then by Allah, I will never make peace with you on anything. The Prophet said: Then release him to me. He said: I will not release him to you. He said: Yes, do it. He said: I will not do it. Mikraz said: No, we have released him to you. Abu Jandal said: O gathering of Muslims, am I to be returned to the polytheists when I have come as a Muslim? Do you not see what I have suffered? And he had been tortured severely for Allah.",
      },
      {
        title: "Umar's question",
        text: "Umar ibn al-Khattab said: I went to the Prophet of Allah and said: Are you not truly the Prophet of Allah? He said: Yes. I said: Are we not upon the truth and our enemy upon falsehood? He said: Yes. I said: Then why do we accept humiliation in our religion? He said: I am the Messenger of Allah, and I will not disobey Him, and He is my Helper. I said: Did you not used to tell us that we would come to the House and circumambulate it? He said: Yes; but did I tell you we would come to it this year? I said: No. He said: You will come to it and circumambulate it. Then I went to Abu Bakr and said: O Abu Bakr, is this not truly the Prophet of Allah? He said: Yes. I said: Are we not upon the truth and our enemy upon falsehood? He said: Yes. I said: Then why do we accept humiliation in our religion? He said: O man, he is indeed the Messenger of Allah, and he does not disobey his Lord, and He is his Helper; so hold fast to his stirrup, for by Allah, he is upon the truth. I said: Did he not used to tell us that we would come to the House and circumambulate it? He said: Yes; did he tell you that you would come to it this year? I said: No. He said: You will come to it and circumambulate it. Az-Zuhri said: Umar said: And for that I did some works.",
      },
      {
        title: "The sacrifice and the shaving",
        text: "When he had finished the matter of the document, the Messenger of Allah said to his companions: Get up and slaughter, then shave. He said: By Allah, not a man of them stood until he had said that three times. When none of them stood, he went in to Umm Salamah and told her what he had met from the people. Umm Salamah said: O Prophet of Allah, would you like that? Go out and do not speak a word to any of them until you slaughter your sacrifice and call your barber to shave you. So he went out and did not speak to any of them until he did that: he slaughtered his sacrifice and called his barber, who shaved him. When they saw that, they got up and slaughtered, and began shaving one another, until some of them nearly killed one another from grief. Then some believing women came to him, and Allah the Exalted revealed: {O ye who believe! When believing women come unto you as fugitives, examine them} (Pickthall), up to His words {the ties of disbelieving women}. That day Umar divorced two women who had been his in the time of polytheism; Mu'awiyah ibn Abi Sufyan married one of them, and Safwan ibn Umayyah married the other.",
      },
      {
        title: "Abu Basir",
        text: "Then the Prophet returned to Madinah, and Abu Basir, a man of Quraysh who was a Muslim, came to him. They sent two men after him, and said: The pact you made with us. So he handed him over to the two men, and they set out with him until they reached Dhul-Hulayfah, where they stopped to eat from some dates they had. Abu Basir said to one of the two men: By Allah, I see this sword of yours, O so-and-so, is a fine one. The other drew it and said: Yes, by Allah, it is fine; I have tried it and tried it again. Abu Basir said: Show it to me to look at, and the man gave it to him, and he struck him with it until he was dead, and the other fled until he reached Madinah and entered the mosque running. The Messenger of Allah said when he saw him: This man has seen something terrifying. When he reached the Prophet he said: By Allah, my companion has been killed, and I will surely be killed. Then Abu Basir came and said: O Prophet of Allah, by Allah, Allah has fulfilled your covenant: you returned me to them, and then Allah saved me from them. The Prophet said: Woe to his mother, a kindler of war, if he had anyone with him. When Abu Basir heard that, he knew the Prophet would return him to them, so he left until he came to the seashore. Then Abu Jandal ibn Suhayl escaped from them and joined Abu Basir, and from then on no man of Quraysh who had accepted Islam went out without joining Abu Basir, until they gathered into a band. By Allah, they heard of no caravan of Quraysh going out to Syria without intercepting it, killing its men, and taking their goods. So Quraysh sent to the Prophet, adjuring him by Allah and by kinship, that whoever came to him would be safe. The Prophet sent word to them, and Allah the Exalted revealed: {And He it is Who hath withheld men's hands from you, and hath withheld your hands from them, in the valley of Mecca, after He had made you victors over them} (Pickthall), up to {zealotry, the zealotry of the Age of Ignorance} (48:26). And their zealotry was that they would not acknowledge that he is the Prophet of Allah, would not acknowledge 'In the name of Allah, the Most Gracious, the Most Merciful', and barred them from the House.",
      },
    ],
    lessons: [
      {
        text: "Wisdom in peacemaking: the Prophet accepted conditions that pained the companions, and said: By the One in Whose hand is my soul, they will not ask me for any arrangement in which they honor the sanctities of Allah without me granting it to them. And the treaty proved to be a clear victory.",
        application: "Be patient with a wise decision even when it seems harsh at first; the outcome belongs to firm calm, not to impulsiveness.",
      },
      {
        text: "Understanding true reverence: Urwah returned to his people saying: I have been envoy to Caesar, Chosroes, and the Negus, and I have never seen a king revered as Muhammad is revered among his companions.",
        application: "Let your conduct paint a picture that calls to the truth; people read your actions before your words.",
      },
      {
        text: "Umm Salamah's counsel: when the companions did not rise to slaughter, Umm Salamah advised: Go out and do not speak a word to any of them until you slaughter your sacrifice. He did, and they rose to slaughter.",
        application: "Consult people of sound judgment in difficulty; one sincere word at the right time opens what was closed.",
      },
    ],
  },
  "aarabi-masjid": {
    title: "The Bedouin in the mosque",
    reference: "Sahih Muslim · hadith 285, and Sahih al-Bukhari · hadith 220 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Hey, hey!", text: "While we were in the mosque with the Messenger of Allah, peace and blessings be upon him, a Bedouin came and stood urinating in the mosque. The companions of the Messenger of Allah said: Hey, hey! The Messenger of Allah said:" },
      { title: "Do not cut him off", text: "Do not cut him off; leave him. So they left him until he finished urinating. Then the Messenger of Allah called him and said to him:" },
      { title: "A gentle lesson", text: "These mosques are not fit for any of this urine or filth; they are only for the remembrance of Allah, the Mighty and Majestic, for prayer, and for the recitation of the Quran - or as the Messenger of Allah said." },
      { title: "A bucket of water", text: "Then he ordered a man of the people, who brought a bucket of water and poured it over it." },
      { title: "Sent to make things easy", text: "A Bedouin stood and urinated in the mosque, and the people moved toward him. The Prophet said to them: Leave him, and pour over his urine a bucket or a large tumbler of water, for you have been sent to make things easy, and you were not sent to make things difficult." },
    ],
    lessons: [
      {
        text: "Gentleness in objecting: the companions moved against the Bedouin, and the Prophet said: Do not cut him off, leave him. Then he taught him gently that mosques are for the remembrance of Allah, prayer, and recitation of the Quran.",
        application: "When you see an ignorant person making a mistake, object with gentleness and teach with kindness; harshness corrupts more than it fixes.",
      },
      {
        text: "Easing, not repelling: the Prophet said: You have been sent to make things easy, and you were not sent to make things difficult. He combined fixing the place with teaching the man.",
        application: "Make things easy for people in your advice and your dealings, and never be a reason they turn away from good.",
      },
      {
        text: "Explaining the ruling after the moment: the Prophet did not get angry; he called the Bedouin and told him that these mosques are not fit for any of this urine or filth, and the man understood and never repeated it.",
        application: "Teach the one who erred the reason behind the ruling after containing the moment; understanding prevents the mistake from being repeated.",
      },
    ],
  },
  "islam-umar": {
    title: "The Islam of Umar ibn al-Khattab",
    reference: "A narrative from the Sirah · Ibn Hisham's Sirah · vol. 1 pp. 342-346 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "His sister Fatimah",
        text: "Umar's Islam, as has reached me: his sister Fatimah bint al-Khattab was married to Sa'id ibn Zayd ibn Amr ibn Nufayl, and she had accepted Islam, and so had her husband Sa'id, and they were concealing their Islam from Umar. Nu'aym ibn Abdullah an-Nahham, a man of his people from Banu Adi ibn Ka'b, had also accepted Islam and was likewise concealing it out of fear of his people. Khabbab ibn al-Aratt used to come to Fatimah bint al-Khattab to teach her the Quran. One day Umar went out with his sword girded on, seeking the Messenger of Allah and a group of his companions who, he was told, had gathered in a house by As-Safa, about forty of them, men and women. With the Messenger of Allah were his uncle Hamzah ibn Abd al-Muttalib, Abu Bakr ibn Abi Quhafah as-Siddiq, and Ali ibn Abi Talib, among Muslim men, may Allah be pleased with them, who had stayed with the Messenger of Allah in Makkah and had not left with those who left for Abyssinia.",
      },
      {
        title: "Nu'aym warns him",
        text: "Nu'aym ibn Abdullah met him and said: Where are you headed, Umar? He said: I am after this Muhammad, this renegade who has divided Quraysh, mocked their judgment, reviled their religion, and insulted their gods, to kill him. Nu'aym said to him: By Allah, your own soul has deceived you, Umar. Do you think Banu Abd Manaf would leave you walking on the earth after you killed Muhammad? Should you not return to your own household and set their affair right? He said: And which of my household? He said: Your brother-in-law and cousin Sa'id ibn Zayd ibn Amr, and your sister Fatimah bint al-Khattab - by Allah, they have both accepted Islam and followed Muhammad in his religion. See to them.",
      },
      {
        title: "At his sister's house",
        text: "So Umar turned back, heading for his sister and brother-in-law, and with them was Khabbab ibn al-Aratt with a sheet containing Surah Ta-Ha, teaching it to them. When they heard Umar's footsteps, Khabbab hid in a small room of theirs or somewhere in the house, and Fatimah took the sheet and put it under her thigh. Umar had heard Khabbab's recitation to them as he approached the house. When he entered he said: What was that murmuring I heard? They said: You heard nothing. He said: Yes, by Allah - I have been told that you two have followed Muhammad in his religion. And he seized his brother-in-law Sa'id ibn Zayd, and his sister Fatimah rose to push him away from her husband, and he struck her and split her skin open. When he did that, his sister and brother-in-law said to him: Yes, we have accepted Islam and believed in Allah and His Messenger, so do whatever you want.",
      },
      {
        title: "Regret and the sheet",
        text: "When Umar saw the blood on his sister, he regretted what he had done and was moved. He said to his sister: Give me this sheet I heard you reading a moment ago, so I may look at what this Muhammad has brought - and Umar could read. When he said that, his sister said: We fear you for it. He said: Do not fear, and he swore by his gods that he would return it to her once he had read it. When he said that, she hoped for his Islam and said to him: My brother, you are unclean in your polytheism, and none but the purified may touch it.",
      },
      {
        title: "Surah Ta-Ha",
        text: "So Umar got up and washed, and she gave him the sheet, and in it was Ta-Ha. He read it, and when he had read a portion of it, he said: How beautiful and how noble is this speech! When Khabbab heard that, he came out to him and said: Umar, by Allah, I hope that Allah has singled you out with His Prophet's supplication, for I heard him yesterday saying: O Allah, strengthen Islam with Abu al-Hakam ibn Hisham or with Umar ibn al-Khattab. So Allah, Allah, O Umar! At that Umar said to him: Then show me, Khabbab, where Muhammad is, so I may go to him and accept Islam. Khabbab said to him:",
      },
      {
        title: "The house by As-Safa",
        text: "He is in a house by As-Safa, with some of his companions. Umar took his sword, girded it on, and headed for the Messenger of Allah and his companions, and knocked on their door. When they heard his voice, a man of the Messenger of Allah's companions got up, looked through the crack of the door, and saw him with the sword girded on. He went back to the Messenger of Allah alarmed and said: O Messenger of Allah, it is Umar ibn al-Khattab with his sword girded on. Hamzah ibn Abd al-Muttalib said: Let him in; if he has come seeking good, we will grant it to him, and if he has come seeking evil, we will kill him with his own sword. The Messenger of Allah said: Let him in.",
      },
      {
        title: "The takbir",
        text: "The man let him in, and the Messenger of Allah rose and met him in the room, took hold of his waist-wrap or the gathered part of his cloak, and pulled him with a hard pull, saying: What has brought you, son of al-Khattab? By Allah, I do not see you stopping until Allah sends down a calamity on you. Umar said: O Messenger of Allah, I have come to believe in Allah, His Messenger, and what has come from Allah. At that the Messenger of Allah proclaimed a takbir, and the people of the house, the companions of the Messenger of Allah, knew that Umar had accepted Islam. The companions of the Messenger of Allah then dispersed from their place, feeling mighty within themselves now that Umar had accepted Islam along with Hamzah's Islam, and they knew that these two would defend the Messenger of Allah, and through them they would take their due from their enemy.",
      },
    ],
    lessons: [
      {
        text: "The Quran changes hearts: when Umar read the opening of Surah Ta-Ha he said: How beautiful and how noble is this speech, and he turned from an enemy carrying a sword into a believer.",
        application: "Read the Quran every day with a present heart; a single verse can change the course of an entire life.",
      },
      {
        text: "Regret is the first step of repentance: Umar struck his sister in his anger, and when he saw the blood he regretted what he had done, and his regret was the first door that opened his heart.",
        application: "When you wrong someone in your anger, be quick to regret and apologize; turning back from a mistake is a virtue, not a weakness.",
      },
      {
        text: "An answered supplication: the Prophet used to say: O Allah, strengthen Islam with Abu al-Hakam ibn Hisham or with Umar ibn al-Khattab, and the supplication fell on Umar.",
        application: "Supplicate often for the guidance of those around you; one sincere supplication can change a person and a nation.",
      },
    ],
  },
  "islam-salman": {
    title: "The Islam of Salman al-Farisi",
    reference: "A narrative from the Sirah · Ibn Hisham's Sirah · vol. 1 pp. 214-220 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "From Isfahan",
        text: "I was a Persian man from the people of Isfahan, from a village called Jayy. My father was the chief of his village, and I was the most beloved of Allah's creatures to him; his love for me went so far that he kept me confined in his house as a slave girl is confined. I strove hard in the Magian religion until I became the keeper of the fire who kindles it, never letting it die out for an hour. My father had a great estate, and one day he was busy with a building of his, and he said to me: My son, I am occupied with this building of mine today, away from my estate, so go to it and look it over. He instructed me about some of what he wanted there, then said: And do not be kept away from me, for if you are kept from me, you become more on my mind than my estate, and you distract me from all my affairs.",
      },
      {
        title: "In the church",
        text: "I set out for his estate to which he had sent me, and I passed by one of the Christians' churches, and I heard their voices inside as they prayed. I knew nothing of the people's affairs because of my father confining me in his house. When I heard their voices, I went in to see what they were doing, and when I saw them, their prayer pleased me and I was drawn to their affair, and I said: This, by Allah, is better than the religion we are upon. By Allah, I did not leave them until the sun set, and I abandoned my father's estate and did not go to it. Then I said to them: Where is the origin of this religion? They said: In Syria. I returned to my father, and he had sent people looking for me, and I had distracted him from all his work. When I came to him he said: My son, where were you? Did I not give you my instructions? I said to him: Father, I passed by people praying in a church of theirs, and what I saw of their religion pleased me, and by Allah, I stayed with them until the sun set. He said: My son, there is no good in that religion; your religion and the religion of your fathers is better than it. I said to him: No, by Allah, it is better than our religion. And he grew afraid of me.",
      },
      {
        title: "Chains and escape to Syria",
        text: "He put a fetter on my leg and confined me in his house. I sent word to the Christians: When a caravan from Syria comes to you, tell me about them. A caravan of Christian merchants from Syria came to them, and they told me, and I said: When they have finished their business and want to return to their land, notify me. When they wanted to return to their land, they told me, and I threw the iron off my leg and went out with them until I reached Syria. When I arrived, I asked: Who is the most knowledgeable of the people of this religion? They said: The bishop in the church.",
      },
      {
        title: "The wicked bishop",
        text: "So I came to him and said: I have been drawn to this religion, and I would love to stay with you, serve you in your church, learn from you, and pray with you. He said: Come in. So I joined him. And he was a wicked man: he would command them to give charity and encourage them in it, but when they brought him something of it, he hoarded it for himself and gave nothing to the poor, until he had collected seven jars of gold and silver. I came to hate him intensely for what I saw him doing. Then he died, and the Christians gathered to bury him, and I said to them: This was a wicked man; he commanded you to give charity and encouraged you in it, but when you brought it to him, he hoarded it for himself and gave the poor nothing of it. They said to me: And how do you know that? I said: I will show you his treasure. They said: Show us. I showed them its place, and they brought out of it seven jars filled with gold and silver. When they saw them they said: By Allah, we will never bury him. So they crucified him and stoned him with stones, and they brought another man and put him in his place. Salman says:",
      },
      {
        title: "The righteous bishop",
        text: "I have never seen a man who did not pray the five prayers that I thought better than him, more ascetic toward this world, more eager for the hereafter, or more persistent night and day. I loved him with a love I had never felt for anything before him. I stayed with him a long time, and then death came to him. I said to him: O so-and-so, I have been with you and loved you with a love I never felt for anything before you, and what you see of Allah's decree has come upon you, so to whom do you entrust me, and what do you command me? He said: My son, by Allah, I know of no one today upon what I was upon; the people have perished, and they have changed and abandoned most of what they were upon, except a man in Mosul, so-and-so, who is upon what I was upon. Join him.",
      },
      {
        title: "Mosul, Nisibis, and Amorium",
        text: "When he died and was buried, I joined the man of Mosul and said to him: O so-and-so, so-and-so charged me at his death to join you, and told me you were upon his affair. He said to me: Stay with me. So I stayed with him, and I found him the best of men, upon the affair of his companion, and it was not long before he died. When death came to him, I said to him: O so-and-so, so-and-so charged me to join you and commanded me to follow you, and what you see of Allah's decree has come upon you, so to whom do you entrust me, and what do you command me? He said: My son, by Allah, I know of no man upon the like of what we were upon except a man in Nisibis, so-and-so; join him. When he died and was buried, I joined the man of Nisibis, told him my story and what his companion had commanded me, and he said: Stay with me. I stayed with him and found him upon the affair of his two companions. I stayed with the best of men, and by Allah, it was not long before death came to him. When he was dying, I said to him: O so-and-so, so-and-so charged me to so-and-so, then so-and-so charged me to you; so to whom do you entrust me, and what do you command me? He said: My son, by Allah, I know of no one left upon our affair whom I can command you to go to except a man in Amorium in the land of the Romans, for he is upon the like of what we are upon; if you wish, go to him, for he is upon our affair. When he died and was buried, I joined the man of Amorium and told him my story, and he said: Stay with me. So I stayed with the best of men, upon the guidance and affair of his companions. And I worked until I came to own some cows and a small flock of sheep. Then Allah's decree came to him, and when he was dying I said to him: O so-and-so, I was with so-and-so, who charged me to so-and-so, then so-and-so charged me to so-and-so, then so-and-so charged me to you; so to whom do you entrust me, and what do you command me? He said: My son,",
      },
      {
        title: "The glad tidings of the Prophet",
        text: "By Allah, I know of no one today among the people who is upon the like of what we were upon, whom I could command you to go to. But the time of a prophet has drawn near, and he is being sent with the religion of Abraham, peace be upon him. He will appear in the land of the Arabs, and his migration will be to a land between two lava fields, with palm trees between them. He has signs that are not hidden: he eats from gifts but does not eat from charity, and between his shoulders is the seal of prophethood. If you can reach that land, do so. Then he died and was buried.",
      },
      {
        title: "Sold to Madinah",
        text: "I stayed in Amorium as long as Allah willed me to stay, then some merchants of Kalb passed by me, and I said to them: Carry me to the land of the Arabs and I will give you these cows of mine and this flock of mine. They said: Yes. So I gave them to them, and they carried me with them, until, when they reached Wadi al-Qura, they wronged me and sold me to a Jewish man as a slave. I stayed with him, and I saw the palm trees and hoped this was the land my companion had described to me, but it was not certain in my soul. While I was with him, a cousin of his from Banu Qurayzah from Madinah came to him and bought me from him, and carried me to Madinah. By Allah, as soon as I saw it, I recognized it by my companion's description. I stayed there, and the Messenger of Allah was sent, and he stayed in Makkah as long as he stayed without me hearing any mention of him, given the distraction of slavery I was in. Then he migrated to Madinah. By Allah, I was at the top of a date-palm cluster of my master's, doing some work for him in it, with my master sitting beneath me, when a cousin of his came and stood over him and said: O so-and-so, may Allah fight Banu Qaylah! By Allah, they are now gathered at Quba around a man who came to them from Makkah today, claiming he is a prophet.",
      },
      {
        title: "The three signs",
        text: "When I heard it, I was seized by trembling - Ibn Hisham said: al-'urwa' is shivering from cold and agitation; if there is sweat with it, it is al-ruhada' - until I thought I would fall on top of my master. I came down from the palm tree and began saying to that cousin of his: What are you saying? What are you saying? My master got angry, punched me with a hard punch, and said: What business is this of yours? Get back to your work. I said: Nothing; I only wanted to confirm what he said. (Salman before the Messenger, verifying with his gift.) He said: I had something I had collected, and when evening came I took it and went with it to the Messenger of Allah, who was at Quba. I entered upon him and said: It has reached me that you are a righteous man, and with you are companions of yours who are strangers in need, and this is something I had set aside for charity, and I see you are more deserving of it than others. I brought it near to him, and the Messenger of Allah said to his companions: Eat, and he held back his own hand and did not eat. I said to myself: This is one. Then I left him and collected something more, and the Messenger of Allah moved to Madinah, and I came to him with it and said: I saw that you do not eat from charity, and this is a gift with which I honor you. The Messenger of Allah ate from it and ordered his companions, and they ate with him. I said to myself: These are two. Then I came to the Messenger of Allah while he was at Baqi' al-Gharqad, having followed the funeral of a man of his companions, and I had two cloaks of mine on, and he was sitting among his companions. I greeted him, then circled around to look at his back, to see whether I could see the seal my companion had described to me. When the Messenger of Allah saw me circling behind him, he knew I was verifying something described to me, so he threw his cloak off his back, and I looked at the seal and recognized it. I fell upon him, kissing it and weeping. The Messenger of Allah said to me: Turn around. So I turned and sat before him, and I told him my story as I have told you, O Ibn Abbas, and it pleased the Messenger of Allah for his companions to hear it. Then slavery kept Salman busy until he missed Badr and Uhud with the Messenger of Allah. Salman said:",
      },
      {
        title: "The contract of emancipation",
        text: "Then the Messenger of Allah said to me: Make a contract of emancipation, Salman. So I contracted with my master for three hundred palm trees to plant and bring to life for him with the digging tool, and forty uqiyyahs. The Messenger of Allah said to his companions: Help your brother. So they helped me with the palm trees: one man with thirty saplings, one with twenty, one with fifteen, and one with ten; each man helping according to what he had, until three hundred saplings were gathered for me.",
      },
    ],
    lessons: [
      {
        text: "Seeking guidance is a journey: Salman moved from Isfahan to Syria to Mosul to Nisibis to Amorium, following the people of truth, until the last one told him: the time of a prophet has drawn near.",
        application: "Do not surrender to the ignorance of your environment; search for the truth however long the road, for striving is better than settling.",
      },
      {
        text: "Hating the devouring of people's wealth: Salman hated the bishop who ordered charity and then hoarded it for himself without giving the poor, and he showed the people his treasure.",
        application: "Be honest in what is entrusted to you and never consume people's wealth unjustly; hypocrisy in charity is among the ugliest of sins.",
      },
      {
        text: "Verifying by the signs: Salman verified what his companion had described: the Prophet does not eat charity, eats gifts, and between his shoulders is the seal of prophethood; when he saw it, he fell upon him kissing it and weeping.",
        application: "Verify with evidence before you follow, and look for the truthful signs in everyone who claims the truth.",
      },
    ],
  },
  "kaab-malik": {
    title: "The repentance of Ka'b ibn Malik",
    reference: "Sahih al-Bukhari · hadith 4418 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "Tabuk",
        text: "I never stayed behind from any campaign the Messenger of Allah, peace and blessings be upon him, undertook, except the campaign of Tabuk - though I had also stayed behind from Badr, and no one who stayed behind from it was rebuked, for the Messenger of Allah had set out seeking the caravan of Quraysh, until Allah brought them and their enemy together without appointment. And I witnessed with the Messenger of Allah the night of Al-Aqabah, when we pledged ourselves to Islam, and I would not trade it for witnessing Badr, even though Badr is more renowned among people. As for my story: I was never stronger or better off than when I stayed behind from that campaign. By Allah, I had never had two riding camels together before, until I had both in that campaign. And the Messenger of Allah never intended a campaign without giving the impression of another, until that campaign, which the Messenger of Allah undertook in severe heat, facing a long journey, a desert crossing, and a numerous enemy. So he made the matter clear to the Muslims so they would prepare their equipment for the campaign, and he told them the direction he intended. The Muslims with the Messenger of Allah were many, and no record book - meaning the register - could contain them. Ka'b said: Any man who wanted to absent himself assumed he would remain hidden, unless Allah's revelation came down about him.",
      },
      {
        title: "I procrastinated until they left",
        text: "And the Messenger of Allah undertook that campaign when the fruits were ripe and the shade inviting. The Messenger of Allah prepared, and the Muslims with him, and I began going out in the morning to prepare with them, but I would return having done nothing, saying to myself: I am able to do it. This kept dragging on with me until the people pressed on in earnest, and the Messenger of Allah and the Muslims set out in the morning while I had prepared nothing of my equipment. I said: I will prepare a day or two after him and then catch up with them. I went out the morning after they departed to prepare, and returned having done nothing; then I went out again and returned having done nothing. It kept on with me until they pressed ahead and the campaign slipped past me. I resolved to set out and catch them, and would that I had - but it was not decreed for me. When I went out among the people after the Messenger of Allah's departure and walked among them, it grieved me that I saw only a man suspected of hypocrisy or one of the weak whom Allah had excused. The Messenger of Allah did not mention me until he reached Tabuk; sitting among the people at Tabuk, he said: What has Ka'b done? A man of Banu Salamah said: O Messenger of Allah, his two cloaks and his admiring glance at his own finery have held him back. Mu'adh ibn Jabal said: What an evil thing to say! By Allah, O Messenger of Allah, we know nothing of him but good. The Messenger of Allah fell silent. Ka'b ibn Malik said: When it reached me that he had turned back homeward, my anxiety came over me, and I began thinking of lying, saying to myself: With what will I escape his displeasure tomorrow? And I sought help in that from every person of judgment in my family. But when it was said that the Messenger of Allah was about to arrive, the falsehood left me, and I knew I would never escape him with anything containing a lie, so I resolved on telling him the truth. The Messenger of Allah arrived in the morning, and whenever he came from a journey he would begin with the mosque, praying two rak'ahs in it, then sit for the people. When he did that, those who had stayed behind came to him and began making excuses to him, swearing to him - and they were some eighty-odd men. The Messenger of Allah accepted their outward showing, took their pledge, asked forgiveness for them, and entrusted their innermost selves to Allah. Then I came to him, and when I greeted him, he smiled the smile of one displeased, then said: Come here. So I came walking",
      },
      {
        title: "I told the truth and spoke truly",
        text: "until I sat before him, and he said to me: What held you back? Had you not already bought your mount? I said: Yes indeed. By Allah, if I had sat before anyone else of the people of this world, I would think I could escape his displeasure with an excuse, for I have been given eloquence. But by Allah, I know that if I told you today a lying tale with which you would be pleased with me, Allah would soon make you displeased with me; and if I told you a truthful tale in which you would find fault with me, I hope in it for Allah's pardon. No, by Allah, I had no excuse. By Allah, I was never stronger or better off than when I stayed behind from you. The Messenger of Allah said: As for this one, he has told the truth. Get up, until Allah decides about you. I rose, and some men of Banu Salamah got up and followed me, saying to me: By Allah, we never knew you had sinned before this, and you were too weak to make an excuse to the Messenger of Allah as the others who stayed behind excused themselves. The Messenger of Allah's asking forgiveness for you would have sufficed for your sin. By Allah, they kept rebuking me until I wanted to go back and deny what I had said. Then I said to them: Did anyone else meet this with me? They said: Yes, two men said what you said and were told what you were told. I said: Who are they? They said: Murarah ibn al-Rabi' al-Amiri and Hilal ibn Umayyah al-Waqifi. They named for me two righteous men who had witnessed Badr, and in whom there was an example, so I went on when they named them.",
      },
      {
        title: "The Muslims shunned us",
        text: "And the Messenger of Allah forbade the Muslims from speaking to us three, among those who had stayed behind. The people avoided us and changed toward us, until the earth felt strange to me - it was not the one I knew. We stayed like that for fifty nights. As for my two companions, they humbled themselves and sat in their houses weeping. As for me, I was the youngest and hardiest of the group: I would go out and attend the prayer with the Muslims and walk in the markets, and no one would speak to me. I would come to the Messenger of Allah and greet him while he was in his gathering after the prayer, and I would say to myself: Did he move his lips returning my greeting or not? Then I would pray near him and steal a glance at him: when I turned to my prayer, he would turn toward me, and when I turned toward him, he would turn away from me. When this estrangement of the people grew long for me, I walked until I climbed over the wall of Abu Qatadah's garden - my cousin and the most beloved of people to me - and greeted him. By Allah, he did not return my greeting. I said: O Abu Qatadah, I adjure you by Allah, do you not know that I love Allah and His Messenger? He was silent. I adjured him again, and he was silent. I adjured him again, and he said: Allah and His Messenger know best. My eyes welled up, and I turned away until I climbed back over the wall.",
      },
      {
        title: "The letter of the king of Ghassan",
        text: "While I was walking in the market of Madinah, there was a Nabataean from the Nabataeans of Syria, among those who had brought grain to sell in Madinah, saying: Who will point me to Ka'b ibn Malik? The people began pointing me out to him, until he came to me and handed me a letter from the king of Ghassan. In it was: To proceed: it has reached me that your companion has been harsh to you. Allah has not made you to be in an abode of humiliation or loss, so join us and we will comfort you. When I read it, I said: And this too is part of the trial. So I headed to the oven and threw it in, stoking it with the letter. When forty of the fifty nights had passed, a messenger of the Messenger of Allah came to me and said: The Messenger of Allah commands you to keep away from your wife. I said: Do I divorce her, or what do I do? He said: No; keep away from her and do not approach her. And he sent the same to my two companions. So I said to my wife: Go to your family and stay with them until Allah decides in this matter. Ka'b said: The wife of Hilal ibn Umayyah came to the Messenger of Allah and said: O Messenger of Allah, Hilal ibn Umayyah is a frail old man with no servant; would you dislike it if I served him? He said: No, but he must not come near you. She said: By Allah, he has no urge for anything; by Allah, he has not stopped weeping since his affair began until this day of his.",
      },
      {
        title: "Ka'b's wife",
        text: "Some of my family said to me: If only you would ask the Messenger of Allah's permission about your wife, as he permitted the wife of Hilal ibn Umayyah to serve him. I said: By Allah, I will not ask the Messenger of Allah's permission about her; how do I know what the Messenger of Allah would say if I asked him about her, being a young man? So I stayed ten more nights after that, until fifty nights were completed for us from when the Messenger of Allah forbade speaking to us. When I had prayed the dawn prayer on the morning of the fiftieth night, I was on the roof of one of our houses, sitting in the state Allah described: my soul was straitened for me, and the earth, vast as it was, was straitened for me.",
      },
      {
        title: "Glad tidings, Ka'b",
        text: "I heard the voice of a crier who had climbed the hill of Sal', at the top of his voice: O Ka'b ibn Malik, glad tidings! He said: I fell down in prostration, and I knew that relief had come. The Messenger of Allah had announced Allah's acceptance of our repentance after he prayed the dawn prayer, and the people went to bring us the good news. Some went to my two companions as bearers of glad tidings, and a man sped to me on a horse, while a runner from Aslam climbed the hill - and the voice was faster than the horse. When the one whose voice I had heard bringing me the good news came to me, I took off my two garments and clothed him in them for his good news - by Allah, I owned nothing but them that day - and I borrowed two garments and wore them, and set out for the Messenger of Allah. The people met me group after group, congratulating me on the repentance, saying: May Allah's acceptance of your repentance bring you joy. Ka'b said: Until I entered the mosque, and there was the Messenger of Allah sitting with the people around him. Talhah ibn Ubaydullah rose and hurried to me, shook my hand, and congratulated me. By Allah, not a single man of the Muhajirin rose to me besides him, and I will never forget it for Talhah. Ka'b said:",
      },
      {
        title: "His face like a piece of the moon",
        text: "When I greeted the Messenger of Allah, he said, his face beaming with joy: Receive glad tidings of the best day that has passed over you since your mother bore you. I said: Is it from you, O Messenger of Allah, or from Allah? He said: No, rather from Allah. And when the Messenger of Allah was delighted, his face would light up until it was like a piece of the moon, and we used to recognize that in him. When I sat before him, I said: O Messenger of Allah, part of my repentance is that I divest myself of my wealth as charity to Allah and His Messenger. The Messenger of Allah said: Keep some of your wealth for yourself; that is better for you. I said: Then I will keep my share in Khaybar. And I said: O Messenger of Allah, Allah only saved me by truthfulness, and part of my repentance is that I will speak nothing but the truth as long as I live. By Allah, I know of no one among the Muslims whom Allah tested in truthful speech since I said that to the Messenger of Allah more generously than Allah has tested me. I have never deliberately told a lie since I said that to the Messenger of Allah until this day of mine, and I hope Allah will preserve me in what remains. And Allah sent down upon His Messenger: {Allah hath turned in mercy to the Prophet}...",
      },
      {
        title: "The verses come down",
        text: "...and to the Muhajirin and the Ansar} up to His words {And be with the truthful} (9:117-119, Pickthall). By Allah, Allah never granted me a blessing after He guided me to Islam greater in my soul than my truthfulness to the Messenger of Allah - that I did not lie to him and be destroyed as those who lied were destroyed. For Allah said to those who lied, when He sent down the revelation, the worst He ever said of anyone; He, Blessed and Exalted, said: {They will swear by Allah unto you, when ye return unto them...} up to His saying {Allah verily accepteth not wrongdoing folk} (9:95-96, Pickthall). Ka'b said: We three had been left out of the affair of those from whom the Messenger of Allah accepted when they swore to him - he took their pledge and asked forgiveness for them - while the Messenger of Allah deferred our affair until Allah decided it. For that Allah said: {And to the three who were left behind} (9:118, Pickthall). And what Allah mentioned of our being 'left behind' was not our staying behind from the campaign; it was His leaving us and His deferring our affair from those who swore to him and excused themselves, and He accepted them.",
        ayah: {
          text: "Allah hath turned in mercy to the Prophet, and to the Muhajirin and the Ansar who followed him in the hour of hardship. After the hearts of a party of them had almost swerved aside, then turned He unto them in mercy. Lo! He is Full of Pity, Merciful for them. And to the three also (did He turn in mercy) who were left behind, when the earth, vast as it is, was straitened for them, and their own souls were straitened for them till they bethought them that there is no refuge from Allah save toward Him. Then turned He unto them in mercy that they (too) might turn (repentant unto Him). Lo! Allah! He is the Relenting, the Merciful.",
          reference: "Surah At-Tawbah · verses 117-118 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Truthfulness is rescue: Ka'b said: If I tell you a truthful tale in which you find fault with me, I hope in it for Allah's pardon. He chose truthfulness over a lying excuse.",
        application: "Choose truthfulness even if it displeases people; Allah is pleased with the truthful, even after a while.",
      },
      {
        text: "The blessing of truthfulness: Ka'b said: I know of no one among the Muslims whom Allah tested in truthful speech since I said that to the Messenger of Allah more generously than Allah tested me.",
        application: "Make truthfulness your habit in every situation; its companion is tried by Allah with the best of trials.",
      },
      {
        text: "The joy of repentance: when Ka'b was called with the glad tidings, he fell down in prostration and knew relief had come; his prostration was thanks for Allah accepting his repentance.",
        application: "When you repent of a sin, praise Allah for acceptance, and prostrate to Him in gratitude as Ka'b prostrated.",
      },
    ],
  },
  "hajar-zamzam": {
    title: "Hajar and Zamzam",
    reference: "Sahih al-Bukhari · hadith 3364 · English text translated by Rafeeq Al-Darb",
    pages: [
      {
        title: "At the House",
        text: "The first woman to wear a girdle was Ismail's mother; she wore a girdle to hide her tracks from Sarah. Then Abraham brought her and her son Ismail, while she was nursing him, until he placed them by the House, near a tree above Zamzam, at the highest part of the mosque. There was no one in Makkah that day, and no water in it. He left them there, and placed beside them a leather bag with dates and a water-skin with water. Then Abraham turned to leave, and Ismail's mother followed him and said: O Abraham, where are you going, leaving us in this valley where there is no person and nothing? She said it to him several times, and he did not turn to her. She said to him: Is it Allah who commanded you to do this? He said: Yes. She said: Then He will not let us be lost. Then she returned. Abraham went on until, when he was at the mountain pass where they could not see him, he faced the House, prayed these words, and raised his hands, saying: {Our Lord! Lo! I have settled some of my posterity in an uncultivable valley near unto Thy holy House}... until he reached {in order that they may be thankful} (14:37, Pickthall).",
      },
      {
        title: "Thirst and the sa'y",
        text: "Ismail's mother kept nursing Ismail and drinking from that water, until the water-skin ran out and she grew thirsty, and her son grew thirsty. She watched him writhing - or he said, rolling on the ground - so she went off, unwilling to look at him. She found As-Safa the nearest hill to her, stood on it, then faced the valley, looking to see if she could see anyone, but she saw no one. She came down from As-Safa, and when she reached the valley she raised the edge of her robe and ran the run of one exhausted, until she crossed the valley. Then she came to Al-Marwah, stood on it, and looked to see if she could see anyone, but she saw no one. She did that seven times. Ibn Abbas said: The Prophet, peace and blessings be upon him, said: That is the sa'y of the people between them.",
      },
      {
        title: "Zamzam",
        text: "When she was high upon Al-Marwah, she heard a voice. She said: Hush - meaning herself - then listened, and heard it again. She said: You have made yourself heard, if you have any help to give. And there was the angel, at the site of Zamzam. He dug with his heel - or he said, with his wing - until the water appeared. She began banking it up, doing so with her hand like this, and scooping water into her water-skin while it gushed after each scoop. Ibn Abbas said: The Prophet, peace and blessings be upon him, said: May Allah have mercy on Ismail's mother; had she left Zamzam alone - or he said, had she not scooped from the water - Zamzam would have been a free-flowing spring. He said: She drank and nursed her child. The angel said to her: Do not fear being lost, for here is the House of Allah, which this boy and his father will build; Allah never lets His people perish. The House stood raised from the ground like a hillock; floods would come to it and pass to its right and left. They stayed like that until a company of Jurhum - or a family of Jurhum - passed by them, coming by the road of Kada', and settled in the lower part of Makkah. They saw a bird circling, and said: This bird is circling over water; we have known this valley and there was no water in it. They sent one or two scouts, and there was the water,",
      },
      {
        title: "Jurhum settles",
        text: "and they returned and told their people about the water, and they came over. He said: Ismail's mother was at the water, and they said: Will you permit us to settle near you? She said: Yes, but you have no right to the water. They said: Yes. Ibn Abbas said: The Prophet, peace and blessings be upon him, said: That found favor with Ismail's mother, for she loved company. They settled and sent for their families, who settled with them, until there were several households of them there. The boy grew up and learned Arabic from them, and he won their admiration and pleased them when he grew up; when he came of age, they married him to a woman of them. Ismail's mother died. Then Abraham came,",
      },
      {
        title: "Abraham's visits",
        text: "after Ismail had married, to check on those he had left behind. He did not find Ismail, so he asked his wife about him. She said: He has gone out to seek provision for us. Then he asked her about their life and their condition. She said: We are in misery; we are in hardship and distress, and she complained to him. He said: When your husband comes, give him my greetings and tell him to change the threshold of his door. When Ismail came, it was as if he sensed something, and he said: Did anyone come to you? She said: Yes, an old man of such-and-such description came to us. He asked us about you and I told him, and he asked me how our life was, and I told him we were in hardship and distress. He said: Did he give you any instruction? She said: Yes; he told me to give you his greetings and says: change the threshold of your door. He said: That was my father, and he has commanded me to part from you; go back to your family. So he divorced her and married another woman from among them. Abraham stayed away from them as long as Allah willed, then came to them afterward, but did not find him. He went in to his wife and asked about her husband. She said: He has gone out to seek provision for us. He said: How are you? and asked her about their life and their condition. She said: We are well and comfortable, and she praised Allah. He said: What is your food? She said: Meat. He said: And your drink? She said: Water. He said: O Allah, bless them in meat and water. The Prophet, peace and blessings be upon him, said: They had no grain then; if they had, he would have prayed for them in it. He said: No one outside Makkah lives on those two alone without them disagreeing with him. Then he said: When your husband comes, give him my greetings and order him to keep firm the threshold of his door. When Ismail came, he said: Did anyone come to you? She said: Yes, a good-looking old man came to us - and she praised him - he asked me about you and I told him, and he asked me how our life was, and I told him we were well. He said: Did he give you any instruction? She said: Yes; he sends you his greetings and orders you to keep firm the threshold of your door. He said: That was my father, and you are the threshold; he ordered me to keep you. Then Abraham stayed away from them as long as Allah willed, then came after that, while Ismail was trimming arrows for himself beneath a tree near Zamzam. When he saw him, he rose to him, and they did as a father does with his son and a son with his father. Then he said: O Ismail, Allah has commanded me with a command. He said: Then do what your Lord has commanded you. He said: And will you help me? He said: I will help you. He said: Allah has commanded me to build a House here - and he pointed to a mound rising above what was around it. He said: And there they raised the foundations of the House (2:127, Pickthall),",
      },
      {
        title: "Building the House",
        text: "and Ismail began bringing the stones while Abraham built, until the structure rose high; Abraham brought this stone and placed it, and stood on it while building, and Ismail handed him the stones, and both of them were saying: {Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower} (2:127, Pickthall). He said: They went on building until they went around the House, both saying: {Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower} (2:127, Pickthall).",
        ayah: {
          text: "And when Abraham and Ishmael were raising the foundations of the House, (Abraham prayed): Our Lord! Accept from us (this duty). Lo! Thou, only Thou, art the Hearer, the Knower.",
          reference: "Surah Al-Baqarah · verse 127 · Pickthall translation",
        },
      },
    ],
    lessons: [
      {
        text: "Trust in Allah: Hajar said to Abraham: Is it Allah who commanded you to do this? He said: Yes. She said: Then He will not let us be lost. She was left in a valley with no crops and no water, and she was at peace.",
        application: "When you know your path is obedience to Allah, be at peace; whoever relies on Allah, He suffices him.",
      },
      {
        text: "Blessing lasts with contentment: the Prophet, peace and blessings be upon him, said: May Allah have mercy on Ismail's mother; had she left Zamzam alone, it would have been a free-flowing spring. Her scooping the water made it lasting good for all people.",
        application: "Praise Allah for His blessings and do not take them for granted; contentment keeps blessing in little and in much.",
      },
      {
        text: "The reward of striving: Hajar strove between As-Safa and Al-Marwah seven times seeking water for her son, and the Prophet, peace and blessings be upon him, said: That is the sa'y of the people between them. Her striving became a rite until the Day of Resurrection.",
        application: "Strive earnestly in your affairs and do not despair; a believer's striving is never lost with Allah.",
      },
    ],
  },
  "kalb-saqi": {
    title: "The man who gave water to a thirsty dog",
    reference: "Sahih al-Bukhari · hadith 6009 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Severe thirst on the road", text: "While a man was walking along a road, he became severely thirsty. He found a well, went down into it, drank, and came out." },
      { title: "A dog panting with thirst", text: "And there was a dog panting, eating the moist earth from thirst. The man said: This dog has been stricken by thirst as severely as I was." },
      { title: "He filled his leather sock with water", text: "So he went back down the well, filled his leather sock, held it in his mouth, climbed up, and gave the dog water." },
      { title: "Allah thanked him and forgave him", text: "Allah appreciated what he did and forgave him." },
      { title: "In every moist liver there is a reward", text: "They said: O Messenger of Allah, is there a reward for us even in serving animals? He said: In every moist liver there is a reward." },
    ],
    lessons: [
      { text: "Mercy to animals is worship: the man gave water to a dog panting with thirst, and Allah appreciated it and forgave him. Gentleness to animals is a cause of forgiveness of sins.", application: "If you see a thirsty or hungry animal, give it water and food; mercy to the weak draws you near to Allah." },
      { text: "Never belittle a small deed: he went down the well, filled his leather sock, held it in his mouth, and gave the dog water, and this simple act was the cause of his forgiveness.", application: "Do good however small; a small good deed may be raised by Allah and erase your sins." },
      { text: "Kindness to animals is rewarded: in every moist liver there is a reward; every act of gentleness to a weak creature is recorded with Allah.", application: "Make kindness to animals a habit, and teach those around you that there is a reward in caring for them." },
    ],
  },
  "dalala-rahila": {
    title: "Allah's joy at the repentant's return",
    reference: "Sahih Muslim · hadith 2747 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Greater joy at repentance", text: "Allah is more joyful at the repentance of His servant when he turns back to Him than one of you who was on his riding camel in a desert land." },
      { title: "The camel is lost in the desert", text: "It slipped away from him, carrying his food and drink, and he lost all hope of it." },
      { title: "He lay down in a tree's shade", text: "He came to a tree and lay down in its shade, having lost all hope of his camel." },
      { title: "He found it standing by him", text: "While he was like that, there it was, standing beside him, and he took hold of its halter." },
      { title: "He erred from sheer joy", text: "Then he said, from the intensity of his joy: O Allah, You are my servant and I am Your Lord. He erred from the intensity of his joy." },
    ],
    lessons: [
      { text: "Allah rejoices at repentance: Allah is more joyful at the repentance of His servant when he turns back to Him; never let your sin drive you to despair of Allah's mercy.", application: "If you sin, hasten to repent at once; Allah's door is open and His joy at your return is great." },
      { text: "No despair of Allah's bounty: the man lost hope of his camel and lay down in the tree's shade, having lost all hope of it, then saw it standing beside him.", application: "However hard things get, hope in Allah and call on Him; He is able to restore what you have lost." },
      { text: "Joy at Allah's blessing: he erred from the intensity of joy when he saw his camel; how then should a believer not rejoice at Allah's forgiveness, the greatest of blessings?", application: "Rejoice that Allah has accepted your repentance and thank Him for it; joy in obedience is part of gratitude." },
    ],
  },
  "muhriq-jasad": {
    title: "The one saved by his fear of Allah",
    reference: "Sahih al-Bukhari · hadith 3478 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "A man given ample wealth", text: "A man before your time was granted ample wealth by Allah. When death approached him, he said to his sons: What kind of father have I been to you? They said: The best of fathers." },
      { title: "I never did any good", text: "He said: I have never done any good deed at all." },
      { title: "A strange will", text: "When I die, burn me, then crush me, then scatter me on a windy day." },
      { title: "They did as he willed", text: "So they did, and Allah, Mighty and Majestic, gathered him." },
      { title: "My fear of You, O Lord", text: "He said: What moved you to do this? He said: My fear of You. So He received him with His mercy." },
    ],
    lessons: [
      { text: "Honesty with Allah at death: he said, I have never done any good deed at all. He did not flatter himself or boast; honesty is the door to mercy.", application: "Be honest with yourself when you take account of it; whoever knows his shortcomings hastens to set them right." },
      { text: "Fear of Allah is a path to salvation: He said: What moved you? He said: My fear of You. He made his fear of Allah his only plea on the Day of Resurrection.", application: "Mix your deeds with fear of Allah and hope in Him; true fear carries you to obedience." },
      { text: "Allah's mercy is wider than every sin: he said: My fear of You, and He received him with His mercy. Whoever is sincere in his fear is never let down by Allah.", application: "Never despair, however many your sins; Allah's mercy encompasses whoever comes to Him repentant." },
    ],
  },
  "sahaba-hadiqa": {
    title: "The cloud and the garden's owner",
    reference: "Sahih Muslim · hadith 2984 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "A voice in a cloud", text: "While a man was in a desert land, he heard a voice in a cloud: Water the garden of so-and-so." },
      { title: "It poured its water on a lava field", text: "The cloud moved aside and poured its water onto a lava field, and one channel of those channels took up all of that water." },
      { title: "He followed the water", text: "He followed the water, and there was a man standing in his garden, turning the water with his spade." },
      { title: "What is your name", text: "He said to him: O servant of Allah, what is your name? He said: So-and-so - the very name he had heard in the cloud." },
      { title: "Why did you ask my name", text: "The man said to him: O servant of Allah, why do you ask my name? He said: I heard a voice in the cloud whose water this is, saying: Water the garden of so-and-so - your name. What do you do in it?" },
      { title: "I give a third in charity", text: "He said: Since you have said this: I look at what comes out of it, and I give a third of it in charity, my family and I eat a third, and I return a third into it." },
    ],
    lessons: [
      { text: "Charity is the secret of blessing: I give a third of it in charity, my family and I eat a third, and I return a third into it - so the cloud watered his garden by Allah's command.", application: "Set a fixed share of your wealth for charity, however little; it blesses provision and never diminishes it." },
      { text: "Hidden deeds stand firm with Allah: the garden's owner told no one what he did until he said: Since you have said this. His work was purely between him and his Lord.", application: "Keep some of your good deeds between you and Allah; secrecy brings sincerity closer." },
      { text: "A fair division of wealth: a third in charity, a third for his family, a third returned into the garden; he joined the rights of his family, his wealth, and the needy.", application: "Make a clear plan for your money: a share for charity, a share for your family, and a share for saving." },
    ],
  },
  "hadith-jibril": {
    title: "Jibril teaches the ummah its religion",
    reference: "Sahih Muslim · hadith 8 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "A strange man appears before them", text: "While we were with the Messenger of Allah, peace and blessings be upon him, one day, a man appeared before us with intensely white clothes and intensely black hair; no trace of travel could be seen on him, and none of us knew him." },
      { title: "He sat before the Prophet, peace and blessings be upon him", text: "until he sat before the Prophet, peace and blessings be upon him, rested his knees against his knees, placed his palms on his thighs, and said: O Muhammad, tell me about Islam." },
      { title: "What is Islam", text: "The Messenger of Allah, peace and blessings be upon him, said: Islam is that you bear witness that there is no god but Allah and that Muhammad is the Messenger of Allah, that you establish the prayer, give the zakah, fast Ramadan, and perform the pilgrimage to the House if you are able to make the journey. He said: You have spoken the truth. Umar said: We were amazed at him - he asks him and then confirms his answer." },
      { title: "What is faith", text: "He said: Tell me about faith. He said: That you believe in Allah, His angels, His books, His messengers, and the Last Day, and that you believe in the decree, its good and its ill. He said: You have spoken the truth." },
      { title: "What is ihsan", text: "He said: Tell me about ihsan. He said: That you worship Allah as though you see Him; and if you do not see Him, He sees you." },
      { title: "The Hour and its signs", text: "He said: Tell me about the Hour. He said: The one asked about it knows no more than the one asking. He said: Then tell me about its signs. He said: That the slave girl gives birth to her mistress, and that you see the barefoot, the naked, the destitute shepherds of sheep competing in erecting buildings." },
      { title: "It was Jibril", text: "Umar said: Then he went away, and I stayed for a long while. Then he said to me: O Umar, do you know who the questioner was? I said: Allah and His Messenger know best. He said: It was Jibril; he came to you to teach you your religion." },
    ],
    lessons: [
      { text: "Ihsan is the highest station: that you worship Allah as though you see Him; and if you do not see Him, He sees you. Whoever keeps Allah's sight of him present perfects his work.", application: "Keep present that Allah sees you in your prayer, your work, and your privacy, so your inward self is as sound as your outward one." },
      { text: "Learning the religion: he came to you to teach you your religion. Jibril came in the form of a man to teach the ummah the foundations of its religion, question and answer.", application: "Learn the foundations of your religion and teach them to your family; knowledge is a light that guides its bearer." },
      { text: "Belief in the decree: that you believe in the decree, its good and its ill; contentment with Allah's judgment is part of complete faith.", application: "Be content with what Allah has allotted you in ease and hardship, and trust that His plan is best for you." },
    ],
  },
  "islam-abu-dharr": {
    title: "The Islam of Abu Dharr al-Ghifari",
    reference: "Sahih Muslim · hadith 2474 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "News of the Prophet's mission reaches him", text: "When news of the Prophet's mission in Makkah, peace and blessings be upon him, reached Abu Dharr, he said to his brother: Ride to this valley and find out for me about this man who claims that news comes to him from the heaven; listen to what he says, then come back to me." },
      { title: "His brother returns with the news", text: "The brother set out until he reached Makkah, heard the Prophet's words, then returned to Abu Dharr and said: I saw him commanding noble character, and speech that is not poetry. Abu Dharr said: You have not satisfied me in what I wanted." },
      { title: "He journeys to Makkah himself", text: "So he provisioned himself and carried a water-skin of his with water in it, until he reached Makkah. He went to the mosque and looked for the Prophet, peace and blessings be upon him, not knowing him, and he disliked asking about him, until night overtook him and he lay down." },
      { title: "Ali hosts the stranger", text: "Ali saw him and recognized that he was a stranger. When Ali saw him, Abu Dharr followed him, and neither of them asked the other about anything until morning. Then he carried his water-skin and provisions back to the mosque, and stayed that whole day without seeing the Prophet, peace and blessings be upon him, until evening." },
      { title: "The third day", text: "On the third day he did the same, and Ali kept him with him, then said to him: Will you not tell me what brought you to this town? He said: If you give me a pledge and a covenant to guide me, I will. He did so, and Abu Dharr told him." },
      { title: "The plan to reach the Prophet", text: "Ali said: It is the truth, and he is the Messenger of Allah, peace and blessings be upon him. When morning comes, follow me; if I see anything I fear for you, I will stand as if I am pouring water, and if I walk on, follow me until you enter where I enter." },
      { title: "He accepted Islam on the spot", text: "He did so, and walked behind him until Ali entered upon the Prophet, peace and blessings be upon him, and he entered with him. He heard his words and accepted Islam on the spot. The Prophet, peace and blessings be upon him, said to him: Return to your people and inform them, until my command reaches you." },
      { title: "He proclaimed the testimony at the top of his voice", text: "He said: By the One in Whose hand is my soul, I will cry it out among them. He went out until he came to the mosque and called out at the top of his voice: I bear witness that there is no god but Allah and that Muhammad is the Messenger of Allah." },
    ],
    lessons: [
      { text: "Seeking guidance: he provisioned himself and carried a water-skin with water until he reached Makkah. Abu Dharr was not content to hear the news; he journeyed to seek the truth himself.", application: "When you hear of something good, verify it and strive toward it yourself; do not settle for talk about it." },
      { text: "Courage with the truth: he called out at the top of his voice, I bear witness that there is no god but Allah. Abu Dharr proclaimed his testimony before all of Makkah and feared no one.", application: "Show your religion with confidence and good manners, and do not fear the blame of any blamer in the truth." },
      { text: "Honoring the stranger: Ali saw him and recognized that he was a stranger; he hosted him for days without pressing him with questions until Abu Dharr trusted him.", application: "Honor the guest and the stranger, and do not press your guest with questions he dislikes." },
    ],
  },
  "heraclius-rum": {
    title: "Heraclius, king of the Romans, asks about the Prophet",
    reference: "Sahih al-Bukhari · hadith 7 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Heraclius summons the Quraysh caravan", text: "Heraclius sent for Abu Sufyan and a company of Quraysh; they were merchants in Syria during the truce the Messenger of Allah, peace and blessings be upon him, had made with Abu Sufyan and the disbelievers of Quraysh. They came to Heraclius while he was in Ilya, and he called them into his court, with the notables of the Romans around him." },
      { title: "The nearest of you in kinship to him", text: "Then he called them and called for his interpreter and said: Which of you is nearest in kinship to this man who claims to be a prophet? Abu Sufyan said: I said: I am the nearest of them in kinship. He said: Bring him close to me, and bring his companions near and place them behind him." },
      { title: "If he lies to me, refute him", text: "Then he said to his interpreter: Tell them: I am going to ask this man about this man, and if he lies to me, refute him. Abu Sufyan said: By Allah, were it not for the shame that they would record a lie against me, I would have lied about him." },
      { title: "Heraclius's first questions", text: "The first thing he asked me was: How is his lineage among you? I said: He is of noble lineage among us. He said: Has anyone among you ever said this saying before him? I said: No. He said: Was there any king among his forefathers? I said: No. He said: Do the nobles of the people follow him, or their weak? I said: Rather their weak. He said: Are they increasing or decreasing? I said: Rather increasing." },
      { title: "Does he betray", text: "He said: Does any of them apostatize in anger at his religion after entering it? I said: No. He said: Did you use to accuse him of lying before he said what he said? I said: No. He said: Does he betray? I said: No, and we are in a truce with him, and we do not know what he will do in it. Abu Sufyan said: And I could not slip in a single word against him except this one." },
      { title: "What does he command you", text: "He said: What does he command you? I said: He says: Worship Allah alone and associate nothing with Him, and abandon what your forefathers say; and he commands us to pray, to be truthful, to be chaste, and to keep the ties of kinship." },
      { title: "Testimony from an enemy", text: "And I asked you whether you used to accuse him of lying before he said what he said, and you said no; so I know that he would not leave off lying about people only to lie about Allah." },
      { title: "He will own the ground beneath my feet", text: "If what you say is true, he will own the ground beneath these two feet of mine. I knew he was coming forth, but I did not think he would be from among you. If I knew I could reach him safely, I would undertake the journey to meet him, and if I were with him, I would wash his feet." },
      { title: "He read the Prophet's letter", text: "Then he called for the letter of the Messenger of Allah, peace and blessings be upon him, with which he had sent Dihyah to the governor of Busra, who handed it to Heraclius, and he read it. In it was: In the name of Allah, the Most Gracious, the Most Merciful. From Muhammad, the servant of Allah and His Messenger, to Heraclius, the great one of the Romans. Peace be upon whoever follows the guidance." },
      { title: "The affair of the son of Abi Kabshah", text: "Abu Sufyan said: When he had said what he said and finished reading the letter, the clamor around him grew and the voices rose, and we were led out. I said to my companions when we were led out: The affair of the son of Abi Kabshah has grown mighty; even the king of the Banu al-Asfar fears him. And I remained certain that he would prevail, until Allah brought Islam into my heart." },
    ],
    lessons: [
      { text: "Even an opponent bears witness to the truth: By Allah, were it not for the shame that they would record a lie against me, I would have lied about him. Abu Sufyan spoke truthfully about the Prophet, peace and blessings be upon him, while still his enemy.", application: "Hold to truthfulness in all your speech, even against yourself; truthfulness is rescue and honor for its companion." },
      { text: "The Prophet's call is clear: Worship Allah alone and associate nothing with Him - the essence of what the Prophet, peace and blessings be upon him, brought, as Abu Sufyan testified in Heraclius's court.", application: "Make tawhid your goal: worship Allah alone, and abound in truthfulness and keeping the ties of kinship." },
      { text: "Heraclius's glad tidings: If what you say is true, he will own the ground beneath these two feet of mine. The king of the Romans understood with his reason that this religion would rise and spread.", application: "Stand firm on your religion and do not be deceived by the abundance of falsehood; the truth will prevail, Allah willing." },
    ],
  },
  "badal-wahy": {
    title: "The beginning of the revelation in the cave of Hira",
    reference: "Sahih al-Bukhari · hadith 3 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "The true dream", text: "The first thing with which the revelation began for the Messenger of Allah, peace and blessings be upon him, was the true dream in sleep; he never saw a dream without it coming true like the break of dawn." },
      { title: "Seclusion was made dear to him", text: "Then seclusion was made dear to him, and he used to go in seclusion to the cave of Hira, where he would devote himself to worship for a number of nights before returning to his family, taking provisions for it. Then he would return to Khadijah and take provisions for the like of them, until the truth came to him while he was in the cave of Hira." },
      { title: "The angel came to him", text: "The angel came to him and said: Read. He said: I am not a reader. He said: He seized me and pressed me until I could bear no more, then released me and said: Read. I said: I am not a reader. He seized me and pressed me a second time until I could bear no more, then released me and said: Read. I said: I am not a reader." },
      { title: "Read in the name of your Lord", text: "He seized me and pressed me a third time, then released me and said: {Read: In the name of thy Lord Who createth. Createth man from a clot. Read: And thy Lord is the Most Bounteous} (96:1-3, Pickthall)." },
      { title: "Wrap me up, wrap me up", text: "The Messenger of Allah, peace and blessings be upon him, returned with it, his heart trembling, and went in to Khadijah bint Khuwaylid, may Allah be pleased with her, and said: Wrap me up, wrap me up. They wrapped him until the fear left him. Then he told Khadijah the news and said: I feared for myself." },
      { title: "Khadijah's consolation", text: "Khadijah said: Never! By Allah, Allah will never disgrace you. You keep the ties of kinship, you bear the burdens of the weak, you earn for the destitute, you honor the guest, and you help against the calamities of truth." },
      { title: "Waraqah ibn Nawfal", text: "Waraqah said to him: This is the Namus whom Allah sent down to Moses, peace be upon him. Would that I were young in this; would that I might be alive when your people drive you out. The Messenger of Allah, peace and blessings be upon him, said: Will they drive me out? He said: Yes. No man has ever brought the like of what you bring without being opposed; and if your day should reach me, I will support you with mighty support. Then Waraqah died not long after, and the revelation paused." },
    ],
    lessons: [
      { text: "The first words of the revelation: Read: In the name of thy Lord Who createth. The Quran's descent began with the command to read in Allah's name; knowledge was the first thing with which this religion opened.", application: "Set time for reading and learning in your day; the first revelation of the Quran was a call to knowledge." },
      { text: "Good character testifies for the heart: Khadijah said: You keep the ties of kinship, bear the burdens of the weak, earn for the destitute, honor the guest, and help against the calamities of truth. These virtues were her proof that Allah would never disgrace him.", application: "Set right what is between you and people: keep your kinship ties, honor your guest, and help the needy." },
      { text: "A righteous wife is comfort: they wrapped him until the fear left him. Khadijah, may Allah be pleased with her, received her husband with calm and kind words at the hardest moment.", application: "Be a comfort to your family in their fear: listen to them, reassure them, and remind them of Allah's bounty." },
    ],
  },
  "islam-abdullah-salam": {
    title: "The Islam of Abdullah ibn Salam",
    reference: "Sahih al-Bukhari · hadith 4480 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "He heard of the Prophet's arrival", text: "Abdullah ibn Salam heard of the arrival of the Messenger of Allah, peace and blessings be upon him, while he was on a piece of land working, and he came to the Prophet, peace and blessings be upon him." },
      { title: "Three things only a prophet knows", text: "He said: I will ask you about three things that none knows but a prophet: What is the first of the signs of the Hour? What is the first food of the people of Paradise? And what makes a child take after his father or his mother?" },
      { title: "Jibril just told me", text: "He said: Jibril has just told me of them. Abdullah said: Jibril? He said: Yes. He said: That is the enemy of the Jews among the angels." },
      { title: "The three answers", text: "As for the first of the signs of the Hour: a fire that will gather the people from the East to the West. As for the first food of the people of Paradise: the extra lobe of a fish's liver. And when the man's fluid precedes the woman's fluid, the child takes after his father, and when the woman's fluid precedes, it takes after her." },
      { title: "He accepted Islam, with a warning", text: "He said: I bear witness that there is no god but Allah, and I bear witness that you are the Messenger of Allah. O Messenger of Allah, the Jews are a people of slander, and if they learn of my Islam before you ask them, they will slander me." },
      { title: "The best of us, son of the best of us", text: "The Jews came, and the Prophet, peace and blessings be upon him, said: Which man is Abdullah among you? They said: The best of us, son of the best of us, our master, son of our master." },
      { title: "Then they changed their words", text: "He said: What if Abdullah ibn Salam accepted Islam? They said: May Allah protect him from that! Then Abdullah came out and said: I bear witness that there is no god but Allah and that Muhammad is the Messenger of Allah. They said: The worst of us, son of the worst of us, and they reviled him. He said: This is what I feared, O Messenger of Allah." },
    ],
    lessons: [
      { text: "Knowledge leads to faith: I will ask you about three things that none knows but a prophet. When Abdullah ibn Salam heard the answer, he accepted Islam at once.", application: "Ask about what puzzles you in your religion; asking is the path of knowledge, and knowledge is the path of certainty." },
      { text: "The truth comes before tribal loyalty: they said, the best of us, son of the best of us, our master, son of our master; and when he accepted Islam they said, the worst of us, son of the worst of us. It became clear that they knew the truth and denied it.", application: "Never change your stance on the truth based on who says it; the truth is truth from any speaker." },
      { text: "Steadfastness before tribulation: they said, the worst of us, son of the worst of us, and reviled him, yet Abdullah stood firm in his Islam and did not waver.", application: "If you choose the truth, stand firm on it even if people oppose you; Allah is with the truthful." },
    ],
  },
  "shafaa-long": {
    title: "The greatest intercession on the Day of Resurrection",
    reference: "Sahih al-Bukhari · hadith 7440 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "The believers are held back", text: "The believers will be held back on the Day of Resurrection until they grow anxious about it and say: If only we could ask someone to intercede for us with our Lord, so He would relieve us from our place." },
      { title: "They come to Adam", text: "They will come to Adam and say: You are Adam, the father of mankind; Allah created you with His hand, settled you in His Paradise, made His angels prostrate to you, and taught you the names of all things. Intercede for us with your Lord, so He may relieve us from this place of ours. He will say: I am not the one for this; but go to Noah, the first prophet Allah sent to the people of the earth." },
      { title: "Noah, peace be upon him", text: "They will come to Noah, and he will say: I am not the one for this. And he will remember his sin, when he asked his Lord without knowledge. But go to Abraham, the intimate friend of the Most Merciful." },
      { title: "Abraham, the intimate friend of the Most Merciful", text: "They will come to Abraham, and he will say: I am not the one for this; but go to Moses, a servant to whom Allah gave the Torah, whom He spoke to and drew near in confidence." },
      { title: "Moses and Jesus", text: "They will come to Moses, and he will say: I am not the one for this; but go to Jesus, the servant of Allah and His messenger, the spirit of Allah and His word. He said: They will come to Jesus, and he will say: I am not the one for this; but go to Muhammad, peace and blessings be upon him, a servant whose past and future sins Allah has forgiven." },
      { title: "Then they come to me", text: "Then they will come to me, and I will ask my Lord's permission in His abode, and permission will be granted to me. When I see Him, I will fall down in prostration, and He will leave me as long as Allah wills to leave me. Then it will be said: Raise your head, O Muhammad; speak and you will be heard, intercede and your intercession will be accepted, ask and you will be given." },
      { title: "So I intercede", text: "I will raise my head and praise my Lord with a praise and glorification He will teach me. Then He will set a limit for me, and I will go out and admit them into Paradise." },
      { title: "The Praised Station", text: "until none remains in the Fire except one whom the Quran has held back - that is, one upon whom eternity in it has become due. Then he recited this verse: {It may be that thy Lord will raise thee to a praised estate} (17:79, Pickthall). He said: And this is the praised estate which your Prophet, peace and blessings be upon him, was promised." },
    ],
    lessons: [
      { text: "The Prophet's rank on the Day of Resurrection: go to Muhammad, a servant whose past and future sins Allah has forgiven. He will be the intercessor for the people on a day when no prophet can avail anyone.", application: "Send abundant blessings upon the Prophet, peace and blessings be upon him; he is your intercessor on the Day of Resurrection." },
      { text: "The humility of the prophets: every prophet says, I am not the one for this, and mentions his shortcoming; none of them boasted of his station with Allah.", application: "When you err, admit it and do not be obstinate; admitting fault is among the traits of the prophets." },
      { text: "The Praised Station: It may be that thy Lord will raise thee to a praised estate - the station of the greatest intercession, which Allah promised His Prophet, peace and blessings be upon him.", application: "Ask Allah to grant you His Prophet's intercession, and strive in Allah's obedience." },
    ],
  },
  "sabira-jannah": {
    title: "A woman of the people of Paradise",
    reference: "Sahih al-Bukhari · hadith 5652 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "Shall I show you a woman of the people of Paradise", text: "Ibn Abbas said to me: Shall I show you a woman of the people of Paradise? I said: Yes." },
      { title: "She came to the Prophet asking", text: "He said: This black woman came to the Prophet, peace and blessings be upon him, and said: I have seizures, and I become uncovered; pray to Allah for me." },
      { title: "If you wish, be patient, and Paradise is yours", text: "He said: If you wish, be patient, and Paradise is yours; and if you wish, I will pray to Allah to heal you." },
      { title: "She said: I will be patient", text: "She said: I will be patient. Then she said: I become uncovered, so pray to Allah that I do not become uncovered. And he prayed for her." },
      { title: "By the covering of the Kaaba", text: "Ata told me that he had seen Umm Zufar, that tall black woman, by the covering of the Kaaba." },
    ],
    lessons: [
      { text: "Patience is the key to Paradise: If you wish, be patient, and Paradise is yours. She chose patience with her trial, and she became one of the people of Paradise.", application: "Be patient with the pain and worry that befall you, and remember that patience is the price of Paradise." },
      { text: "Allah's pleasure is the highest rank: Shall I show you a woman of the people of Paradise? She was not wealthy or high-ranking, but patient and content.", application: "Never look down on anyone for poverty or weakness; many a weak person has been raised by Allah through patience and contentment." },
      { text: "Prayer together with patience: Pray to Allah that I do not become uncovered - and he prayed for her. She combined patience with asking Allah.", application: "Pray to Allah in all your affairs; take patience as your way and never abandon supplication." },
    ],
  },
  "dhiab-baqara": {
    title: "The cow and the wolf speak",
    reference: "Sahih Muslim · hadith 2388 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "A cow speaks", text: "While a man was driving a cow of his that he had loaded, the cow turned to him and said: I was not created for this; I was only created for plowing." },
      { title: "The people's amazement", text: "The people said: Glory be to Allah! - in amazement and alarm - does a cow speak?" },
      { title: "I believe it, and so do Abu Bakr and Umar", text: "The Messenger of Allah, peace and blessings be upon him, said: I believe it, and so do Abu Bakr and Umar." },
      { title: "A wolf takes a sheep", text: "While a shepherd was among his sheep, a wolf rushed in and took a sheep from them. The shepherd chased it until he rescued the sheep from it." },
      { title: "Who will guard her on the day of the predator", text: "The wolf turned to him and said: Who will guard her on the day of the predator, the day she has no shepherd but me?" },
      { title: "I believe that", text: "The people said: Glory be to Allah! The Messenger of Allah, peace and blessings be upon him, said: I believe that, and so do Abu Bakr and Umar." },
    ],
    lessons: [
      { text: "Allah's signs are not to be denied: I was not created for this; I was only created for plowing. The cow spoke by Allah's power, as a lesson for people.", application: "When you hear of one of Allah's signs, believe in it; Allah's power is beyond every imagining." },
      { text: "The readiness of Abu Bakr and Umar to believe: I believe it, and so do Abu Bakr and Umar. The Prophet, peace and blessings be upon him, testified to his two companions' swiftness in believing.", application: "Be quick to believe the report of the truthful, and do not stubbornly resist the truth when you hear it." },
      { text: "Allah guards His friends: Who will guard her on the day of the predator, the day she has no shepherd but me? Allah made the wolf speak to tell that He is the Shepherd when shepherds are absent.", application: "Trust that Allah guards you when your guardians are absent; He is the Shepherd who never sleeps." },
    ],
  },
  "kisaa-ahl-bayt": {
    title: "The hadith of the cloak and the people of the house",
    reference: "Sahih Muslim · hadith 2424 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "He went out wearing a patterned cloak", text: "The Prophet, peace and blessings be upon him, went out one morning wearing a patterned cloak of black hair." },
      { title: "Al-Hasan came", text: "Al-Hasan ibn Ali came, and he brought him under it." },
      { title: "Then Al-Husayn came", text: "Then Al-Husayn came and went in with him." },
      { title: "Fatimah and Ali", text: "Then Fatimah came, and he brought her under it; then Ali came, and he brought him under it." },
      { title: "The verse of purification", text: "Then he said: {Allah's wish is but to remove uncleanness far from you, O Folk of the Household, and cleanse you with a thorough cleansing} (33:33, Pickthall)." },
    ],
    lessons: [
      { text: "Love gathers households: Al-Hasan ibn Ali came, and he brought him under it. The Prophet, peace and blessings be upon him, drew his two grandsons to him under the cloak, in love and honor.", application: "Draw the children of your family close and treat them well; an embrace and a kind word build love of the religion." },
      { text: "The merit of the people of the house: Then Al-Husayn came and went in with him. The Prophet, peace and blessings be upon him, gathered the people of his house under his cloak and recited over them.", application: "Love the family of your Prophet, peace and blessings be upon him; loving them is part of loving him." },
      { text: "Allah's purification of the people of the house: Allah's wish is but to remove uncleanness far from you, O Folk of the Household, and cleanse you with a thorough cleansing. That is the station of the Prophet's household with Allah.", application: "Seek purity of heart and tongue; purification is broader than clean clothes and body." },
    ],
  },
  "inshiqaq-qamar": {
    title: "The splitting of the moon",
    reference: "Sahih al-Bukhari · hadiths 3636, 3637, 3868, 3869 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "The people of Makkah ask for a sign", text: "The people of Makkah asked the Messenger of Allah, peace and blessings be upon him, to show them a sign." },
      { title: "He showed them the sign", text: "So he showed them the splitting of the moon." },
      { title: "Hira between the two halves", text: "He showed them the moon in two halves, until they saw Hira between them." },
      { title: "Bear witness", text: "The moon split while we were with the Prophet, peace and blessings be upon him, at Mina, and he said: Bear witness." },
      { title: "A part went toward the mountain", text: "And a part of it went toward the mountain." },
    ],
    lessons: [
      { text: "Signs increase faith: they asked the Messenger of Allah to show them a sign, and he showed them the splitting of the moon; the sign was proof of the Prophet's truthfulness, peace and blessings be upon him.", application: "Read the verses of the Quran with reflection; every verse increases your certainty in Allah." },
      { text: "Bear witness to the truth: the moon split while we were with the Prophet at Mina, and he said: Bear witness. The Prophet, peace and blessings be upon him, commanded his companions to witness the sign and preserve it.", application: "Bear witness to the truth when you see it, relate it to those after you, and do not conceal it." },
      { text: "Allah's power is above the universe: until they saw Hira between them. The mountain stood between the two halves of the moon, in a sight only Allah can bring about.", application: "Reflect on Allah's creation in the heavens and the earth; pondering His signs is worship." },
    ],
  },
  "hanin-jidhe": {
    title: "The yearning of the palm trunk",
    reference: "Sahih al-Bukhari · hadith 3585 · English text translated by Rafeeq Al-Darb",
    pages: [
      { title: "A mosque roofed on palm trunks", text: "The mosque was roofed upon trunks of palm trees." },
      { title: "He would preach beside a trunk", text: "When the Prophet, peace and blessings be upon him, delivered the sermon, he would stand beside one of those trunks." },
      { title: "The pulpit was made for him", text: "Then the pulpit was made for him, and he stood upon it." },
      { title: "A sound like a she-camel's cry", text: "And we heard from that trunk a sound like the cry of a she-camel in her tenth month." },
      { title: "He placed his hand on it, and it fell still", text: "Until the Prophet, peace and blessings be upon him, came and placed his hand on it, and it fell still." },
    ],
    lessons: [
      { text: "Love exists even in the inanimate: we heard from that trunk a sound like the cry of a she-camel. The trunk yearned for nearness to the Prophet, peace and blessings be upon him, when he parted from it.", application: "Love your Prophet, peace and blessings be upon him, with a sincere love that shows in your following of him." },
      { text: "The honor of the Prophet, peace and blessings be upon him: until the Prophet came and placed his hand on it, and it fell still. The trunk was calmed by a single touch of his hand, peace and blessings be upon him.", application: "Follow the Prophet, peace and blessings be upon him, in gentleness; gentleness adorns everything." },
      { text: "Beautiful simplicity: the mosque was roofed upon trunks of palm trees. The Prophet's mosque, peace and blessings be upon him, was simple and great in worth.", application: "Do not be deceived by ornamentation; simplicity with obedience is better than decoration without spirit." },
    ],
  },
};
