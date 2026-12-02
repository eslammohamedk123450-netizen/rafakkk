# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم «دليل الزكاة»: تأخير إخراج الزكاة، وعيار النصاب.
تشغيل: python3 scripts/expand_zakat.py FATWA_DIR [--print]
"""
import json, re, sys

FD = sys.argv[1]
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))
def arabic_digits(s):
    s = re.sub(r"(\d)\.(\d)", "\\1٫\\2", s)
    s = s.replace("%", "٪")
    return re.sub(r"\d", lambda m: AR[int(m.group(0))], s)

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

def load_fatwa(fid):
    raw = open("%s/%s.txt" % (FD, fid), encoding="utf-8").read()
    body = raw.split("### اتصل بنا")[0]
    lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
    i = next(k for k, l in enumerate(lines) if l.startswith("## "))
    text = "\n".join(lines[i:]).strip()
    title = lines[i][3:].strip()
    m = re.search(r"تاريخ الفتوى:\s*(\d+)\s+(\S+)\s+(\d{4})", text)
    date = "%s %s %s" % (ar(int(m.group(1))), m.group(2), ar(m.group(3)))
    return {"title": title, "date": date, "text": text}

LESSONS_PATH = "data/source/zakat-lessons.json"
TS_PATH = "lib/content/zakat-data.ts"
lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

NUM = {15568: "٥٠٥٥", 21692: "٨٤٢٦", 17117: "٦٢٣١"}
FATWAS = {}
for fid in (15568, 21692):
    FATWAS[fid] = load_fatwa(fid)
    lessons["fatwas"]["dar-%d" % fid] = "\n" + FATWAS[fid]["text"] + "\n"
# فتوى 17117 مؤرشفة بالفعل في الملف
TEXT_17117 = lessons["fatwas"]["dar-17117"]

def fref(fid):
    f = FATWAS.get(fid)
    if f:
        return "دار الإفتاء المصرية، فتوى رقم %s بعنوان «%s» بتاريخ %s" % (NUM[fid], f["title"], f["date"])
    return "دار الإفتاء المصرية، فتوى رقم %s بعنوان «النصاب الشرعي الذي تجب فيه زكاة المال» بتاريخ ٦ فبراير ١٩٨٤" % NUM[fid]

def E(fid, start, end):
    text = FATWAS[fid]["text"] if fid in FATWAS else TEXT_17117
    return (fid, cut(text, start, end))
def A(s, n, ref): return {"ayah": (s, n, ref)}

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("takhir-zakat", "حكم تأخير إخراج الزكاة وتقسيطها", "clock-alert-outline",
 [E(15568, "الأصل في الزكاة أنها تجب على الفور متى تحققت شروط وجوبها", "عن أداء حق الله في المال"),
  E(15568, "لا يجوز شرعًا تقسيطُ مال الزكاة بعد وجوبها وحلول وقتها", "فَوْرَ ما يتيسر عليه ذلك"),
  E(15568, "فلا يجوز للمزكي إبقاء الزكاة عنده وإخراجها على أقساط", "ولا يُتجاوَز بها محلُّها")],
 [A(70, 24, "سورة المعارج، الآية ٢٤")],
 ["الأصل في الزكاة أنها تجب على الفور متى تحققت شروط وجوبها وقدر صاحب المال على إخراجها، ولا يجوز تأخيرها إلا إذا كان ذلك لمصلحة الفقير أو لترشيد استهلاكه، لا مطلًا من الغني أو تكاسلًا عن أداء حق الله في المال.",
  "ولا يجوز شرعًا تقسيط مال الزكاة بعد وجوبها وحلول وقتها إلا لمصلحة آخذيها أو تعسر معطيها، فإن لم يستطع أداءها كلها وقت وجوبها أخرج منها ما استطاع فور ما يتيسر عليه ذلك.",
  "فلا يجوز للمزكي إبقاء الزكاة عنده وإخراجها على أقساط إلا إذا كان التأخير لمصلحة آخذها كأن ينتظر إخراجها في أمر مهم ديني أو دنيوي أو ينتظر قريبًا أو صالحًا أو جارًا، أو كان لعذر من جهة معطيها كأن يكون عليه مضرة في تعجيل الإخراج أو لم يكن عنده من المال ما يخرج به، فيخرج بقدر ما يتوفر له من غير نقص، لأن الميسور لا يسقط بالمعسور والضرورة تقدر بقدرها.",
  "إرشاد عام: حدد يوم معلوم من كل سنة تحاسب فيه نفسك وتخرج زكاتك كاملة في وقتها، ولو مقدرتش تدفعها كلها مرة واحدة لعذر حقيقي اخرج اللي تقدر عليه أول بأول من غير تأخير، وفي حالتك الخاصة اسأل عالمًا أو دار الإفتاء المصرية."])

topic("nisab-ayar", "لماذا يحسب نصاب الذهب بعيار واحد وعشرين", "scale-balance",
 [E(21692, "الفتوى باختيار عيار 21 من الذهب لحساب نصاب الزكاة وليس عيار 18 أو 24 جاءت مراعيةً لما تعارف عليه الناس", "رعاية مصلحة الغني والفقير على السواء"),
  E(21692, "تواردت النصوص الشرعية على وجوب الزكاة على مَن يملك عشرين مثقالًا من الذهب", "عشرين مثقالًا من الذهب"),
  E(21692, "أن الزكاة واجبة على اعتبار الذهب الخالص فقط وهو قول الشافعية", "113.33 جرامًا تقريبًا من الذهب"),
  E(17117, "نصاب زكاة المال عشرون مثقالًا من الذهب", "رعايةً لصالح الفقير")],
 [A(9, 34, "سورة التوبة، الآية ٣٤")],
 ["الأصل أن نصاب الزكاة في الذهب عشرون مثقالًا، والفتوى في الديار المصرية تختار عيار واحد وعشرين من الذهب لحساب نصاب الزكاة وليس عيار ثمانية عشر أو أربعة وعشرين، مراعاة لما تعارف عليه الناس، مع موافقة ذلك لمقصود الشرع من رعاية مصلحة الغني والفقير على السواء.",
  "وعلى الاتجاه القائل باعتبار الذهب الخالص فقط، وهو قول الشافعية والحنابلة ومقتضى قول المالكية، يختلف قدر النصاب باختلاف العيار: فنصاب عيار أربعة وعشرين امتلاك قيمة خمسة وثمانين جرامًا، ونصاب عيار واحد وعشرين امتلاك قيمة سبعة وتسعين جرامًا ونحوها، ونصاب عيار ثمانية عشر امتلاك قيمة مائة وثلاثة عشر جرامًا تقريبًا.",
  "وكان تقدير النصاب سابقًا خمسة وثمانين جرامًا من الذهب عيار ثلاثة وعشرين ونصف، ثم عُدل عنه إلى عيار واحد وعشرين رعاية لصالح الفقير.",
  "إرشاد عام: لو هتحسب زكاتك على ذهب أو فلوس استعمل نصاب عيار واحد وعشرين المتعارف عليه، وتابع سعر الذهب وقت الحساب لأن القيمة بتتغير، ولو عندك ذهب بعيارات مختلفة اسأل عالمًا أو دار الإفتاء المصرية."])

def js(s): return json.dumps(s, ensure_ascii=False)

snippet = []
for t in T:
    plain = "\n\n".join(t["paras"])
    lesson = arabic_digits("  ".join(x for _, x in t["ex"]))
    fids = []
    for fid, _ in t["ex"]:
        if fid not in fids:
            fids.append(fid)
    ref = "، و".join(fref(f).replace("دار الإفتاء المصرية، ", "") if i else fref(f) for i, f in enumerate(fids))
    snippet += ["  {", "    id: %s," % js(t["id"]), "    title: %s," % js(t["title"]), "    icon: %s," % js(t["icon"]),
                "    plainLesson: { text: %s }," % js(plain),
                "    lesson: { text: %s, reference: %s }," % (js(lesson), js(ref)), "    items: ["]
    for e in t["ev"]:
        snippet.append("      ayah(%d, %d, %s)," % (e["ayah"][0], e["ayah"][1], js(e["ayah"][2])))
    snippet += ["    ],", "  },"]
    lessons["sources"][t["id"]] = [str(fid) for fid in fids]
    lessons["excerpts"][t["id"]] = [x for _, x in t["ex"]]
    lessons["paragraphs"][t["id"]] = t["paras"]

marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + "\n".join(snippet) + "\n" + ts[idx:]

open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok", len(T))
