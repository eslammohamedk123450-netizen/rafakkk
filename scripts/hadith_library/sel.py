import h,topics,re
def matn_start(x):
    t=x['text']; i=t.find('"')
    return h.norm(t[i+1:] if i>=0 else '')
def pick(b,ph):
    nq=h.norm(ph)
    for x in h.D[b]:
        if matn_start(x).startswith(nq): return x
    for x in h.D[b]:
        if nq in h.norm(x['text']): return ('contains',x)
if __name__=='__main__':
    for cat,b,ph in topics.T:
        r=pick(b,ph); fl=''
        if r is None: print("MISS",cat,b,ph); continue
        if isinstance(r,tuple): fl='CONTAINS'; r=r[1]
        s,f=h.std(b,r); g=sorted(set(y['grade'].split()[0] for y in r.get('grades',[])))
        print(fl,b,r['hadithnumber'],f"{s}.{f}" if f else s,g,'|',matn_start(r)[:50] and h.preview(b,r,50))
