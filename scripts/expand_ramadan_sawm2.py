# -*- coding: utf-8 -*-
"""إضافة أربعة موضوعات صيام لقسم رمضان: وقت الإمساك، فضل الصيام، يوم الشك، صيام شعبان.
تشغيل: python3 scripts/expand_ramadan_sawm2.py FATWA_DIR
"""
import json, re, sys

FD = sys.argv[1]

def load_fatwa(fid, cut_walla=True):
    raw = open("%s/%s.txt" % (FD, fid), encoding="utf-8").read()
    body = raw.split("### اتصل بنا")[0]
    lines = [l for l in body.split("\n") if not l.strip().startswith("![")]
    i = next(k for k, l in enumerate(lines) if l.startswith("## "))
    text = "\n".join(lines[i:]).strip()
    if cut_walla:
        j = text.find("والله سبحانه وتعالى أعلم.")
        if j >= 0:
            text = text[: j + len("والله سبحانه وتعالى أعلم.")]
    return text

FATWAS = {
    "18374": load_fatwa(18374),
    "15916": load_fatwa(15916, cut_walla=False),
    "16798": load_fatwa(16798),
    "20370": load_fatwa(20370, cut_walla=False),
    "16796": load_fatwa(16796, cut_walla=False),
    "12667": load_fatwa(12667),
    "22462": load_fatwa(22462, cut_walla=False),
}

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

def ex(fid, start, end):
    t = FATWAS[fid]
    n, idx = norm_with_map(t)
    s = n.find(nrm(start)); assert s >= 0, (fid, start[:40])
    e = n.find(nrm(end), s); assert e >= 0, (fid, end[:40])
    e += len(nrm(end)) - 1
    j = idx[e] + 1
    while j < len(t) and re.match("[ً-ْٰـ‏‎]", t[j]): j += 1
    return t[idx[s]:j]

ED_B = json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))
def bk(n):
    return next(h for h in ED_B["hadiths"] if h["hadithnumber"] == n)["text"]
def cut_h(number, start, end):
    t = bk(number)
    n, idx = norm_with_map(t)
    s = n.find(nrm(start)); assert s >= 0, (number, start[:40])
    e = n.find(nrm(end), s); assert e >= 0, (number, end[:40])
    e += len(nrm(end)) - 1
    j = idx[e] + 1
    while j < len(t) and re.match("[ً-ْٰـ‏‎]", t[j]): j += 1
    return t[idx[s]:j]

TAF_PATH = "data/source/ramadan-tafsir.json"
HAD_PATH = "data/source/ramadan-hadith.json"
LES_PATH = "data/source/ramadan-lessons.json"
TS_PATH = "lib/content/ramadan-data.ts"
SEC_PATH = "lib/content/ramadan-sections.ts"
tafsir = json.load(open(TAF_PATH, encoding="utf-8"))
hadith = json.load(open(HAD_PATH, encoding="utf-8"))
lessons = json.load(open(LES_PATH, encoding="utf-8"))
ts = open(TS_PATH, encoding="utf-8").read()
sec = open(SEC_PATH, encoding="utf-8").read()

for fid, text in FATWAS.items():
    tafsir["tafsir"]["dar-" + fid] = "\n" + text + "\n"

HAD_NEW = {
    "صحيح البخاري، حديث ٦٢٢": 622,
    "صحيح البخاري، حديث ١٩١٤": 1914,
    "صحيح البخاري، حديث ١٨٩٦": 1896,
    "صحيح البخاري، حديث ٥٩٢٧": 5927,
    "صحيح البخاري، حديث ١٩٧٠": 1970,
}
for k, n in HAD_NEW.items():
    hadith["items"].setdefault(k, {"book": "bukhari", "number": n, "grades": [], "fullText": bk(n)})

ITEMS = {
    "bilal": cut_h(622, "إن بلالا يؤذن بليل", "ابن أم مكتوم"),
    "taqaddam": cut_h(1914, "لا يتقدمن أحدكم رمضان", "فليصم ذلك اليوم"),
    "rayyan": cut_h(1896, "إن في الجنة بابا", "غيرهم"),
    "kull": cut_h(5927, "كل عمل ابن آدم", "وأنا أجزي به"),
    "shaban": cut_h(1970, "لم يكن النبي", "شعبان كله"),
}

TOPICS = [
  {
    "id": "imsak-time",
    "title": "آخر وقت الأكل والشرب للصائم",
    "icon": "clock-alert-outline",
    "sources": ["dar-18374", "dar-15916"],
    "excerpts": [
        ex("18374", "الوقت الذي يمنع فيه الطعام والشراب", "فيتوقف عن الطعام فورًا"),
        ex("18374", "والمراد بالفجر هنا هو الفجر الصادق", "وهو الذي يرفع عنده الأذان"),
        ex("15916", "فأول وقت الصوم الذي يجب فيه الامتناع", "فسد صومه"),
    ],
    "reference": "دار الإفتاء المصرية، فتوى رقم ٦٩٦٧ بعنوان «تحديد وقت إمساك الصائم» بتاريخ ٢٠ نوفمبر ٢٠٠٤ م، وفتوى رقم ٥١٧٦ بعنوان «حكم الأكل والشرب بعد أذان الفجر» بتاريخ ٤ أبريل ١٩٥٩ م",
    "paragraphs": [
        {"text": "الوقت الذي يمنع فيه الطعام والشراب في وقت السحور هو ما قبل أذان الفجر مباشرة، فإذا رفع الأذان توقف عن الطعام والشراب فورًا.", "basis": "lesson"},
        {"text": "والمراد بالفجر هنا هو الفجر الصادق الذي يظهر فيه النهار وتبين فيه الأشياء، وهو الذي يرفع عنده الأذان، ولو تناولت أي شيء بعد طلوع الفجر الثاني فسد صومك.", "basis": "lesson"},
        {"text": "والحديث الشريف يقول إن بلالًا يؤذن بليل، فكلوا واشربوا حتى يؤذن ابن أم مكتوم، أي أن أذان طلوع الفجر هو العلامة الفاصلة.", "basis": "evidence"},
        {"text": "إرشاد عام: خلي سحورك بدري ومتأخرش لحد الأذان، ولو أذن الفجر وانت بتاكل اتوقف فورًا، ولو عندك سؤال في وقت الإمساك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
    ],
    "items": '      hadith(%s, "صحيح البخاري، حديث ٦٢٢", "صحيح", "صحيح البخاري"),' % json.dumps(ITEMS["bilal"], ensure_ascii=False),
  },
  {
    "id": "fadl-sawm",
    "title": "فضل صيام رمضان",
    "icon": "star-four-points-outline",
    "sources": ["dar-16798", "dar-20370"],
    "excerpts": [
        ex("16798", "وقد أجمع المسلمون على أن صيام شهر رمضان", "كالمرض والسفر والكبر"),
        ex("16798", "وقد تواردت النصوص في بيان جزيل ثواب", "فضل صيام هذا الشهر الكريم"),
        ex("20370", "أن كل من كان من أهل الصيام", "جزاء وإكرامًا لهم"),
    ],
    "reference": "دار الإفتاء المصرية، فتوى رقم ٦١٥٨ بعنوان «فضل صيام شهر رمضان» بتاريخ ١٦ يناير ٢٠٢٢ م، وفتوى رقم ٨٢٣٩ بعنوان «بيان معنى حديث ’من كان من أهل الصيام دعي من باب الريان‘» بتاريخ ١٢ يناير ٢٠٢٤ م",
    "paragraphs": [
        {"text": "وقد أجمع المسلمون على أن صيام شهر رمضان فرض عين على كل بالغ عاقل خال عن موانع الصوم كالحيض والنفاس، ورخصه كالمرض والسفر والكبر.", "basis": "lesson"},
        {"text": "وقد تواردت النصوص في بيان جزيل ثواب من أطاع الله بصيام شهر رمضان، وكل من كان من أهل الصيام دعي من باب الريان جزاء وإكرامًا لهم.", "basis": "lesson"},
        {"text": "والحديث الشريف يقول إن في الجنة بابًا يقال له الريان يدخل منه الصائمون يوم القيامة لا يدخل معهم أحد غيرهم، ويقول كل عمل ابن آدم له إلا الصوم فإنه لي وأنا أجزي به.", "basis": "evidence"},
        {"text": "إرشاد عام: استقبل رمضان بنية صادقة وصم أيامه بإخلاص، وذكر نفسك بفضل الصيام وقت التعب، ولو عندك سؤال عن صيامك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
    ],
    "items": '      hadith(%s, "صحيح البخاري، حديث ١٨٩٦", "صحيح", "صحيح البخاري"),\n      hadith(%s, "صحيح البخاري، حديث ٥٩٢٧", "صحيح", "صحيح البخاري"),' % (json.dumps(ITEMS["rayyan"], ensure_ascii=False), json.dumps(ITEMS["kull"], ensure_ascii=False)),
  },
  {
    "id": "yaum-shakk",
    "title": "صيام يوم الشك",
    "icon": "weather-fog",
    "sources": ["dar-16796", "dar-12667"],
    "excerpts": [
        ex("12667", "اختلف العلماء في تحديد يوم الشك", "لفسق ونحوه"),
        ex("12667", "أما حكم صيام يوم الشك فله حالتان", "عند جمهور العلماء"),
        ex("12667", "والثانية: أن يصام عن غير رمضان", "إذا وافق عادة في صوم التطوع"),
    ],
    "reference": "دار الإفتاء المصرية، فتوى رقم ٦١٨٧ بعنوان «حكم صيام يوم الشك» بتاريخ ٥ سبتمبر ٢٠٠٧ م، وفتوى رقم ٣٢٧٧ بعنوان «بيان المراد بيوم الشك والحكمة من النهي عن صيامه» بتاريخ ٥ سبتمبر ٢٠٠٧ م",
    "paragraphs": [
        {"text": "يوم الشك هو يوم الثلاثين من شهر شعبان إذا تحدث الناس بالرؤية ولم تثبت، أو شهد بها من ردت شهادته لفسق ونحوه.", "basis": "lesson"},
        {"text": "ولصيام يوم الشك حالتان: الأولى أن يصام عن رمضان بنية الاحتياط له، وهذا هو المراد بالنهي عند جمهور العلماء، والثانية أن يصام عن غير رمضان، فالجمهور على جواز صومه إذا وافق عادة في صوم التطوع، ويلتحق بذلك صوم القضاء والنذر.", "basis": "lesson"},
        {"text": "والحديث الشريف يقول لا يتقدمن أحدكم رمضان بصوم يوم أو يومين إلا أن يكون رجل كان يصوم صومه فليصم ذلك اليوم، أي ممنوع تستقبل رمضان بصيام قبله إلا لو كانت دي عادتك.", "basis": "evidence"},
        {"text": "إرشاد عام: يوم الثلاثين من شعبان التزم بالإعلان الرسمي لدخول الشهر، ولو عليك قضاء أو نذر صمه عادي، ولو محتار اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
    ],
    "items": '      hadith(%s, "صحيح البخاري، حديث ١٩١٤", "صحيح", "صحيح البخاري"),' % json.dumps(ITEMS["taqaddam"], ensure_ascii=False),
  },
  {
    "id": "shaaban-sawm",
    "title": "الإكثار من الصيام في شعبان",
    "icon": "calendar-month-outline",
    "sources": ["dar-22462"],
    "excerpts": [
        ex("22462", "شهر شعبان من الشهور التي اختصها الله", "محلًا لرفع الأعمال إلى الله تعالى"),
        ex("22462", "فيستحب للمكلف الإكثار من الصيام فيه", "ولا حرج عليه في ذلك شرعًا"),
    ],
    "reference": "دار الإفتاء المصرية، فتوى رقم ٨٨٦٨ بعنوان «حكم الإكثار من الصوم في شهر شعبان» بتاريخ ٢٨ يناير ٢٠٢٦ م",
    "paragraphs": [
        {"text": "شهر شعبان من الشهور التي اختصها الله بمزيد عناية، وكان النبي صلى الله عليه وسلم يكثر الصيام فيه لكونه محلًا لرفع الأعمال، فيستحب للمكلف الإكثار من الصيام فيه اقتداء به، ولا حد لأكثره، فمن أراد صيام شهر شعبان كله فعل ولا حرج عليه في ذلك.", "basis": "lesson"},
        {"text": "والحديث الشريف عن عائشة رضي الله عنها يقول لم يكن النبي صلى الله عليه وسلم يصوم شهرًا أكثر من شعبان، فإنه كان يصوم شعبان كله.", "basis": "evidence"},
        {"text": "إرشاد عام: استغل شعبان بصيام ما تقدر عليه استعدادًا لرمضان، ولو عليك قضاء قدمه، ولو محتاج تفصيل لحالتك اسأل عالمًا أو دار الإفتاء المصرية.", "basis": "guidance"},
    ],
    "items": '      hadith(%s, "صحيح البخاري، حديث ١٩٧٠", "صحيح", "صحيح البخاري"),' % json.dumps(ITEMS["shaban"], ensure_ascii=False),
  },
]

for t in TOPICS:
    lessons["topics"][t["id"]] = {"excerpts": t["excerpts"], "paragraphs": t["paragraphs"]}
    full = "\n".join(tafsir["tafsir"][k] for k in t["sources"])
    for e in t["excerpts"]:
        assert e in full, (t["id"], e[:40])

BLOCKS = []
for t in TOPICS:
    plain = "\n\n".join(p["text"] for p in t["paragraphs"])
    lesson_text = "  ".join(t["excerpts"])
    block = """  {
    id: "%s",
    title: "%s",
    icon: "%s",
    plainLesson: { text: %s },
    lesson: { text: %s, reference: "%s" },
    items: [
%s
    ],
  },
""" % (t["id"], t["title"], t["icon"], json.dumps(plain, ensure_ascii=False), json.dumps(lesson_text, ensure_ascii=False), t["reference"], t["items"])
    BLOCKS.append(block)

idx = ts.rfind("];\n")
assert idx >= 0
ts = ts[:idx] + "".join(BLOCKS) + ts[idx:]

# أقسام: imsak و fadl في ram-sawm، والشك وشعبان في ram-nafl
sec = sec.replace('"madmada", "baqaya", "balal"]', '"madmada", "baqaya", "balal", "imsak-time", "fadl-sawm"]')
sec = sec.replace('"white-days", "nafl-qada", "jumua-sawm"]', '"white-days", "nafl-qada", "jumua-sawm", "yaum-shakk", "shaaban-sawm"]')

open(TS_PATH, "w", encoding="utf-8").write(ts)
open(SEC_PATH, "w", encoding="utf-8").write(sec)
json.dump(tafsir, open(TAF_PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
json.dump(hadith, open(HAD_PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
json.dump(lessons, open(LES_PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("ok", [t["id"] for t in TOPICS])
