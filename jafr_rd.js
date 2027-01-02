/* رسالہ روحانی دنیا، دسمبر 1999، صفحات 9–10: علم الجفر — گیارہ موازین کا طریقہ
   تعدادِ حرفی = بسطِ عددی (قواعدِ عملیات مطبوعہ ص 68): ہر حرف کا عدد عربی گنتی کے لفظ میں لکھ کر اس لفظ کے حروف گنیں
   ضربِ حرفی = تعدادِ حرفی کا مربع؛ نطق = اس عدد کے حروف (اکائی، دہائی، سینکڑہ، پھر ہر ہزار کا ایک غ)
   موکل = نطق + ائیل؛ بسطِ عزیزی = قواعدِ عملیات مطبوعہ ص 69 کا نقشہ (آتش↔باد، خاک↔آب) */
(function(g){
"use strict";
// حرف: [عدد، عربی لفظ، رسالے کی کسی سطر سے تصدیق]
var W={
 "ا":[1,"واحد",1],"ب":[2,"اثنان",1],"ج":[3,"ثلثة",1],"د":[4,"اربعة",1],"ہ":[5,"خمسة",1],"و":[6,"ستة",1],"ز":[7,"سبعة",1],"ح":[8,"ثمانیة",1],"ط":[9,"تسعة",1],
 "ی":[10,"عشرة",1],"ک":[20,"عشرون",0],"ل":[30,"ثلثون",1],"م":[40,"اربعون",1],"ن":[50,"خمسون",1],"س":[60,"ستون",1],"ع":[70,"سبعون",1],"ف":[80,"ثمانون",0],"ص":[90,"تسعون",0],
 "ق":[100,"مائة",1],"ر":[200,"مئتان",1],"ش":[300,"ثلثمائة",1],"ت":[400,"اربعمائة",0],"ث":[500,"خمسمائة",0],"خ":[600,"ستمائة",1],"ذ":[700,"سبعمائة",0],"ض":[800,"ثمانمائة",0],"ظ":[900,"تسعمائة",0],"غ":[1000,"الف",0]
};
var ORDER="ابجدہوزحطیکلمنسعفصقرشتثخذضظغ";
var MAP={"آ":"ا","أ":"ا","إ":"ا","ٱ":"ا","ء":"ا","ة":"ہ","ه":"ہ","ۃ":"ہ","ھ":"ہ","ي":"ی","ى":"ی","ے":"ی","ئ":"ی","ك":"ک","ؤ":"و","ں":"ن",
 "پ":"ب","چ":"ج","ژ":"ز","گ":"ک","ٹ":"ت","ڈ":"د","ڑ":"ر"};
var URDU_EXTRA="پچژگٹڈڑ";
function letters(s){var out=[];Array.from(String(s||"")).forEach(function(c){var x=MAP[c]||c;if(W[x])out.push({c:c,x:x,urdu:URDU_EXTRA.indexOf(c)>=0});});return out;}
// تعدادِ حرفی (بسطِ عددی)
function basat(s){
 var L=letters(s),n=0,unconf=[],urdu=[];
 var parts=L.map(function(o){var w=W[o.x];n+=w[1].length;if(!w[2]&&unconf.indexOf(o.x)<0)unconf.push(o.x);if(o.urdu)urdu.push(o.c);return {c:o.x,v:w[0],word:w[1],len:w[1].length,ok:!!w[2]};});
 return {n:n,parts:parts,unconfirmed:unconf,urdu:urdu};
}
// نطق: عدد کے حروف، چھوٹے سے بڑا، ہزاروں کے لیے ہر ہزار کا ایک غ (رسالہ: 8219 = طی ر غغغغغغغغ)
var U="ابجدہوزحط",T="یکلمنسعفص",H="قرشتثخذضظ";
function nutq(N){
 N=Math.floor(Number(N));if(!(N>0))return "";
 var u=N%10,t=Math.floor(N/10)%10,h=Math.floor(N/100)%10,k=Math.floor(N/1000),s="";
 if(u)s+=U[u-1];if(t)s+=T[t-1];if(h)s+=H[h-1];s+=new Array(k+1).join("غ");return s;
}
function mokal(N){var q=nutq(N);return q?q+"ائیل":"";}
// بسطِ عزیزی: ابجد کے سات چوکے (آتش، خاک، باد، آب) — آتش↔باد، خاک↔آب
function aziziPair(c){var x=MAP[c]||c,i=ORDER.indexOf(x);if(i<0)return "";var p=i%4,b=i-p,j=b+[2,3,0,1][p];return x+ORDER[j];}
function azizi(str){return Array.from(String(str||"")).map(aziziPair).filter(Boolean);}
function row(label,word,extra){var b=basat(word);var sq=b.n*b.n;var o={label:label,word:word,n:b.n,sq:sq,nutq:nutq(sq),mokal:mokal(sq),parts:b.parts,unconfirmed:b.unconfirmed,urdu:b.urdu};if(extra)for(var k in extra)o[k]=extra[k];return o;}
function total(rows){var t=rows.reduce(function(a,r){return a+r.sq;},0),q=nutq(t);return {total:t,nutq:q,mokal:q?q+"ائیل":"",azizi:azizi(q)};}

// رسالے کی دونوں مثالیں (سطریں، رسالے کے چھپے اعداد، اور ہم نے کس عربی لفظ کو گنا)
var EX1=[
 ["السند","السند",22,484],["العقل","العقل",23,529],["دن — اتوار","یوم الاحد",37,1369,"رسالے نے اردو میں «دن — اتوار» لکھا؛ اس کا عربی «یوم الاحد» گننے سے 37 بنتا ہے"],
 ["اول ساعت — الشمس","الشمس",26,676],["طالعِ وقت — الحمل","الحمل",26,676],["صاحبِ طالع — المریخ","المریخ",30,900,"رسالے میں 20 چھپا ہے، مگر ضرب 900 = 30×30 ہے، اس لیے 30 درست ہے"],
 ["قمر در حمل — الحمل","الحمل",26,676],["صاحبِ برجِ قمر — المریخ","المریخ",30,900],["منزلِ قمر — الشرطین","الشرطین",34,1156],
 ["پلانے کا عمل ہے — الماء","الماء",23,529],["اسمِ ذات — اللہ","اللہ",18,324]];
var EX1_TOTAL=8219;
var EX2=[
 ["(طالب) احمد","احمد",21,441],["جلب قلب","جلب قلب",28,784],["(مطلوب) محمد","محمد",23,529],["عنصر — الباد","الباد",23,529],
 ["روزِ عمل — الجمعہ","یوم الجمعة",41,1681,"«روز» کا عربی «یوم» ساتھ گننے سے 41 بنتا ہے، جیسے مثال اول میں «دن — اتوار»"],
 ["دن یا رات — النہار","النہار",27,729],["ساعت — الساعۃ الاول","الساعة الاولی",51,2601,"رسالے میں «الاول» چھپا ہے؛ «الاول» سے 47 بنتا ہے، عربی مؤنث «الاولی» سے 51"],
 ["ساعتِ زہرہ — الزہرہ","الزہرة",26,676],["طالعِ وقت حمل — الحمل","الحمل",26,676],["صاحبِ طالع — المریخ","المریخ",30,900],["اسمِ ذات — اللہ","اللہ",18,324]];
var EX2_TOTAL=9870;

// لائیو: اردو نام → عربی (رسالے کی طرح)
var AR_DAY={"اتوار":"الاحد","پیر":"الاثنین","منگل":"الثلثاء","بدھ":"الاربعاء","جمعرات":"الخمیس","جمعہ":"الجمعة","ہفتہ":"السبت"};
var DAY_ORDER=["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"];
var AR_PLANET={"شمس":"الشمس","قمر":"القمر","مریخ":"المریخ","عطارد":"عطارد","مشتری":"المشتری","زہرہ":"الزہرة","زحل":"زحل"};
var AR_SIGN={"حمل":"الحمل","ثور":"الثور","جوزا":"الجوزاء","سرطان":"السرطان","اسد":"الاسد","سنبلہ":"السنبلة","میزان":"المیزان","عقرب":"العقرب","قوس":"القوس","جدی":"الجدی","دلو":"الدلو","حوت":"الحوت"};
// رسالے میں تصدیق شدہ لفظ (باقی ہمارا ترجمہ، اسی قاعدے سے)
var CONFIRMED_WORDS=["یوم الاحد","یوم الجمعة","الشمس","المریخ","الحمل","الزہرة","الشرطین","النہار","الماء","اللہ","العقل","الساعة الاولی"];
var AR_HOUR_ORD=["الاولی","الثانیة","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة","الحادیة عشرة","الثانیة عشرة"];
var ORD=["پہلی","دوسری","تیسری","چوتھی","پانچویں","چھٹی","ساتویں","آٹھویں","نویں","دسویں","گیارہویں","بارہویں"];

function liveRows(d,opt){
 opt=opt||{};
 var R=[],na="—";
 function add(label,word,src){if(!word){R.push({label:label,word:"",n:0,sq:0,nutq:"",mokal:"",parts:[],unconfirmed:[],urdu:[],missing:true,src:src});return;}
  R.push(row(label,word,{src:src,wordConfirmed:CONFIRMED_WORDS.indexOf(word.replace(/\s+/g," ").trim())>=0}));}
 add("۱۔ طالب / موادِ عمل",opt.talib||"السند","آپ کا لکھا");
 add("۲۔ مقصد",opt.maqsad||"العقل","آپ کا لکھا");
 var night=!!(d&&d.isNight),wd=d&&d.weekday,dayName=wd;
 if(night&&opt.nightNext&&wd){var i=DAY_ORDER.indexOf(wd);if(i>=0)dayName=DAY_ORDER[(i+1)%7];}
 var arDay=AR_DAY[dayName];
 add("۳۔ "+(night?"رات":"دن")+" — "+(wd||na)+(night&&opt.nightNext&&dayName!==wd?" (رات اگلے دن "+dayName+" کے نام سے)":""),arDay?((night?"لیلة ":"یوم ")+arDay):"",night?"لائیو (رات کا لفظ «لیلة» رسالے میں نہیں)":"لائیو");
 var hp=d&&d.hour?d.hour.planet:null;
 add("۴۔ "+(d&&d.hour?ORD[(d.hour.number||1)-1]+" ساعت":"ساعت")+" — "+(hp||na),AR_PLANET[hp]||"","لائیو");
 if(opt.hourNumber){var hn=d&&d.hour?d.hour.number:null;
  add("۴-الف۔ ساعت کا نمبر — "+(hn?ORD[hn-1]+" ساعت":na),hn?("الساعة "+AR_HOUR_ORD[hn-1]):"",hn===1?"لائیو (رسالہ، مثال دوم: الساعۃ الاولی = 51)":"لائیو (مثال دوم کی طرح؛ صرف «الاولی» رسالے میں ہے)");}
 var ba=d&&d.bookAscendant&&d.bookAscendant.available?d.bookAscendant:null;
 add("۵۔ طالعِ وقت — "+(ba?ba.sign:na),ba?AR_SIGN[ba.sign]:"","لائیو (قواعدِ عملیات ص 48–49)");
 add("۶۔ صاحبِ طالع — "+(ba?ba.ruler:na),ba?AR_PLANET[ba.ruler]:"","لائیو");
 var ms=d&&d.moon?d.moon.westernSign:null;
 add("۷۔ قمر در برج — "+(ms||na),AR_SIGN[ms]||"","لائیو");
 var mr=d?d.moonSignRuler:null;
 add("۸۔ صاحبِ برجِ قمر — "+(mr||na),AR_PLANET[mr]||"","لائیو");
 var mn=d&&d.moon?d.moon.mansion:null;
 add("۹۔ منزلِ قمر — "+(mn||na),mn||"","لائیو");
 add("۱۰۔ عمل کا عنصر"+(opt.element?" — "+opt.element.name+" ("+opt.element.verb+")":""),opt.amal||"الماء",opt.element?opt.element.ref:"آپ کا لکھا");
 add("۱۱۔ اسمِ ذات","اللہ","رسالہ");
 return R;
}
// قواعدِ عملیات ص 53–54 (§59–63): عمل کا عنصر مقصد سے۔ شعر: «فتوح است بادی، فرو بست خاک / به مائی محبت، به ناری هلاک»
var ELEMENTS={
 abi:{name:"آبی",word:"الماء",wordOk:1,dir:"شمال",how:"کاغذ یا چینی کی طشتری پر لکھ کر پلانا، پانی کے پیالے پر دم کر کے پلانا، یا بند کر کے پانی میں بہانا / پانی کے کنارے دفن کرنا",ref:"قواعدِ عملیات ص 54 (§62، §63 ج)",verb:"پلانے کا عمل"},
 badi:{name:"بادی",word:"الہواء",wordOk:0,dir:"مغرب",how:"خوشبودار چیز پر دم کر کے سنگھانا، پھل یا میٹھی چیز پر دم کر کے کھلانا، یا لکھ کر درخت یا اونچی جگہ لٹکانا",ref:"قواعدِ عملیات ص 53 (§60) اور ص 54 (§63 ب)",verb:"سنگھانے / لٹکانے کا عمل"},
 khaki:{name:"خاکی",word:"التراب",wordOk:0,dir:"جنوب",how:"لکھ کر زمین میں یا بھاری پتھر کے نیچے دبانا، یا بازوئے راست پر باندھنا",ref:"قواعدِ عملیات ص 53 (§61) اور ص 54 (§63 د)",verb:"دبانے کا عمل"},
 atashi:{name:"آتشی",word:"النار",wordOk:0,dir:"مشرق",how:"آگ میں جلانا یا آگ کے نیچے دفن کرنا",ref:"قواعدِ عملیات ص 53 (§59) اور ص 54 (§63 الف)",verb:"جلانے کا عمل"}
};
// انتخاب کے قابل مقاصد (بھلائی والے)؛ باقی کتابی درجہ بندی صرف معلومات کے لیے
var PURPOSES=[
 ["aql","عقل و دانش، فہم، صحت (رسالے کی مثال «عمل السند»)","abi"],
 ["shifa","شفائے امراض","abi"],["hajat","قضائے حاجات","abi"],["mahbus","قیدی / محبوس کی خلاصی","abi"],["zachgi","حاملہ کا دردِ زہ آسان ہونا","abi"],
 ["fath","فتوحات، کامیابی","badi"],["barar","حاجات کا بر آنا","badi"],["taraqqi","ترقیِ درجات","badi"],
 ["sihr","سحر و جادو دور کرنا","khaki"],["qaim","کسی کام کی پائیداری، قائمی و اثبات","khaki"]
];
function elementFor(key){for(var i=0;i<PURPOSES.length;i++)if(PURPOSES[i][0]===key)return ELEMENTS[PURPOSES[i][2]];return null;}
// ——— مقصد سے عمل: رسالے کے طریقے اول اور سوم (دوم «حب و بغض» نہیں بنایا جاتا) ———
var DAY_RULER={"اتوار":"شمس","پیر":"قمر","منگل":"مریخ","بدھ":"عطارد","جمعرات":"مشتری","جمعہ":"زہرہ","ہفتہ":"زحل"};
var MANSION_ORDER=["الشرطین","البطین","الثریا","الدبران","الہقعہ","الہنعہ","الذراع","النثرہ","الطرف","الجبہہ","الزبرہ","الصرفہ","العوا","السماک","الغفر","الزبانا","الاکلیل","القلب","الشولہ","النعائم","البلدہ","سعد الذابح","سعد بلع","سعد السعود","سعد الاخبیہ","فرع الدلو المقدم","فرع الدلو المؤخر","بطن الحوت"];
function mansionLetter(name){var i=MANSION_ORDER.indexOf(name);return i<0?"":ORDER[i];}
var BLOCK=["بغض","نفرت","تفرقہ","تفریق","جدائی","جدا کر","طلاق","ہلاک","موت","مار د","بیمار کر","بیمار ڈال","تباہ","برباد","نقصان","دشمن","زبان بند","دل بند","خواب بند","شہوت","بندش کر","باندھ","سحر کر","جادو کر","تسخیر","مسخر","قابو","جلب","محبت","عشق","مطیع","عقل سلب","سلب","پاگل","شر "];
var M1_WORDS=[["عقل","العقل",1],["دانش","العقل",1],["ذہن","الذکاء",0],["ذکاء","الذکاء",0],["ذہانت","الذکاء",0],["فہم","الفہم",0],["سمجھ","الفہم",0],["فراست","الفراسة",0],["حافظہ","الحفظ",0],["یاد","الحفظ",0],["علم","العلم",0],["پڑھائی","العلم",0],["تعلیم","العلم",0],["امتحان","العلم",0],["حکمت","الحکمة",0],["صحت","الصحة",0],["شفا","الشفاء",0],["بیماری سے","الشفاء",0]];
var M3_WORDS=["مرتبہ","عہدہ","ترقی","عزت","رزق","روزی","کاروبار","تجارت","دکان","نوکری","ملازمت","کشائش","دلعزیز","دل عزیز","مقبول","قدر","حکام","افسر","جاہ","جلال","منزلت","کمائی","آمدن","برکت"];
function classify(text){
 var t=String(text||"").replace(/[\u064B-\u065F\u0670]/g,"");
 if(!t.trim())return {method:null};
 for(var i=0;i<BLOCK.length;i++)if(t.indexOf(BLOCK[i])>=0)return {blocked:true,hit:BLOCK[i].trim()};
 for(var j=0;j<M1_WORDS.length;j++)if(t.indexOf(M1_WORDS[j][0])>=0){var sh=/صحت|شفا|بیماری/.test(t);return {method:1,word:M1_WORDS[j][1],wordOk:!!M1_WORDS[j][2],element:"abi",why:sh?"رسالہ: طریقہ اول «عقل و دانش، فہم و ذکاء، علم و حکمت، صحتِ سقم» کے لیے؛ قواعد §63 ج: شفا آبی":"رسالہ: طریقہ اول «عقل و دانش، فہم و ذکاء، علم و حکمت» کے لیے؛ رسالے کی مثال «عمل السند» میں عنصر آبی (الماء)"};}
 for(var k=0;k<M3_WORDS.length;k++)if(t.indexOf(M3_WORDS[k])>=0)return {method:3,element:"badi",why:"رسالہ: طریقہ سوم «خیر، بلندیِ مرتبہ، کشائشِ کاروبار» کے لیے؛ قواعد §63 ب: فتوحات، برآمدِ حاجات، ترقیِ درجات بادی (عنصر کا یہ انتخاب ہمارا ہے، آپ بدل سکتے ہیں)"};
 return {method:null,unknown:true};
}
function liveRowsFor(method,d,opt){
 opt=opt||{};var el=opt.element||ELEMENTS.abi;
 if(method===1){return liveRows(d,{talib:opt.talib,maqsad:opt.maqsad,amal:el.word,element:el,nightNext:opt.nightNext,hourNumber:opt.hourNumber});}
 var R=[],na="—";
 function add(label,word,src){if(!word){R.push({label:label,word:"",n:0,sq:0,nutq:"",mokal:"",parts:[],unconfirmed:[],urdu:[],missing:true,src:src});return;}
  R.push(row(label,word,{src:src,wordConfirmed:CONFIRMED_WORDS.indexOf(word.replace(/\s+/g," ").trim())>=0}));}
 var night=!!(d&&d.isNight),wd=d&&d.weekday,dayName=wd;
 if(night&&opt.nightNext&&wd){var i=DAY_ORDER.indexOf(wd);if(i>=0)dayName=DAY_ORDER[(i+1)%7];}
 var mn=d&&d.moon?d.moon.mansion:null,ba=d&&d.bookAscendant&&d.bookAscendant.available?d.bookAscendant:null,hp=d&&d.hour?d.hour.planet:null;
 add("۱۔ اسمِ طالب",opt.talib||"","آپ کا لکھا");
 add("۲۔ منزل (حروفِ منازل) — "+(mn||na)+(mn?" ، حرف "+mansionLetter(mn):""),mn||"","لائیو");
 add("۳۔ طالعِ وقت — "+(ba?ba.sign:na),ba?AR_SIGN[ba.sign]:"","لائیو (قواعد ص 48–49)");
 add("۴۔ صاحبِ طالع — "+(ba?ba.ruler:na),ba?AR_PLANET[ba.ruler]:"","لائیو");
 add("۵۔ ساعت — "+(d&&d.hour?ORD[(d.hour.number||1)-1]+" ساعت، ":"")+(hp||na),AR_PLANET[hp]||"","لائیو");
 if(opt.hourNumber){var hn=d&&d.hour?d.hour.number:null;add("۵-الف۔ ساعت کا نمبر",hn?("الساعة "+AR_HOUR_ORD[hn-1]):"","لائیو");}
 add("۶۔ یوم — "+(night?"رات، ":"")+(wd||na),AR_DAY[dayName]?((night?"لیلة ":"یوم ")+AR_DAY[dayName]):"",night?"لائیو (لیلة رسالے میں نہیں)":"لائیو");
 var dr=DAY_RULER[dayName];
 add("۷۔ صاحبِ یوم — "+(dr||na),AR_PLANET[dr]||"","لائیو");
 var ms=d&&d.moon?d.moon.westernSign:null;add("۸۔ برجِ قمر — "+(ms||na),AR_SIGN[ms]||"","لائیو");
 var mr=d?d.moonSignRuler:null;add("۹۔ صاحبِ برجِ قمر — "+(mr||na),AR_PLANET[mr]||"","لائیو");
 add("۱۰۔ عنصر — "+el.name,el.word,el.ref);
 add("۱۱۔ اسمِ باری تعالیٰ",opt.ism||"اللہ","رسالہ");
 return R;
}
function abjadSum(s){return letters(s).reduce(function(a,o){return a+W[o.x][0];},0);}
// اندرونی جانچ (صفحے پر صرف ایک سطر): رسالے کی مثالیں
function selfCheck(){function sum(E){return E.reduce(function(a,x){return a+x[3];},0);}
 var ok1=sum(EX1)===EX1_TOTAL&&nutq(8219)==="طیرغغغغغغغغ",ok2=sum(EX2)===EX2_TOTAL&&EX2.every(function(x){return basat(x[1]).n===x[2];}),ok3=nutq(3284)==="دفرغغغ"&&azizi("دفرغغغ").join(",")==="دب,فق,رص,غض,غض,غض";
 var m1=EX1.filter(function(x){return basat(x[1]).n===x[2];}).length;return {ok:ok1&&ok2&&ok3,ex1:m1+"/"+EX1.length,ex2:EX2.length+"/"+EX2.length};}
// رسالے کے اپنے لفظوں میں مقاصد (ص 9 اور 10)
var MAG_PURPOSES=[
 {k:"aql",label:"عقل و دانش",m:1,word:"العقل",wordOk:1,src:"ص 9: «اول: عقل و دانش، فہم و فراست وغیرہ کے اعمال»؛ مثال «عمل السند»"},
 {k:"firasat",label:"فہم و فراست",m:1,word:"الفراسة",wordOk:0,src:"ص 9: «اول: عقل و دانش، فہم و فراست وغیرہ کے اعمال»"},
 {k:"zaka",label:"فہم و ذکاء",m:1,word:"الذکاء",wordOk:0,src:"ص 9: «یہ طریقہ کار عقل و دانش، فہم و ذکاء، علم و حکمت، صحت سقم (بیماری) وغیرہ کے اعمال میں کام آئے گا»"},
 {k:"hikmat",label:"علم و حکمت",m:1,word:"الحکمة",wordOk:0,src:"ص 9: اسی سطر سے"},
 {k:"sehat",label:"صحتِ سقم (بیماری)",m:1,word:"الصحة",wordOk:0,src:"ص 9: اسی سطر سے"},
 {k:"khair",label:"خیر",m:3,src:"ص 9: «سوم: منازل قمر یا حروف تہجی سے خیر و شر یا بلندی مرتبہ و کشائش کاروبار کے اعمال» (صرف خیر)"},
 {k:"martaba",label:"بلندیِ مرتبہ",m:3,src:"ص 9 اور ص 10"},
 {k:"karobar",label:"کشائشِ کاروبار",m:3,src:"ص 9"},
 {k:"rizq",label:"کشائشِ رزق",m:3,src:"ص 10: «جاہ و جلال و کشائشِ رزق و بلندیِ مرتبہ»"},
 {k:"jah",label:"جاہ و جلال",m:3,src:"ص 10"},
 {k:"hukkam",label:"حکام کے نزدیک قدر و منزلت",m:3,src:"ص 10: «ہمیشہ نزد حکام اس کی قدر و منزلت ہو»"},
 {k:"dilaziz",label:"ہر دلعزیزی، عزیزوں اور احباب میں مقبولیت",m:3,src:"ص 10: «ہر دلعزیز خلائق»، «اعزاء اور حلقہ احباب میں بہت مقبول ہو»"}
];
var MAG_BLOCKED=["حب و بغض (مثال دوم)","شر یا جدائی","کسی کی عقل سلب کرنا"];
var API={W:W,ORDER:ORDER,letters:letters,basat:basat,nutq:nutq,mokal:mokal,aziziPair:aziziPair,azizi:azizi,row:row,total:total,EX1:EX1,EX1_TOTAL:EX1_TOTAL,EX2:EX2,EX2_TOTAL:EX2_TOTAL,AR_DAY:AR_DAY,AR_PLANET:AR_PLANET,AR_SIGN:AR_SIGN,liveRows:liveRows,liveRowsFor:liveRowsFor,MAG_PURPOSES:MAG_PURPOSES,MAG_BLOCKED:MAG_BLOCKED,classify:classify,mansionLetter:mansionLetter,abjadSum:abjadSum,selfCheck:selfCheck,DAY_RULER:DAY_RULER,ELEMENTS:ELEMENTS,PURPOSES:PURPOSES,elementFor:elementFor,AR_HOUR_ORD:AR_HOUR_ORD,CONFIRMED_WORDS:CONFIRMED_WORDS};
if(typeof module!=="undefined"&&module.exports)module.exports=API;else g.JafrRD=API;
})(this);
