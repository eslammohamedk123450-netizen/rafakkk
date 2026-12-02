# -*- coding: utf-8 -*-
"""إضافة موضوع «صلاة الضحى» لقسم «الصلاة تفصيليًا».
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
NUM = {20135: "٨٢٣٥", 18032: "٧٣٢٨"}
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

LESSONS_PATH = "data/source/prayer-detail-lessons.json"
TAFSIR_PATH = "data/source/prayer-detail-tafsir.json"
HADITH_PATH = "data/source/prayer-detail-hadith.json"
TS_PATH = "lib/content/prayer-detail-data.ts"

lessons = json.load(open(LESSONS_PATH, encoding="utf-8"))
tafsir = json.load(open(TAFSIR_PATH, encoding="utf-8"))
hadith_arch = json.load(open(HADITH_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()

T = []
def topic(id, title, icon, ex, ev, paras):
    T.append({"id": id, "title": title, "icon": icon, "ex": ex, "ev": ev, "paras": paras})

topic("salat-al-duha", "صلاة الضحى: حكمها ووقتها ومكانها", "white-balance-sunny",
 [E(20135, "مِن المقرَّر شرعًا أنَّ صلاة الضحى سنةٌ مطلوبةٌ على جهةِ الاستحبابِ", "على جهةِ الاستحبابِ"),
  E(20135, "ووقت صلاة الضحى يبدأ", "قبل دخول وقت صلاة الظهر"),
  E(20135, "وأفضله على المختار عند جمهور الفقهاء مِن الحنفية والمالكية والشافعية", "منتصف الوقت بين شروق الشمس وصلاة الظهر"),
  E(20135, "الأصل أنَّ صلاة النوافل في البيوت أفضلُ منها في المساجد مطلقًا", "في المساجد مطلقًا"),
  E(20135, "أمَّا أداء صلاة الضحى في المسجد فقد جعله فقهاءُ الشافعية هو السُّنة", "هو السُّنة"),
  E(18032, "يجوز ترك صلاة الضحى لمَن كان يعمل عملًا شاقًّا", "ولا وزر على مَن تركها")],
 [H("muslim", 1671, "يُصْبِحُ عَلَى كُلِّ سُلاَمَى", "مِنَ الضُّحَى"),
  H("bukhari", 731, "فَصَلُّوا أَيُّهَا النَّاسُ فِي بُيُوتِكُمْ", "إِلاَّ الْمَكْتُوبَةَ"),
  H("bukhari", 1178, "أَوْصَانِي خَلِيلِي بِثَلاَثٍ", "وَنَوْمٍ عَلَى وِتْرٍ")],
 [("من المقرر شرعًا أن صلاة الضحى سنة مطلوبة على جهة الاستحباب، ووقتها يبدأ من ارتفاع الشمس قدر رمح إلى رمحين في عين الناظر إليها، ويقدر بخمس وعشرين دقيقة تقريبًا بعد شروق الشمس، وينتهي قبل زوال الشمس ويقدر بأربع دقائق قبل دخول وقت صلاة الظهر، مع مراعاة فروق التوقيت بحسب إحداثيات المكان.", "lesson"),
  ("وأفضل وقتها على المختار عند جمهور الفقهاء من الحنفية والمالكية والشافعية بعد مضي ربع النهار، وهو منتصف الوقت بين شروق الشمس وصلاة الظهر.", "lesson"),
  ("والأصل أن صلاة النوافل في البيوت أفضل منها في المساجد مطلقًا، وأما أداء صلاة الضحى في المسجد فقد جعله فقهاء الشافعية هو السنة.", "lesson"),
  ("ويجوز ترك صلاة الضحى لمن كان يعمل عملًا شاقًا أو غير ذلك لأنها سنة، والسنة يثاب فاعلها ولا وزر على من تركها.", "lesson"),
  ("والنبي صلى الله عليه وسلم قال يصبح على كل سلامى من أحدكم صدقة، ويجزئ من ذلك ركعتان يركعهما من الضحى.", "evidence"),
  ("وقال صلى الله عليه وسلم صلوا أيها الناس في بيوتكم فإن أفضل الصلاة صلاة المرء في بيته إلا المكتوبة.", "evidence"),
  ("وقال أبو هريرة رضي الله عنه إن النبي صلى الله عليه وسلم أوصاه بثلاث لا يدعهن حتى يموت: صوم ثلاثة أيام من كل شهر، وصلاة الضحى، ونوم على وتر.", "evidence"),
  ("إرشاد عام: ركعتا الضحى مشوار قصير بأجر كبير، حاول تحافظ عليهم ولو في الشغل، ولو يومك شاق ومش قادر مفيش حرج لأنها سنة، واختار الوقت اللي يناسبك بعد ما الشمس ترتفع بشوية، ولو محتاج تفصيل لحالتك اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

for t in T:
    lessons["topics"][t["id"]] = {"excerpts": [x for _, x in t["ex"]],
                                  "paragraphs": [{"text": p, "basis": b} for p, b in t["paras"]]}
    for fid, _ in t["ex"]:
        tafsir["tafsir"]["dar-%d" % fid] = FATWAS[fid]["text"]
    for e in t["ev"]:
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
