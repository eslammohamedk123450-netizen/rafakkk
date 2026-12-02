# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم «دليل الزكاة»: زكاة عروض التجارة، وزكاة حلي المرأة.
تشغيل: python3 scripts/expand_zakat2.py FATWA_DIR
"""
import json, re, sys

FD = sys.argv[1]
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))
def arabic_digits(s):
    s = re.sub(r"(\d)\.(\d)", "\\1٫\\2", s)
    s = s.replace("%", "٪")
    return re.sub(r"\d", lambda m: AR[int(m.group(0))], s)
def strip_t(s): return re.sub("[ً-ْٰـ‏‎]", "", s)
def nrm(s):
    s = strip_t(s)
    return re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
def norm_with_map(s):
    out, idx = [], []
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎]", ch): continue
        c = ch
        if c in "أإآٱ": c = "ا"
        elif c == "ى": c = "ي"
        elif c == "ة": c = "ه"
        out.append(c); idx.append(i)
    return "".join(out), idx
def cut(text, start, end):
    n, idx = norm_with_map(text)
    s = n.find(nrm(start)); assert s >= 0, ("start", start)
    e = n.find(nrm(end), s); assert e >= 0, ("end", end)
    e += len(nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[ً-ْٰـ‏‎]", text[j]): j += 1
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

NUM = {19842: "٨١١٥", 22484: "٨٨٤٨"}
FATWAS = {}
for fid in (19842, 22484):
    FATWAS[fid] = load_fatwa(fid)
    lessons["fatwas"]["dar-%d" % fid] = "\n" + FATWAS[fid]["text"] + "\n"

def fref(fid):
    f = FATWAS[fid]
    return "دار الإفتاء المصرية، فتوى رقم %s بعنوان «%s» بتاريخ %s" % (NUM[fid], f["title"], f["date"])

def E(fid, start, end): return (fid, cut(FATWAS[fid]["text"], start, end))
def A(s, n, ref): return (s, n, ref)

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("urud-tijara", "زكاة عروض التجارة وشروطها", "storefront-outline",
 [E(19842, "شروط زكاة عروض التجارة ثلاثة", "أخرجت زكاته"),
  E(19842, "الذي عليه جماهير علماء الأمة وفقهاء المسلمين", "وحال عليه الحول"),
  E(19842, "المقصود بالتجارة: التملُّك بعقد معاوضة محضة", "لغرض الربح")],
 [A(2, 267, "سورة البقرة، الآية ٢٦٧")],
 ["الزكاة واجبة في المال المعد للتجارة إذا بلغ النصاب وحال عليه الحول، وهذا الذي عليه جماهير علماء الأمة وفقهاء المسلمين وعليه العمل سلفًا وخلفًا ونقل عليه الإجماع.",
  "وشروط زكاة عروض التجارة ثلاثة: أن يكون المال مكتسبًا بمعاوضة، وأن يكون تملكه بغرض بيعه، وأن يكون بيعه بغرض الربح فيه أو المنفعة التجارية.",
  "فإذا كان المال كذلك قوم بثمن السوق، فإذا كان بالغًا للنصاب وحال عليه الحول أخرجت زكاته.",
  "إرشاد عام: لو عندك محل أو بضاعة للتجارة، قومها بسعر السوق آخر كل سنة قمرية واخرج زكاتها لو بلغت النصاب، ولو حسابك معقد اسأل عالمًا أو دار الإفتاء المصرية."])

topic("zakat-huliy", "زكاة حلي المرأة من الذهب", "necklace",
 [E(22484, "لا زكاة على المرأة في الذهب الذي تملكه بقصد استعماله في التزيُّنِ به والتحلي", "حفظ المال أو الاستثمار"),
  E(22484, "متى بلغ النصاب الشرعي -وهو خمسة وثمانون جرامًا من الذهب عيار واحد وعشرين", "وحال عليه الحول العربي"),
  E(22484, "المختار للفتوى هو: عدم وجوب الزكاة في حلي المرأة المتخذ بقصد الزينة", "محض الادخار أو التجارة"),
  E(22484, "فقد تعددت كلمة الفقهاء بين موجِب للزكاة فيه وغير موجِب", "ورواية عن الإمام أحمد"),
  E(22484, "فإن كان من غير الذهب والفضة كالجواهر والياقوت واللآلئ ونحوها", "لا تجب فيها الزكاة")],
 [A(51, 19, "سورة الذاريات، الآية ١٩")],
 ["المختار للفتوى أنه لا زكاة على المرأة في الذهب الذي تملكه بقصد استعماله في التزين به والتحلي وإن كانت ستبيع منه شيئًا عند الحاجة، وإنما تجب الزكاة فيما تملكه من الذهب بقصد محض الادخار وحفظ المال أو الاستثمار.",
  "وذلك متى بلغ النصاب الشرعي وهو خمسة وثمانون جرامًا من الذهب عيار واحد وعشرين أو ما يساويه من العيارات الأخرى وحال عليه الحول العربي.",
  "وحلي المرأة من غير الذهب والفضة كالجواهر والياقوت واللآلئ ونحوها أجمع الفقهاء على أنه لا تجب فيه الزكاة.",
  "وقد تعددت كلمة الفقهاء في حلي الذهب المتخذ للزينة بين موجب للزكاة فيه وغير موجب، وممن ذهب إلى وجوب الزكاة فيه الحنفية وقول للإمام الشافعي ورواية عن الإمام أحمد.",
  "إرشاد عام: لو ذهبك للزينة واللبس فلا زكاة عليه على المختار، ولو للادخار أو الاستثمار احسبي وزنه ولو بلغ النصاب اخرجي زكاته كل سنة، ولو محتارة في حالتك اسأل عالمًا أو دار الإفتاء المصرية."])

def js(s): return json.dumps(s, ensure_ascii=False)
snippet = []
for t in T:
    plain = "\n\n".join(t["paras"])
    lesson = arabic_digits("  ".join(x for _, x in t["ex"]))
    fids = []
    for fid, _ in t["ex"]:
        if fid not in fids: fids.append(fid)
    snippet += ["  {", "    id: %s," % js(t["id"]), "    title: %s," % js(t["title"]), "    icon: %s," % js(t["icon"]),
                "    plainLesson: { text: %s }," % js(plain),
                "    lesson: { text: %s, reference: %s }," % (js(lesson), js(fref(fids[0]))), "    items: ["]
    for s, n, ref in t["ev"]:
        snippet.append("      ayah(%d, %d, %s)," % (s, n, js(ref)))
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
print("ok")
