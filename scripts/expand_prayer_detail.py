# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم «الصلاة تفصيليًا»: سجود التلاوة، والأوقات التي تكره فيها الصلاة.
تشغيل: python3 scripts/build_prayer_detail.py FATWA_DIR EDITIONS_DIR [--print]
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
NUM = {22162: "٨٧٨٨", 16497: "٥٨٨١", 16780: "٦٢٤٣", 11593: "٢٢٠٢"}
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
    return "دار الإفتاء المصرية، فتوى رقم %s بعنوان «%s» بتاريخ %s م" % (NUM[fid], f["title"], f["date"])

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

topic("sujud-tilawa", "سجود التلاوة", "star-crescent",
 [E(22162, "سُجودَ التلاوة سُنَّةٌ مُؤَكَّدَةٌ داخل الصلاة وخارجها", "لتنبيه من وراءه من المأمومين"),
  E(22162, "سجود التلاوة محل خلافٍ بين الفقهاء", "فليس واجبًا"),
  E(16497, "سجود التلاوة عند مواضعه من القرآن الكريم", "والله أكبر"),
  E(16780, "وهيئته: أن يُكَبِّرَ التالي", "ولا تسليم")],
 [A(84, 21, "سورة الانشقاق، الآية ٢١"), H("muslim", 1295, "كَانَ يَقْرَأُ الْقُرْآنَ", "لِمَكَانِ جَبْهَتِهِ")],
 [("سجود التلاوة سنة مؤكدة داخل الصلاة وخارجها في حق القارئ والسامع، فيثاب فاعله ولا يؤاخذ تاركه، ومن مر بآية سجدة أثناء التلاوة في الصلاة فإنه يسجد لها فور تلاوة موضعها من القرآن، ويكبر تكبيرتين، تكبيرة للخفض إلى السجود وتكبيرة للرفع منه، سواء كان القارئ إمامًا أو منفردًا، دون رفع لليدين عند النزول للسجود.", "lesson"),
  ("وسجود التلاوة محل خلاف بين الفقهاء، فقد ذهب الحنفية إلى أن سجود التلاوة واجب، بينما ذهب جمهور الفقهاء من المالكية والشافعية والحنابلة إلى سنيته وعدم وجوبه، لأنه ورد أن النبي صلى الله عليه وسلم تركه في بعض الأحيان، وما كان كذلك فليس واجبًا.", "lesson"),
  ("ويشترط لسجود التلاوة أن يكون الساجد على وضوء، وهناك توسعة في الذكر باللسان لمن لم يتمكن من السجود، بأن يقول سبحان الله والحمد لله ولا إله إلا الله والله أكبر.", "lesson"),
  ("وهيئته أن يكبر التالي أو المستمع ويسجد عن قيام أو قعود من غير ركوع، ثم يكبر ويرفع بلا تشهد ولا تسليم، ويستوي التكبير سرًا أو جهرًا، لكن الأولى لمن كان إمامًا أن يجهر بالتكبير لتنبيه من وراءه من المأمومين.", "lesson"),
  ("وعن عبد الله بن عمر رضي الله عنهما أن النبي صلى الله عليه وسلم كان يقرأ القرآن فيقرأ سورة فيها سجدة فيسجد ونسجد معه حتى ما يجد بعضنا موضعًا لمكان جبته.", "evidence"),
  ("إرشاد عام: لما تقابل علامة السجدة في المصحف وأنت بتقرأ، اسجد على قد استطاعتك، ولو مش متوضأ أو المكان مش مناسب اكتفي بالتسبيح والتحميد، ولو محتاج تفصيلًا لحالتك اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

topic("makraoh-times", "الأوقات التي تكره فيها الصلاة", "weather-sunset",
 [E(11593, "يسميها الفقهاء أوقات الكراهة", "إلى أن تغرب"),
  E(11593, "وذهب المالكية إلى أن عدد أوقات الكراهة اثنان", "فيه عندهم"),
  E(11593, "وقد اتفق الفقهاء على كراهة التطوع المطلق في هذه الأوقات", "في أوقات الكراهة")],
 [H("bukhari", 588, "نَهَى رَسُولُ اللَّهِ", "تَغْرُبُ الشَّمْسُ")],
 [("يسميها الفقهاء أوقات الكراهة، وقد ذهب الحنفية والشافعية والحنابلة إلى أن عددها ثلاثة: عند طلوع الشمس إلى أن ترتفع بمقدار رمح أو رمحين، وعند استوائها في وسط السماء حتى تزول، وعند اصفرارها بحيث لا تتعب العين في رؤيتها إلى أن تغرب.", "lesson"),
  ("وذهب المالكية إلى أن عدد أوقات الكراهة اثنان: عند الطلوع وعند الاصفرار، أما وقت الاستواء فلا تكره الصلاة فيه عندهم.", "lesson"),
  ("وقد اتفق الفقهاء على كراهة التطوع المطلق في هذه الأوقات، واستثنى الشافعية الصلوات التي لها سبب مقارن كصلاة الكسوف والخسوف، والتي لها سبب سابق كركعتَي الوضوء وتحية المسجد، فأجازوا أداءها في أوقات الكراهة، بخلاف الصلوات التي لها سبب لاحق كصلاة الاستخارة مثلًا فلا تصلى في أوقات الكراهة.", "lesson"),
  ("والنبي صلى الله عليه وسلم نهى عن صلاتين بعد الفجر حتى تطلع الشمس وبعد العصر حتى تغرب الشمس.", "evidence"),
  ("إرشاد عام: الفروض الخمس ليها وقتها ومتتأخرش عنه، وأوقات الكراهة قصيرة وبتعدي بسرعة، فلو حبيت تتطوع استنى شوية لحد ما ترتفع الشمس أو تغرب، ولو محتاج ضبط الوقت في حالة خاصة اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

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
