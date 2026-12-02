# -*- coding: utf-8 -*-
"""يبني قسم «شمائل النبي ﷺ وأخلاقه»: يولّد lib/content/shamail-data.ts من scripts/shamail_t*.py
ويؤرشف النصوص المستخدمة حرفيًا في data/source/shamail-hadith.json.
النصوص بين «» مقتطفات حرفية من نسخ البخاري ومسلم (ترقيم عبد الباقي) والترمذي (fawazahmed0/hadith-api).
تشغيل من جذر المستودع: python3 scripts/build_shamail.py"""
import json, re, sys, os, glob, importlib
sys.path.insert(0, "scripts")
import gen_lecture_common as G
G.TIR = {str(h["arabicnumber"]): h["text"] for h in json.load(open("/tmp/ed/ara-tirmidhi.json", encoding="utf-8"))["hadiths"] if h.get("arabicnumber") is not None}
_ht = G.hadith_text
G.hadith_text = lambda hid: G.TIR[hid[1:]] if hid[0] == "T" else _ht(hid)
G.archive_key = lambda hid: {"B": "صحيح البخاري، حديث ", "M": "صحيح مسلم، حديث ", "T": "جامع الترمذي، حديث "}[hid[0]] + hid[1:]
T = []
for _f in sorted(glob.glob("scripts/shamail_t[0-9]*.py")):
    T += importlib.import_module(os.path.basename(_f)[:-3]).T
ts = G.ts_str
def render(p):
    return re.sub(r"\[\[([BMT][0-9.]+)\|([^|]+)\|([^\]]+)\]\]", lambda m: "«" + G.cut(m.group(1), m.group(2), m.group(3)) + "»", p)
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
header = "// دروس قسم «شمائل النبي ﷺ وأخلاقه». كل نص بين «» مقتطف حرفي من نسخ صحيح البخاري وصحيح مسلم وجامع الترمذي الكاملة (ترقيم مسلم: عبد الباقي؛ النصوص في data/source/shamail-hadith.json).\n// تُولَّد بـ scripts/build_shamail.py"
open("lib/content/shamail-data.ts", "w", encoding="utf-8").write(header + "\nimport type { FamilyTopic } from \"./family-parents-data\";\n\nexport const SHAMAIL_TOPICS: FamilyTopic[] = [\n%s,\n];\n" % ",\n".join(emit_topic(t) for t in T))
G.save_archive("data/source/shamail-hadith.json", "نصوص منقولة حرفيًا من نسخ صحيح البخاري وصحيح مسلم (ترقيم عبد الباقي) وجامع الترمذي العربية.")
print("topics", len(T), "| hadith", len(G.USED))
if G.ERRORS: print("ERRORS:", *G.ERRORS, sep="\n")
