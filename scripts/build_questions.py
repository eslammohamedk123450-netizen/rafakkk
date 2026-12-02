# -*- coding: utf-8 -*-
"""يبني قسم «أسئلة يسألها غير المسلمين»: يولّد lib/content/questions-data.ts من scripts/questions_t*.py
ويؤرشف النصوص المستخدمة حرفيًا في data/source/questions-*.json.
النصوص بين «» مقتطفات حرفية من: نسخ البخاري ومسلم والترمذي (fawazahmed0/hadith-api، ترقيم مسلم: عبد الباقي)،
وتفسير ابن كثير (quran.com تفسير ١٤)، وصفحات دار الإفتاء المصرية المقروءة من موقعها.
تشغيل من جذر المستودع: python3 scripts/build_questions.py"""
import json, re, sys, os, glob, importlib
sys.path.insert(0, "scripts")
import gen_lecture_common as G
G.TIR = {str(h["arabicnumber"]): h["text"] for h in json.load(open("/tmp/ed/ara-tirmidhi.json", encoding="utf-8"))["hadiths"] if h.get("arabicnumber") is not None}
_ht = G.hadith_text
G.hadith_text = lambda hid: G.TIR[hid[1:]] if hid[0] == "T" else _ht(hid)
G.archive_key = lambda hid: {"B": "صحيح البخاري، حديث ", "M": "صحيح مسلم، حديث ", "T": "جامع الترمذي، حديث "}[hid[0]] + hid[1:]
T = []
for _f in sorted(glob.glob("scripts/questions_t[0-9]*.py")):
    T += importlib.import_module(os.path.basename(_f)[:-3]).T

PAGES = [("b1", ["hijab", "hijab2", "jihadaim", "jihadsword", "sword"]), ("b2", ["sword2", "civil", "maryam", "isa", "ridda"]), ("b3", ["hudud", "poly", "ahl", "muamala", "freedom"])]
FATWAS = {}
for fname, keys in PAGES:
    raw = open("/tmp/q/%s.txt" % fname, encoding="utf-8").read()
    parts = re.split(r"^\[(\d)\] ", raw, flags=re.M)[1:]
    for i in range(0, len(parts), 2):
        body = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", parts[i + 1])
        body = body.split("- حديقة الخالدين")[0]
        FATWAS[keys[int(parts[i]) - 1]] = re.sub(r"\n{3,}", "\n\n", body).strip()

IK = {}
for p in ("/tmp/ik/ik.json", "/tmp/ik/q.json"):
    for k, v in json.load(open(p, encoding="utf-8")).items():
        v = v[0] if isinstance(v, list) else v
        if not v.startswith("ERR"): IK[k] = re.sub(r"\s+", " ", v).strip()

def _norm_map(s):
    out, idx, prev = [], [], False
    for i, ch in enumerate(s):
        if re.match("[\u064b-\u0652\u0670\u0640\u200f\u200e،,.\"؛«»:()\\[\\]]", ch): continue
        c = ch
        if c in "أإآٱ": c = "ا"
        elif c == "ى": c = "ي"
        elif c == "ة": c = "ه"
        if c.isspace():
            if prev: continue
            c = " "; prev = True
        else: prev = False
        out.append(c); idx.append(i)
    return "".join(out), idx
def _nrm(s): return _norm_map(s)[0]
USED_FATWA, USED_IK = set(), set()
def cut_from(pool, used, key, start, end):
    try: return _cut_from(pool, used, key, start, end)
    except AssertionError as e:
        G.ERRORS.append(str(e)); return "؟؟"
def _cut_from(pool, used, key, start, end):
    text = pool[key]; used.add(key)
    n, idx = _norm_map(text)
    s = n.find(_nrm(start)); assert s >= 0, (key, "start", start)
    e = n.find(_nrm(end), s); assert e >= 0, (key, "end", end)
    e += len(_nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[\u064b-\u0652\u0670\u0640]", text[j]): j += 1
    return re.sub("[\u200f\u200e]", "", text[idx[s]:j]).replace('"', "").strip()
def render(p):
    p = re.sub(r"\[\[([BMT][0-9.]+)\|([^|]+)\|([^\]]+)\]\]", lambda m: "«" + G.cut(m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"\(\((\d+:[0-9-]+)\)\)", lambda m: G.quran(m.group(1)), p)
    p = re.sub(r"<<D([a-z0-9]+)\|([^|]+)\|([^>]+)>>", lambda m: "«" + cut_from(FATWAS, USED_FATWA, m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"<<K(\d+:\d+)\|([^|]+)\|([^>]+)>>", lambda m: "«" + cut_from(IK, USED_IK, m.group(1), m.group(2), m.group(3)) + "»", p)
    return p
ts = G.ts_str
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
header = "// دروس قسم «أسئلة يسألها غير المسلمين». كل نص بين «» مقتطف حرفي من: صحيح البخاري ومسلم وجامع الترمذي (data/source/questions-hadith.json)، وتفسير ابن كثير (data/source/questions-tafsir.json)، وصفحات دار الإفتاء المصرية (data/source/questions-fatwas.json). الآيات بين ﴿﴾ من مصحف التطبيق.\n// تُولَّد بـ scripts/build_questions.py"
open("lib/content/questions-data.ts", "w", encoding="utf-8").write(header + "\nimport type { FamilyTopic } from \"./family-parents-data\";\n\nexport const QUESTIONS_TOPICS: FamilyTopic[] = [\n%s,\n];\n" % ",\n".join(emit_topic(t) for t in T))
G.save_archive("data/source/questions-hadith.json", "نصوص منقولة حرفيًا من نسخ صحيح البخاري وصحيح مسلم (ترقيم عبد الباقي) وجامع الترمذي العربية.")
json.dump({"note": "صفحات من موقع دار الإفتاء المصرية كما وردت، للاختبار فقط ولا تُعرض داخل التطبيق.", "fatwas": {k: FATWAS[k] for k in sorted(USED_FATWA)}}, open("data/source/questions-fatwas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"note": "تفسير ابن كثير من quran.com (تفسير رقم ١٤)، للاختبار فقط ولا يُعرض داخل التطبيق.", "tafsir": {k: IK[k] for k in sorted(USED_IK)}}, open("data/source/questions-tafsir.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("topics", len(T), "| hadith", len(G.USED), "| fatwas", sorted(USED_FATWA), "| ik", sorted(USED_IK))
if G.ERRORS: print("ERRORS:", *G.ERRORS, sep="\n")
