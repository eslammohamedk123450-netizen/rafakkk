import re,glob,json,collections
AR="٠١٢٣٤٥٦٧٨٩"
def lat(s): return re.sub(r'[٠-٩]',lambda m:str(AR.index(m.group())),s)
B=[(r"أبي داود|أبو داود|أبى داود","أبو داود"),(r"ابن ماجه|ابن ماجة","ابن ماجه"),("الترمذي","الترمذي"),("النسائي","النسائي"),("البخاري","البخاري"),(r"(^|[\s،:])مسلم","مسلم")]
def key(ref):
    t=lat(ref)
    for p,n in B:
        m=re.search(p,t)
        if m:
            d=re.search(r'\d+',t[m.end():])
            if d: return n+" "+''.join(AR[int(c)] for c in str(int(d.group())))
    return None
src=open('lib/content/hadith-sharh.ts').read()
have=set(re.findall(r'^  "([^"]+)": \{',src,re.M))
keys=collections.defaultdict(set)
for f in glob.glob('lib/**/*.ts',recursive=True)+glob.glob('data/**/*.json',recursive=True)+glob.glob('app/**/*.ts*',recursive=True):
    if f.endswith('hadith-sharh.ts'): continue
    s=open(f,encoding='utf8').read()
    for m in re.finditer(r'type: ?"hadith"[^\n]*?reference: ?"([^"]+)"',s): 
        k=key(m.group(1)); 
        if k: keys[k].add(f)
    for m in re.finditer(r'"?type"?: ?"hadith",.{0,3000}?"?reference"?: ?"([^"]+)"',s,re.S):
        k=key(m.group(1)); 
        if k: keys[k].add(f)
# HADITHS book/number
for f in ['lib/content/hadith-data.ts','lib/content/hadith-library.generated.ts','lib/content/arbaeen-hadith.ts']:
    s=open(f,encoding='utf8').read()
    for m in re.finditer(r'book: ?"([^"]+)",\s*number: ?"?([^",\s]+)"?',s):
        d=re.search(r'\d+',lat(m.group(2)))
        if d:
            for p,n in B:
                if re.search(p,m.group(1)): keys[n+" "+''.join(AR[int(c)] for c in str(int(d.group())))].add(f);break
miss=sorted(k for k in keys if k not in have)
print(len(keys),len(have),len(miss),collections.Counter(k.rsplit(' ',1)[0] for k in miss))
json.dump({k:sorted(keys[k]) for k in miss},open('/tmp/miss.json','w'),ensure_ascii=False,indent=0)
