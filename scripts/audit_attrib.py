import json, re

PATS = ["دار الإفتاء المصرية", "الدار", "ابن كثير", "بتقول", "بيقول", "بيشرح",
        "أفتت الدار", "تقول الدار", "ذكرت الدار", "بينت الدار", "وبحسب فتوى", "عند دار الإفتاء"]
for sec in ["excuses", "tahara", "prayer", "prayer-detail", "tongue"]:
    d = json.load(open("data/source/%s-lessons.json" % sec))
    hits = []
    for tid, t in d["topics"].items():
        for par in t["paragraphs"]:
            for pat in PATS:
                for m in re.finditer(re.escape(pat), par["text"]):
                    hits.append((tid, par["basis"], par["text"][max(0, m.start() - 40):m.end() + 40]))
    print("==", sec, len(hits))
    for h in hits:
        print("   ", h[0], h[1], "|", h[2].replace("\n", " "))
