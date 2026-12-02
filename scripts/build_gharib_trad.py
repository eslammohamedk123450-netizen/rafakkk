#!/usr/bin/env python3
"""Builds assets/quran/gharib-trad.json from the archived gharib books (data/source/gharib-trad-quranpedia.json).

Each archived entry is a phrase plus its meaning, copied verbatim. The phrase is matched against the words of the
bundled mushaf text (diacritics, alef and hamza forms ignored) and stored as [startWord, wordCount, meaning, bookIndex].
Tadhkirat al-Arib by Ibn al-Jawzi (book 0, Quranpedia 208) goes first; al-Tibyan by Ibn al-Haim (book 1, Quranpedia 327) fills gaps. Both are classical works. Entries that do not match a word of the verse are
dropped and counted, never guessed.
"""
import json,re,sys,collections
arch=json.load(open('data/source/gharib-trad-quranpedia.json'))
qd=json.load(open('assets/quran/quran-data.json'))
verses={}
for page in qd['pages']:
    for s,a,t in page: verses['%d:%d'%(s,a)]=t
MARKS=re.compile('[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640\u200c\u200d]')
def skel(w):
    w=MARKS.sub('',w)
    w=w.replace('ؤ','و').replace('ئ','ي').replace('ى','ي').replace('ة','ه')
    w=re.sub('[اٱأإآءٲ]','',w)
    return re.sub('[^\u0621-\u064A]','',w)
def toks(t): return [x for x in t.split() if skel(x)]
def find(vt,phrase):
    pt=[skel(x) for x in phrase.split() if skel(x)]
    vs=[skel(x) for x in vt]
    if not pt: return None
    n=len(pt)
    # exact
    for i in range(len(vs)-n+1):
        if all(vs[i+j]==pt[j] for j in range(n)): return i,n
    def tm(v,p,first,last):
        if v==p: return True
        if len(p)<3: return False
        if first and v.endswith(p) and len(v)-len(p)<=3: return True
        if last and v.startswith(p) and len(v)-len(p)<=3: return True
        if first and last and p in v and len(v)-len(p)<=4: return True
        return False
    for i in range(len(vs)-n+1):
        if all(tm(vs[i+j],pt[j],j==0,j==n-1) for j in range(n)): return i,n
    return None
if __name__=='__main__':
    out={};stat=collections.Counter();miss=[]
    for k,vt_s in verses.items():
        vt=toks(vt_s); got={}
        for bid in ['208','327']:
            for w in arch['verses'].get(k,{}).get(bid,[]):
                m=(w['meaning'] or '').strip()
                if not m: stat['empty']+=1; continue
                r=find(vt,w['text'])
                if not r: stat['miss'+bid]+=1; miss.append((k,bid,w['text'])); continue
                stat['hit'+bid]+=1
                # skip if overlaps existing (siraj first)
                if any(not(r[0]+r[1]<=s or e<=r[0]) for (s,e) in [(g[0],g[0]+g[1]) for g in got.values()]): stat['overlap'+bid]+=1; continue
                got[r]=[r[0],r[1],m,0 if bid=='208' else 1]
        if got: out[k]=sorted(got.values())
    print(stat, len(out),'verses')
    json.dump({'v':out},open('assets/quran/gharib-trad.json','w'),ensure_ascii=False,separators=(',',':'))
