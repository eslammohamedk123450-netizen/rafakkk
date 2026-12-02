# -*- coding: utf-8 -*-
"""يبني قسم «شهور الهجرة ومواسم الطاعة»: يولّد lib/content/seasons-data.ts من seasons_topics*.py
ويؤرشف النصوص المستخدمة حرفيًا في data/source/seasons-*.json.
النصوص بين «» مقتطفات حرفية من: نسختي البخاري ومسلم الكاملتين (fawazahmed0/hadith-api، ترقيم مسلم: عبد الباقي)،
وتفسير ابن كثير (quran.com تفسير ١٤)، وفتاوى دار الإفتاء المصرية المقروءة من صفحاتها، والبداية والنهاية من ويكي مصدر.
تشغيل من جذر المستودع: python3 scripts/build_seasons.py"""
import json, re, sys, os
sys.path.insert(0, "scripts")
import gen_lecture_common as G
import glob, importlib
T = []
for _f in sorted(glob.glob('scripts/seasons_t[0-9]*.py')):
    T += importlib.import_module(os.path.basename(_f)[:-3]).T

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------- تجهيز نصوص الفتاوى من الصفحات المجلوبة ----------
def parse_pages(path):
    raw = open(path, encoding="utf-8").read()
    pages = {}
    parts = re.split(r"^\[\d+\] ", raw, flags=re.M)
    heads = re.findall(r"^\[\d+\] .*?(https://www\.dar-alifta\.org/ar/[Ff]atwa/[Dd]etails/(\d+))/", raw, flags=re.M | re.S)
    urls = re.findall(r"https://www\.dar-alifta\.org/ar/[Ff]atwa/[Dd]etails/(\d+)/", raw)
    bodies = re.split(r"^\[\d+\] .*?\nhttps://www\.dar-alifta\.org\S*\n", raw, flags=re.M | re.S)[1:]
    for fid, body in zip(urls, bodies):
        body = body.split("- حديقة الخالدين")[0]
        body = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", body)
        body = re.sub(r"\n{3,}", "\n\n", body).strip()
        pages["dar-" + fid] = body
    return pages

FATWAS = {}
FATWAS.update(parse_pages("/tmp/fatwas/batch1.txt"))
FATWAS.update(parse_pages("/tmp/fatwas/batch2.txt"))

# ---------- تفسير ابن كثير ----------
IKRAW = json.load(open("/tmp/ik/ik.json", encoding="utf-8"))
IK = {k: re.sub(r"\s+", " ", (v[0] if isinstance(v, list) else v)).strip() for k, v in IKRAW.items()}

# ---------- البداية والنهاية (ويكي مصدر) ----------
BIDAYA_RAW = open("/tmp/fatwas/bidaya-husayn.txt", encoding="utf-8").read()
BIDAYA_RAW = BIDAYA_RAW.split("\n", 4)[4] if BIDAYA_RAW.startswith("[1]") else BIDAYA_RAW
BIDAYA_RAW = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", BIDAYA_RAW)
BIDAYA = {"husayn-61": re.sub(r"\n{3,}", "\n\n", BIDAYA_RAW).strip()}

# ---------- القاطع الموحد ----------
def _norm_map(s):
    out, idx = [], []
    prev_space = False
    for i, ch in enumerate(s):
        if re.match("[ً-ْٰـ‏‎،,.\"؛«»﴿﴾:()]", ch):
            continue
        c = ch
        if c in "أإآٱ": c = "ا"
        elif c == "ى": c = "ي"
        elif c == "ة": c = "ه"
        if c.isspace():
            if prev_space: continue
            c = " "; prev_space = True
        else: prev_space = False
        out.append(c); idx.append(i)
    return "".join(out), idx

def _nrm(s):
    n, _ = _norm_map(s)
    return n

USED_FATWA, USED_IK, USED_BIDAYA = set(), set(), set()

def cut_from(pool, used, key, start, end):
    text = pool[key]
    used.add(key)
    n, idx = _norm_map(text)
    s = n.find(_nrm(start)); assert s >= 0, (key, "start", start)
    e = n.find(_nrm(end), s); assert e >= 0, (key, "end", end)
    e += len(_nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[ً-ْٰـ]", text[j]): j += 1
    return re.sub("[‏‎]", "", text[idx[s]:j]).replace('"', "").strip()

def render(p):
    p = re.sub(r"\[\[([BM][0-9.]+)\|([^|]+)\|([^\]]+)\]\]", lambda m: "«" + G.cut(m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"\(\((\d+:[0-9-]+)\)\)", lambda m: G.quran(m.group(1)), p)
    p = re.sub(r"<<D(\d+)\|([^|]+)\|([^>]+)>>", lambda m: "«" + cut_from(FATWAS, USED_FATWA, "dar-" + m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"<<K(\d+:\d+)\|([^|]+)\|([^>]+)>>", lambda m: "«" + cut_from(IK, USED_IK, m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"<<N([a-z0-9-]+)\|([^|]+)\|([^>]+)>>", lambda m: "«" + cut_from(BIDAYA, USED_BIDAYA, m.group(1), m.group(2), m.group(3)) + "»", p)
    return p

def ts(s): return json.dumps(s, ensure_ascii=False)

def emit_topic(t):
    chs = []
    for c in t["chapters"]:
        paras = ",\n".join("          " + ts(render(p)) for p in c["paras"])
        chs.append("      {\n        title: %s,\n        icon: %s,\n        paragraphs: [\n%s,\n        ],\n      }" % (ts(c["title"]), ts(c["icon"]), paras))
    srcs = ",\n".join("      " + ts(x) for x in t["sources"])
    return """  {
    id: %s,
    title: %s,
    icon: %s,
    plainLesson: { text: %s },
    lesson: { text: "", reference: "المصادر في أسفل الدرس" },
    items: [],
    lecture: {
      intro: %s,
      chapters: [
%s,
      ],
      sources: [
%s,
      ],
    },
  }""" % (ts(t["id"]), ts(t["title"]), ts(t["icon"]), ts(render(t["plain"])), ts(render(t["intro"])), ",\n".join(chs), srcs)

body = ",\n".join(emit_topic(t) for t in T)
header = "// دروس قسم «شهور الهجرة ومواسم الطاعة». كل نص بين «» مقتطف حرفي من: نسختي صحيح البخاري وصحيح مسلم الكاملتين (ترقيم مسلم: عبد الباقي؛ النصوص في data/source/seasons-hadith.json)،\n// وتفسير ابن كثير (data/source/seasons-tafsir.json)، وفتاوى دار الإفتاء المصرية (data/source/seasons-fatwas.json)، والبداية والنهاية من ويكي مصدر (data/source/seasons-bidaya.json). الآيات بين ﴿﴾ من مصحف التطبيق.\n// تُولَّد بـ scripts/build_seasons.py"
open("lib/content/seasons-data.ts", "w", encoding="utf-8").write(header + "\nimport type { FamilyTopic } from \"./family-parents-data\";\n\nexport const SEASONS_TOPICS: FamilyTopic[] = [\n%s,\n];\n" % body)

G.save_archive("data/source/seasons-hadith.json", "نصوص منقولة حرفيًا من نسختي صحيح البخاري وصحيح مسلم العربيتين (ترقيم مسلم: عبد الباقي).")
json.dump({"note": "صفحات فتاوى دار الإفتاء المصرية كما وردت على dar-alifta.org (مقروءة ومؤرشفة للاختبار فقط ولا تُعرض داخل التطبيق).", "fatwas": {k: FATWAS[k] for k in sorted(USED_FATWA)}}, open("data/source/seasons-fatwas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"note": "تفسير ابن كثير من quran.com (تفسير رقم ١٤)، للاختبار فقط ولا يُعرض داخل التطبيق.", "tafsir": {k: IK[k] for k in sorted(USED_IK)}}, open("data/source/seasons-tafsir.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"note": "نص البداية والنهاية لابن كثير كما ورد في ويكي مصدر العربية، للاختبار فقط ولا يُعرض داخل التطبيق.", "pages": {k: BIDAYA[k] for k in sorted(USED_BIDAYA)}}, open("data/source/seasons-bidaya.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("topics", len(T), "| hadith", len(G.USED), "| fatwas", sorted(USED_FATWA), "| ik", sorted(USED_IK), "| bidaya", sorted(USED_BIDAYA))
if G.ERRORS: print("ERRORS:", *G.ERRORS, sep="\n")
