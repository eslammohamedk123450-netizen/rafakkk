#!/usr/bin/env python3
"""يبني قسم أذكار ودعاء المواقف: data/source/situations-hisn.json وsituations-hadith.json وlib/content/situations-data.ts.
المدخلات: DIR/hisn/<باب>.json (من hisnmuslim.com) وDIR/books/<كتاب>.json (من hadith-api، ara-*). تشغيل: python3 scripts/build_situations.py DIR"""
import json, re, sys
DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
DIG = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return "".join(DIG[int(c)] for c in str(n))
BOOKNAME = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم", "abudawud": "سنن أبي داود", "tirmidhi": "سنن الترمذي", "ibnmajah": "سنن ابن ماجه", "nasai": "سنن النسائي"}

def norm_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if "\u064B" <= ch <= "\u0652" or ch in "\u0670\u0640": continue
        ch = {"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه"}.get(ch, ch)
        if not ("\u0621" <= ch <= "\u064A"): ch = " "
        if ch == " " and out and out[-1] == " ": continue
        out.append(ch); idx.append(i)
    return "".join(out), idx

def span(text, a, b):
    n, idx = norm_map(text)
    na = norm_map(a)[0].strip(); nb = norm_map(b)[0].strip()
    q = text.find('"'); floor = len(norm_map(text[:q])[0]) if q >= 0 else 0
    i = n.find(na, floor); assert i >= 0, ("start", a)
    j = n.find(nb, i); assert j >= 0, ("end", b)
    j += len(nb); end = idx[j - 1] + 1
    while end < len(text) and ("\u064B" <= text[end] <= "\u0652" or text[end] in "\u0670\u0640"): end += 1
    return text[idx[i]: end]

def clean(t):
    t = t.replace("(", "").replace(")", "")
    t = re.sub(r"\s+", " ", t).strip()
    return re.sub(r"[\s.]+$", "", t)

BOOKS = {b: json.load(open(f"{DIR}/books/{b}.json"))["hadiths"] for b in BOOKNAME}
def find(book, n, phrase, end=None):
    for h in BOOKS[book]:
        a = h.get("arabicnumber", h["hadithnumber"])
        i = int(float(a)) if book == "muslim" else a
        if i == n and norm_map(phrase)[0].strip() in norm_map(h["text"])[0] and (end is None or norm_map(end)[0].strip() in norm_map(h["text"])[0]): return h
    raise SystemExit(f"hadith not found {book} {n}")

def hisn_item(ch, item):
    d = json.load(open(f"{DIR}/hisn/{ch}.json", encoding="utf-8-sig"))
    for it in list(d.values())[0]:
        if it["ID"] == item: return it["ARABIC_TEXT"]
    raise SystemExit(f"hisn {ch}:{item}")

LABELS = {"6:10": "عند الدخول: ", "7:11": "عند الخروج: ", "64:172": "عند نزول المطر: ", "65:173": "بعد نزول المطر: "}
MED = "ليس بديلًا عن الطبيب"
# (id, قسم, عنوان, أيقونة, الموقف, [(باب، بند)], أرقام الأبواب، [(كتاب، رقم، بداية، نهاية، درجة)], إرشاد عام، طبي)
T = [
 ("khala", "s-home", "دخول الخلاء والخروج منه", "toilet", "عند دخول الخلاء وعند الخروج منه", [(6, 10), (7, 11)], "٦ و٧",
  [("bukhari", 142, "اللهم إني أعوذ", "الخبث والخبائث", "صحيح"), ("abudawud", 30, "غفرانك", "غفرانك", "صحيح")],
  "احفظ الذكرين ورددهما كل مرة حتى يصيرا عادة."),
 ("newclothes", "s-home", "لبس الثوب الجديد", "tshirt-crew-outline", "عند لبس ثوب جديد", [(3, 6)], "٣",
  [("abudawud", 4020, "اللهم لك الحمد", "شر ما صنع له", "صحيح"), ("abudawud", 4023, "من لبس ثوبا", "وما تأخر", "حسن")],
  "اجعل لبس الجديد فرصة لشكر الله، وتذكر أن الثياب نعمة من الله."),
 ("fright-sleep", "s-sleep", "الفزع في النوم", "sleep", "إذا فزع المرء في نومه أو أصابته وحشة", [(30, 113)], "٣٠",
  [("tirmidhi", 3528, "إذا فزع أحدكم في النوم", "فإنها لن تضره", "حسن")],
  "اذكر الله بهدوء وعدّل جلستك، ولو تكرر الفزع كثيرًا فاسأل عالمًا أو أهل الاختصاص."),
 ("dreams", "s-sleep", "الرؤيا والحلم", "weather-night", "عند رؤية رؤيا حسنة أو حلم مكروه", [(31, 114)], "٣١",
  [("bukhari", 7044, "الرؤيا الحسنة من الله", "فإنها لن تضره", "صحيح")],
  "لا تجعل حلمًا يغيّر قرارًا من قراراتك، وفي أي سؤال عن تفسير الأحلام اسأل عالمًا."),
 ("grief", "s-hardship", "الهم والحزن", "emoticon-sad-outline", "عند الهم والحزن", [(34, 121)], "٣٤",
  [("bukhari", 6369, "اللهم إني أعوذ بك من الهم والحزن", "وغلبة الرجال", "صحيح")],
  "كرر الدعاء وأنت تعرف معناه، وشارك شخصًا تثق به همك، وإذا طال الحزن فاستعن بمختص."),
 ("distress", "s-hardship", "الكرب والضيق", "lifebuoy", "عند الكرب", [(35, 122)], "٣٥",
  [("bukhari", 6346, "لا إله إلا الله العظيم الحليم", "رب العرش الكريم", "صحيح"), ("muslim", 2730, "لا إله إلا الله العظيم الحليم", "رب العرش الكريم", "صحيح")],
  "قل الذكر بتأنٍّ وتدبر، ولا تؤجل الأخذ بالأسباب المباحة لحل ما أهمك."),
 ("debt", "s-hardship", "الدين وضيق الرزق", "cash-minus", "عند الدين وضيق الرزق", [(41, 136)], "٤١",
  [("tirmidhi", 3563, "قل اللهم اكفني", "عمن سواك", "حسن")],
  "رتّب ما عليك من ديون واكتبها، وتواصل مع أصحاب الدين بصدق. وفي أمور الدين الشرعية اسأل عالمًا أو دار الإفتاء المصرية."),
 ("sin", "s-hardship", "من أذنب ذنبًا", "restore", "إذا وقع المسلم في ذنب", [(44, 140)], "٤٤",
  [("abudawud", 1521, "ما من عبد يذنب ذنبا", "إلا غفر الله له", "صحيح")],
  "لا تؤجل التوبة. وفي أي ذنب يتعلق بحقوق الناس اسأل عالمًا."),
 ("qadar", "s-hardship", "إذا وقع ما لا تحب", "heart-broken-outline", "عندما يقع ما لا يرضاه المرء أو يغلبه أمر", [(46, 144)], "٤٦",
  [("muslim", 2664, "احرص على ما ينفعك", "قدر الله وما شاء فعل", "صحيح")],
  "اجتهد في الأسباب أولًا، فإذا وقع الأمر فارض به وابدأ من جديد."),
 ("anger", "s-hardship", "الغضب", "emoticon-angry-outline", "عند الغضب", [(82, 193)], "٨٢",
  [("bukhari", 6115, "إني لأعلم كلمة", "أعوذ بالله من الشيطان الرجيم", "صحيح")],
  "قل الذكر عند أول إحساس بالغضب، وابتعد عن الموقف لحظة حتى تهدأ."),
 ("waswasa", "s-hardship", "وسوسة الشيطان في الإيمان", "head-question-outline", "إذا جاءت وسوسة في الإيمان أو أسئلة تشككك", [(40, 133), (40, 134)], "٤٠",
  [("muslim", 134, "يأتي الشيطان أحدكم", "فليستعذ بالله ولينته", "صحيح"), ("muslim", 134, "فمن وجد من ذلك شيئا", "فليقل آمنت بالله", "صحيح")],
  "لا تجادل الوسوسة، ولو بقيت الأسئلة فاسأل عالمًا موثوقًا."),
 ("visit-sick", "s-sick", "زيارة المريض", "stethoscope", "عند زيارة مريض", [(49, 147)], "٤٩",
  [("bukhari", 3616, "لا بأس طهور إن شاء الله", "لا بأس طهور إن شاء الله", "صحيح"), ("bukhari", 5675, "أذهب الباس رب الناس", "شفاء لا يغادر سقما", "صحيح")],
  "ادع للمريض وخفف عنه، ولا تطل الزيارة. العلاج الطبي يكون عند الطبيب."),
 ("pain", "s-sick", "الوجع في الجسد", "bandage", "عند الإحساس بوجع في الجسد", [(124, 243)], "١٢٤",
  [("muslim", 2202, "ضع يدك على الذي تألم من جسدك", "من شر ما أجد وأحاذر", "صحيح")],
  "اجمع بين هذا الذكر وبين الذهاب للطبيب عند الحاجة."),
 ("calamity", "s-sick", "عند المصيبة", "weather-sunset-down", "إذا أصيب المسلم بمصيبة", [(53, 154)], "٥٣",
  [("muslim", 918, "ما من مسلم تصيبه مصيبة", "أخلف الله له خيرا منها", "صحيح")],
  "قل الذكر في أول لحظة، ثم أعطِ نفسك وقتًا للحزن، ولا تقطع صلتك بمن حولك."),
 ("dead", "s-sick", "الدعاء للميت في صلاة الجنازة", "flower-outline", "في صلاة الجنازة", [(55, 156)], "٥٥",
  [("muslim", 963, "اللهم اغفر له وارحمه", "عذاب القبر أو من عذاب النار", "صحيح")],
  "احفظ هذا الدعاء قبل حضور الجنازة. وفي كيفية الصلاة نفسها راجع قسم أحكام الجنائز أو اسأل عالمًا."),
 ("wind", "s-weather", "الريح", "weather-windy", "عند هبوب الريح", [(61, 167)], "٦١",
  [("muslim", 899, "اللهم إني أسألك خيرها", "وشر ما أرسلت به", "صحيح")],
  "اجعل الريح الشديدة مناسبة للدعاء والرجوع إلى الله."),
 ("rain", "s-weather", "المطر", "weather-pouring", "عند نزول المطر وبعده", [(64, 172), (65, 173)], "٦٤ و٦٥",
  [("bukhari", 1032, "صيبا نافعا", "صيبا نافعا", "صحيح"), ("bukhari", 846, "أصبح من عبادي مؤمن بي وكافر", "ومؤمن بالكوكب", "صحيح")],
  "اجعل نزول المطر فرصة للدعاء ولشكر النعمة."),
 ("iftar", "s-weather", "عند الإفطار", "food-fork-drink", "عند إفطار الصائم", [(68, 176)], "٦٨",
  [("abudawud", 2357, "ذهب الظمأ", "إن شاء الله", "حسن")],
  "قل الذكر بعد أول جرعة أو تمرة، وأنت تشعر بالنعمة."),
 ("fasting-insult", "s-weather", "الصائم إذا شُتم", "moon-waning-crescent", "إذا سبّه أو قاتله أحد وهو صائم", [(75, 186)], "٧٥",
  [("bukhari", 1894, "إن امرؤ قاتله أو شاتمه", "إني صائم", "صحيح")],
  "قلها بهدوء ولا ترد الإساءة بمثلها."),
 ("sneeze", "s-people", "العطاس", "emoticon-happy-outline", "عند العطاس وعند سماع من يعطس", [(77, 188)], "٧٧",
  [("bukhari", 6224, "إذا عطس أحدكم فليقل الحمد لله", "يهديكم الله ويصلح بالكم", "صحيح")],
  "التزم بالترتيب: يحمد العاطس، ثم يرد عليه سامعه، ثم يجيب العاطس."),
 ("marriage-dua", "s-people", "الدعاء للمتزوج", "ring", "عند تهنئة المتزوج", [(79, 190)], "٧٩",
  [("abudawud", 2130, "بارك الله لك", "وجمع بينكما في خير", "صحيح")],
  "اجعل تهنئتك قصيرة وصادقة بهذا الدعاء."),
 ("spouses", "s-people", "الذكر بين الزوجين", "heart-outline", "قبل أن يأتي الرجل أهله", [(81, 192)], "٨١",
  [("bukhari", 141, "بسم الله اللهم جنبنا الشيطان", "وجنب الشيطان ما رزقتنا", "صحيح")],
  "اذكر الله قبل ذلك كل مرة."),
 ("majlis", "s-people", "كفارة المجلس", "account-group-outline", "عند القيام من مجلس كثر فيه الكلام", [(85, 196)], "٨٥",
  [("tirmidhi", 3433, "من جلس في مجلس", "ما كان في مجلسه ذلك", "صحيح")],
  "اجعلها عادتك عند القيام من أي مجلس."),
 ("salam", "s-people", "إفشاء السلام", "hand-wave-outline", "عند لقاء الناس", [(108, 224)], "١٠٨",
  [("muslim", 54, "لا تدخلون الجنة حتى تؤمنوا", "أفشوا السلام بينكم", "صحيح")],
  "ابدأ بالسلام مع من تعرف ومن لا تعرف."),
 ("rooster", "s-people", "صياح الديك ونهيق الحمار", "bird", "عند سماع صياح الديك أو نهيق الحمار", [(110, 228)], "١١٠",
  [("bukhari", 3303, "إذا سمعتم صياح الديكة", "فإنه رأى شيطانا", "صحيح")],
  "الحديث نفسه يوضح الذكر المناسب لكل صوت."),
 ("istikhara", "s-decision", "الاستخارة عند الحيرة", "compass-outline", "عند الحيرة في أمر مباح", [(26, 74)], "٢٦",
  [("bukhari", 1166, "إذا هم أحدكم بالأمر", "ويسمي حاجته", "صحيح")],
  "استخر ثم استشر أهل الخبرة، ثم خذ بالأسباب. وفي كيفية الصلاة التفصيلية اسأل عالمًا."),
 ("sick-dua", "s-ill", "الدعاء للمريض وفضل عيادته", "hospital-box-outline", "عند زيارة مريض لم يحضر أجله", [(49, 148), (50, 149)], "٤٩ و٥٠",
  [("abudawud", 3106, "من عاد مريضا", "من ذلك المرض", "صحيح"), ("ibnmajah", 1442, "من أتى أخاه المسلم عائدا", "حتى يصبح", "صحيح")],
  "كرر الدعاء عند المريض وأنت حاضر القلب، واجعل الزيارة قصيرة تخفف عنه."),
 ("dying", "s-ill", "دعاء المريض عند الاحتضار", "heart-pulse", "إذا اشتد المرض وقرب الأجل", [(51, 150), (51, 151), (51, 152)], "٥١",
  [("bukhari", 5674, "اللهم اغفر لي وارحمني", "بالرفيق الأعلى", "صحيح"), ("bukhari", 6510, "لا إله إلا الله إن للموت سكرات", "في الرفيق الأعلى", "صحيح"), ("ibnmajah", 3794, "إذا قال العبد لا إله إلا الله والله أكبر", "لا حول ولا قوة إلا بالله", "صحيح")],
  "احفظ هذه الأدعية ليذكّر بها أهل المريض بعضهم بعضًا بلطف."),
 ("talqin", "s-ill", "تلقين المحتضر", "account-heart-outline", "عند حضور الموت", [(52, 153)], "٥٢",
  [("abudawud", 3116, "من كان آخر كلامه", "دخل الجنة", "صحيح")],
  "ذكّره بالكلمة بلطف ومن غير إلحاح، حتى لا يشق عليه."),
 ("close-eyes", "s-funeral", "إغماض عيني الميت", "eye-off-outline", "عند إغماض عيني الميت", [(54, 155)], "٥٤",
  [("muslim", 920, "اللهم اغفر لأبي سلمة", "ونور له فيه", "صحيح")],
  "قل الدعاء باسم الميت، واحرص على الكلام الطيب في هذا الموضع."),
 ("janaza-more", "s-funeral", "أدعية أخرى للميت في الجنازة", "hands-pray", "في صلاة الجنازة", [(55, 157), (55, 158)], "٥٥",
  [("ibnmajah", 1498, "اللهم اغفر لحينا", "ولا تضلنا بعده", "صحيح"), ("ibnmajah", 1499, "اللهم إن فلان بن فلان في ذمتك", "إنك أنت الغفور الرحيم", "صحيح")],
  "يجوز أن تقول إحدى هذه الصيغ، واحفظ أكثر من صيغة."),
 ("condolence", "s-funeral", "التعزية", "hand-heart-outline", "عند تعزية أهل الميت", [(57, 162)], "٥٧",
  [("bukhari", 1284, "إن لله ما أخذ", "فلتصبر ولتحتسب", "صحيح"), ("muslim", 923, "إن لله ما أخذ", "فلتصبر ولتحتسب", "صحيح")],
  "اجعل كلامك قصيرًا ورقيقًا، وقدّم العمل على الكلام بمساعدتهم في حاجتهم."),
 ("burial", "s-funeral", "عند دفن الميت", "shovel", "عند إدخال الميت القبر وبعد دفنه", [(58, 163), (59, 164)], "٥٨ و٥٩",
  [("abudawud", 3213, "بسم الله وعلى سنة رسول الله", "على سنة رسول الله", "صحيح"), ("abudawud", 3221, "استغفروا لأخيكم", "فإنه الآن يسأل", "صحيح")],
  "اوقف قليلًا بعد الدفن وادع له بالتثبيت. وفي تفاصيل الدفن راجع قسم أحكام الجنائز."),
 ("graves", "s-funeral", "زيارة القبور", "grave-stone", "عند الوقوف على القبور", [(60, 165)], "٦٠",
  [("muslim", 975, "السلام عليكم أهل الديار", "لنا ولكم العافية", "صحيح"), ("ibnmajah", 1547, "السلام عليكم أهل الديار", "لنا ولكم العافية", "صحيح")],
  "اجعل الزيارة للدعاء وتذكر الآخرة، ولا تقل عندها ما يخالف الشرع."),
]
SECTIONS = [
 ("s-home", "الطهارة واللباس", "ذكر الخلاء ولبس الثوب الجديد."),
 ("s-sleep", "النوم والرؤى", "الفزع في النوم، والرؤيا والحلم."),
 ("s-hardship", "الهموم والذنوب والغضب", "الهم والكرب والدين والذنب والغضب والوسوسة."),
 ("s-sick", "المرض والمصيبة والموت", "زيارة المريض، والوجع، والمصيبة، وصلاة الجنازة."),
 ("s-ill", "المريض والمحتضر", "الدعاء للمريض، وعند الاحتضار، وتلقين الشهادة."),
 ("s-funeral", "الجنائز والقبور", "إغماض الميت، والدعاء له، والتعزية، والدفن، وزيارة القبور."),
 ("s-weather", "الطقس والصيام", "الريح والمطر والإفطار وما يقال للصائم إذا شُتم."),
 ("s-people", "مع الناس", "العطاس، والتهنئة، والمجلس، والسلام."),
 ("s-decision", "القرارات", "الاستخارة عند الحيرة."),
]
hisn_arch, hadith_arch, topics = {}, {}, []
def jd(x): return json.dumps(x, ensure_ascii=False)
for (tid, sec, title, icon, when, hs, babs, ev, guide) in T:
    parts = []
    for ch, it in hs:
        raw = hisn_item(ch, it); hisn_arch[f"{ch}:{it}"] = raw; parts.append((LABELS.get(f'{ch}:{it}', '') + clean(raw)))
    lesson_text = "\n".join(parts)
    items = []
    for book, n, a, b, grade in ev:
        h = find(book, n, a, b)
        ref = f"{BOOKNAME[book]}، حديث {ar(n)}"
        ex = span(h["text"], a, b)
        by = BOOKNAME[book] if book in ("bukhari", "muslim") else "الألباني"
        if by == "الألباني":
            want = {"صحيح": "sahih", "حسن": "hasan"}[grade]
            assert any(g["name"] == "Al-Albani" and g["grade"].lower() == want for g in h["grades"]), (tid, n, h["grades"])
        items.append((ex, ref, grade, by))
        if ref in hadith_arch:
            if h["text"] not in hadith_arch[ref]["fullText"]: hadith_arch[ref]["fullText"] += "\n" + h["text"]
        else:
            hadith_arch[ref] = {"book": book, "hadithnumber": n, "grades": h["grades"], "fullText": h["text"]}
    babs = " و".join(ar(it) for _, it in hs)
    med = tid in ("visit-sick", "pain", "sick-dua", "dying")
    pl = [f"الموقف: {when}.", f"الذكر الوارد في حصن المسلم:\n{lesson_text}",
          f"المصدر: حصن المسلم، رقم {babs}. والدليل من السنة في الأحاديث المذكورة تحت الدرس."]
    g = "إرشاد عام: " + guide + (f" هذا الذكر للتبرك والدعاء، وهو {MED}، وفي الأمراض راجع الطبيب." if med else "") + " وفي أي حالة خاصة اسأل عالمًا أو دار الإفتاء المصرية."
    pl.append(g)
    plain = "\n\n".join(pl)
    topics.append((tid, sec, title, icon, plain, lesson_text, "حصن المسلم، رقم " + babs, items))

json.dump({"note": "نصوص حصن المسلم المستخدمة في قسم أذكار ودعاء المواقف كما وردت في hisnmuslim.com (المفتاح: رقم الباب:رقم البند). لا تُعرض داخل التطبيق.", "items": hisn_arch}, open("data/source/situations-hisn.json", "w"), ensure_ascii=False, indent=1)
json.dump({"note": "الأحاديث المستخدمة في أذكار ودعاء المواقف: نسخة كاملة من fawazahmed0/hadith-api (Unlicense). أرقام صحيح مسلم هي رقم عبد الباقي. لا تُعرض داخل التطبيق.", "items": hadith_arch}, open("data/source/situations-hadith.json", "w"), ensure_ascii=False, indent=1)

o = ["// موضوعات قسم أذكار ودعاء المواقف. نص الذكر من حصن المسلم المؤرشف، والأدلة أحاديث من الكتب الستة المؤرشفة. ملف مولَّد: scripts/build_situations.py",
     'import type { FamilySection } from "./family-data";',
     'import type { FamilyTopic } from "./family-parents-data";', "",
     "export const SITUATIONS_TOPICS: FamilyTopic[] = ["]
for (tid, sec, title, icon, plain, lesson, ref, items) in topics:
    o.append("  {")
    o.append(f"    id: {jd(tid)},"); o.append(f"    title: {jd(title)},"); o.append(f"    icon: {jd(icon)},")
    o.append(f"    plainLesson: {{ text: {jd(plain)} }},")
    o.append(f"    lesson: {{ text: {jd(lesson)}, reference: {jd(ref)} }},")
    o.append("    items: [")
    for ex, r, gr, by in items:
        o.append(f'      {{ type: "hadith", text: {jd(ex)}, reference: {jd(r)}, grade: {jd(gr)}, gradeBy: {jd(by)} }},')
    o.append("    ],"); o.append("  },")
o.append("];"); o.append("")
o.append("const byId = (ids: string[]) => ids.map((id) => SITUATIONS_TOPICS.find((topic) => topic.id === id)!);"); o.append("")
o.append("export const SITUATIONS_SECTIONS: FamilySection[] = [")
for sid, st, sd in SECTIONS:
    ids = [t[0] for t in topics if t[1] == sid]
    o.append(f"  {{ id: {jd(sid)}, title: {jd(st)}, description: {jd(sd)}, topics: byId({jd(ids)}) }},")
o.append("];")
open("lib/content/situations-data.ts", "w").write("\n".join(o) + "\n")
print(len(topics), "topics")
