import json,re,sys,h,topics
from sel import pick,matn_start
NAWAWI=[(2,'muslim','الإيمان والإسلام والإحسان','ان تؤمن بالله'),]
# Nawawi: (n, book, internal number)
NAW=[(2,'muslim',93),(3,'bukhari',8),(4,'bukhari',3208),(5,'muslim',4492),(6,'bukhari',52),(7,'muslim',196),(8,'bukhari',25),(9,'muslim',6113),(10,'muslim',2346),(11,'tirmidhi',2518),(12,'tirmidhi',2317),(14,'bukhari',6878),(15,'muslim',173),(16,'bukhari',6116),(17,'muslim',5055),(18,'tirmidhi',1987),(19,'tirmidhi',2516),(20,'bukhari',3483),(21,'muslim',159),(22,'muslim',108),(24,'muslim',6572),(25,'muslim',2329),(26,'bukhari',2989),(27,'muslim',6516),(28,'abudawud',4607),(29,'tirmidhi',2616),(31,'ibnmajah',4102),(32,'ibnmajah',2341),(33,'muslim',4470),(34,'muslim',177),(35,'muslim',6541),(36,'muslim',6853),(37,'bukhari',6491),(38,'bukhari',6502),(39,'ibnmajah',2043),(40,'bukhari',6416),(42,'tirmidhi',3540)]
AR={'bukhari':'البخاري','muslim':'مسلم','abudawud':'أبو داود','tirmidhi':'الترمذي','nasai':'النسائي','ibnmajah':'ابن ماجه'}
FULL={'bukhari':'صحيح البخاري','muslim':'صحيح مسلم','abudawud':'سنن أبي داود','tirmidhi':'سنن الترمذي','nasai':'سنن النسائي','ibnmajah':'سنن ابن ماجه'}
DIG="٠١٢٣٤٥٦٧٨٩"
def ar(n): return "".join(DIG[int(c)] for c in str(n))
LET="أبجدهوزحطي"
sib={}
for x in h.D['muslim']:
    b,f=h.std('muslim',x); sib[b]=sib.get(b,0)+1
def number(b,x):
    s,f=h.std(b,x)
    if b=='muslim' and f and sib[s]>1: return ar(s)+LET[int(f)-1]
    return ar(s) if b=='muslim' else ar(x['hadithnumber'])
COMM=["قَالَ أَبُو عِيسَى","قَالَ أَبُو دَاوُدَ","قَالَ أَبُو عَبْدِ الرَّحْمَنِ","قَالَ الشَّيْخُ","قَالَ أَبُو الْحُسَيْنِ","قَالَ أَبُو عَبْدِ اللَّهِ","وَفِي الْبَابِ","رَوَاهُ ","تَابَعَهُ","قَالَ أَبُو عِيسَى"]
def matn(x):
    t=x['text']; i=t.find('"'); assert i>=0
    body=t[i+1:]
    cut=len(body)
    for c in COMM:
        j=body.find(c)
        if 0<=j<cut: cut=j
    body=body[:cut]
    k=body.rfind('"')
    if k>=0: body=body[:k]
    body=body.replace('\u200f','').replace('"','')
    body=re.sub(r'\s+',' ',body).strip()
    body=re.sub(r'\s*\.\s*$','',body).strip()
    return body
def narrator(x):
    t=x['text']; i=t.find('"'); iso=t[:i] if i>=0 else t
    k=iso.find('صلى الله عليه وسلم')
    iso=iso[:k] if k>=0 else iso
    m=list(re.finditer(r'عَنْ\s+([^،ـ]+?)\s*(?:ـ|$|\s)?\s*(?:رضى الله عن(?:ه|ها|هما)|\s*ـ\s*رضى)',iso))
    if m:
        n=m[-1].group(1)
    else:
        parts=[p.strip() for p in iso.split('عَنْ')]
        n=parts[-1].split('،')[0].strip() if len(parts)>1 else iso.strip()[-30:]
    return h.DIA.sub('',n).replace('ـ','').strip()
rows=[]
def add(cat,nn,b,x):
    rows.append(dict(cat=cat,nawawi=nn,b=b,x=x))
for n,b,hn in NAW:
    x=next(y for y in h.D[b] if y['hadithnumber']==hn); add('الأربعون النووية',n,b,x)
seen=set((r['b'],r['x']['hadithnumber']) for r in rows)
for cat,b,ph in topics.T:
    r=pick(b,ph)
    if r is None: continue
    if isinstance(r,tuple): r=r[1]
    key=(b,r['hadithnumber'])
    if key in seen: continue
    seen.add(key); add(cat,None,b,r)
import topics2
OKC={('tirmidhi',413),('muslim',849),('tirmidhi',1924),('muslim',1886),('muslim',7475),('muslim',6559),('bukhari',1419)}
for cat,b,ph in topics2.T2:
    r=pick(b,ph)
    if r is None: continue
    if isinstance(r,tuple):
        r=r[1]
        if (b,r['hadithnumber']) not in OKC: continue
    key=(b,r['hadithnumber'])
    if key in seen: continue
    seen.add(key); add(cat,None,b,r)
import topics3,narr3
for cat,b,n3,nr in topics3.T3:
    x=next(y for y in h.D[b] if y['hadithnumber']==n3)
    key=(b,n3)
    if key in seen: continue
    seen.add(key); add(cat,None,b,x)
if __name__=='__main__':
    for r in rows:
        x=r['x'];m=matn(x)
        print(r['nawawi'] or r['cat'],r['b'],x['hadithnumber'],'|',narrator(x),'|',m[:45],'…',m[-35:],len(m.split()))
