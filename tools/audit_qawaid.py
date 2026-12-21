# قواعدِ عملیات (stars.json): دنوں، منازل اور حروف کے جدولوں کی خودکار جانچ
import json,re
tr=str.maketrans('۰۱۲۳۴۵۶۷۸۹','0123456789')
S={p['q']:p for p in json.load(open('stars.json',encoding='utf8'))['pages']}
t=S[72]['text'].translate(tr)
L=[l for l in t.split('\n') if l.count('|')>=2]
def tot(line): return sum(int(x) for x in re.findall(r'\d+',line))
print('انگریزی مہینے:',tot(L[0])+tot(L[1]),'(365 ہونا چاہیے)')
print('برجوں کے دن:',tot(L[2])+tot(L[3]),'(365 ہونا چاہیے)')
rows=[l for l in S[74]['text'].translate(tr).split('\n') if l.count('|')==2]
tdeg=0;seen={}
for r in rows:
    sign,rest=r.split(':',1)
    cells=[c.strip().split() for c in rest.split('|')]
    s=sum(int(c[-1]) for c in cells);tdeg+=s
    for c in cells:
        seen.setdefault(c[2],[]).append((c[0],int(c[1]),int(c[3])))
    print(sign,'درجے',s)
print('کل درجے',tdeg)
print('منازل',len(seen))
for k,v in seen.items():
    nums={x[1] for x in v}
    if len(nums)>1: print('⚠ منزل',k,'کے الگ الگ نمبر',sorted(nums))
    if sum(x[2] for x in v)!=13: print('ℹ منزل',k,'کے درجے',sum(x[2] for x in v),'(باقی 13)')
nums=sorted({x[1] for v in seen.values() for x in v})
print('نمبر جو آئے',nums,'غائب',[n for n in range(1,29) if n not in nums])
