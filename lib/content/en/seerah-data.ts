// The Prophet's biography (Seerah), Makkan period: long historical lessons split into chapters. English edition.
// Mirrors lib/content/seerah-data.ts. Format: EN record keyed by Arabic item id.
// Narrative follows Ibn Hisham, "al-Sira al-Nabawiyya", and Ibn Kathir, "al-Bidaya wa al-Nihaya"; sources are named at the foot of each lesson.
// Quranic quotations: translation of M. M. Pickthall (public domain), read at api.alquran.cloud (edition en.pickthall).
// Hadith quotations: English translations on sunnah.com (Sahih al-Bukhari 3, 3902, 7199; Sahih Muslim 2432), read there.
// No links, chains of narration or source names inside the body text. Western digits.
import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

export const EN: Record<string, DeepPartial<FamilyTopic>> = {
  "seerah-mawlid": {
    "title": "Birth and Early Life",
    "plainLesson": {
      "text": "The Prophet (peace be upon him) was born in Makkah in the Year of the Elephant, after his father had already died. Halima al-Sa'diyya nursed him among the Banu Sa'd in the desert, and his mother died when he was six. His grandfather Abd al-Muttalib took him in, then his uncle Abu Talib. He grew up among Quraysh known for truthfulness and trustworthiness until he reached forty."
    },
    "lesson": {
      "text": "The life of the Prophet (peace be upon him) from the Year of the Elephant to the time before prophethood: his birth, nursing, orphanhood, the care of his grandfather and then his uncle, his journey to Syria, the Pact of the Virtuous, his marriage to Khadija, and the rebuilding of the Kaaba.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "This is the first lesson in the Seerah series. It covers the Prophet's upbringing (peace be upon him) before revelation: the state of Makkah and Quraysh, the story of the people of the Elephant in the year of his birth, his nursing, his orphanhood and the care of his grandfather and then his uncle, and the truthfulness and trustworthiness that led Quraysh to call him al-Amin, the Trustworthy.",
      "chapters": [
        {
          "title": "Makkah and Quraysh Before the Birth",
          "paragraphs": [
            "Makkah was the home of the Arabs and the direction of their pilgrimage, because the Kaaba was there, and Quraysh was the noblest of their tribes. Qusayy ibn Kilab had gathered its affairs and taken charge of Makkah. At the time of the birth, the chief and elder of Quraysh was Abd al-Muttalib ibn Hashim, grandfather of the Prophet (peace be upon him). His leadership among his people was undisputed.",
            "Quraysh made two trading journeys each year: the winter journey to Yemen and the summer journey to Syria, safe in the neighbourhood of the Sacred House, where no one molested them. Allah revealed Surat Quraysh about this: “For their taming (We cause) the caravans to set forth in winter and summer,” “Who hath fed them against hunger and hath made them safe from fear.” Among the practices of the Arabs in the Age of Ignorance was postponing the sacred months: declaring Muharram lawful and making Safar sacred in its place. Allah revealed about it: “Postponement (of a sacred month) is only an excess of disbelief.”"
          ]
        },
        {
          "title": "The Year of the Elephant",
          "paragraphs": [
            "Abraha al-Ashram had taken control of Yemen on behalf of the Abyssinians. In Sana'a he built a church called al-Qullays, the like of which had not been seen in his time, and he wanted to divert the Arabs' pilgrimage to it. When the Arabs talked about this, a man from Kinana grew angry, went to al-Qullays and defiled it. Abraha was furious and swore to march on the Kaaba and pull it down. He ordered the Abyssinians to prepare, and set out with an elephant.",
            "Dhu Nafr, one of the nobles of Yemen, gathered those Arabs who answered him and opposed Abraha, but was defeated and taken prisoner. Then Nufayl ibn Habib al-Khath'ami met him with Khath'am and was defeated too. When Abraha drew near Makkah, he sent word to its people: I have not come to fight you. I have come only to demolish this House. If you do not stand in its defence with war, I have no need of your blood. Quraysh, Kinana and Hudhayl considered fighting him, then realised they had no strength against him and gave it up.",
            "Allah held back from His House the one who wanted to demolish it, without any battle, and revealed Surat al-Fil to recall what happened: “Hast thou not seen how thy Lord dealt with the owners of the Elephant?” “And send against them swarms of flying creatures,” “Which pelted them with stones of baked clay,” “And made them like green crops devoured (by cattle)?” This took place in the year the Prophet (peace be upon him) was born, so it is called the Year of the Elephant."
          ]
        },
        {
          "title": "The Birth",
          "paragraphs": [
            "The Prophet (peace be upon him) was born on a Monday, on the twelfth night of Rabi' al-Awwal, in the Year of the Elephant. His father Abdullah ibn Abd al-Muttalib had died while his mother Amina bint Wahb was still carrying him, so he came into the world an orphan.",
            "When his mother gave birth, she sent word to his grandfather Abd al-Muttalib: a boy has been born to you, so come and look at him. Abd al-Muttalib took him into the Kaaba, stood there praying to Allah and thanking Him for what He had given, then brought him out and handed him back to his mother, and looked for wet nurses for him. Hassan ibn Thabit related that when he was a boy of seven or eight, understanding everything he heard, he heard a Jewish man shouting at the top of his voice from a fortress in Yathrib: O company of Jews, the star of Ahmad, under which he is born, has risen tonight."
          ]
        },
        {
          "title": "Nursing Among the Banu Sa'd",
          "paragraphs": [
            "A woman of the Banu Sa'd ibn Bakr ibn Hawazin called Halima bint Abi Dhu'ayb was found to nurse the Prophet (peace be upon him). Her husband was al-Harith ibn Abd al-Uzza, so she became his foster mother. His foster siblings were Abdullah ibn al-Harith, Unaysa bint al-Harith, and Hudhafa bint al-Harith, who is al-Shayma'. Al-Shayma' used to carry him with her mother when he was with them.",
            "Halima told of the blessing she saw after taking him in, on the journey and in her home. The Prophet (peace be upon him) grew up in the desert of the Banu Sa'd in her care. The people of Makkah used to send their children to be nursed in the desert, so he spent his earliest childhood among the Banu Sa'd and was then returned to his mother."
          ]
        },
        {
          "title": "Orphanhood and His Grandfather's Care",
          "paragraphs": [
            "When he was six, his mother Amina died at al-Abwa', between Makkah and Madinah. She had taken him to visit his maternal relatives of the Banu Adi ibn al-Najjar, and she died on the way back to Makkah. Abd al-Muttalib's mother was Salma bint Amr of the Najjar, and that is why the Banu Adi ibn al-Najjar were his maternal relatives.",
            "His grandfather Abd al-Muttalib took him in and honoured him greatly. A couch was set out for Abd al-Muttalib in the shade of the Kaaba, and his sons would sit around it until he came out, none of them sitting on it out of respect for him. The Prophet (peace be upon him), still a boy, would come and sit on it, and his uncles would take him to move him away. When Abd al-Muttalib saw this he would say: leave my son alone, for by Allah he has a great future. Then he would sit him beside him on the couch, stroke his back with his hand, and be pleased by what he saw him do."
          ]
        },
        {
          "title": "Abu Talib and the Journey to Syria",
          "paragraphs": [
            "When the Prophet was eight, Abd al-Muttalib ibn Hashim died, and afterwards the Prophet (peace be upon him) lived with his uncle Abu Talib. Abd al-Muttalib had entrusted him to Abu Talib. The Prophet's father Abdullah and Abu Talib were full brothers, sons of the same mother, Fatima bint Amr ibn A'idh of the Makhzum, so Abu Talib took charge of his affairs after his grandfather, and the boy was with him and in his care.",
            "Abu Talib then set out in a caravan to trade in Syria. When he got ready to leave, the Prophet (peace be upon him) clung to him, so Abu Talib took pity on him and took him along. When the caravan stopped at Busra in Syria, where a monk called Bahira lived in his cell, Bahira prepared food for them. From his cell he had seen a cloud shading the Prophet among the people, and then seen the branches of a tree bend down over him until he sat in its shade.",
            "When the people gathered for his food, the Prophet stayed behind with their baggage because he was so young. Bahira refused to let anyone stay away until he was brought. When he saw him he looked at him intently and examined features of his body that he knew from the description he had. Then he asked Abu Talib about him. When Abu Talib told him this was his nephew, and that the boy's father had died while his mother was pregnant with him, Bahira told him to take the boy back to his own country quickly and to protect him, and told him this boy would have a great future. Abu Talib hurried back to Makkah with him."
          ]
        },
        {
          "title": "The Pact of the Virtuous",
          "paragraphs": [
            "Several clans of Quraysh called each other to an alliance before the prophethood. They met for it in the house of Abdullah ibn Jud'an, because of his standing and age: Banu Hashim, Banu al-Muttalib, Asad ibn Abd al-Uzza, Zuhra ibn Kilab and Taym ibn Murra. They bound themselves by an oath that whenever they found anyone wronged in Makkah they would stand with him until his right was returned to him, and that stolen property would be given back to its owners.",
            "The cause of this pact was that a man from Zubayd came to Makkah with goods, and al-As ibn Wa'il, a man of rank and standing in Makkah, bought them and then withheld what he owed. The man from Zubayd appealed to the Ahlaf for help, but they refused. So he cried out to the people against the one who had wronged him. The first to speak for the pact and call to it was al-Zubayr ibn Abd al-Muttalib. The Pact of the Virtuous was among the noblest and most honourable agreements Quraysh ever made: standing with the wronged against the wrongdoer."
          ]
        },
        {
          "title": "The Marriage to Khadija",
          "paragraphs": [
            "Khadija bint Khuwaylid was a merchant woman of rank and wealth. She hired men to work with her capital and paid them a share of the profit, and Quraysh were a trading people. When she heard about the Prophet (peace be upon him): his truthful speech, his great trustworthiness and his noble character, she sent for him and proposed that he take her goods to Syria to trade, offering him more than she gave other merchants, and sending with him a servant of hers called Maysara. He accepted and went out with her goods.",
            "In Syria he (peace be upon him) sat in the shade of a tree near a monk's cell. The monk looked out at Maysara and said: who is the man who has sat under this tree? Maysara said: a man of Quraysh, from the people of the Sanctuary. The monk said: no one has ever sat under this tree except a prophet. Maysara also used to see two angels shading him from the sun at midday, in the great heat, as he rode his camel. When he came back to Makkah he told Khadija what he had seen.",
            "When the Prophet (peace be upon him) was twenty-five he married Khadija bint Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy. She was his wife and the lady of the women of her people, and in her home he found a generous spouse just as he had found a generous neighbour."
          ]
        },
        {
          "title": "Rebuilding the Kaaba and Placing the Stone",
          "paragraphs": [
            "When the Prophet (peace be upon him) was thirty-five, Quraysh gathered to rebuild the Kaaba. They had long wanted to roof it but feared to pull it down. It was only a pile of stones, a little taller than a man, and they wanted to raise it and roof it, because a group of men had stolen a treasure kept in a well inside it.",
            "The sea had also thrown a ship belonging to a Roman merchant onto the coast at Jeddah, and it was wrecked. They took its timber and set it aside for the roof. There was a Coptic carpenter in Makkah, and he prepared for them some of what they needed. A snake used to come out of the well of the Kaaba each day and they were afraid of it. Allah sent a bird which seized it, and Quraysh said: we hope Allah is pleased with what we intend. We have a skilled workman, we have timber, and Allah has spared us the snake. When they agreed to pull it down, Abu Wahb, an uncle of the Prophet's father, said: O Quraysh, put nothing into its building from your earnings except what is good. Let no earnings of a prostitute, no usurious sale and no wronging of anyone go into it.",
            "When the building reached the place of the Black Stone, the tribes disputed over it, each wanting to lift it into place and not let another do so. They split into factions, swore oaths and prepared to fight, and stayed like that for four or five nights. Then they gathered in the mosque and took counsel. Abu Umayya ibn al-Mughira, the oldest man of Quraysh at the time, said: let the first man who enters by the door of this mosque judge between you in what you dispute. They agreed, and the first to come in was the Messenger of Allah (peace be upon him). When they saw him they said: this is the Trustworthy, we are content, this is Muhammad.",
            "When they told him the matter, he asked for a cloth and it was brought. He took the Stone and placed it in the cloth with his own hand. Then he told each tribe to take hold of one side of the cloth, and they all lifted it together. When they reached its place, he took it and set it in position with his own hand, and then built upon it. Before revelation came to him, Quraysh used to call the Messenger of Allah (peace be upon him) al-Amin, the Trustworthy."
          ]
        }
      ],
      "sources": [
        "Ibn Hisham, al-Sira al-Nabawiyya"
      ]
    }
  },
  "seerah-dawah": {
    "title": "The Prophetic Mission and the Call in Makkah",
    "plainLesson": {
      "text": "Allah sent His Messenger (peace be upon him) when he was forty. Revelation came to him in the cave of Hira, and Khadija, Ali and Abu Bakr believed in him. After three years he was commanded to call openly. Quraysh tormented the weak among his companions, some of whom migrated to Abyssinia, and Hamza and Umar accepted Islam, which gave it strength."
    },
    "lesson": {
      "text": "The prophetic mission and the beginning of revelation in the cave of Hira, and the first believers: Khadija, Ali, Abu Bakr and those who accepted Islam through him. Then the open call, the torment of the weak, the migration to Abyssinia, and the conversion of Hamza and Umar (may Allah be pleased with them).",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "This is the second lesson in the Seerah. It covers the first revelation to the Prophet (peace be upon him) in the cave of Hira at the age of forty, the belief of Khadija, Ali and Abu Bakr (may Allah be pleased with them), then the command to call openly and what the first Muslims suffered, the migration of a group of them to Abyssinia, and the conversion of Hamza and Umar (may Allah be pleased with them).",
      "chapters": [
        {
          "title": "The Cave of Hira and the Beginning of Revelation",
          "paragraphs": [
            "The first sign of revelation that came to the Messenger of Allah (peace be upon him) was true dreams in his sleep. He never saw a dream except that it came true like the break of dawn. Then solitude became dear to him. He would go into seclusion in the cave of Hira and devote himself to worship there for a number of nights before returning to his family, taking provisions for it, and then coming back to Khadija, who would provide for the same again.",
            "This went on until the Truth came to him while he was in the cave of Hira. The angel came to him and said: Read. He said: “I do not know how to read.” He said: “The angel caught me and pressed me so hard that I could not bear it. Then he released me and said: Read. I said: I do not know how to read. He caught me a second time and pressed me so hard that I could not bear it, then released me and said: Read. I said: I do not know how to read. He caught me the third time and pressed me, then released me and said: Read in the name of your Lord, who has created (all that exists), created man from a clot. Read! And your Lord is the Most Generous.”",
            "The Messenger of Allah (peace be upon him) returned with it, his heart trembling, and went in to Khadija bint Khuwaylid and said: “Cover me! Cover me!” They covered him until the fear left him. Then he told her what had happened and said: “I fear that something may happen to me.” Khadija said to him: Never! By Allah, Allah will never disgrace you. You keep good relations with your kin, you bear the burdens of the weak, you earn for the one who has nothing, you honour the guest and you help those struck by the calamities of truth.",
            "Then Khadija took him to Waraqa ibn Nawfal ibn Asad ibn Abd al-Uzza, her cousin. He was a man who had become a Christian, was very old and had grown frail, and he used to read the scriptures. The Messenger of Allah (peace be upon him) told him what he had seen, and Waraqa said to him: “This is the same one who keeps the secrets, whom Allah had sent to Moses.” He added: I wish I were young and alive when your people turn you out. The Messenger of Allah asked in surprise: “Will they drive me out?” He said: Yes. No man ever came with something like what you have brought without being treated with hostility. If I live to see your day, I will support you with strong support. Not long afterwards Waraqa died."
          ]
        },
        {
          "title": "The Age of the Mission and the Pause in Revelation",
          "paragraphs": [
            "The Messenger of Allah (peace be upon him) was forty when he was sent. Ibn Abbas (may Allah be pleased with them both) said: the Messenger of Allah (peace be upon him) started receiving the Divine Inspiration at the age of forty. Then he stayed in Makkah for thirteen years receiving revelation, and was then ordered to migrate, and he migrated to Madinah.",
            "The Quran began to be revealed in the month of Ramadan. Allah the Exalted said: “The month of Ramadan in which was revealed the Qur'an,” and He said: “Lo! We revealed it on the Night of Predestination.”",
            "Then revelation stopped coming to the Messenger of Allah (peace be upon him) for a time, so that it weighed heavily on him and grieved him. Then Gabriel (peace be upon him) came to him with Surat al-Duha, in which his Lord swears to him, the one He had honoured, that He had not abandoned him or grown displeased with him: “Thy Lord hath not forsaken thee nor doth He hate thee,” “And verily the latter portion will be better for thee than the former,” “And verily thy Lord will give unto thee so that thou wilt be content.” It reminds him of His favour to him in his orphanhood and poverty, and how He rescued him from all of that by His mercy."
          ]
        },
        {
          "title": "Khadija, the First Believer",
          "paragraphs": [
            "Khadija bint Khuwaylid (may Allah be pleased with her) believed in him, accepted as true what came to him from Allah, and stood by him in his task. She was the first to believe in Allah and His Messenger and to accept what he brought from Him. By this Allah eased the burden on His Prophet (peace be upon him): whenever he heard anything he disliked, such as rejection or being called a liar, and it grieved him, Allah would relieve him through her when he returned to her. She strengthened him, lightened his load, believed him, and made the people's opposition seem small to him. May Allah have mercy on her.",
            "Gabriel (peace be upon him) came to the Messenger of Allah (peace be upon him) and said: convey to Khadija the greeting of peace from her Lord. Khadija said: Allah is Peace, and from Him is peace, and upon Gabriel be peace.",
            "The Messenger of Allah (peace be upon him) was also told to give her good news. It is related in Sahih Muslim that Abu Huraira said Gabriel came to the Messenger of Allah (peace be upon him) and said: “Allah's Messenger, lo, Khadija is coming to you with a vessel of seasoned food or drink. When she comes to you, offer her greetings from her Lord, the Exalted and Glorious, and on my behalf, and give her glad tidings of a palace of jewels in Paradise wherein there is no noise and no toil.” The word translated here as “jewels” is the hollow pearl."
          ]
        },
        {
          "title": "Ali ibn Abi Talib",
          "paragraphs": [
            "The first male to believe in the Messenger of Allah (peace be upon him), pray with him and accept as true what came to him from Allah the Exalted was Ali ibn Abi Talib ibn Abd al-Muttalib ibn Hashim (may Allah be pleased with him), who was then ten years old.",
            "One of the favours Allah gave Ali (may Allah be pleased with him) was that he had been in the care of the Messenger of Allah (peace be upon him) before Islam. Quraysh had been struck by a severe famine, and Abu Talib had a large family. The Messenger of Allah (peace be upon him) said to his uncle al-Abbas, who was among the better-off of the Banu Hashim: your brother Abu Talib has many dependants and you see what has happened to the people in this famine. Come with me to him and let us lighten his family: I will take one of his sons and you take one. So the Messenger of Allah took Ali and kept him with him, and al-Abbas took Ja'far and kept him with him. Ali stayed with the Messenger of Allah until Allah sent him as a prophet, and then he followed him, believed in him and accepted him as true.",
            "Whenever the time of prayer came, the Messenger of Allah (peace be upon him) would go out to the mountain valleys of Makkah, and Ali ibn Abi Talib would go with him, hidden from his father Abu Talib, from all his uncles and from the rest of his people. They would pray the prayers there, and in the evening return. They went on like this for as long as Allah willed, until Abu Talib came upon them."
          ]
        },
        {
          "title": "Abu Bakr and Those Who Accepted Islam Through Him",
          "paragraphs": [
            "Then Abu Bakr ibn Abi Quhafa (may Allah be pleased with him), whose name was Abdullah, accepted Islam. When he did, he declared his Islam openly and called people to Allah and to His Messenger.",
            "Abu Bakr (may Allah be pleased with him) was a man liked by his people, loved and easy to deal with. He was the most knowledgeable of Quraysh about the lineages of Quraysh and about all the good and bad that was in them. He was a merchant of good character and generosity, and men of his people came to him and were fond of him for more than one reason: his knowledge, his trade and his pleasant company. He began calling to Allah and to Islam those of his people whom he trusted and who visited him and sat with him.",
            "Through his call Uthman ibn Affan, al-Zubayr ibn al-Awwam, Abd al-Rahman ibn Awf, Sa'd ibn Abi Waqqas and Talha ibn Ubaydullah (may Allah be pleased with them) accepted Islam. When they answered him he brought them to the Messenger of Allah (peace be upon him), and Islam grew in strength and visibility through them."
          ]
        },
        {
          "title": "The Open Call",
          "paragraphs": [
            "Then people entered Islam in groups, men and women, until the mention of Islam spread in Makkah and was talked about. The Messenger of Allah (peace be upon him) kept his affair hidden and private for three years from the time of his mission, until Allah the Exalted commanded him to make his religion public.",
            "Then Allah the Almighty commanded His Messenger (peace be upon him) to proclaim what had come to him from Him, to declare his message to the people and to call them to it. He said: “So proclaim that which thou art commanded, and withdraw from the idolaters.” And He said: “And warn thy tribe of near kindred.” And He said: “And say: Lo! I, even I, am a plain warner.”",
            "When the companions of the Messenger of Allah (peace be upon him) prayed, they used to go off into the mountain valleys and hide their prayer from their people. One day Sa'd ibn Abi Waqqas was praying with a group of the companions in one of the valleys of Makkah when a group of idolaters came upon them while they prayed. They denounced them and condemned what they were doing until it came to a fight. Sa'd ibn Abi Waqqas struck one of the idolaters with the jawbone of a camel and wounded him. That was the first blood shed in Islam."
          ]
        },
        {
          "title": "The Torment of the Weak",
          "paragraphs": [
            "Then the idolaters turned on those who had accepted Islam and followed the Messenger of Allah (peace be upon him) among his companions. Each tribe pounced on the Muslims among them, imprisoning them and torturing them with beating, hunger and thirst, and in the scorching heat of Makkah when the heat was fierce, those of them they thought weak, to turn them from their religion. Some were tried so severely that they gave in under the hardship, and some stood firm against them, and Allah protected them.",
            "Bilal ibn Rabah (may Allah be pleased with him) was sincere in his Islam and pure of heart. Umayya ibn Khalaf would bring him out when the midday heat was fierce and throw him on his back in the sand of Makkah, then order a huge rock to be placed on his chest. Then he would say to him: you will stay like this until you die or deny Muhammad and worship al-Lat and al-Uzza. And in that suffering he would say: One, One.",
            "Abu Bakr al-Siddiq (may Allah be pleased with him) passed by one day while they were doing this to him. Abu Bakr's house was among the Banu Jumah. He said to Umayya ibn Khalaf: will you not fear Allah over this poor man? How long? Umayya said: you are the one who corrupted him, so rescue him from what you see. Abu Bakr said: I will. I have a black slave, stronger than he is and firmer in your religion. I will give him to you for Bilal. Umayya said: I accept. Abu Bakr gave him his slave, took Bilal and freed him. Along with him, before he migrated to Madinah, Abu Bakr freed six more people for the sake of Islam, with Bilal the seventh: Amir ibn Fuhayra, Umm Ubays, Zinnira, al-Nahdiyya and her daughter, and the slave girl of the Banu Mu'ammil."
          ]
        },
        {
          "title": "Migration to Abyssinia",
          "paragraphs": [
            "When the Messenger of Allah (peace be upon him) saw the suffering that struck his companions, and that he himself was safe because of his standing with Allah and the protection of his uncle Abu Talib, and that he could not protect them from what they were suffering, he advised them to go to the land of Abyssinia. There was a king there with whom no one was wronged, and it was a land of truth, until Allah gave them relief from their situation.",
            "So the Muslims among the companions of the Messenger of Allah went out to the land of Abyssinia, fearing persecution and fleeing to Allah with their religion. This was the first migration in Islam. The first to go out was Uthman ibn Affan with his wife Ruqayya, daughter of the Messenger of Allah (peace be upon him). Among the first ten were al-Zubayr ibn al-Awwam, Mus'ab ibn Umayr, Abd al-Rahman ibn Awf, Abu Salama ibn Abd al-Asad and his wife Umm Salama, and Uthman ibn Maz'un (may Allah be pleased with them). Others followed them.",
            "Umm Salama (may Allah be pleased with her) said: when we settled in the land of Abyssinia, we lived next to the best of neighbours, the Negus. We were safe in our religion and worshipped Allah without being harmed or hearing anything we disliked. When Quraysh heard of this, they agreed to send two strong men to the Negus and to give him and his patricians gifts of the finest goods of Makkah. They sent Abdullah ibn Abi Rabi'a and Amr ibn al-As, and told them to give each patrician his gift before they spoke to the Negus, and then to ask him to hand the Muslims over to them before he spoke to them.",
            "The two men gave each patrician his gift and then spoke to the Negus about the Muslims. His patricians advised him to hand them over and not to speak to them. The Negus grew angry and refused to hand them over. He said: a people who have come to live beside me, settled in my land and chosen me over others, I will not hand them over until I have called them and asked them about what these two say of them. He sent for the companions of the Messenger of Allah and called them. The one who spoke to him was Ja'far ibn Abi Talib (may Allah be pleased with him). He told him what they had been in the Age of Ignorance and what their Prophet (peace be upon him) had called them to. When the Negus had heard them, he sent back the two envoys of Quraysh with what they disliked and treated the Muslims well for as long as they stayed with him. So they lived with him in the best of homes beside the best of neighbours."
          ]
        },
        {
          "title": "The Conversion of Hamza and Umar",
          "paragraphs": [
            "Abu Jahl passed by the Messenger of Allah (peace be upon him) at al-Safa, insulted him and abused him, and said some things he disliked. The Messenger of Allah did not answer him. A freed woman of Abdullah ibn Jud'an heard this from her home. Then Abu Jahl went to a gathering of Quraysh by the Kaaba and sat with them. Soon Hamza ibn Abd al-Muttalib arrived with his bow slung over his shoulder, returning from hunting. He was the strongest young man in Quraysh and the most unyielding. The freed woman told him what his nephew had met with.",
            "Hamza was seized by anger, because of the honour Allah intended for him. He hurried out until he entered the mosque and found Abu Jahl sitting among the people. He stood over his head, raised his bow and struck him with it, splitting his head badly, and said: will you insult him when I am on his religion, saying what he says? Men of the Banu Makhzum rose to help Abu Jahl, but Abu Jahl said: leave Abu Imara alone, for by Allah I insulted his nephew very badly. Hamza (may Allah be pleased with him) held to his Islam. When he became Muslim, Quraysh knew that the Messenger of Allah (peace be upon him) had grown strong and was protected, and that Hamza would defend him, so they held back from some of what they had been doing to him.",
            "Umar ibn al-Khattab (may Allah be pleased with him) accepted Islam after those who were leaving for Abyssinia had left. His sister Fatima bint al-Khattab had become Muslim, and so had her husband Sa'id ibn Zayd, and they were hiding their Islam from Umar. Khabbab ibn al-Aratt used to visit Fatima to teach her the Quran. One day Umar went out with his sword slung on his shoulder, looking for the Messenger of Allah (peace be upon him) and a group of his companions who had gathered in a house near al-Safa, about forty men and women. Nu'aym ibn Abdullah, who had become Muslim in secret, met him and told him that his brother-in-law Sa'id and his sister Fatima had accepted Islam. So Umar turned back and went straight to them. Khabbab was with them, with a page on which Surat Ta-Ha was written, reciting it to them.",
            "When they heard Umar approaching, Khabbab hid in a small room of theirs, and Fatima took the page and put it under her thigh. Umar came in and asked what it was he had heard. Then he attacked his brother-in-law Sa'id, and his sister got up to hold him back from her husband, and he struck her and cut her. When he saw the blood on his sister, he regretted what he had done and came to himself. He said to his sister: give me that page, so I can see what Muhammad has brought. Umar could write. She said to him: you are unclean in your idolatry, and only the pure may touch it. So he got up and washed, and she gave him the page. He read the opening and said: how fine and noble this speech is! Khabbab came out and told him that he had heard the Messenger of Allah (peace be upon him) the day before praying that Allah would strengthen Islam with Abu al-Hakam ibn Hisham or with Umar ibn al-Khattab. Khabbab directed him to the Messenger of Allah, and he came to him and accepted Islam.",
            "Abdullah ibn Mas'ud (may Allah be pleased with him) used to recall that they had been unable to pray at the Kaaba until Umar became Muslim. When he did, he fought Quraysh until he prayed at the Kaaba and they prayed with him. He used to say: Umar's acceptance of Islam was a conquest, his migration was a victory, and his rule was a mercy."
          ]
        }
      ],
      "sources": [
        "Ibn Hisham, al-Sira al-Nabawiyya",
        "Sahih al-Bukhari, hadith 3",
        "Sahih al-Bukhari, hadith 3902",
        "Sahih Muslim, hadith 2432"
      ]
    }
  },
  "seerah-hisab": {
    "title": "The Boycott and the Road to Madinah",
    "plainLesson": {
      "text": "Quraysh boycotted the Banu Hashim and Banu al-Muttalib in the valley of Abu Talib, with a document hung in the Kaaba. A group of Quraysh later tore it up, after termites had eaten it. Khadija and Abu Talib then died in the same year, and the Prophet (peace be upon him) went to Ta'if and was turned away. He was taken by night to Jerusalem and ascended to the heavens, and kept presenting himself to the tribes until the Ansar believed in him and pledged themselves to him at the two pledges of al-Aqaba."
    },
    "lesson": {
      "text": "From the boycott document in the valley to the second pledge of al-Aqaba: the annulling of the document, the Year of Sorrow, the journey to Ta'if, the Night Journey and the Ascension, presenting himself to the tribes, and the beginning of the Ansar's Islam.",
      "reference": "Sources are listed at the end of the lesson"
    },
    "lecture": {
      "intro": "This is the third lesson in the Seerah. It covers the hardest and last years of the call in Makkah: Quraysh's three-year boycott of the Banu Hashim and Banu al-Muttalib in the valley and the annulling of the document, then the deaths of Khadija and Abu Talib in a single year, the journey to Ta'if, the Night Journey and the Ascension, and the Prophet's presenting himself to the tribes (peace be upon him), until Allah opened the way for him with the people of Yathrib, who pledged themselves to him at the two pledges of al-Aqaba.",
      "chapters": [
        {
          "title": "The Boycott Document",
          "paragraphs": [
            "When Quraysh saw that the companions of the Messenger of Allah (peace be upon him) had settled in a land where they found safety and stability, that the Negus had protected those who sought refuge with him, that Umar ibn al-Khattab had accepted Islam so that he and Hamza (may Allah be pleased with them) stood with the Messenger of Allah and his companions, and that Islam was spreading among the tribes, they gathered and agreed to write a document binding themselves against the Banu Hashim and Banu al-Muttalib: that no one would marry into them or give them in marriage, that no one would sell them anything or buy anything from them. They wrote it on a sheet, swore and pledged themselves to it, and then hung the sheet inside the Kaaba to make it binding on themselves.",
            "When Quraysh did this, the Banu Hashim and Banu al-Muttalib withdrew to Abu Talib and went with him into his valley and gathered around him. Abu Lahab, Abd al-Uzza ibn Abd al-Muttalib, left the Banu Hashim and went over to Quraysh, siding with them. The writer of the document was Mansur ibn Ikrima, and it is also said al-Nadr ibn al-Harith. The Messenger of Allah (peace be upon him) prayed against him and some of his fingers withered.",
            "Among the things Abu Lahab used to say was: Muhammad promises me things I do not see. He claims they will happen after death, so what has he put in my hand since? Then he would blow on his hands and say: ruin to you both. So Allah revealed about him: “The power of Abu Lahab will perish, and he will perish.” “Perish” means to lose, and ruin means loss."
          ]
        },
        {
          "title": "Annulling the Document",
          "paragraphs": [
            "The Banu Hashim and Banu al-Muttalib remained in their quarter, where Quraysh had bound themselves against them. Then a group of Quraysh rose to annul that document. None of them did better in it than Hisham ibn Amr. He was a relative of the Banu Hashim and a man of standing among his people. He would bring a camel at night, loaded with food, while the Banu Hashim and Banu al-Muttalib were in the valley, and when he reached the mouth of the valley he would take the halter off its head and strike its side so that it went in to them. Then he would bring one loaded with cloth and do the same.",
            "Then Hisham went to Zuhayr ibn Abi Umayya al-Makhzumi, whose mother was Atika bint Abd al-Muttalib. He reminded him of his maternal relatives and their plight. Zuhayr said: I am only one man. By Allah, if I had another man with me I would get up and work to annul it. Hisham said: I have found a man. Then he went to al-Mut'im ibn Adi and drew him in, then to Abu al-Bakhtari ibn Hisham, then to Zam'a ibn al-Aswad. They agreed to meet that night at Khatm al-Hajun, in the upper part of Makkah, and when they met they settled their plan and swore to act on the document until they annulled it. Zuhayr said: I will begin, and I will be the first to speak.",
            "In the morning Zuhayr ibn Abi Umayya went out wearing a robe, circled the House seven times, then turned to the people and said: people of Makkah, are we to eat food and wear clothes while the Banu Hashim perish, with nothing sold to them or bought from them? By Allah I will not sit down until this cutting, unjust document is torn up. Abu Jahl, who was at the side of the mosque, said: you lie, by Allah, it will not be torn. Zam'a ibn al-Aswad said: you are the bigger liar. We did not approve of it when it was written. Abu al-Bakhtari said: Zam'a is right. We do not approve of what was written in it and we do not acknowledge it. Al-Mut'im ibn Adi said: you both speak the truth, and whoever says otherwise lies. We declare ourselves free before Allah of it and of what was written in it. Hisham ibn Amr said something similar. Abu Jahl said: this matter was decided at night and discussed somewhere other than here.",
            "Al-Mut'im got up to tear the document and found that termites had eaten it, except for the words “in Your name, O Allah.” Some scholars mention that the Messenger of Allah (peace be upon him) had told his uncle Abu Talib that his Lord had set termites on the document of Quraysh, and that they had left no name belonging to Allah in it without keeping it there, and removed from it all wrongdoing, severing of ties and falsehood. Abu Talib went out to Quraysh and said: O Quraysh, my nephew told me such and such, so bring your document. If it is as he said, give up cutting us off. They agreed to that, then looked, and it was just as the Messenger of Allah (peace be upon him) had said. That was when that group of Quraysh did what they did to annul the document."
          ]
        },
        {
          "title": "The Year of Sorrow",
          "paragraphs": [
            "Then Khadija bint Khuwaylid and Abu Talib died in the same year, and hardships followed one another upon the Messenger of Allah (peace be upon him): the death of Khadija, who had been a true helper to him in Islam, to whom he could bring his troubles, and the death of his uncle Abu Talib, who had been his support, his shield, his protection and his defender against his people. This was three years before his migration to Madinah.",
            "When Abu Talib died, Quraysh harmed the Messenger of Allah (peace be upon him) in ways they had never hoped to while he lived. One of the fools of Quraysh even accosted him and threw dust on his head, and the Messenger of Allah went into his house with the dust on his head. One of his daughters got up and began washing the dust from him as she wept, while the Messenger of Allah (peace be upon him) said to her: do not cry, my daughter, for Allah will protect your father. And in the midst of it he would say: Quraysh did nothing to me that I disliked until Abu Talib died."
          ]
        },
        {
          "title": "The Journey to Ta'if",
          "paragraphs": [
            "When Abu Talib died and Quraysh harmed the Messenger of Allah (peace be upon him) as they had not been able to while he lived, he went out to Ta'if, seeking the help of Thaqif and their protection from his people, and hoping they would accept what he brought them from Allah the Almighty. He went to them alone. He made for a group of Thaqif who were then their chiefs and nobles, three brothers: Abd Yalil, Mas'ud and Habib, sons of Amr ibn Umayr. He sat with them, called them to Allah and spoke to them about what he had come for, asking them to support him in Islam and stand with him against those of his people who opposed him. They rejected him in the worst way.",
            "They incited their fools and slaves against him, who abused him and shouted at him until people gathered around him and forced him into an orchard belonging to Utba ibn Rabi'a and Shayba ibn Rabi'a. The fools of Thaqif who had been following him turned back. He went to the shade of a grapevine and sat in it, while the two sons of Rabi'a watched him and saw what he had met from the fools of Ta'if. When he had settled, he complained to his Lord of his weak strength, his lack of means and his low standing with the people, and asked Him not to be angry with him.",
            "When the two sons of Rabi'a saw him and what he had met, they felt pity for him. They called a Christian slave of theirs called Addas and sent him to him with a bunch of grapes on a tray. When the Messenger of Allah put his hand to it he said: “In the name of Allah,” and then ate. Addas was astonished and said: these are not words the people of this land say. The Messenger of Allah asked him where he came from, and he said: I am a Christian, a man of Nineveh. The Messenger of Allah said: from the town of the righteous man Jonah, son of Matta. Addas said: how do you know Jonah son of Matta? The Messenger of Allah said: he is my brother. He was a prophet and I am a prophet. Addas fell upon the Messenger of Allah, kissing his head, his hands and his feet.",
            "Then the Messenger of Allah (peace be upon him) left Ta'if and returned to Makkah, having given up hope of any good from Thaqif. When he reached Nakhla he stood up in the middle of the night to pray, and a group of jinn passed by, seven jinn of Nasibin. They listened to him, and when he finished his prayer they went back to their people as warners, having believed and answered what they heard. Allah told him their story. The Almighty said: “And when We inclined toward thee (Muhammad) certain of the jinn, who wished to hear the Qur'an.”"
          ]
        },
        {
          "title": "The Night Journey and the Ascension",
          "paragraphs": [
            "Then the Messenger of Allah (peace be upon him) was taken by night from the Sacred Mosque to the Farthest Mosque, which is Jerusalem, called Ilya. Allah the Exalted said: “Glorified be He Who carried His servant by night from the Inviolable Place of Worship to the Far distant place of worship the neighbourhood whereof We have blessed.” In his night journey there was trial and testing, and a matter of Allah's power and authority, with a lesson for those of understanding, and guidance, mercy and firmness for those who believe and accept it as true.",
            "Abdullah ibn Mas'ud (may Allah be pleased with him) used to say: the Messenger of Allah (peace be upon him) was brought al-Buraq, the beast on which the prophets before him had been carried, which set its hoof at the limit of its sight. He was mounted on it, and his companion took him out, showing him signs between the heavens and the earth, until he reached Jerusalem. There he found Abraham the Friend of Allah, Moses and Jesus (peace be upon them) among a group of prophets who had been gathered for him, and he led them in prayer. Then three vessels were brought to him: a vessel of milk, a vessel of wine and a vessel of water. He took the vessel of milk and drank from it. Gabriel (peace be upon him) said to him: you have been guided, and your community has been guided, Muhammad.",
            "Then the ladder was brought, and his companion took him up it until he reached one of the gates of heaven, called the Gate of the Guardians. At it was an angel called Isma'il, with twelve thousand angels under him, and under each of them twelve thousand angels. The angels met him when he entered the lowest heaven, and every angel he met was smiling and delighted, speaking good words and praying for good, until he met an angel who said the same and prayed the same but did not smile. He asked Gabriel about him and Gabriel said: if he had smiled at anyone before you, or were to smile at anyone after you, he would have smiled at you, but he does not smile. This is Malik, the keeper of the Fire."
          ]
        },
        {
          "title": "Presenting Himself to the Tribes",
          "paragraphs": [
            "Then the Messenger of Allah (peace be upon him) returned to Makkah, with his people more hostile than ever to him and to leaving their religion, except a few weak people who believed in him. At the seasons, when the Arab tribes were gathered, the Messenger of Allah used to present himself to them, calling them to Allah, telling them he was a sent prophet, and asking them to believe him and protect him until Allah made clear what He had sent him with.",
            "Rabi'a ibn Abbad al-Dili said: I was a young lad with my father at Mina, while the Messenger of Allah (peace be upon him) stood at the camps of the Arab tribes and called them to worship Allah and not to associate anything with Him, to cast off these idols they worshipped besides Him, and to believe in him, accept him and protect him. Behind him was a cross-eyed man, handsome, with two braids, wearing a Yemeni robe. When the Messenger of Allah finished speaking, that man would say: O sons of so-and-so, he is only calling you to strip al-Lat and al-Uzza from your necks and follow the innovation and error he brings, so do not obey him or listen to him. Rabi'a asked his father who he was and he said: that is his uncle Abd al-Uzza ibn Abd al-Muttalib, Abu Lahab.",
            "He also came to Kinda at their camps, called them to Allah and presented himself to them, and they refused him. He kept presenting himself to the tribes at every season until Allah the Almighty wished to make His religion prevail, to give strength to His Prophet and to fulfil His promise to him."
          ]
        },
        {
          "title": "The Ansar Begin to Accept Islam and the First Pledge of al-Aqaba",
          "paragraphs": [
            "When Allah the Almighty wished to make His religion prevail, to give strength to His Prophet (peace be upon him) and to fulfil His promise to him, the Messenger of Allah went out at the pilgrimage season and presented himself to the Arab tribes as he did every season. While he was at al-Aqaba he met a group of the Khazraj whom Allah intended good for. They sat with him, and he called them to Allah, presented Islam to them and recited the Quran to them.",
            "Part of what Allah did to bring them to Islam was that the Jews lived alongside them in their land. They were people of the Book and of knowledge, while the Aws and Khazraj were idolaters and worshippers of idols. Whenever there was trouble between them and the Jews, the Jews would say: a prophet is about to be sent whose time has come. We will follow him and kill you with him as Ad and Iram were killed. When the Messenger of Allah (peace be upon him) spoke to them, they said to one another: people, you know, by Allah, that this is the prophet the Jews threaten you with, so do not let them get to him before you. They answered him by accepting him as true and receiving what he offered them of Islam. They were six men of the Khazraj. Then they went back to their country, having believed and accepted him.",
            "The next year twelve men of the Ansar came to the season and met him at al-Aqaba. This was the first al-Aqaba. They pledged themselves to the Messenger of Allah (peace be upon him) with the pledge of the women, which was before war was made obligatory: that they would not associate anything with Allah, would not steal, would not commit adultery, would not kill their children, would not bring a slander that they invented between their hands and feet, and would not disobey him in what is right. If they kept faith, theirs would be Paradise. The Messenger of Allah sent Mus'ab ibn Umayr with them to teach them the Quran and instruct them in Islam. He was the first ambassador in Islam, and the first Friday prayer was held in Madinah."
          ]
        },
        {
          "title": "The Second Pledge of al-Aqaba, the Pledge of War",
          "paragraphs": [
            "Then Mus'ab ibn Umayr returned to Makkah, and the Muslims of the Ansar who were going set out for the season with the pilgrims of their idolatrous people until they reached Makkah. They arranged to meet the Messenger of Allah (peace be upon him) at al-Aqaba on the middle of the days of Tashriq. On the night they had agreed on, they slept with their people in their camps, and when a third of the night had passed they left their camps for the appointment with the Messenger of Allah, slipping out quietly like sand grouse, hidden, until they gathered in the pass by al-Aqaba. There were seventy-three men, with two of their women: Nusayba bint Ka'b, Umm Umara, and Asma bint Amr, Umm Mani'.",
            "The Messenger of Allah (peace be upon him) came to them, with his uncle al-Abbas ibn Abd al-Muttalib, who at that time was still on the religion of his people but wanted to be present for his nephew's affair and make sure of it for him. Al-Abbas was the first to speak. He said: O people of the Khazraj, Muhammad is one of us, as you know, and we have protected him from our people, from those who think as we do about him. He is honoured among his people and secure in his own country, and yet he refuses anything but to join you and be with you. If you think you will be faithful to him in what you call him to and will protect him from those who oppose him, then you are responsible for what you take on. But if you think you will hand him over and abandon him after he has gone out to you, then leave him now, for he is honoured and protected among his people and in his country. They said: we have heard what you said. Speak, Messenger of Allah, and take for yourself and for your Lord what you wish.",
            "The Messenger of Allah (peace be upon him) spoke. He recited the Quran, called to Allah and encouraged them in Islam, and then said: I pledge you to protect me as you would protect your women and children. Al-Bara ibn Ma'rur took his hand and said: yes, by the One who sent you with the truth as a prophet, we will protect you as we protect our own selves. So pledge us, Messenger of Allah, for by Allah we are the sons of war and men of arms, which we have inherited from one generation to the next. Abu al-Haytham ibn al-Tayyihan broke in and said: Messenger of Allah, there are ties between us and other men, and we will cut them, meaning the Jews. Would you, if we do that and then Allah gives you victory, go back to your people and leave us? The Messenger of Allah smiled and then said: no, blood is blood and destruction is destruction. I am of you and you are of me. I will fight those you fight and make peace with those you make peace with.",
            "This was the pledge of war, when Allah gave His Messenger permission to fight. The first pledge had been the pledge of the women, because Allah had not yet given His Messenger permission for war. When He gave him permission, he took their pledge at the last al-Aqaba to fight red and black alike, and made Paradise theirs for keeping it. Ubada ibn al-Samit (may Allah be pleased with him), who was one of the leaders, said: we pledged ourselves to the Messenger of Allah (peace be upon him) “that we would listen to and obey him both at the time when we were active and at the time when we were tired,” and that we would not contend with those in authority, that we would speak the truth wherever we were, and “in the Way of Allah we would not be afraid of the blame of the blamers.” The Messenger of Allah told them to bring out twelve leaders from among themselves to be responsible for their people, and they brought out twelve leaders, nine from the Khazraj and three from the Aws."
          ]
        }
      ],
      "sources": [
        "Ibn Hisham, al-Sira al-Nabawiyya",
        "Sahih al-Bukhari, hadith 7199"
      ]
    }
  }
};
