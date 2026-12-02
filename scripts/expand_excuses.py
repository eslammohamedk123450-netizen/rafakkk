# -*- coding: utf-8 -*-
"""إضافة موضوع «الشك في دخول وقت الصلاة» لقسم «الصلاة تفصيليًا».
تشغيل: python3 scripts/expand_prayer_detail_duha.py FATWA_DIR EDITIONS_DIR [--print]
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
NUM = {11599: "٢١٩٨", 16407: "٥٧٧٩"}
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

def E(fid, start, end): return (fid, cut(FATWAS[fid]["text"], start, end))
def A(surah, n, ref): return {"ayah": (surah, n, ref)}

LESSONS_PATH = "data/source/excuses-lessons.json"
TAFSIR_PATH = "data/source/excuses-tafsir.json"
HADITH_PATH = "data/source/excuses-hadith.json"
TS_PATH = "lib/content/excuses-data.ts"

lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith_arch = json.load(open(HADITH_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("mushaf-hayd", "مس المصحف للحائض", "book-variant",
 [E(11599, "إذا كانت المرأة جُنُبًا أو حائضًا أو نُفَساء", "إلا لضرورة"),
  E(11599, "يحرم عليها مس المصحف إلا لضرورة", "ككيس وصندوق ونحوه")],
 [A(56, 79, "سورة الواقعة، الآية ٧٩")],
 [("إذا كانت المرأة جنبًا أو حائضًا أو نفساء أو غير متطهرة منهما بعد انقطاعهما، أو كانت محدثة حدثًا أصغر، يحرم عليها مس المصحف إلا لضرورة كأن تخاف حرقًا أو غرقًا.", "lesson"),
  ("ويجوز أن تمس المصحف بحائل منفصل عنه ككيس وصندوق ونحوه.", "lesson"),
  ("وقال تعالى في وصف القرآن الكريم لا يمسه إلا المطهرون.", "evidence"),
  ("إرشاد عام: لو محتاجة تحملي المصحف أو تنقليه وانتِ على غير طهارة استخدمي شنطة أو جراب منفصل عنه، وقراءة القرآن نفسها وقت الحيض ليها حكمها المذكور في موضوع قراءة القرآن وقت الحيض، ولو عندك حالة خاصة اسألي عالمًا أو دار الإفتاء المصرية.", "guidance")])

topic("ghusl-janaba-hayd", "غسل الجنابة مثل غسل العادة الشهرية", "water",
 [E(16407, "نعم التطهر من الجنابة مثل التطهر من العادة الشهرية", "تعميم للبدن بالماء مع النية")],
 [A(5, 6, "سورة المائدة، الآية ٦")],
 [("التطهر من الجنابة مثل التطهر من العادة الشهرية بالنسبة للمرأة، وهو تعميم البدن بالماء مع النية.", "lesson"),
  ("وقال تعالى آمرًا بالطهارة من الجنابة وإن كنتم جنبًا فاطهروا.", "evidence"),
  ("إرشاد عام: الغسل من الجنابة هو نفسه الغسل بعد العادة الشهرية: نية في القلب ومية تعم كل الجسم، ومش محتاجة طريقة مختلفة لكل واحدة، ولو اجتمع عليك الاتنين يكفيك غسل واحد كما في موضوع الاغتسال من الجنابة إذا نزل الحيض، ولو عندك استشكال اسألي عالمًا أو دار الإفتاء المصرية.", "guidance")])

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
    sys.exit(0)

dump(LESSONS_PATH, lessons)
dump(TAFSIR_PATH, tafsir)
dump(HADITH_PATH, hadith_arch)
open(TS_PATH, "w", encoding="utf-8").write(ts)
print("ok", len(T))
