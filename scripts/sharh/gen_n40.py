import json,sys,os
sys.path.insert(0,os.path.dirname(__file__))
import n40_a,n40_b,n40_c,n40_d,n40_e,n40_f
S={}
for m in (n40_a,n40_b,n40_c,n40_d,n40_e,n40_f): S.update(m.S)
AR=str.maketrans("0123456789","٠١٢٣٤٥٦٧٨٩")
AR=str.maketrans("0123456789","٠١٢٣٤٥٦٧٨٩")
import re
def key(book,num):
    d=re.search(r"\d+",str(num).translate(str.maketrans("٠١٢٣٤٥٦٧٨٩","0123456789"))).group()
    return f"{book} {int(d)}".translate(AR)
naw=json.load(open('/tmp/x/naw.json'))
SRC="شرح الأربعين النووية لابن دقيق العيد"
out={}
for n,_id,book,num,source in naw:
    kk=key(book,num)
    assert kk not in out,kk
    out[kk]=S[n].strip()
body="{\n"+"".join(f'  {json.dumps(k,ensure_ascii=False)}: {{\n    text: {json.dumps(v,ensure_ascii=False)},\n    source: {json.dumps(SRC,ensure_ascii=False)}\n  }},\n' for k,v in out.items())+"}"
f='lib/content/hadith-sharh.ts'
t=open(f).read()
t=re.sub(r"HADITH_SHARH: Record<string, HadithSharh> = \{[^;]*\};","HADITH_SHARH: Record<string, HadithSharh> = "+body.replace("\\","\\\\")+";",t,count=1,flags=re.S)
open(f,'w').write(t)
print(len(out))
