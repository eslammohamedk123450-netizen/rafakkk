import json,re,sys
BK=['bukhari','muslim','abudawud','tirmidhi','nasai','ibnmajah']
D={b:json.load(open('/tmp/ed/ara-%s.json'%b))['hadiths'] for b in BK}
DIA=re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200f\u200e]")
def norm(s):
    s=DIA.sub("",s); s=re.sub("[أإآٱ]","ا",s); s=s.replace("ى","ي").replace("ة","ه")
    return re.sub(r"\s+"," ",re.sub(r"[^\u0621-\u064A ]"," ",s)).strip()
def std(b,h):
    a=h.get('arabicnumber')
    if b=='muslim' and a not in (None,''):
        f=str(a)
        base=int(float(f)); frac=f.split('.')[1] if '.' in f else ''
        return base,frac
    return h['hadithnumber'],''
def find(q,books=BK,lim=5):
    nq=norm(q)
    for b in books:
        n=0
        for h in D[b]:
            if nq in norm(h['text']):
                n+=1
                if n>lim:break
                s,f=std(b,h)
                g=[x['grade'] for x in h.get('grades',[])]
                print(b,h['hadithnumber'],s,f,g[:4],h['text'][-150:].replace('\n',' '))
if __name__=='__main__':
    find(sys.argv[1], sys.argv[2].split(',') if len(sys.argv)>2 else BK)

def preview(b,h,n=80):
    t=h['text']; i=t.find('"')
    return (t[i+1:] if i>=0 else t[len(t)//2:])[:n].replace('\u200f','').replace('\n',' ')
def cand(q,books=BK,lim=4):
    nq=norm(q)
    for b in books:
        n=0
        for h in D[b]:
            if nq in norm(h['text']):
                n+=1
                if n>lim: print('  ..more'); break
                s,f=std(b,h)
                g=sorted(set(x['grade'].split()[0] for x in h.get('grades',[])))
                print(' ',b,h['hadithnumber'],f"{s}.{f}" if f else s,g,'|',preview(b,h))
