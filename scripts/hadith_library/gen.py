import json,re,h,build,narr,narr2
import narr3
narr.N.update(narr2.N2); narr.N.update(narr3.N3)
from build import rows,ar,number,FULL,AR,COMM
narr.N[('ibnmajah',2043)]=('أبو ذر الغفاري','ذر'); narr.N[('bukhari',5985)]=('أبو هريرة','هريره'); narr.N[('tirmidhi',1919)]=('أنس بن مالك','انس')
STARTS={('muslim',108):'يا رسول الله ارايت',('muslim',159):'قل لي في الاسلام',('bukhari',6116):'اوصني',('muslim',2329):'يا رسول الله ذهب اهل الدثور',('tirmidhi',2616):'يا رسول الله اخبرني بعمل',('muslim',6516):'سالت رسول الله',('abudawud',4607):'فوعظنا موعظه',('tirmidhi',2516):'كنت خلف رسول الله'}
def norm_map(s):
    out,idx=[],[]
    for i,ch in enumerate(s):
        if ch in "\u200f\u200e" or "\u064B"<=ch<="\u0652" or ch in "\u0670\u0640": continue
        ch={"أ":"ا","إ":"ا","آ":"ا","ٱ":"ا","ى":"ي","ة":"ه"}.get(ch,ch)
        if not("\u0621"<=ch<="\u064A"): ch=" "
        if ch==" " and out and out[-1]==" ": continue
        out.append(ch); idx.append(i)
    return "".join(out),idx
def matn2(x,start=None):
    t=x['text']
    if start:
        n,idx=norm_map(t); k=t.find('صلى الله عليه وسلم'); floor=len(norm_map(t[:k])[0]) if k>=0 else 0
        j=n.find(start,floor)
        if j<0: j=n.find(start)
        assert j>=0,(x['hadithnumber'],start)
        body=t[idx[j]:]
    else:
        i=t.find('"'); assert i>=0; body=t[i+1:]
    cut=len(body)
    for c in COMM:
        j=body.find(c)
        if 0<=j<cut: cut=j
    body=body[:cut]; k=body.rfind('"')
    if k>=0: body=body[:k]
    body=body.replace('\u200f','').replace('"','')
    body=re.sub(r'\s+',' ',body).strip(); body=re.sub(r'\s*\.\s*$','',body).strip()
    return body
import subprocess
core=subprocess.run(['git','show','origin/main:lib/content/hadith-data.ts'],capture_output=True,text=True,cwd='../..').stdout
CORE_IDS=set(re.findall(r'"id": "([^"]+)"',core))
items={}; out=[]
for r in rows:
    if (r['b'],r['x']['hadithnumber']) in {('bukhari',884),('abudawud',3534)}: continue
    b=r['b']; x=r['x']; k=(b,x['hadithnumber'])
    num=number(b,x)
    if f"{AR[b]}-{num}" in CORE_IDS:
        if r['nawawi']:
            num=ar(h.std(b,x)[0])
            if f"{AR[b]}-{num}" in CORE_IDS:
                print('CORE-NAWAWI',r['nawawi'],f"{AR[b]}-{num}"); continue
        else: continue
    key=f"{FULL[b]}، حديث {num}"
    if key in items:
        assert not r['nawawi'],key
        continue
    assert f"{AR[b]}-{num}" not in CORE_IDS,(b,num)
    items[key]=dict(book=b,hadithnumber=x['hadithnumber'],grades=x.get('grades',[]),fullText=x['text'])
    if (k in narr2.N2 or k in narr3.N3) and h.norm(narr.N[k][1]) not in h.norm(x["text"]): print("NARRFAIL",k,narr.N[k])
    out.append(dict(id=f"{AR[b]}-{num}",text=matn2(x,STARTS.get(k)),narrator=narr.N[k][0],book=AR[b],number=num,category=r['cat'],nawawi=r['nawawi'],source=key))
json.dump({"note":"نصوص أحاديث مكتبة الأحاديث (الأربعون النووية وأحاديث الموضوعات) كاملة من fawazahmed0/hadith-api (Unlicense): ara-bukhari وara-muslim وara-abudawud وara-tirmidhi وara-nasai وara-ibnmajah. رقم مسلم المعروض هو الرقم المعياري. لا يُعرض fullText داخل التطبيق: المتن المعروض مقتطف حرفي منه.","items":items},open('../../data/source/hadith-library-hadith.json','w'),ensure_ascii=False,indent=1)
json.dump(out,open('/tmp/hadith-library.json','w'),ensure_ascii=False)
print(len(out))
for o in out:
    if o['nawawi'] in (2,7,21,22,25,27,28,29,16,19) : print(o['nawawi'],o['text'][:90],'…',o['text'][-40:])

# ---- TS emit
def q(s): return json.dumps(s,ensure_ascii=False)
lines=["// ملف مولّد بـ scripts/build_hadith_library.py من data/source/hadith-library-hadith.json. لا تعدله يدويًا.","// كل متن مقتطف حرفي من نص الحديث الكامل في ملف المصدر (الأربعون النووية وأحاديث الموضوعات من الكتب الستة).","export const LIBRARY_HADITHS = ["]
for o in out:
    f=[f'    id: {q(o["id"])}',f'    text: {q(o["text"])}',f'    narrator: {q(o["narrator"])}',f'    book: {q(o["book"])}',f'    number: {q(o["number"])}',f'    category: {q(o["category"])}']
    if o['nawawi']: f.append(f'    nawawi: {o["nawawi"]}')
    f.append(f'    source: {q(o["source"])}')
    lines.append("  {\n"+",\n".join(f)+"\n  },")
lines.append("] as const;")
open('../../lib/content/hadith-library.generated.ts','w').write("\n".join(lines)+"\n")
weak=re.compile(r"daif|da'if|weak|munkar|mawdu|fabricated",re.I)
dis=[k for k,v in items.items() if any(weak.search(g['grade']) for g in v['grades'])]
print("DISPUTED",dis)
