# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم الطهارة: المسح على الخفين خشية البرد، وإزالة النجاسة عن الثوب والبدن.
تشغيل: python3 scripts/build_tahara.py FATWA_DIR EDITIONS_DIR [--print]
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
NUM = {22291: "٨٦٩٩", 20187: "٨٢٤٩"}
for fid in [22291, 20187]:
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

LESSONS_PATH = "data/source/tahara-lessons.json"
TAFSIR_PATH = "data/source/tahara-tafsir.json"
HADITH_PATH = "data/source/tahara-hadith.json"
TS_PATH = "lib/content/tahara-data.ts"

lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith_arch = json.load(open(HADITH_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("khuff-winter", "المسح على الخفين وقت البرد", "footsteps-outline",
 [E(22291, "يجوز للمسلم أن يترخَّص بالمسح على الخفين خشية البرد في الشتاء", "إن كان مسافرًا"),
  E(22291, "قد اتفق الفقهاء على جواز المسح على الخفين", "للرجال والنساء"),
  E(22291, "فذهب جمهور الفقهاء من الحنفية والشافعية والحنابلة", "وَلِلْمُقِيمِ يَوْمٌ وَلَيْلَةٌ"),
  E(22291, "وذهب المالكيةِ إلى أنَّ المسح على الخفين غير مُقَدَّر بِمُدَّة", "كُلَّ جُمُعَةٍ"),
  E(22291, "المختار للفتوى هو ما ذهب إليه جمهور الفقهاء", "فوق ثلاث ليال")],
 [A(2, 185, "سورة البقرة، الآية ١٨٥"), H("bukhari", 206, "كُنْتُ مَعَ النَّبِيِّ", "فَمَسَحَ عَلَيْهِمَا")],
 [("المسح على الخفين رخصة وتيسير، فيجوز للمسلم أن يترخص بالمسح على الخفين خشية البرد في الشتاء بشروط: أن يُلبَسا بعد كمال الطهارة التامة من الحدثين الأكبر والأصغر، وأن يكونا طاهرين في نفسهما، وأن يكونا ساترين لمحل غسل الفرض من الرجلين أي يغطيان الكعبين، وأن يمنعا نفوذ الماء إلى القدم، وأن يكونا ثخينين يمكن متابعة المشي عليهما.", "lesson"),
  ("ويكون المسح بأن تبلل يدك بالماء ثم تمررها على الخف الملبوس مفرجًا أصابعك خطوطًا مرة واحدة بداية من أطراف أصابع رجلك إلى ساقك، وذلك مدة يوم وليلة إن كنت مقيمًا، وثلاثة أيام ولياليها إن كنت مسافرًا.", "lesson"),
  ("وقد اتفق الفقهاء على جواز المسح على الخفين في الحضر والسفر للرجال والنساء، واختلفوا في مدته: فذهب جمهور الفقهاء من الحنفية والشافعية والحنابلة إلى أنه مقدر بمدة، في حق المقيم يوم وليلة وفي حق المسافر ثلاثة أيام ولياليها، وذهب المالكية إلى أن المسح على الخفين غير مقدر بمدة فله أن يمسح كما شاء مع ندب نزعه كل جمعة، والمختار للفتوى هو ما ذهب إليه جمهور الفقهاء.", "lesson"),
  ("والأصل في الرخصة حديث المغيرة بن شعبة رضي الله عنه إنه كان مع النبي صلى الله عليه وسلم في سفر فأهوى لينزع خفيه فقال دعهما فإني أدخلتهما طاهرتين فمسح عليهما.", "evidence"),
  ("إرشاد عام: لو الجو برد شديد أو مكان الوضوء مش مريح، المسح على الخفين بيريحك من غير ما يقلل من صلاة وضوءك، وخلي بالك إن المدة بتبدأ من أول حدث بعد اللبس مش من وقت اللبس، ولو عندك حالة خاصة زي جبيرة مع الخف اسأل عالمًا.", "guidance")])

topic("najasa-ghasl", "النجاسة على الثوب أو البدن", "shirt-outline",
 [E(20187, "مَن أصاب ثوبه أو بدنه نجاسة غير معفوٍّ عنها", "الذي أصابته النجاسة"),
  E(20187, "اتَّفق جمهور الفقهاء من الحنفية والمالكية والشافعية والحنابلة", "شروط صحة الصلاة"),
  E(20187, "فإن كانت النجاسةُ خفيَّةً لا يُعْلَمُ مَوْضِعُها", "وإنما احتياطًا"),
  E(20187, "بينما يرى فقهاء الحنفية", "وهو المختار عندهم")],
 [A(74, 4, "سورة المدثر، الآية ٤"), H("bukhari", 227, "جَاءَتِ امْرَأَةٌ النَّبِيَّ", "وَتُصَلِّي فِيهِ")],
 [("من أصاب ثوبه أو بدنه نجاسة غير معفو عنها وعلم موضعها يكفيه غسل موضعها، فإن لم يعلم موضعها وجب غسل جميع الثوب أو البدن الذي أصابته النجاسة.", "lesson"),
  ("وقد اتفق جمهور الفقهاء من الحنفية والمالكية والشافعية والحنابلة على أن طهارة الثوب والبدن والمكان شرط من شروط صحة الصلاة، فإذا أصابت النجاسة ثوب المصلي أو بدنه وكانت ظاهرة وجب عليه إزالتها حال القدرة وإلا لا تصح صلاته.", "lesson"),
  ("وإن كانت النجاسة خفية لا يعلم موضعها فيرى جمهور الفقهاء من المالكية والشافعية والحنابلة أنه يجب غسل جميع البدن الذي أصابته النجاسة وغسل جميع الثوب الذي أصابته النجاسة، بينما يرى فقهاء الحنفية أنه لا يلزمه غسل الجميع وإنما يكفيه غسل طرف الثوب أو البدن وهو المختار عندهم.", "lesson"),
  ("والنبي صلى الله عليه وسلم لما سألته امرأة عن إحداها تحيض في الثوب كيف تصنع قال لها تحته ثم تقرصه بالماء وتنضحه وتصلي فيه.", "evidence"),
  ("إرشاد عام: لو شكيت إن نجاسة مسّت هدومك، اغسل الجزء اللي متأكد منه، ولو مش عارف المكان خالص فالأحوط غسل الثوب كله، وبعد الغسل متقفش صلاتك بسبب الوسوسة، ولو الأمر بيتكرر كتير اسأل عالمًا.", "guidance")])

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
