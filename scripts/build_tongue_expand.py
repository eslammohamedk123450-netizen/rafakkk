# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم «حفظ اللسان»: حرمة التنمر والسخرية، والفضفضة وحدودها.
تشغيل: python3 scripts/build_tongue_expand.py FATWA_DIR EDITIONS_DIR [--print]
"""
import json, re, sys

FD, ED = sys.argv[1], sys.argv[2]
PRINT = "--print" in sys.argv
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))

def strip_t(s):
    return re.sub("[ً-ْٰـ‏‎]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎]", ch):
            continue
        c = ch
        if c in "أإآٱ":
            c = "ا"
        elif c == "ى":
            c = "ي"
        elif c == "ة":
            c = "ه"
        out.append(c)
        idx.append(i)
    return "".join(out), idx
def cut(text, start, end):
    n, idx = norm_with_map(text)
    s = n.find(nrm(start))
    assert s >= 0, ("start not found", start)
    e = n.find(nrm(end), s)
    assert e >= 0, ("end not found", end)
    e += len(nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[ً-ْٰـ‏‎]", text[j]):
        j += 1
    return text[idx[s]: j]

FATWAS = {}
NUM = {17736: "٧٠٦٧", 18470: "٧٥٦٥"}
for fid in NUM:
    raw = open("%s/%s.txt" % (FD, fid), encoding="utf-8").read()
    body = raw.split("### اتصل بنا")[0]
    lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
    i = next(k for k, l in enumerate(lines) if l.startswith("## "))
    text = "\n".join(lines[i:]).strip()
    title = lines[i][3:].strip()
    m = re.search(r"تاريخ الفتوى:\s*(\d+)\s+(\S+)\s+(\d{4})", text)
    date = "%s %s %s" % (ar(int(m.group(1))), m.group(2), ar(m.group(3)))
    FATWAS[fid] = {"title": title, "date": date, "text": text}

def fref(fid):
    f = FATWAS[fid]
    return "دار الإفتاء المصرية، فتوى رقم %s بعنوان «%s» بتاريخ %s" % (NUM[fid], f["title"], f["date"])

def load(b):
    return {h["hadithnumber"]: h for h in json.load(open("%s/ara-%s.json" % (ED, b), encoding="utf-8"))["hadiths"]}
BK = {"bukhari": load("bukhari"), "muslim": load("muslim")}
BN = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم"}

def clean_hadith(s):
    s = s.replace("‏", "")
    s = re.sub(r'["]', "", s)
    s = re.sub(r"\s+\.\s*", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def H(book, seq, start, end):
    h = BK[book][seq]
    std = int(float(h["arabicnumber"])) if book == "muslim" else h["hadithnumber"]
    return {"book": book, "seq": seq, "std": std, "ref": "%s، حديث %s" % (BN[book], ar(std)),
            "text": clean_hadith(cut(h["text"], start, end)), "full": h["text"]}

def A(s, n, ref): return {"ayah": (s, n, ref)}
def E(fid, start, end): return (fid, cut(FATWAS[fid]["text"], start, end))

LESSONS_PATH = "data/source/tongue-lessons.json"
TAFSIR_PATH = "data/source/tongue-tafsir.json"
HADITH_PATH = "data/source/tongue-hadith.json"
TS_PATH = "lib/content/tongue-data.ts"

lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith_arch = json.load(open(HADITH_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("tanammur", "حرمة التنمر والسخرية", "account-cancel-outline",
 [E(17736, "التنمر والسخرية والاستهزاء بجميع صورها", "كونه جريمة"),
  E(17736, "المعنى الجامع لكل صور التنمر", "وقلة مروءته"),
  E(17736, "التَّنَمُّر يشتمل على جملة مِن الإيذاءات", "الممنوع شرعًا"),
  E(17736, "كما أَنَّ التَّنَمُّر يشتمل", "أفعال مذمومة")],
 [A(33, 58, "سورة الأحزاب، الآية ٥٨"), H("bukhari", 1739, "فَإِنَّ دِمَاءَكُمْ", "فِي شَهْرِكُمْ هَذَا")],
 [("التنمر والسخرية والاستهزاء بجميع صورها أمر مذموم شرعًا ومجرم قانونًا، لما يشتمل عليه من الإيذاء والضرر الممنوعين من جهة الشرع، إضافة لخطورته على الأمن المجتمعي من حيث كونه جريمة.", "lesson"),
  ("والمعنى الجامع لكل صور التنمر أنه سلوك عدواني يهدف للإضرار بشخص آخر عمدًا، سواء كان العدوان جسديًا أو نفسيًا، وهو بهذا الوصف عمل محرم شرعًا، ويدل على خسة صاحبه وقلة مروءته، لأن الشريعة حرمت الإيذاء بكل صوره وأشكاله.", "lesson"),
  ("والتنمر يشتمل على جملة من الإيذاءات النفسية أو الجسدية الحاصلة من المتنمر، والتي يحصل بسببها ضرر على المتنمر عليه، والإيذاء والاعتداء الحاصل من المتنمر تجاه الآخر هو من الإضرار بالغير الممنوع شرعًا، ويشتمل كذلك على السخرية واللمز والاحتقار، وهي أفعال مذمومة.", "lesson"),
  ("والنبي صلى الله عليه وسلم خطب الناس يوم النحر فقال إن دماءكم وأموالكم وأعراضكم عليكم حرام كحرمة يومكم هذا في بلدكم هذا في شهركم هذا.", "evidence"),
  ("وقال تعالى والذين يؤذون المؤمنين والمؤمنات بغير ما اكتسبوا فقد احتملوا بهتانا وإثما مبينا.", "evidence"),
  ("إرشاد عام: خلي بالك إن التعليق اللي بيضحكك ممكن يجرح غيرك، ولو اتعرضت لتنمر متسكتش وكلم حد تثق فيه، وعلّم ولادك إن السخرية من شكل حد أو اسمه مش هزار، ولو الأذى استمر اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

topic("fadfada", "الفضفضة وحدودها", "chat-processing-outline",
 [E(18470, "حديث الإنسان مع غيره بما يضيق به صدره ويصعب عليه تحمله وهو ما يسمى بالتنفيس", "ممنوعًا حينئذٍ"),
  E(18470, "فقول الإنسان فلان ظلمني", "لا فائدة منه"),
  E(18470, "والإنسان وإن كان بكلامه هذا", "مسؤول عنه يوم القيامة"),
  E(18470, "وبناء على ذلك: فإن حديث الإنسان مع غيره", "وطلب النصيحة")],
 [A(23, 3, "سورة المؤمنون، الآية ٣"), H("bukhari", 6018, "وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ", "لِيَصْمُتْ")],
 [("حديث الإنسان مع غيره بما يضيق به صدره ويصعب عليه تحمله، وهو ما يسمى بالتنفيس عن النفس أو الفضفضة، لا يدخل في معنى الغيبة المحرمة شرعًا إذا كان من قبيل الاستشارة لإيجاد الحلول من أهلها، وإلا فلا ينبغي ويكون ممنوعًا حينئذ.", "lesson"),
  ("فقول الإنسان فلان ظلمني أو آذاني أو غير ذلك قائم مقام قوله ماذا أفعل أو كيف أتصرف، وكل هذا جائز شرعًا، لكن بشرط أن يقتصر على ما يحقق المطلوب ولا يتعدى، فيقع في دائرة اللغو الذي لا فائدة منه.", "lesson"),
  ("والإنسان وإن كان بكلامه هذا ينفس عن نفسه ما فيها من الغضب غير أنه لن ينتفع بشيء من كلامه هذا، فإنه مع كون هذا الكلام لغوًا فإنه أيضًا مضيعة لوقته الذي لا ريب أنه مسؤول عنه يوم القيامة.", "lesson"),
  ("وقال تعالى في صفة المؤمنين والذين هم عن اللغو معرضون.", "evidence"),
  ("والنبي صلى الله عليه وسلم قال من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.", "evidence"),
  ("إرشاد عام: الفضفضة مع حد تثق فيه عشان تلاقي حل مش غلط، بس حدد هدفك من الكلام: لو استشارة اطلب الرأي بوضوح، ولو مجرد تفريغ فالصمت أحيانًا أريح، ولو لقيت الكلام بيتعدى الحد اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

for t in T:
    lessons["topics"][t["id"]] = {"excerpts": [x for _, x in t["ex"]],
                                  "paragraphs": [{"text": p, "basis": b} for p, b in t["paras"]]}
    for fid, _ in t["ex"]:
        tafsir["tafsir"]["dar-%d" % fid] = FATWAS[fid]["text"]
    for e in t["ev"]:
        if "book" in e:
            hadith_arch["items"][e["ref"]] = {"book": e["book"], "hadithnumber": e["seq"],
                                              "standardNumber": e["std"], "grades": [], "fullText": e["full"]}

def dump(path, obj):
    open(path, "w", encoding="utf-8").write(json.dumps(obj, ensure_ascii=False, indent=2) + "\n")

def js(s): return json.dumps(s, ensure_ascii=False)

snippet = []
for t in T:
    plain = "\n\n".join(p for p, _ in t["paras"])
    lesson = "  ".join(x for _, x in t["ex"])
    fids = []
    for fid, _ in t["ex"]:
        if fid not in fids:
            fids.append(fid)
    ref = "، و".join(fref(f).replace("دار الإفتاء المصرية، ", "") if i else fref(f) for i, f in enumerate(fids))
    snippet += ["  {", "    id: %s," % js(t["id"]), "    title: %s," % js(t["title"]), "    icon: %s," % js(t["icon"]),
                "    plainLesson: { text: %s }," % js(plain),
                "    lesson: { text: %s, reference: %s }," % (js(lesson), js(ref)), "    items: ["]
    for e in t["ev"]:
        if "ayah" in e:
            snippet.append("      ayah(%d, %d, %s)," % (e["ayah"][0], e["ayah"][1], js(e["ayah"][2])))
        else:
            snippet.append("      hadith(%s, %s, \"صحيح\", %s)," % (js(e["text"]), js(e["ref"]), js(BN[e["book"]])))
    snippet += ["    ],", "  },"]

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0, "closing marker not found"
ts = ts[:idx] + "\n".join(snippet) + "\n" + ts[idx:]

if PRINT:
    for t in T:
        print("=" * 30, t["id"])
        for fid, x in t["ex"]:
            print("[excerpt]", x)
            print()
        for e in t["ev"]:
            print("[ev]", e.get("ref", e.get("ayah")))
    sys.exit(0)

dump(LESSONS_PATH, lessons)
dump(TAFSIR_PATH, tafsir)
dump(HADITH_PATH, hadith_arch)
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok", len(T))
