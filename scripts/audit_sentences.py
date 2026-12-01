import json, re, sys

sec = sys.argv[1]
d = json.load(open("data/source/%s-lessons.json" % sec))
PATS = ["دار الإفتاء", "الدار", "ابن كثير", "بتقول", "بيقول", "بيشرح", "بتعرف", "بتنقل", "تفسير"]
seen = set()
for tid, t in d["topics"].items():
    for par in t["paragraphs"]:
        for s in re.split(r"(?<=[.؟!])\s+|\n+", par["text"]):
            if any(p in s for p in PATS):
                key = (tid, s)
                if key in seen:
                    continue
                seen.add(key)
                print("[%s|%s] %s" % (tid, par["basis"], s))
                print()
