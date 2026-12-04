"""يبني حزمة العمل: لكل مفتاح بلا شرح نص الحديث المعروض ومقتطف الشرح من الكتب المجلوبة (fetch_sources.py).
الاستعمال: python3 extract_pack.py [مجلد_المصادر] [ملف_الإخراج]"""
import re, glob, json, sys, os, collections
SRC = sys.argv[1] if len(sys.argv) > 1 else "/tmp/src"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/tmp/pack.json"
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../..")
AR = "٠١٢٣٤٥٦٧٨٩"
lat = lambda s: re.sub(r"[٠-٩]", lambda m: str(AR.index(m.group())), s)
ar = lambda n: "".join(AR[int(c)] for c in str(n))
B = [(r"أبي داود|أبو داود|أبى داود", "أبو داود"), (r"ابن ماجه|ابن ماجة", "ابن ماجه"), ("الترمذي", "الترمذي"), ("النسائي", "النسائي"), ("البخاري", "البخاري"), (r"(^|[\s،:])مسلم", "مسلم")]
def key(ref):
    t = lat(ref)
    for p, n in B:
        m = re.search(p, t)
        if m:
            d = re.search(r"\d+", t[m.end():])
            if d: return n + " " + ar(int(d.group()))
def norm(s):
    s = re.sub(r"[\u064B-\u0652\u0670\u0640\u200f‏]", "", s)
    s = re.sub(r"[إأآ]", "ا", s).replace("ى", "ي").replace("ة", "ه")
    return re.sub(r"[^\u0621-\u064A ]", " ", s).split()
have = set(re.findall(r'^  "([^"]+)": \{', open(os.path.join(ROOT, "lib/content/hadith-sharh.ts"), encoding="utf8").read(), re.M))
texts = collections.defaultdict(list)
for f in glob.glob(os.path.join(ROOT, "lib/**/*.ts"), recursive=True):
    if f.endswith("hadith-sharh.ts"): continue
    s = open(f, encoding="utf8").read()
    for m in re.finditer(r'text: ?"((?:[^"\\]|\\.)*)",\s*(?:[a-zA-Z]+: ?"[^"]*",\s*)*?reference: ?"([^"]+)"', s):
        k = key(m.group(2))
        if k and k not in have: texts[k].append(m.group(1))
    for m in re.finditer(r'text: ?"((?:[^"\\]|\\.)*)",\s*narrator: ?"[^"]*",\s*book: ?"([^"]+)",\s*number: ?"?([^",\s]+)"?', s):
        d = re.search(r"\d+", lat(m.group(3)))
        for pt, n in B:
            if d and re.search(pt, m.group(2)):
                k = n + " " + ar(int(d.group()))
                if k not in have: texts[k].append(m.group(1))
                break
# المكتبة: id/text/reference
miss = json.load(open("/tmp/miss.json")) if os.path.exists("/tmp/miss.json") else {}
def rd(n): return open(os.path.join(SRC, n + ".txt"), encoding="utf8").read().split("\n")
def sections(L, pat):
    idx = collections.OrderedDict()
    for i, l in enumerate(L):
        m = re.match(pat, l)
        if m: idx.setdefault(int(m.group(1)), []).append(i)
    return idx
def cut(L, idx, n, nxt, cap=6000):
    if n not in idx: return None
    i = idx[n][0]; j = i + 1
    while j < len(L) and not re.match(nxt, L[j]): j += 1
    t = " ".join(x.lstrip("~ ") for x in L[i:j] if not x.startswith("# PageV"))
    return t[:cap]
book = {"البخاري": ("fath", r"# \[(\d+)\]", r"# \[\d+\]"), "الترمذي": ("tuhfa", r"# (\d+) ", r"# \d+ "), "أبو داود": ("awn", r"# (\d+) ", r"# \d+ ")}
cache = {}
pack = {}
for k in sorted(texts):
    b, n = k.rsplit(" ", 1); num = int(lat(n))
    ent = {"key": k, "hadith": texts[k][0], "commentary": None}
    if b in book:
        nm, p, nx = book[b]
        if nm not in cache:
            L = rd(nm); cache[nm] = (L, sections(L, p))
        L, idx = cache[nm]
        ent["commentary"] = cut(L, idx, num, nx)
    pack[k] = ent
# احتياط: البحث بعبارات من متن الحديث في نص الشرح (مسلم وما لم يُعثر له على رقم)
NB = {"البخاري": "fath", "مسلم": "minhaj", "الترمذي": "tuhfa", "أبو داود": "awn"}
norm_cache = {}
def nb(nm):
    if nm not in norm_cache:
        raw = re.sub(r"# PageV\d+P\d+|~~|^# ", " ", "\n".join(rd(nm)), flags=re.M)
        norm_cache[nm] = " ".join(norm(raw))
    return norm_cache[nm]
for k, v in pack.items():
    if v["commentary"]: continue
    b = k.rsplit(" ", 1)[0]; T = nb(NB[b]) if b in NB else None
    if not T: continue
    toks = norm(v["hadith"])
    for L in (6, 5, 4):
        hit = None
        for st in range(0, max(1, min(len(toks) - L, 25))):
            ph = " ".join(toks[st:st + L])
            if len(ph) < 18: continue
            c = T.count(ph)
            if 1 <= c <= 3:
                hit = T.find(ph); break
        if hit is not None:
            v["commentary"] = T[max(0, hit - 200):hit + 5000]; v["matched_by_phrase"] = True; break
json.dump(pack, open(OUT, "w"), ensure_ascii=False, indent=1)
print(len(pack), collections.Counter((k.rsplit(" ", 1)[0], bool(v["commentary"]), bool(v.get("matched_by_phrase"))) for k, v in pack.items()))
