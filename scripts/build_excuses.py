# -*- coding: utf-8 -*-
"""توسيع قسم «أحكام الأعذار»: إزالة نسبة المؤسسة من نص الدرس، وإضافة موضوعات جديدة من فتاوى دار الإفتاء.
تشغيل: python3 scripts/build_excuses.py FATWA_DIR EDITIONS_DIR [--print]
FATWA_DIR فيه <رقم>.txt (صفحات فتاوى dar-alifta.org كما وردت)، وEDITIONS_DIR فيه ara-bukhari.json وara-muslim.json.
"""
import json, re, sys

FD, ED = sys.argv[1], sys.argv[2]
PRINT = "--print" in sys.argv
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))

def strip_t(s):
    return re.sub("[\u064b-\u0652\u0670\u0640\u200f\u200e]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[\u064b-\u0652\u0670\u0640\u200f\u200e]", ch):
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
    while j < len(text) and re.match("[\u064b-\u0652\u0670\u0640\u200f\u200e]", text[j]):
        j += 1
    return text[idx[s]: j]

# ---- الفتاوى
FATWAS = {}
for fid in [21956, 20048, 16128]:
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
    return "«%s» بتاريخ %s م" % (f["title"], f["date"])

# ---- الأحاديث
def load(b):
    return {h["hadithnumber"]: h for h in json.load(open("%s/ara-%s.json" % (ED, b), encoding="utf-8"))["hadiths"]}
BK = {"bukhari": load("bukhari"), "muslim": load("muslim")}
BN = {"bukhari": "صحيح البخاري", "muslim": "صحيح مسلم"}

def clean_hadith(s):
    s = s.replace("\u200f", "")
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

# ---- إزالة نسبة المؤسسة من نص الدروس القائمة
FIXES = [
    ("دار الإفتاء المصرية بتقول إنه ", ""),
    ("دار الإفتاء المصرية بتقول إن ", ""),
    ("دار الإفتاء المصرية بتقول ", ""),
    ("دار الإفتاء المصرية بتعرف الاستحاضة بأنها ", "الاستحاضة هي "),
    ("وبتكمل الدار إن ", "و"),
    ("وبتقول الدار إنه ", "و"),
    ("وذكرت الدار إن ", "و"),
    ("اسألي عالمًا أو دار الإفتاء المصرية", "اسألي عالمًا"),
    ("اسأل عالمًا أو دار الإفتاء المصرية", "اسأل عالمًا"),
    ("والدم لو نقص عن ثلاثة أيام", "ولو نقص الدم عن ثلاثة أيام"),
]

LESSONS_PATH = "data/source/excuses-lessons.json"
TAFSIR_PATH = "data/source/excuses-tafsir.json"
HADITH_PATH = "data/source/excuses-hadith.json"
TS_PATH = "lib/content/excuses-data.ts"

lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith_arch = json.load(open(HADITH_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

for old, new in FIXES:
    for tid, t in lessons["topics"].items():
        for p in t["paragraphs"]:
            p["text"] = p["text"].replace(old, new)
    ts = ts.replace(old, new)

# ---- الموضوعات الجديدة
T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("hayd-return", "الدم العائد بعد انقطاع الحيض", "calendar-clock",
 [E(21956, "الدم النازل في اليوم التاسع والعاشر", "دون حرجٍ عليها"),
  E(21956, "حاصل مذهب الحنفية", "وما زاد عنه فهو استحاضة"),
  E(21956, "وإن لم تكن للمرأة عادة معروفة", "وما زاد عليها فهو استحاضة"),
  E(21956, "يجدر التنبيه", "وإلا فهو حيض"),
  E(21956, "متى اعتُبِر الدم العائد", "وجب عليها قضاؤها")],
 [A(2, 222, "سورة البقرة، الآية ٢٢٢"), H("bukhari", 331, "إِذَا أَقْبَلَتِ الْحَيْضَةُ", "وَصَلِّي")],
 [("الدم النازل في اليوم التاسع والعاشر بعد انقطاع ثلاثة أيام من آخر يوم من أيام عادة المرأة يُعَدُّ حيضًا ما لم يجاوز العشرة الأيام بلياليها التي هي أكثر مدة الحيض، فيحظر عليها الصلاة والصوم والوطء وغير ذلك مما يحظر على الحائض، ما لم يخبرها الطبيب أن عودته بسبب أمر طبي آخر لا علاقة له بالحيض، فحينئذ يكون استحاضة.", "lesson"),
  ("وحاصل مذهب الحنفية أن المرأة إن كان لها عادة معروفة فحيضها عادتها ما لم ينقص الدم عن أقل الحيض ولم يتجاوز أكثره، فإن نزل الدم مدته المعتادة ثم انقطع ثم عاد مرة أخرى ولم يتجاوز أكثر الحيض فالعائد حيض، وغاية ما في الأمر أنه انتقال للعادة، وإن زاد الدم العائد عن أكثر الحيض رُدَّت المرأة إلى أيام عادتها، فيكون حيضها ما اعتادته وما زاد عنه فهو استحاضة.", "lesson"),
  ("وإن لم تكن للمرأة عادة معروفة فترد إلى أكثر الحيض وهو العشرة الأيام، فتكون حيضتها قدر العشرة الأيام وما زاد عليها فهو استحاضة.", "lesson"),
  ("ويجدر التنبيه إلى أهمية أن تراجع المرأة الطبيب المختص لمعرفة سبب نزول الدم مرة أخرى بعد انقطاعه، لاحتمال عودته بسبب طبي لا علاقة له بالحيض، فإن أخبرها أنه عائد بسبب طبي فليس حيضًا وإلا فهو حيض.", "lesson"),
  ("ومتى اعتبر الدم العائد بعد الانقطاع حيضًا ترتب عليه ما يترتب على الحيض من أحكام، فلا تصلي المرأة ولا تصوم ولا يحل وطؤها، وإن اعتبر استحاضة فلا تكلف المرأة بترك الصلوات والصيام والوطء، وإن كانت قد تركت الصلاة في أيام الاستحاضة وجب عليها قضاؤها.", "lesson"),
  ("والنبي صلى الله عليه وسلم قال لفاطمة بنت أبي حبيش إذا أقبلت الحيضة فدعي الصلاة، وإذا أدبرت فاغسلي عنك الدم وصلي؛ فالعبرة بإقبال الحيضة وإدبارها لا بمجرد نزول الدم.", "evidence"),
  ("وقال تعالى ويسألونك عن المحيض قل هو أذى فاعتزلوا النساء في المحيض ولا تقربوهن حتى يطهرن.", "evidence"),
  ("إرشاد عام: سجلي أيام الحيض وأيام الطهر بينها، ولو تكرر نزول الدم بعد الطهر أو صاحبه ألم فراجعي طبيبة، واسألي عالمًا عن حالتك بالتحديد.", "guidance")])

topic("hayd-pill", "أخذ دواء لمنع الحيض أو تأخيره", "pill",
 [E(20048, "تناول المرأة دواءً", "على حدٍّ سواء"),
  E(20048, "قد تضافَرَت نصوص الفقهاء", "فيَحرُم عليها حينئذٍ تناوله"),
  E(20048, "كما نص الفقهاء على أن الطهر الحاصل", "فتصوم فيه المرأةُ وتطوف وتصلي")],
 [A(2, 185, "سورة البقرة، الآية ١٨٥"), H("muslim", 763, "كَانَ يُصِيبُنَا ذَلِكَ", "قَضَاءَ الصَّلَاةِ")],
 [("تناول المرأة دواءً يقطع دم الحيض عنها في وقت معين أو يؤخره أمر مشروع ما لم يكن به ضرر عليها، فإن فعلت وتناولت الدواء في رمضان لتتمكن من صومه كاملًا وانقطع الدم عنها فإنه يحكم لها بالطهارة، ويترتب على ذلك صحة صومها شرعًا ولا حرج عليها، ومع ذلك فإن ترك الأمر على الفطرة التي فطر الله النساء عليها أولى في حقها وأفضل، وتثاب المرأة على امتثال أمر الله في الفعل والترك على حد سواء.", "lesson"),
  ("وقد تضافرت نصوص الفقهاء على مشروعية تناول المرأة دواءً بقصد تأخير الحيض، بشرط ألا تتضرر به في العاجل ولا في الآجل، وطريق ذلك بالرجوع إلى الطبيب المختص، فإن ترتب على تناولها لهذا الدواء ضرر على صحتها حرم عليها حينئذ تناوله، إذ من المقرر شرعًا أنه لا ضرر ولا ضرار.", "lesson"),
  ("كما نص الفقهاء على أن الطهر الحاصل بسبب تناول هذا الدواء طهر تترتب عليه أحكامه، فتصوم فيه المرأة وتطوف وتصلي.", "lesson"),
  ("وقال تعالى في الصيام يريد الله بكم اليسر ولا يريد بكم العسر.", "evidence"),
  ("وقالت عائشة رضي الله عنها كان يصيبنا ذلك فنؤمر بقضاء الصوم ولا نؤمر بقضاء الصلاة.", "evidence"),
  ("إرشاد عام: استشيري طبيبة قبل أي دواء لتنظيم الحيض أو تأخيره، فسلامة الجسم مقدمة، ولو احتجت تفصيلًا لحالتك في الصيام أو الصلاة اسألي عالمًا.", "guidance")])

topic("hayd-janaba", "الاغتسال من الجنابة إذا نزل الحيض", "shower",
 [E(16128, "لا يجب على المرأة الغسل إذا نزل عليها الحيض", "أو من أحدهما"),
  E(16128, "وإذا كانت المرأة جنبًا ونزل عليها الحيض", "المفتى به"),
  E(16128, "إذا كان على الحائض جنابة", "حتى ينقطع حيضها"),
  E(16128, "كما قرر الفقهاء أن الغسل لا يتعدد", "استباحة ما كان ممنوعًا"),
  E(16128, "إن اغتسلت ونوت بغسلها التطهر من الحيض", "في المذهب")],
 [A(5, 6, "سورة المائدة، الآية ٦")],
 [("لا يجب على المرأة الغسل إذا نزل عليها الحيض وهي على جنابة إلا بعد انتهاء الحيض بانقطاعه أو بمرور أكثر مدته المقررة شرعًا، والمقدرة بخمسة عشر يومًا، وهي أقصى مدة الحيض على المفتى به، ويكفيها حينئذ غسل واحد تنوي به التطهر من الحيض والجنابة معًا أو من أحدهما.", "lesson"),
  ("وإذا كانت المرأة جنبًا ونزل عليها الحيض فلا يجب عليها الغسل من الجنابة إلا بعد انتهاء الحيض بانقطاعه أو بمرور أكثر مدته شرعًا، وهي خمسة عشر يومًا، وهي أقصى مدة الحيض على المفتى به، والغسل إنما طُلب لأداء العبادات التي يمنعها الحيض.", "lesson"),
  ("وإذا كان على الحائض جنابة فليس عليها أن تغتسل حتى ينقطع حيضها، فإن اغتسلت للجنابة في زمن حيضها صح غسلها وزال حكم الجنابة، والحيض لا يزول حتى ينقطع الدم.", "lesson"),
  ("والغسل لا يتعدد بتعدد موجبه، فلو اجتمعت على المرأة أسباب توجب الغسل كالحيض مع الجنابة أو الجماع مرات أو التقاء الختانين مع الإنزال أجزأها أن تغتسل غسلًا واحدًا تنوي به رفع الأحداث جميعها أو استباحة ما كان ممنوعًا.", "lesson"),
  ("وإن اغتسلت ونوت بغسلها التطهر من الحيض ولم تنو رفع الجنابة أو العكس أجزأها عنهما، ناسية كانت أو ذاكرة لما لم تنوه، وهو ما عليه جمهور الفقهاء من المالكية والشافعية والحنابلة في المذهب.", "lesson"),
  ("وقال تعالى آمرًا بالطهارة من الجنابة وإن كنتم جنبًا فاطهروا.", "evidence"),
  ("إرشاد عام: لو اجتمع عليك حيض وجنابة فاغتسلي غسلًا واحدًا بنية الطهارة من الحدثين، ولو احتجت تفصيلًا لحالتك اسألي عالمًا.", "guidance")])

# ---- الكتابة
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
    ref = "دار الإفتاء المصرية، فتوى " + "، وفتوى ".join(fref(f) for f in fids)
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
