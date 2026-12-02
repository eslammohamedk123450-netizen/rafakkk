# -*- coding: utf-8 -*-
"""أدوات مشتركة لتوليد دروس المحاضرات: اقتطاف حرفي من نسخ البخاري ومسلم الكاملة (fawazahmed0/hadith-api، ترقيم مسلم: عبد الباقي) ومن مصحف التطبيق.
تحتاج الملفين /tmp/ed/ara-bukhari.json و/tmp/ed/ara-muslim.json."""
import json, re

def _strip(s): return re.sub("[\u064b-\u0652\u0670\u0640\u200f\u200e]", "", s)
def _nrm(s):
    s = re.sub("[،,.\"؛]", "", _strip(s))
    s = re.sub("[أإآٱ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
    return re.sub(r"\s+", " ", s)
def _map(s):
    out, idx = [], []
    prev_space = False
    for i, ch in enumerate(s):
        if re.match("[\u064b-\u0652\u0670\u0640\u200f\u200e،,.\"؛]", ch): continue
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

BUK = {str(h["hadithnumber"]): h["text"] for h in json.load(open("/tmp/ed/ara-bukhari.json", encoding="utf-8"))["hadiths"]}
MUS = {}
for h in json.load(open("/tmp/ed/ara-muslim.json", encoding="utf-8"))["hadiths"]:
    if h.get("arabicnumber") is not None: MUS[str(h["arabicnumber"])] = h["text"]
QURAN = {}
for page in json.load(open("assets/quran/quran-data.json", encoding="utf-8"))["pages"]:
    for s, a, t in page: QURAN[(s, a)] = t

USED = {}  # مفتاح الأرشيف -> النص الكامل

def hadith_text(hid):
    return (BUK if hid[0] == "B" else MUS)[hid[1:]]
def archive_key(hid):
    return ("صحيح البخاري، حديث " if hid[0] == "B" else "صحيح مسلم، حديث ") + hid[1:]

ERRORS = []
def cut(hid, start, end):
    try: return _cut(hid, start, end)
    except AssertionError as e:
        ERRORS.append(str(e)); return "؟؟"
def _cut(hid, start, end):
    text = hadith_text(hid)
    USED[archive_key(hid)] = text
    n, idx = _map(text)
    s = n.find(_nrm(start)); assert s >= 0, (hid, "start", start)
    e = n.find(_nrm(end), s); assert e >= 0, (hid, "end", end)
    e += len(_nrm(end)) - 1
    j = idx[e] + 1
    while j < len(text) and re.match("[\u064b-\u0652\u0670\u0640]", text[j]): j += 1
    return re.sub("[\u200f\u200e]", "", text[idx[s]:j]).replace('"', "").strip()

def quran(spec):
    s, rng = spec.split(":")
    a, b = (rng.split("-") + [rng])[:2] if "-" in rng else (rng, rng)
    parts = []
    for k in range(int(a), int(b) + 1):
        t = QURAN[(int(s), k)]
        parts.append(t)
    return "﴿" + " ".join(parts) + "﴾"

def render(p):
    p = re.sub(r"\[\[([BM][0-9.]+)\|([^|]+)\|([^\]]+)\]\]", lambda m: "«" + cut(m.group(1), m.group(2), m.group(3)) + "»", p)
    p = re.sub(r"\(\((\d+:[0-9-]+)\)\)", lambda m: quran(m.group(1)), p)
    return p

def ts_str(s): return json.dumps(s, ensure_ascii=False)

def emit_topic(t):
    chs = []
    for c in t["chapters"]:
        paras = ",\n".join("          " + ts_str(render(p)) for p in c["paras"])
        chs.append("      {\n        title: %s,\n        icon: %s,\n        art: %s,\n        paragraphs: [\n%s,\n        ],\n      }" % (ts_str(c["title"]), ts_str(c["icon"]), ts_str(c["art"]), paras))
    srcs = ",\n".join("      " + ts_str(x) for x in t["sources"])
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
  }""" % (ts_str(t["id"]), ts_str(t["title"]), ts_str(t["icon"]), ts_str(t["plain"]), ts_str(render(t["intro"])), ",\n".join(chs), srcs)

def write_ts(path, header, const, topics):
    body = None
    body = ",\n".join(emit_topic(t) for t in topics)
    open(path, "w", encoding="utf-8").write(header + "\nimport type { FamilyTopic } from \"./family-parents-data\";\n\nexport const %s: FamilyTopic[] = [\n%s,\n];\n" % (const, body))

def save_archive(path, note):
    try: d = json.load(open(path, encoding="utf-8"))
    except FileNotFoundError: d = {"note": note, "items": {}}
    d["items"].update(USED)
    json.dump(d, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
