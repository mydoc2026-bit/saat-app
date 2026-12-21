# رموز الجفر کے متن میں عددی چوکھٹوں (مربع) کی جانچ: ہر قطار/کالم/وتر کا مجموعہ برابر ہو
import json,re,sys
tr=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩','01234567890123456789')
def grids(text):
    cur=[]
    for l in text.split('\n')+['']:
        cells=[c.strip() for c in l.split('|')]
        ok=len(cells)>=3 and all(re.fullmatch(r'[0-9۰-۹٠-٩]+|\[؟\]',c) for c in cells if c)
        if ok and all(cells): cur.append(cells)
        else:
            if len(cur)>=3 and len({len(r) for r in cur})==1: yield cur
            cur=[]
def check(g):
    if any('[؟]' in c for r in g for c in r): return 'unknown',None
    m=[[int(c.translate(tr)) for c in r] for r in g]
    R=len(m);C=len(m[0])
    rows=[sum(r) for r in m]
    if R!=C: return 'notsquare',rows
    cols=[sum(m[i][j] for i in range(R)) for j in range(C)]
    dg=[sum(m[i][i] for i in range(R)),sum(m[i][R-1-i] for i in range(R))]
    s=set(rows+cols+dg)
    return ('ok' if len(s)==1 else 'bad'),(rows,cols,dg)
if __name__=='__main__':
    d=json.load(open('rj.json',encoding='utf8'))['pages']
    res={'ok':0,'bad':0,'unknown':0,'notsquare':0}
    for p in d:
        for g in grids(p['text']):
            st,info=check(g);res[st]+=1
            if st=='bad':
                rows,cols,dg=info
                print('صفحہ r%s (چھپا %s) %dx%d: قطار %s کالم %s وتر %s'%(p['r'],p['pr'],len(g),len(g[0]),rows,cols,dg))
    print(res)
