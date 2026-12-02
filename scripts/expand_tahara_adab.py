# -*- coding: utf-8 -*-
"""إضافة موضوعين لقسم «حفظ اللسان»: حرمة التنمر والسخرية، والفضفضة وحدودها.
تشغيل: python3 scripts/build_tahara_expand.py FATWA_DIR EDITIONS_DIR [--print]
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
NUM = {11334: "٢٢٨٨", 17867: "٧١٤٠", 14535: "٤٤٢٦"}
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

topic("adab-khalaa", "آداب دخول الخلاء وما يقال", "enter-outline",
 [E(11334, "يستحب لمن أراد دخول الخلاء أن يقول", "مِنَ الخُبُثِ وَالخَبَائِثِ"),
  E(11334, "فإن كان معه شيء فيه ذكر الله عز وجل نحاه", "واليمنى في الخروج"),
  E(11334, "أن يقول بسم الله", "بسم الله")],
 [H("bukhari", 142, "إِذَا دَخَلَ الْخَلاَءَ قَالَ", "الْخَبَائِثِ")],
 [("يستحب لمن أراد دخول الخلاء أن يقول اللهم إني أعوذ بك من الخبث والخبائث.", "lesson"),
  ("ومن آدابه أن من كان معه شيء فيه ذكر الله عز وجل ينحيه، ويقدم رجله اليسرى في الدخول واليمنى في الخروج، ويستحب له أيضًا أن يقول بسم الله.", "lesson"),
  ("والنبي صلى الله عليه وسلم كان إذا دخل الخلاء قال اللهم إني أعوذ بك من الخبث والخبائث.", "evidence"),
  ("إرشاد عام: عوّد نفسك وعلّم ولادك دعاء دخول الحمام قبل ما تدخل، وخلي الدخول بالرجل الشمال والخروج باليمين، ولو نسيت مرة متزعلش نفسك وفكّرها المرة الجاية، ولو في سؤال خاص بحالتك اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

topic("kallam-hammam", "حكم الكلام في الحمام أثناء قضاء الحاجة", "chatbubbles-outline",
 [E(17867, "يُكره الكلام مطلقًا لمَن في الحمَّام حال قضاء الحاجة", "والكلام ينافي ذلك"),
  E(17867, "استدلالًا بهذه الأحاديث نصَّ الفقهاء على كراهة التَّحدُّث", "مِن التَّستُّر والتَّخفِّي")],
 [A(7, 31, "سورة الأعراف، الآية ٣١")],
 [("يكره الكلام مطلقًا لمن في الحمام حال قضاء الحاجة إلا لضرورة كتحذير من حريق ونحو ذلك، وذلك لمخالفته الآداب التي ينبغي أن يتحلى بها المسلم في مثل هذه الأحوال، ولما يجب أن يكون عليه حاله من التستر والتخفي في هذا المكان، والكلام ينافي ذلك.", "lesson"),
  ("ونص الفقهاء على كراهة التحدث أثناء قضاء الحاجة إلا لضرورة، لما يقتضيه حال قاضي الحاجة من التستر والتخفي.", "lesson"),
  ("وقال تعالى يا بني آدم خذوا زينتكم عند كل مسجد، ودلت الآية بعمومها على وجوب ستر المكلف عورته عن الأعين ولو كان خاليًا في ظلمة.", "evidence"),
  ("إرشاد عام: سيب الموبايل برة الحمام وخلّي وقتك فيه على قد حاجتك، ولو حد كلمك وانت فيه استنى لحد ما تطلع، ولو في ضرورة زي تحذير حد من خطر اتكلم عادي ومفيش مشكلة، ولو عندك استشكال اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

topic("bawl-tifl", "نجاسة بول الطفل الذكر والأنثى", "water-outline",
 [E(14535, "لا يرى المذهب المالكي ولا الحنفي فرقًا بين بول الصبي والصبية", "ويجب منه الغَسل"),
  E(14535, "بأن بول الصبي ليس بنجسٍ إذا كان في مدة الرضاع", "ولا عصرٍ"),
  E(14535, "ويتبين مما سبق: أن هذه التفرقة ليست محل إجماعٍ", "برفع الحرج والمشقة")],
 [H("bukhari", 223, "أَتَتْ بِابْنٍ لَهَا صَغِيرٍ", "وَلَمْ يَغْسِلْهُ")],
 [("لا يرى المذهب المالكي ولا الحنفي فرقًا بين بول الصبي والصبية سواء في فترة الرضاع أو بعد الفطام، فكل منهما نجس ويجب منه الغسل.", "lesson"),
  ("أما الإمام الشافعي فنسب إليه القول بأن بول الصبي ليس بنجس إذا كان في مدة الرضاع قبل أن يأكل الطعام، وأن تطهير ما أصابه منه يكون بنضح الماء على المكان الملوث من غير غسل ولا دلك ولا عصر، فإذا فطم الصبي كان بوله نجسًا مثله مثل غيره.", "lesson"),
  ("ويتبين من ذلك أن هذه التفرقة ليست محل إجماع، وأن جمهور الفقهاء يرى نجاسة بول الطفل والطفلة على السواء، وأن التفرقة خاصة بكيفية التطهر، ومن قال منهم بهذه التفرقة فقد علل الأمر برفع الحرج والمشقة.", "lesson"),
  ("وفي صحيح البخاري أن أم قيس بنت محصن رضي الله عنها أتت بابن لها صغير لم يأكل الطعام إلى رسول الله صلى الله عليه وسلم، فبال على ثوبه فدعا بماء فنضحه ولم يغسله.", "evidence"),
  ("إرشاد عام: لو ابنك أو بنتك صغيرين وأصابك من بولهم، الأسلم إنك تغسل المكان بالمية زي أي حاجة متسخة، ومتتعبش نفسك في التفريق بين الذكر والأنثى، ولو حابب تأخذ بالتيسير في حالة معينة اسأل عالمًا أو دار الإفتاء المصرية.", "guidance")])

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
