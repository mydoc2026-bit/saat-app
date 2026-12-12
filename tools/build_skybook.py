# stars.json سے نظرات کے وہ حصے نکال کر book.js بناتا ہے (کتاب کے الفاظ جوں کے توں)
import json,re
pg={p['q']:p for p in json.load(open('stars.json',encoding='utf-8'))['pages']}
names=["شمس","قمر","عطارد","زہرہ","مریخ","مشتری","زحل","یورینس","نپچون"]
idx={n:i for i,n in enumerate(names)}
asp={}
for line in pg[116]['text'].split('\n'):
    for key in ("قران","تربیع","مقابلہ","تسدیس","تثلیث"):
        if line.startswith(key+":"): asp[key]=line.strip()
pair={};qir={}
def key(a,b):
    i,j=idx[a],idx[b]; return f"{min(i,j)}-{max(i,j)}"
for q in (117,118,119):
    sect=''
    for line in pg[q]['text'].split('\n'):
        if line.startswith('قرانات'): sect='q'
        if line.startswith('جدول'): sect='p'
        parts=[x.strip() for x in line.split('|')]
        m=re.match(r'^(\S+) و (\S+)$',parts[0]) if parts else None
        if not m or m.group(1) not in idx or m.group(2) not in idx: continue
        k=key(m.group(1),m.group(2))
        if len(parts)==3: pair[k]=[parts[1],parts[2]]
        elif len(parts)==2 and sect=='q': qir[k]=parts[1]
scorp=''
for line in pg[89]['text'].split('\n'):
    if line.startswith('قمر نحوست سے تب پاک ہوتا ہے'): scorp=line.strip()
out={"asp":asp,"pair":pair,"qir":qir,"moonRule":scorp,
 "pages":{"moon":[89,"قمری اثرات (چھپا ص ۹۲)"],"bur":[87,"ماہیتِ بروج (ص ۹۰)"],"tab":[88,"طبع و جنسِ بروج (ص ۹۱)"],"nahs":[93,"ایامِ نحس / کواکب کی سعادت و نحوست (ص ۹۶)"],
 "n1":[116,"نظرات (ص ۱۱۹)"],"n2":[117,"دائرۂ نظرات (ص ۱۲۰)"],"n3":[118,"نظرات کا جدول (ص ۱۲۱)"],"n4":[119,"قرانات (ص ۱۲۲)"]}}
open('book.js','w',encoding='utf-8').write("window.SKYBOOK="+json.dumps(out,ensure_ascii=False)+";\n")
print(len(asp),len(pair),len(qir),bool(scorp))
