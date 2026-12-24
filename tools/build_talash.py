# -*- coding: utf-8 -*-
"""talash.json بناتا ہے: ریپو والی کتابوں کی فہرستیں اور ایپ کے کیلکولیٹر۔
چلائیں (ریپو کی جڑ سے): python3 -I tools/build_talash.py
🔒 نجی کتابوں کی تلاش ان کے اپنے نجی صفحے پر ہے، یہاں نہیں۔"""
import json, os, re, sys
from urllib.parse import quote
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
import talash_src as S

U = "۰۱۲۳۴۵۶۷۸۹"
ud = lambda n: "".join(U[int(c)] if c.isdigit() else c for c in str(n))
pad = lambda n: "%03d" % n
have = lambda p: os.path.exists(p)
E = []
def add(b, t, p="", x="", img=None, u=None):
    e = {"b": b, "t": t}
    if p != "": e["p"] = p
    if x: e["x"] = x
    if img and have(img): e["img"] = img
    if u: e["u"] = u
    E.append(e)

# --- رموز الجفر: فہرستِ اعمال (صرف وہ جو ایپ میں ہیں) ---
acts = sorted(S.RJ_ACTS)
start = {}; last = 12
for a in acts:
    pg = S.RJ_ACTS[a][1]
    if pg: last = pg
    start[a] = last
for t, pg in S.RJ_CHAPTERS:
    add("rjf", t, ud(pg), img="r/r%s.webp" % pad(pg - 1), u="ramooz.html")
for a in acts:
    if a in S.RJ_EXCLUDED or not S.RJ_ACTS[a][0]: continue
    pg = start[a]
    add("rjf", "عمل %s: %s" % (ud(a), S.RJ_ACTS[a][0]), ud(pg) if S.RJ_ACTS[a][1] else "قریباً " + ud(pg) + " کے بعد", img="r/r%s.webp" % pad(pg - 1), u="ramooz.html")
# جن صفحوں پر صرف باہر رکھے گئے اعمال ہیں، وہ متن کی تلاش میں نہیں دکھتے
allacts = list(range(1, 135)); st = {}; cur = 12
for a in allacts:
    if a in S.RJ_ACTS and S.RJ_ACTS[a][1]: cur = S.RJ_ACTS[a][1]
    st[a] = cur
starts = sorted(set(st.values())); hide = []
for pr in range(12, 198):
    gs = [g for i, g in enumerate(starts) if g <= pr and (i + 1 == len(starts) or starts[i + 1] >= pr)]
    cover = [a for a in allacts if st[a] in gs]
    if cover and all(a in S.RJ_EXCLUDED for a in cover): hide.append(pr - 1)  # r = چھپا − 1

# --- قواعدِ عملیات ---
for t, pg in S.QW:
    add("qwf", t, ud(pg), img="q/q%s.webp" % pad(pg - 3), u="qawaid.html")
# --- غایۃ الحکیم ---
for t, pg in S.GH:
    s = pg // 2 + 10
    add("ghf", t, ud(pg), img="g/g%s.webp" % pad(s), u="ghayat.html#p=%d" % s)
# --- جذب القلوب ---
for t, pg in S.JZ:
    add("jzb", t, ud(pg), img="j/j%s.webp" % pad(pg // 2 + 1), u="hisab.html")
# --- ایپ کے کیلکولیٹر اور صفحے ---
def frag(page, text): return page + "#:~:text=" + quote(text)
C = [
 ("aamil.html#nq", "عاملِ کامل کیلکولیٹر: 🔢 نقش ساز", "نقش مثلث مربع مخمس مسدس مسبع مثمن چال دور بلا کسر ذوالکتابت مزوج مفرد"),
 ("aamil.html#ms", "عاملِ کامل کیلکولیٹر: 🔺 مثلث کی خاص قسمیں", "حرفی مثلث خالی البطن خالی الوسط خاتم سلیمانی برنیہ ذوالکتابہ"),
 ("aamil.html#mr", "عاملِ کامل کیلکولیٹر: 🔲 مربع اور بڑے نقش", "الواح الاسماء صد در صد مربع آتشی ذوالکتابت"),
 ("aamil.html#nm", "عاملِ کامل کیلکولیٹر: 🔤 نام کا حساب", "ابجد ملفوظی تکسیر مستحصلہ جذر مرکز حروف مخارج اعداد"),
 ("aamil.html#mu", "عاملِ کامل کیلکولیٹر: 👼 موکل", "موکل اعوان طیش یوش ہوش ائیل علوی سفلی"),
 ("aamil.html#zk", "عاملِ کامل کیلکولیٹر: 📿 زکات", "زکات نصاب"), ("aamil.html#id", "عاملِ کامل کیلکولیٹر: 🧭 عدد کی پہچان", "عدد کی قسم زوج فرد"),
 ("aamil.html#lt", "عاملِ کامل کیلکولیٹر: 🌙 حروف و منازل", "منازل قمر حروف"), ("aamil.html#tm", "عاملِ کامل کیلکولیٹر: ⏰ اوقات", "طالع ساعت تحت الشعاع ہبوط وبال بخور قلم"),
 ("aamil.html#wz", "عاملِ کامل کیلکولیٹر: 📖 وظائف کی گنتی", "وظیفہ ورد گنتی"), ("aamil.html#dh", "عاملِ کامل کیلکولیٹر: ✨ دعوت و اسماء", "دعوت اسماء"),
 ("qawaid.html#nm", "قواعدِ عملیات کیلکولیٹر: 🔤 نام کا حساب", "ابجد افسج عیلم"), ("qawaid.html#tk", "قواعدِ عملیات کیلکولیٹر: 🧭 اسم کا نقشہ", "اسم عدد نقشہ"),
 ("qawaid.html#nq", "قواعدِ عملیات کیلکولیٹر: 🔢 نقش ساز (مثلث اور مربع)", "نقش مثلث مربع"), ("qawaid.html#mu", "قواعدِ عملیات کیلکولیٹر: 👼 موکل", "موکل منسوب مقلوب طرحی"),
 ("qawaid.html#zk", "قواعدِ عملیات کیلکولیٹر: 📿 زکات", "زکات"), ("qawaid.html#nj", "قواعدِ عملیات کیلکولیٹر: ⭐ نجوم", "برج طالع شرف ہبوط منازل"),
 ("qawaid.html#wq", "قواعدِ عملیات کیلکولیٹر: ⏰ اوقات", "ساعت اوقات سعد"),
 ("ramooz.html#auto", "رموز الجفر کیلکولیٹر: 🪄 خودکار عمل", "رزق قرض روزگار ملازمت صحت شفا مقصد عزیمت نقش"), ("ramooz.html#nm", "رموز الجفر کیلکولیٹر: 🔤 نام کا حساب", "ابجد مداخل"),
 ("ramooz.html#mar", "رموز الجفر کیلکولیٹر: 📊 نو مراتب", "مراتب ایقغ"), ("ramooz.html#tk", "رموز الجفر کیلکولیٹر: 🔁 تکسیرِ بطنی", "تکسیر"),
 ("ramooz.html#tl", "رموز الجفر کیلکولیٹر: 🔠 حروفِ طلسم", "طلسم جعفریہ اعوان"), ("ramooz.html#chk", "رموز الجفر کیلکولیٹر: ✅ کتاب سے جانچ", "جانچ مثال"),
 ("milap.html#anasir", "ملاپ: 🔥 حروف کے عنصر اور سمت", "عنصر آتش باد آب خاک سمت"), ("milap.html#nisbat", "ملاپ: 🤝 عناصر کی دوستی اور دشمنی، دو ناموں کا میل", "دوستی دشمنی میل"),
 ("milap.html#muakkil", "ملاپ: 👼 ہر حرف کا موکل", "موکل"), ("milap.html#banana", "ملاپ: 🛠 عدد سے موکل بنانا", "موکل ائیل"),
 ("milap.html#zakat", "ملاپ: 📿 زکات", "زکات"), ("milap.html#kasr", "ملاپ: 🔢 نقش میں کسر کس خانے میں", "کسر نقش"),
 ("milap.html#sitare", "ملاپ: 🪐 سیاروں کے حروف اور لوازم", "رنگ دھونی پتھر روشنائی سیارے"), ("milap.html#din", "ملاپ: 📅 دنوں کے موکل", "دن موکل"),
 ("milap.html#sharaf", "ملاپ: ⭐ شرف، ہبوط اور اوج", "شرف ہبوط اوج"), ("milap.html#basat", "ملاپ: 🧮 مداخل اور بسط کی گیارہ قسمیں (کتاب المداخل)", "بسط مداخل کبیر وسیط صغیر ترفع تجمیع تضارب تشابہ تقوی تضاعف تکسیر تمازج غریزی"), ("milap.html#jaanch", "ملاپ: ✅ کتاب کی مثالیں", "جانچ مثال"),
 ("index.html", "الساعات: اس وقت کی ساعت اور کتاب کا حکم", "ساعت سیارہ دن رات"),
 ("asman.html", "آسمان آج: چاند، ستارے، نظرات", "چاند ستارے نظرات تثلیث تسدیس قران مقابلہ اسلامی تاریخ"),
 (frag("asman.html", "اگلے ۷ دن کے سعد اوقات"), "آسمان آج: 🌟 اگلے ۷ دن کے سعد اوقات", "سعد وقت"),
 (frag("asman.html", "ہفتہ وار نقشہ"), "آسمان آج: 🗓 ہفتہ وار نقشہ", "ہفتہ ساعتیں"),
 ("library.html", "📚 لائبریری: سب کتابیں", "کتاب لائبریری"), ("ghayat.html", "غایۃ الحکیم: کتاب پڑھیں", "غایۃ الحکیم پکاٹرکس"),
]
hisab = ["۱۔ دو ناموں کا ابجد اور تناسب", "۱ب۔ غالب اور مغلوب", "۲۔ کیا یہ جوڑا متحابہ ہے؟", "۳۔ متحابہ جوڑوں کی حسابی تصدیق", "۴۔ ثابت بن قرہ کا کلیہ",
 "۵۔ اقسامِ اعداد اور کسور", "۶۔ تناسب، عادِ مشترک اور وفق", "۷۔ نقش، وفق کے مربع", "۷ب۔ \"عددِ معین\" کی کتابی مثالیں", "۸۔ لوحِ مزدوجات، چار اعداد",
 "۹۔ ایامِ فارغہ و ملانہ", "۱۰۔ اوقات اور عددِ ساعات", "۱۱۔ اوقاتِ تاثیر کا حساب", "۱۳۔ اپنی حاجت کا عمل", "۱۴۔ عزیمت بنائیں", "۱۵۔ کتاب سے ملاپ", "۱۶۔ باب ۲۰: اعداد پر غلبہ و نصرت"]
for h in hisab:
    C.append((frag("hisab.html", h), "جذب القلوب کیلکولیٹر: " + h, "متحابہ 220 284"))
for u, t, x in C:
    add("calc", t, x=x, u=u)

BOOKS = [("calc", "ایپ کے کیلکولیٹر اور صفحے"), ("rjf", "رموز الجفر: فہرستِ اعمال"), ("qwf", "قواعدِ عملیات: فہرست"), ("ghf", "غایۃ الحکیم: فہرست"), ("jzb", "جذب القلوب")]
json.dump({"books": BOOKS, "rjhide": hide, "e": E}, open("talash.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
from collections import Counter
print(len(E), Counter(e["b"] for e in E), "rj hidden pages:", len(hide), os.path.getsize("talash.json"))
