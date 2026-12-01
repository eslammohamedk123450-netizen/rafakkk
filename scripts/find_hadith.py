import json, sys, re

def load(b):
    return json.load(open("/tmp/ed/ara-%s.json" % b))["hadiths"]

def norm(s):
    s = re.sub("[\u064b-\u0652\u0670\u0640\u200f\u200e]", "", s)
    return s

b = load("bukhari")
m = load("muslim")
q = sys.argv[1]
limit = int(sys.argv[2]) if len(sys.argv) > 2 else 6
for name, arr in (("bukhari", b), ("muslim", m)):
    n = 0
    for h in arr:
        t = norm(h["text"])
        if q in t:
            n += 1
            if n > limit:
                break
            print(name, h["hadithnumber"], h.get("arabicnumber"), t[:260].replace("\n", " "))
            print("---")
