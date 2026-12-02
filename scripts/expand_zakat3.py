# -*- coding: utf-8 -*-
"""إضافة موضوع «زكاة الأسهم» لقسم «دليل الزكاة». تشغيل: python3 scripts/expand_zakat3.py FATWA_DIR"""
import json, re, sys
FD = sys.argv[1]
AR = "٠١٢٣٤٥٦٧٨٩"
def ar(n): return str(n).translate(str.maketrans("0123456789", AR))
def arabic_digits(s):
    s = re.sub(r"(\d)\.(\d)", "\\1٫\\2", s).replace("%", "٪")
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
raw = open("%s/13528.txt" % FD, encoding="utf-8").read()
body = raw.split("### اتصل بنا")[0]
lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
i = next(k for k, l in enumerate(lines) if l.startswith("## "))
FTEXT = "\n".join(lines[i:]).strip()
LESSONS_PATH = "data/source/zakat-lessons.json"
TS_PATH = "lib/content/zakat-data.ts"
lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()
lessons["fatwas"]["dar-13528"] = "\n" + FTEXT + "\n"
def E(start, end): return cut(FTEXT, start, end)
EXCERPTS = [
 E("السهم هو صك يعبر عن قيمة مساهمة في رأس مال الشركة التي تصدره", "وقد يباع بأعلى من قيمته الاسمية"),
 E("فإن كانت الشركة تجارية زُكيت زكاة عروض التجارة", "وذلك بعد خصم المصاريف"),
 E("1- أن تبلغ قيمتها النصاب الشرعي", "وعن حاجة من يعولهم"),
 E("فالشركات التي نشاطها ليس قائمًا على التجارة المحضة", "وقيمة الزكاة ربع العشر أي 2.5 بالمائة"),
 E("فعلى من يملك مجموعة من الأسهم تحققت فيها شروط وجوب الزكاة", "بمقدار ربع العشر 2.5%"),
]
PARAS = [
 "السهم صك يعبر عن قيمة مساهمة في رأس مال الشركة التي تصدره، وتصرف عليه نسبته في الأرباح السنوية حسب أرباح الشركة، وقد يباع بأعلى من قيمته الاسمية.",
 "وزكاة الأسهم ينظر فيها إلى نوع الشركات المساهم بها، فإن كانت الشركة تجارية زكيت زكاة عروض التجارة، ويتم ذلك بحساب قيمة الأسهم وقت وجوب الزكاة مضافًا إليها الأرباح، وذلك بعد خصم المصاريف.",
 "وشروط وجوب الزكاة في الأسهم أن تبلغ قيمتها النصاب الشرعي وهو ما يعادل قيمة خمسة وثمانين جرامًا من الذهب عيار واحد وعشرين بسعر الشراء، وأن يحول عليها الحول وهو عام هجري، وأن تكون خالية من الديون، وأن تكون زائدة عن حاجة مالكها وعن حاجة من يعولهم.",
 "والشركات التي نشاطها ليس قائمًا على التجارة المحضة كالأنشطة الصناعية أو الإنتاجية أو الخدمية لا تجب الزكاة في أصل الأسهم فيها، وإنما تجب الزكاة في ربحها إذا بلغ نصابًا بنفسه أو بما انضم إليه، وقيمة الزكاة ربع العشر أي اثنين ونصف في المائة.",
 "إرشاد عام: لو عندك أسهم شوف نشاط الشركة: لو تجارية احسب قيمة الأسهم بسعر السوق وضيف الأرباح واخرج ربع العشر، ولو صناعية أو خدمية زكاتك على الربح بس، ولو الحساب معقد اسأل عالمًا أو دار الإفتاء المصرية.",
]
plain = "\n\n".join(PARAS)
lesson = arabic_digits("  ".join(EXCERPTS))
ref = "دار الإفتاء المصرية، فتوى رقم ٣٩٦٦ بعنوان «زكاة الأسهم» بتاريخ ١٩ فبراير ٢٠١٧"
def js(s): return json.dumps(s, ensure_ascii=False)
snippet = """  {
    id: "zakat-ashum",
    title: "زكاة الأسهم والشركات",
    icon: "chart-line",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: %s },
    items: [
      ayah(64, 16, "سورة التغابن، الآية ١٦"),
    ],
  },
""" % (js(plain), js(lesson), js(ref))
marker = "];"
idx = ts.rstrip().rfind(marker)
assert idx > 0
ts = ts[:idx] + snippet + ts[idx:]
lessons["sources"]["zakat-ashum"] = ["13528"]
lessons["excerpts"]["zakat-ashum"] = EXCERPTS
lessons["paragraphs"]["zakat-ashum"] = PARAS
open(LESSONS_PATH, "w", encoding="utf-8").write(json.dumps(lessons, ensure_ascii=False, indent=2) + "\n")
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok")
