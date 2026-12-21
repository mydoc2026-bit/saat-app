# رموز الجفر: اسمائے حسنیٰ کے جدول میں "تعدادِ ابجد" کو ابجد کے حساب سے خود نکال کر ملانا
import json,re
AB={'ا':1,'ب':2,'ج':3,'د':4,'ہ':5,'و':6,'ز':7,'ح':8,'ط':9,'ی':10,'ک':20,'ل':30,'م':40,'ن':50,'س':60,'ع':70,'ف':80,'ص':90,'ق':100,'ر':200,'ش':300,'ت':400,'ث':500,'خ':600,'ذ':700,'ض':800,'ظ':900,'غ':1000}
tr=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩','01234567890123456789')
def norm(s):
    s=re.sub(r'[\u064B-\u065F\u0670\u0640]','',s)
    s=s.replace('ي','ی').replace('ى','ی').replace('ك','ک').replace('ة','ہ').replace('ۃ','ہ').replace('ه','ہ').replace('ھ','ہ').replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ئ','ی').replace('ؤ','و')
    return s
def val(name):
    n=norm(name.strip())
    if n.startswith('ال') and n!='اللہ': n=n[2:]
    return sum(AB.get(c,0) for c in n)
if __name__=='__main__':
    d=json.load(open('rj.json',encoding='utf8'))['pages']
    ok=bad=unk=0
    for p in d:
        for l in p['text'].split('\n'):
            c=[x.strip() for x in l.split('|')]
            if len(c)>=4 and norm(c[0]).startswith('ال') and len(c[0].split())==1:
                raw=c[2].translate(tr)
                m=re.match(r'^(\d+)',raw)
                if not m: continue
                got=int(m.group(1));want=val(c[0])
                if '[؟]' in c[2]: unk+=1; flag='[؟]'
                else: flag=''
                if got==want and not flag: ok+=1
                elif got!=want:
                    bad+=1;print('صفحہ r%s چھپا %s: %s کتاب میں %d %s، حساب سے %d'%(p['r'],p['pr'],c[0],got,flag,want))
                else: ok+=1
    print('ٹھیک',ok,'فرق',bad,'مشکوک نشان والے',unk)
