import json,sys,os,re,glob,importlib
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
AR=str.maketrans("0123456789","٠١٢٣٤٥٦٧٨٩")
def key(book,num):
    d=re.search(r"\d+",str(num).translate(str.maketrans("٠١٢٣٤٥٦٧٨٩","0123456789"))).group()
    return f"{book} {int(d)}".translate(AR)
out={}
# الأربعون: مفاتيح من /tmp/x/naw.json إن وجد، وإلا من الملف الحالي
S={}
for m in "abcdef": S.update(importlib.import_module("n40_"+m).S)
naw=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"naw_keys.json")))
SRC="شرح الأربعين النووية لابن دقيق العيد"
for n,book,num in naw: out[key(book,num)]=(S[n].strip(),SRC)
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),"b_*.py"))):
    m=importlib.import_module(os.path.basename(f)[:-3])
    for k,(t,s) in m.E.items(): out[k]=(t.strip(),s)
body="{\n"+"".join(f'  {json.dumps(k,ensure_ascii=False)}: {{\n    text: {json.dumps(t,ensure_ascii=False)},\n    source: {json.dumps(s,ensure_ascii=False)}\n  }},\n' for k,(t,s) in out.items())+"}"
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../lib/content/hadith-sharh.ts")
t=open(f).read()
t=re.sub(r"HADITH_SHARH: Record<string, HadithSharh> = \{.*?\n\};|HADITH_SHARH: Record<string, HadithSharh> = \{\};","HADITH_SHARH: Record<string, HadithSharh> = "+body.replace("\\","\\\\")+";",t,count=1,flags=re.S)
open(f,'w').write(t); print(len(out))
