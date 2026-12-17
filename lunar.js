/* پاکستان کی قمری تاریخ: ایک ہی ذریعہ، جو ساعات کیلکولیٹر اور آسمان آج دونوں استعمال کرتے ہیں۔ */
(function(root){
"use strict";
/* پاکستان کی وزارتِ مذہبی امور کے 1448ھ کیلنڈر کے مطابق اعلان شدہ آغاز؛ آئندہ مہینوں کے لیے کمیٹی کے تازہ اعلان کا انتظار لازم ہے۔ */
var AN=[[2026,6,17,"محرم",1448],[2026,7,16,"صفر",1448],[2026,8,15,"ربیع الاول",1448],[2026,9,14,"ربیع الثانی",1448],[2026,10,13,"جمادی الاول",1448],[2026,11,12,"جمادی الثانی",1448],[2026,12,11,"رجب",1448]];
function dn(y,m,d){return Math.floor(Date.UTC(y,m-1,d)/86400000)}
function offset(){try{return parseInt(localStorage.getItem("sky_hoff")||"0")||0}catch(e){return 0}}
function setOffset(v){try{localStorage.setItem("sky_hoff",String(v))}catch(e){}}
function base(dt){
  var t=dn(dt.getFullYear(),dt.getMonth()+1,dt.getDate()),best=null;
  AN.forEach(function(a){var diff=t-dn(a[0],a[1],a[2]);if(diff>=0&&diff<=29)best={day:diff+1,mon:a[3],yr:a[4],src:"پاکستان کی رویتِ ہلال کمیٹی کے اعلان کے مطابق"}});
  if(best)return best;
  /* اعلان موجود نہ ہو تو ام القریٰ سے ایک دن پہلے کی تاریخ لیں۔
     پورا Gregorian دن پیچھے کرنے سے مہینے/سال کی حد بھی درست رہتی ہے۔ */
  var approx=new Date(dt.getTime()-86400000),x=0,mn="",yr="";
  try{new Intl.DateTimeFormat("ur-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).formatToParts(approx).forEach(function(q){if(q.type==="day")x=parseInt(q.value.replace(/[^0-9]/g,""))||x;if(q.type==="month")mn=q.value;if(q.type==="year")yr=q.value})}catch(e){}
  if(!x){try{new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric"}).formatToParts(approx).forEach(function(q){if(q.type==="day")x=parseInt(q.value)})}catch(e){}}
  if(!x)return null;
  return{day:x,mon:mn,yr:yr,src:"فون کے ام القریٰ کیلنڈر سے ایک Gregorian دن پہلے؛ پاکستان کے لیے اندازاً، سرکاری اعلان دستیاب نہ ہونے پر"};
}
function lunar(dt){
  var o=offset(),target=dt;
  /* دستی ± دن کو صرف عددِ دن پر modulo نہ کریں؛ اصل Gregorian تاریخ آگے/پیچھے کرنے سے 29/30 روزہ مہینوں کی حد درست رہتی ہے۔ */
  if(o)target=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+o,12);
  var b=base(target);if(!b)return null;
  if(o)return{day:b.day,mon:b.mon,yr:b.yr,src:b.src+" · آپ کا ہاتھ سے فرق: "+(o>0?"+":"")+o+" دن"};
  return b;
}
/* ms پر قمری تاریخ؛ غروبِ آفتاب کے بعد اگلی تاریخ شروع مانی جاتی ہے */
function dayAt(ms,la,lo){
  var d=new Date(ms),L0=lunar(d),nx=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12),L1=lunar(nx);
  if(!L0)return null;
  var ss=root.SKY&&root.SKY.sunsetMs?root.SKY.sunsetMs(ms,la,lo):null;
  /* غروب کا حقیقی وقت نہ ملے تو 18:00 جیسا مقررہ اندازہ نہ لگائیں؛ اسے نامعلوم رکھیں۔ */
  var ev=ss!=null?(ms>ss):null;
  var c=(ev===true&&L1)?L1:L0;
  return{day:c.day,mon:c.mon,yr:c.yr,src:c.src,evening:ev,sunset:ss,dayTime:L0,nextEve:L1};
}
root.PKL={lunar:lunar,dayAt:dayAt,offset:offset,setOffset:setOffset,AN:AN};
if(typeof module!=="undefined")module.exports=root.PKL;
})(typeof window!=="undefined"?window:globalThis);
