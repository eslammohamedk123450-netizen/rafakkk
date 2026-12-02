#!/usr/bin/env python3
"""يبني الأسماء التسعة والتسعين فرادى: lib/content/asma-names.ts وlib/content/en/asma-names.ts.
المعنى حرفي من شرح الخطابي المحفوظ في ASMA_ENTRIES (الأسماء المقترنة تُفصل هنا)، والتأمل كلام المؤلف الموجز لا نسبة له إلى الخطابي.
تشغيل: python3 scripts/build_asma_names.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(f"{ROOT}/lib/content/asma-data.ts", encoding="utf-8").read()
ENT = {x["key"]: x for x in (json.loads(l.strip().rstrip(",")) for l in src.splitlines() if l.strip().startswith('{"key"'))}
assert len(ENT) == 92

# (الاسم، النطق بالإنجليزية، المعنى بالإنجليزية، التأمل بالعربية، التأمل بالإنجليزية)
N = [
 ("الرحمن", "Ar-Rahman", "The All-Merciful, whose mercy is complete and covers all creation", "كل نعمة تتقلب فيها اليوم من رحمته، فاشكره بلسانك وعملك.", "Every blessing you enjoy today comes from His mercy. Thank Him with your words and your deeds."),
 ("الرحيم", "Ar-Rahim", "The Especially Merciful, whose mercy is for the believers", "رحمته بالمؤمنين تدعوك إلى الرجاء، فلا تيأس من العودة إليه مهما أخطأت.", "His mercy for the believers invites hope. Do not give up on returning to Him, however much you have erred."),
 ("الملك", "Al-Malik", "The King, perfect in sovereignty and owner of all that is owned", "كل ما في يدك أمانة من الملك الحق، فتصرف فيه بما يرضيه.", "Everything in your hands is a trust from the true King. Use it in ways that please Him."),
 ("القدوس", "Al-Quddus", "The Pure, free from every fault and from any equal", "من عرف طهارة ربه من كل نقص أحب أن يطهر قلبه ولسانه.", "Whoever knows His purity from every fault wants to purify their own heart and tongue."),
 ("السلام", "As-Salam", "The Source of Peace, safe from every defect and flaw", "اطلب السلامة والسكينة عنده، وانشر السلام بين الناس.", "Ask Him for safety and calm, and spread peace among people."),
 ("المؤمن", "Al-Mu'min", "The Faithful, who is true to His word and gives security", "وعد الله حق، فاطمئن إلى ما وعد به من رزق وثواب.", "His promise is true, so be at ease about what He has promised of provision and reward."),
 ("المهيمن", "Al-Muhaymin", "The Watchful Witness over everything His creatures say and do", "إذا استحضرت أنه شاهد على أقوالك وأفعالك صلح سرك وعلانيتك.", "When you remember that He witnesses your words and deeds, both your private and public life improve."),
 ("العزيز", "Al-Aziz", "The Almighty, who cannot be overcome", "العزة الحقيقية في طاعته، فلا تطلبها في غيره.", "True honour lies in obeying Him, so do not look for it elsewhere."),
 ("الجبار", "Al-Jabbar", "The Compeller, who brings creation under what He commands and forbids", "لا يخرج شيء عن أمره، فسلّم له فيما لا تملك وأحسن فيما تملك.", "Nothing escapes His command. Accept what is beyond your control and do your best in what is within it."),
 ("المتكبر", "Al-Mutakabbir", "The Supreme, above the attributes of creatures", "الكبرياء له وحده، فاترك الكبر وتواضع للناس.", "Greatness belongs to Him alone, so leave arrogance and be humble with people."),
 ("الخالق", "Al-Khaliq", "The Creator, who brings things into being on no earlier model", "انظر إلى خلق الله حولك، ففيه ما يزيدك معرفة به وحمدًا له.", "Look at what Allah has created around you. It increases your knowledge of Him and your praise of Him."),
 ("البارئ", "Al-Bari'", "The Maker, close in meaning to the Creator", "انظر إلى جسدك وصحتك واشكر من أوجدك على هذا النحو.", "Look at your own body and health, and thank the One who made you as you are."),
 ("المصور", "Al-Musawwir", "The Fashioner, who made creation in different forms so that they may know one another", "اختلاف الصور والألوان آية، فاحترم الناس على اختلافهم.", "The variety of shapes and colours is a sign, so respect people in their differences."),
 ("الغفار", "Al-Ghaffar", "The Oft-Forgiving, who forgives again each time His servant returns", "كلما أخطأت فعد إليه من جديد، فالمغفرة تتكرر بتكرر التوبة.", "Whenever you slip, return to Him again. Forgiveness is repeated each time repentance is repeated."),
 ("القهار", "Al-Qahhar", "The Subduer, who overpowers every tyrant", "مهما بلغت قوة الناس فهم تحت قهره، فاجعل خوفك منه وحده.", "However strong people may be, they are under His power, so keep your fear for Him alone."),
 ("الوهاب", "Al-Wahhab", "The Bestower, who gives freely without asking for anything in return", "هو يعطي بلا مقابل، فاسأله بيقين، وكن كريمًا مع الناس.", "He gives without any return, so ask Him with certainty and be generous with people."),
 ("الرزاق", "Ar-Razzaq", "The Provider, who takes charge of the provision of every living being", "اسعَ في الأسباب واطمئن بأن الرزق بيده.", "Work through the means, and rest assured that provision is in His hand."),
 ("الفتاح", "Al-Fattah", "The Judge, who decides between His servants", "هو الحاكم بين عباده بالحق، فارفع إليه ما ضاق عليك من خصومة أو أمر، وكن عادلًا مع من خاصمك.", "He decides between His servants with truth. Bring Him what troubles you in a dispute or a matter, and be fair to those who oppose you."),
 ("العليم", "Al-Alim", "The All-Knowing, who knows the hidden and the secret", "يعلم ما يخفى على الناس من نيتك وحاجتك، فأخلص له وادعه بما في قلبك.", "He knows your intention and need, which are hidden from people. Be sincere with Him and call on Him with what is in your heart."),
 ("القابض", "Al-Qabid", "The Withholder, who tightens provision with wisdom", "إذا ضاق رزقك فتذكر أن القبض بحكمة، فاصبر واسعَ.", "When your provision narrows, remember that it is tightened with wisdom. Be patient and keep working."),
 ("الباسط", "Al-Basit", "The Expander, who gives widely out of His generosity and mercy", "إذا اتسع رزقك فاشكر وأنفق، فالبسط نعمة تحتاج إلى شكر.", "When your provision widens, give thanks and spend, because expansion is a blessing that calls for thanks."),
 ("الخافض", "Al-Khafid", "The Abaser, who brings low the tyrants", "لا تغتر بقوة ولا مال، فالله يخفض الجبارين.", "Do not be deceived by power or wealth, for Allah brings the tyrants low."),
 ("الرافع", "Ar-Rafi'", "The Exalter, who raises His friends through obedience", "الرفعة بطاعته لا بالمظاهر، فاجتهد فيما يرضيه.", "Rank comes through obeying Him, not through appearances, so strive in what pleases Him."),
 ("المعز", "Al-Mu'izz", "The Honourer, who gives honour to whom He wills", "من أطاع الله أعزه، فلا تتنازل عن دينك طلبًا لعزة عند الناس.", "Allah honours those who obey Him, so do not give up your religion to seek honour among people."),
 ("المذل", "Al-Mudhill", "The Humbler, for none can honour those He humbles", "لا تطلب عزة من مخلوق، فالعزة كلها لله.", "Do not seek honour from a created being, for all honour belongs to Allah."),
 ("السميع", "As-Sami'", "The All-Hearing, who hears the secret and the whispered talk", "يسمع دعاءك الخافت، فاسأله في كل حاجة ولو همسًا.", "He hears your quiet dua, so ask Him in every need, even in a whisper."),
 ("البصير", "Al-Basir", "The All-Seeing, aware of the hidden details of things", "هو يراك في خلوتك كما يراك بين الناس، فاجعل خلوتك خيرًا من علانيتك.", "He sees you when you are alone as He sees you among people, so make your private life as good as your public one."),
 ("الحكم", "Al-Hakam", "The Judge, to whom all judgement is returned", "إذا اختلفتم في أمر فارجعوا إلى حكمه، وارضَ بما قضى.", "When you disagree about a matter, return to His ruling, and be content with what He decreed."),
 ("العدل", "Al-Adl", "The Just, whom desire never turns toward injustice", "كن عادلًا في بيتك وعملك وكلامك، ولو على من تحب.", "Be fair at home, at work and in your speech, even against someone you love."),
 ("اللطيف", "Al-Latif", "The Subtle and Kind, who brings good to His servants from where they do not expect", "كم من خير جاءك من حيث لم تحتسب، فأحسن الظن بربك.", "How much good has reached you from where you never expected. Think well of your Lord."),
 ("الخبير", "Al-Khabir", "The All-Aware, who knows the true nature of every thing", "هو أعلم بحقيقتك وبما يصلحك، فاستخره وارضَ باختياره.", "He knows your reality and what is good for you better than you do. Ask Him to choose and accept His choice."),
 ("الحليم", "Al-Halim", "The Forbearing, who forgives while able and is not provoked by sins", "إمهاله لك ليس غفلة، فبادر بالتوبة، وتخلّق بالحلم مع من أخطأ في حقك.", "His giving you time is not neglect, so hurry to repent, and be forbearing with those who wronged you."),
 ("العظيم", "Al-Azim", "The Magnificent, great in majesty and rank", "كلما عظم الله في قلبك صغر ما يخيفك من الدنيا.", "The greater Allah is in your heart, the smaller the worldly things that frighten you become."),
 ("الغفور", "Al-Ghafur", "The Forgiving, from whom forgiveness comes in abundance", "كثرة ذنبك لا تقارن بكثرة مغفرته، فاستغفر ولا تقنط.", "Your many sins are nothing next to the abundance of His forgiveness, so ask forgiveness and do not despair."),
 ("الشكور", "Ash-Shakur", "The Appreciative, who rewards a little obedience with a great reward", "لا تحتقر عملًا صغيرًا، فالله يشكره ويضاعف ثوابه.", "Do not look down on a small deed. Allah appreciates it and multiplies its reward."),
 ("العلي", "Al-Ali", "The Most High, supreme and overpowering", "ما دمت متعلقًا بالعلي فلا ترض بالدون من الأخلاق والأعمال.", "As long as you are attached to the Most High, do not settle for low character or low deeds."),
 ("الكبير", "Al-Kabir", "The Great, whose majesty makes everything else small", "إذا واجهك أمر كبير فتذكر أن الله أكبر منه.", "When a great matter faces you, remember that Allah is greater than it."),
 ("الحفيظ", "Al-Hafiz", "The Guardian, who protects His servant from perils", "اطلب منه الحفظ لنفسك وأهلك ودينك، فهو خير حافظًا.", "Ask Him to protect you, your family and your religion, for He is the best of guardians."),
 ("المقيت", "Al-Muqit", "The Powerful, and the Giver of nourishment", "هو الذي يعطي كل نفس قوتها، فاطمئن على قوتك وقوت من تعول.", "He gives every soul its food, so be at ease about your food and the food of those you support."),
 ("الحسيب", "Al-Hasib", "The Reckoner, who repays and is enough for His servants", "حاسب نفسك قبل أن تُحاسب، فالله كافٍ في حساب عباده.", "Take yourself to account before you are taken to account, for Allah is enough in reckoning His servants."),
 ("الجليل", "Al-Jalil", "The Majestic, great in power and in rank", "أجِلَّ ربك بتعظيم أمره ونهيه والخشوع في صلاتك.", "Honour your Lord by respecting His commands and prohibitions and by humility in your prayer."),
 ("الكريم", "Al-Karim", "The Generous, abundant in good", "يعطيك فوق ما تسأل، فاسأله كثيرًا وتخلّق بالكرم مع الناس.", "He gives more than you ask, so ask Him often, and be generous with people."),
 ("الرقيب", "Ar-Raqib", "The Watchful, from whom nothing is ever absent", "راقب نفسك في السر، فالله مطلع عليك.", "Watch yourself in private, for Allah is aware of you."),
 ("المجيب", "Al-Mujib", "The Responsive, who answers the one in need when he calls", "ادعه وأنت موقن بالإجابة، فإجابته قد تأتي بما تريد أو بما هو خير لك.", "Call on Him with certainty that He answers. His answer may come as what you want or as what is better for you."),
 ("الواسع", "Al-Wasi'", "The Vast, whose riches meet the needs of His servants and whose provision covers all creation", "لا يضيق عطاؤه بكثرة السائلين، فلا تستحِ أن تسأل كثيرًا.", "His giving does not run short because of the number who ask, so do not be shy of asking a lot."),
 ("الحكيم", "Al-Hakim", "The Wise, perfect in making things", "ما قدّره لك له حكمة وإن خفيت، فاصبر وأحسن الظن.", "What He has decreed for you has a wisdom, even if it is hidden. Be patient and think well of Him."),
 ("الودود", "Al-Wadud", "The Loving, whom His friends love in their hearts", "أحبّ الله بذكره والامتنان له، وكن ودودًا مع أهلك.", "Love Allah by remembering Him and being grateful to Him, and be warm with your family."),
 ("المجيد", "Al-Majid", "The Glorious, vast in generosity", "استحضر هذا الاسم حين تقول في الصلاة على النبي «إنك حميد مجيد».", "Keep this name in mind when you say in the prayer on the Prophet: \"You are Praiseworthy, Glorious.\""),
 ("الباعث", "Al-Ba'ith", "The Resurrector, who raises creation after death and gathers them for reckoning", "البعث حق، فاعمل ليوم تلقاه.", "The resurrection is true, so work for the day you will meet Him."),
 ("الشهيد", "Ash-Shahid", "The Witness, from whom nothing is ever hidden", "كن صادقًا في كلامك وشهادتك، فالله شاهد على كل شيء.", "Be truthful in your words and testimony, for Allah is witness over everything."),
 ("الحق", "Al-Haqq", "The Truth, whose existence is certain", "اجعل الحق ميزانك في القول والفعل، وأعرض عن الباطل.", "Make truth your measure in speech and action, and turn away from falsehood."),
 ("الوكيل", "Al-Wakil", "The Trustee, who takes care of provision and of His servants' interests", "خذ بالأسباب ثم فوّض أمرك إليه، فنعم الوكيل.", "Take the means, then entrust your affair to Him. He is the best Trustee."),
 ("القوي", "Al-Qawi", "The Strong, able to do all things", "إذا ضعفت فاستمد القوة منه، وإذا قويت فلا تظلم.", "When you are weak, draw strength from Him. When you are strong, do not wrong anyone."),
 ("المتين", "Al-Matin", "The Firm, whose strength never breaks and who is never wearied", "من استند إلى المتين ثبت وقت الشدائد.", "Whoever leans on the Firm stays steady in hard times."),
 ("الولي", "Al-Wali", "The Protecting Friend, who helps His believing servants", "هو ناصر المؤمنين، فاجعله وليك بالإيمان والتقوى.", "He is the helper of the believers. Take Him as your protecting friend through faith and piety."),
 ("الحميد", "Al-Hamid", "The Praiseworthy, who deserves praise for what He does", "ابدأ يومك بالحمد، وأتبع كل نعمة بكلمة شكر.", "Begin your day with praise, and follow every blessing with a word of thanks."),
 ("المحصي", "Al-Muhsi", "The Counter, who has counted everything in His knowledge", "لا يضيع عندك شيء، لا خير قدمته ولا ما غفلت عنه.", "Nothing is lost with Him, neither a good you did nor what you forgot."),
 ("المبدئ", "Al-Mubdi'", "The Originator, who began things from nothing", "الذي أوجد الأشياء من العدم قادر على كل ما تراه عسيرًا، فاسأله بثقة.", "The One who brought things from nothing is able to do what looks hard to you. Ask Him with confidence."),
 ("المعيد", "Al-Mu'id", "The Restorer, who returns creation to life after death", "كما بدأك سيعيدك، فاستعد للقاء.", "As He began you, He will bring you back, so prepare for the meeting."),
 ("المحيي", "Al-Muhyi", "The Giver of Life: to bodies, to hearts with the light of knowledge, and to the earth with rain", "اطلب منه أن يحيي قلبك بنور المعرفة كما يحيي الأرض بالمطر.", "Ask Him to give your heart life with the light of knowledge, as He gives the earth life with rain."),
 ("المميت", "Al-Mumit", "The Bringer of Death, who has written perishing for creation and kept Himself everlasting", "تذكّر الموت يدعوك إلى حسن العمل.", "Remembering death calls you to good deeds."),
 ("الحي", "Al-Hayy", "The Ever-Living, whose life did not come after death", "الحي لا يموت، فاجعل تعلقك به وحده.", "The Ever-Living does not die, so attach your heart to Him alone."),
 ("القيوم", "Al-Qayyum", "The Self-Subsisting, who stands forever without end", "به قوام كل شيء، فلا تستغن عنه في أمر صغير ولا كبير.", "Everything stands through Him, so never act as if you do not need Him, in small matters or great."),
 ("الواجد", "Al-Wajid", "The Rich, who lacks nothing", "غناه لا ينقص، فاسأله بلا حرج.", "His wealth never runs out, so ask Him without hesitation."),
 ("الماجد", "Al-Majid (the Noble)", "The Noble, of the same root as Al-Majid, whose meaning is vast generosity", "شرفه وسعة كرمه يدعوانك إلى حسن الأدب معه ومع خلقه.", "His honour and vast generosity call you to good manners with Him and with His creation."),
 ("الواحد", "Al-Wahid", "The One, who has always been alone with no other beside Him", "وحّده في دعائك ورجائك وخوفك.", "Make Him the only One in your dua, your hope and your fear."),
 ("الأحد", "Al-Ahad", "The Unique, who stands alone in His essence", "لا يشاركه أحد في ربوبيته، فاصرف قلبك عن التعلق بغيره.", "No one shares His lordship, so turn your heart away from depending on anyone else."),
 ("الصمد", "As-Samad", "The Eternal Refuge, to whom people turn for their needs", "إليه تتجه الحاجات، فاعرض حاجتك عليه أولًا.", "Needs are brought to Him, so bring your need to Him first."),
 ("القادر", "Al-Qadir", "The Able, with power over everything", "لا شيء يعجزه، فلا تستعظم ما تدعوه به.", "Nothing is too hard for Him, so do not think what you ask for is too big."),
 ("المقتدر", "Al-Muqtadir", "The Perfect in Power, whom nothing resists", "إن أرهقتك قوة الظالمين فتذكر أن قدرته فوق كل قدرة.", "If the power of the oppressors wears you down, remember that His power is above every power."),
 ("المقدم", "Al-Muqaddim", "The Advancer, who puts things in their places and brings forward whom He wills", "يقدّم من يشاء بالتوفيق إلى الطاعات، فاسأله التوفيق.", "He brings forward whom He wills by guiding them to obedience, so ask Him for success."),
 ("المؤخر", "Al-Mu'akhkhir", "The Delayer, who puts things back when He knows the wisdom in it", "إذا تأخر ما تحب فربما كان في تأخيره حكمة، فاصبر.", "If what you love is delayed, there may be wisdom in the delay, so be patient."),
 ("الأول", "Al-Awwal", "The First, who was before all things", "كان قبل كل شيء، فاجعله أول ما تفكر فيه وتبدأ به يومك.", "He was before everything, so make Him the first thing you think of and start your day with."),
 ("الآخر", "Al-Akhir", "The Last, who remains after creation passes away", "كل ما حولك يفنى ويبقى هو، فعلّق قلبك بالباقي.", "Everything around you passes away while He remains, so tie your heart to the One who remains."),
 ("الظاهر", "Az-Zahir", "The Manifest, clear through His proofs and signs", "آياته ظاهرة في الكون، فانظر وتفكر.", "His signs are clear in the universe, so look and reflect."),
 ("الباطن", "Al-Batin", "The Hidden, whom sight cannot reach and imagination cannot picture", "لا تتخيل كيفية ذاته، واكتف بما أخبر به عن نفسه.", "Do not try to picture how He is. Be content with what He told us about Himself."),
 ("الوالي", "Al-Wali (the Governor)", "The Governor, who owns and controls all things as He wills", "الأمور كلها بتصريفه، فسلّم له ما لا تملك.", "All affairs are under His direction, so leave to Him what you do not control."),
 ("المتعالي", "Al-Muta'ali", "The Exalted, above the attributes of creatures", "تعالى عن كل نقص، فنزّهه في قلبك وأحسن الظن به.", "He is above every flaw, so keep Him pure in your heart and think well of Him."),
 ("البر", "Al-Barr", "The Kind, tender to His servants, whose goodness covers all creation", "كل إحسان وصلك منه، فكن بارًّا بوالديك ومن حولك.", "Every kindness that reached you came from Him, so be kind to your parents and those around you."),
 ("التواب", "At-Tawwab", "The Accepter of Repentance, who accepts it each time it is repeated", "عد إليه كلما زللت، فقبوله يتكرر.", "Return to Him whenever you slip, for His acceptance is repeated."),
 ("المنتقم", "Al-Muntaqim", "The Avenger, who punishes whom He wills with severity", "العقوبة لمن أصرّ على الظلم والعصيان، فاحذر الإصرار وسارع بالتوبة.", "Punishment is for those who persist in wrong and disobedience, so beware of persisting and hurry to repent."),
 ("العفو", "Al-Afuww", "The Pardoner, who erases sins and does not repay the wrongdoer", "أنت تحب أن يعفو الله عنك، فاعفُ أنت عمن أساء إليك.", "You want Allah to pardon you, so pardon those who wronged you."),
 ("الرؤوف", "Ar-Ra'uf", "The Compassionate, merciful and tender to His servants", "هو رحيم عاطف بعباده، فارفق بمن حولك كما ترجو الرفق.", "He is merciful and tender to His servants, so be gentle with those around you as you hope for gentleness."),
 ("مالك الملك", "Malik-ul-Mulk", "Owner of the Kingdom: the kingdom is in His hand and He gives it to whom He wills", "الملك كله بيده يؤتيه من يشاء، فلا تحسد أحدًا على ما أعطاه.", "All sovereignty is in His hand and He gives it to whom He wills, so do not envy anyone for what He gave them."),
 ("ذو الجلال والإكرام", "Dhul-Jalali wal-Ikram", "Lord of Majesty and Honour, who deserves to be revered and honoured", "يستحق أن يُجَلَّ ويُكرَم، فعظّم حرماته وأكرم أولياءه.", "He deserves to be revered and honoured, so respect what He made sacred and honour His friends."),
 ("المقسط", "Al-Muqsit", "The Equitable, just in His judgement and never unfair", "الله يحب المقسطين، فاعدل في حكمك ولو على نفسك.", "Allah loves those who act with equity, so be just in your judgement, even against yourself."),
 ("الجامع", "Al-Jami'", "The Gatherer, who gathers creation for a day about which there is no doubt", "سنجتمع كلنا بين يديه، فاستعد لذلك اليوم.", "We will all be gathered before Him, so prepare for that day."),
 ("الغني", "Al-Ghani", "The Self-Sufficient, who needs neither creation nor their help", "الله غني عنا ونحن الفقراء إليه، فاسأله من فضله ولا تتذلل لغيره.", "Allah does not need us, and we are the ones in need of Him, so ask Him from His bounty and do not humble yourself to others."),
 ("المغني", "Al-Mughni", "The Enricher, who meets the needs of creation and sends them their provision", "كل غنى حصل لك منه، فاسأله أن يغنيك عمن سواه.", "Every sufficiency you have came from Him, so ask Him to make you need no one else."),
 ("المانع", "Al-Mani'", "The Defender, who shields His friends and helps them against their enemy", "يحوط أولياءه وينصرهم على عدوهم، فكن من أوليائه بالتقوى.", "He shields His friends and helps them against their enemy, so be one of His friends through piety."),
 ("الضار", "Ad-Darr", "The Harmer, able to harm whom He wills", "لا يضر ولا ينفع إلا بمشيئته، فلا تعلّق رجاءك ولا خوفك بغيره.", "Nothing harms or benefits except by His will, so do not tie your hope or fear to anyone else."),
 ("النافع", "An-Nafi'", "The Benefiter, able to benefit whom He wills", "الأسباب لا تنفع إلا بمشيئته، فاسأله النفع في كل أمرك.", "The means only help by His will, so ask Him for benefit in all your affairs."),
 ("النور", "An-Nur", "The Light, by whose light the blind-hearted see", "اطلب منه أن يملأ قلبك نورًا وهداية.", "Ask Him to fill your heart with light and guidance."),
 ("الهادي", "Al-Hadi", "The Guide, who favours whom He wills with guidance", "اسأله الهداية كل يوم، فالهدى بيده.", "Ask Him for guidance every day, for guidance is in His hand."),
 ("البديع", "Al-Badi'", "The Originator, who created things with no previous model", "كل ما في الكون مبدَع على غير مثال، فتأمل الجمال حولك واحمد خالقه.", "Everything in the universe was made with no previous model, so look at the beauty around you and praise its Creator."),
 ("الباقي", "Al-Baqi", "The Everlasting, whose existence has no end", "كل ما في يدك يفنى، فاستثمر فيما يبقى من العمل الصالح.", "Everything in your hand passes away, so invest in what remains: good deeds."),
 ("الوارث", "Al-Warith", "The Inheritor, who remains after creation passes away and takes back what they owned", "ما نملكه يعود إليه، فأنفق منه في الخير قبل أن يعود.", "What we own returns to Him, so spend some of it on good before it returns."),
 ("الرشيد", "Ar-Rashid", "The Guide to What Is Right, who showed creation what serves their interests", "هو الذي أرشد الخلق إلى مصالحهم، فاستشره بالاستخارة والدعاء.", "He guided creation to what serves them, so consult Him through istikhara and dua."),
 ("الصبور", "As-Sabur", "The Patient, who does not hurry to punish the disobedient but delays it to an appointed time", "أمهلك الله وأنت تعصيه، فاحمده على الإمهال وتب، وتخلّق بالصبر.", "Allah gave you time while you disobeyed Him, so thank Him for the delay, repent, and take on patience."),
]
assert len(N) == 99, len(N)

PAIRS = {2: ["الرحمن", "الرحيم"], 21: ["القابض", "الباسط"], 23: ["الخافض", "الرافع"], 25: ["المعز", "المذل"], 59: ["المبدئ", "المعيد"], 61: ["المحيي", "المميت"], 72: ["المقدم", "المؤخر"], 92: ["الضار", "النافع"]}
order = []
for k in sorted(ENT):
    if k == 1: continue
    for nm in PAIRS.get(k, [ENT[k]["name"]]): order.append((nm, k))
assert [n for n, _ in order] == [n[0] for n in N], [(a, b[0]) for (a, _), b in zip(order, N) if a != b[0]][:5]

# مقتطفات الأسماء المقترنة: حرفية من نص الخطابي المؤرشف، وتتحقق منها الاختبارات.
e2 = ENT[2]["excerpts"][0]; cut = e2.index(". وأما")
OVERRIDE = {
 "الرحمن": [e2[:cut]],
 "الرحيم": [e2[cut + 2:]],
 "الخافض": [ENT[23]["excerpts"][0]], "الرافع": [ENT[23]["excerpts"][1]],
 "المعز": [ENT[25]["excerpts"][0], "أعَزَ بالطاعَةِ أوْليَاءه؛ فَأظْهَرَهُمْ عَلَى أعْدَائِه في الدنيا، وَأحَلَّهُمْ دَار الكَرَامَةِ في العُقْبَى"],
 "المعيد": ["والمعيد: هو الذي يُعِيْدُ الخلْقَ بَعْدَ الحَيَاةِ إلَى المَمَاتِ ثم يعيدهم بَعْدَ المَوتِ إلَى الحَيَاة"],
 "المميت": ["هُوَ الذِي يميت الأحْيَاءَ وُيوْهِن بِالمَوْت قوةَ الأصِحاءِ الأقْوَياءِ"],
}
names = []
for i, ((nm, key), row) in enumerate(zip(order, N), start=1):
    d = {"num": i, "name": nm, "key": key, "reflection": row[3]}
    if nm in OVERRIDE: d["excerpts"] = OVERRIDE[nm]
    names.append(d)

head = """// الأسماء الحسنى التسعة والتسعون فرادى (الأسماء المقترنة في شرح الخطابي مفصولة هنا). ملف مولَّد: scripts/build_asma_names.py (لا يُعدَّل باليد).
// المعنى من مقتطفات الخطابي في asma-data.ts (يُستعمل excerpts هنا فقط حين يخص الاسم جزءًا من مقتطف مقترن)، والتأمل من كلام المؤلف الموجز.
export type AsmaName = {
  num: number;
  name: string;
  // رقم الاسم في شرح الخطابي (ASMA_ENTRIES.key)، فيه المقتطفات والدليل.
  key: number;
  excerpts?: string[];
  reflection: string;
};

export const ASMA_NAMES: AsmaName[] = """
open(f"{ROOT}/lib/content/asma-names.ts", "w", encoding="utf-8").write(head + json.dumps(names, ensure_ascii=False, indent=1) + ";\n")

en = {str(i): {"translit": r[1], "meaning": r[2], "reflection": r[4]} for i, r in enumerate(N, start=1)}
en_head = """// English for the ninety-nine names (asma-names.ts), keyed by the name number. Generated by scripts/build_asma_names.py.
// Meanings are a plain English rendering of the Arabic gloss of al-Khattabi in asma-data.ts (read from the archived text in
// data/source/asma-khattabi.json). The reflections are the app's own short notes. Not a scholarly translation.
export const ASMA_NAMES_EN: Record<number, { translit: string; meaning: string; reflection: string }> = """
open(f"{ROOT}/lib/content/en/asma-names.ts", "w", encoding="utf-8").write(en_head + json.dumps({int(k): v for k, v in en.items()}, ensure_ascii=False, indent=1) + ";\n")
print("names", len(names))

# الإنجليزية لموضوعات القسم (ASMA_TOPICS) بمفتاح المعرّف.
REF = "Explanation of the Names of Allah, al-Khattabi (Shan ad-Du'a)"
GUIDE = "General guidance: these meanings are for learning and reflection. For any question of belief, ask a scholar or Dar al-Ifta."
topics = {
 "asma-intro": {
  "id": "asma-intro", "title": "The Merit of the Names of Allah and Counting Them",
  "plainLesson": {"text": "\n\n".join([
   "It is established that Allah has ninety-nine names, one hundred less one, and whoever counts them will enter Paradise (Sahih al-Bukhari 7392).",
   "Counting has three meanings in the explanation: first, to count and memorise them and so call on Allah by them. Second, to have the capacity for them: to observe them well and keep within their limits. Third, to understand them with the mind and know them, so that whoever knows them, understands their meanings and believes in them enters Paradise.", GUIDE])},
  "lesson": {"text": "Meaning of counting in the explanation: counting and memorising, then having the capacity and acting by what the name requires, then understanding and knowing.", "reference": REF}},
}
for i, r in enumerate(N, start=1):
    tid = f"asma-n{i}"
    topics[tid] = {"id": tid, "title": f"Name {i}: {r[1]}",
      "plainLesson": {"text": f"{r[1]}: {r[2]}.\n\nReflection: {r[4]}\n\n{GUIDE}"},
      "lesson": {"text": f"Name {i} of the ninety-nine names of Allah: {r[1]}, {r[2]}.", "reference": REF}}
h = """import type { FamilyTopic } from "../family-parents-data";
import type { DeepPartial } from "@/lib/i18n/localize";

// English for the Names of Allah topics (asma-data.ts), keyed by topic id. Generated by scripts/build_asma_names.py.
// Meanings are a plain English rendering of the Arabic gloss of al-Khattabi in the archived text (data/source/asma-khattabi.json),
// the hadith is Sahih al-Bukhari 7392. The evidence items (Arabic verses) stay in Arabic.
export const EN: Record<string, DeepPartial<FamilyTopic>> = """
open(f"{ROOT}/lib/content/en/asma-data.ts", "w", encoding="utf-8").write(h + json.dumps(topics, ensure_ascii=False, indent=1) + ";\n")
