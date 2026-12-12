/* آسمان آج: ستاروں کی جگہ، ہندی/مغربی برج، نظرات، چاند کا حساب۔ حساب astronomy-engine (MIT) سے۔ */
(function(root){
"use strict";
var A=root.Astronomy||require("astronomy-engine");
var R=Math.PI/180;
function norm(x){return((x%360)+360)%360}
function sdiff(x){x=norm(x);return x>180?x-360:x}
var HOUR=3600e3,DAY=864e5;
var BODIES=[
 {k:"Sun",n:"شمس",sa:1},{k:"Moon",n:"قمر",sa:1},{k:"Mercury",n:"عطارد",sa:1},{k:"Venus",n:"زہرہ",sa:1},
 {k:"Mars",n:"مریخ",sa:0},{k:"Jupiter",n:"مشتری",sa:1},{k:"Saturn",n:"زحل",sa:0},{k:"Uranus",n:"یورینس",sa:0},{k:"Neptune",n:"نپچون",sa:0}];
var SIGNS=["حمل","ثور","جوزا","سرطان","اسد","سنبلہ","میزان","عقرب","قوس","جدی","دلو","حوت"];
var MANSIONS=["الشرطین","البطین","الثریا","الدبران","الہقعہ","الہنعہ","الذراع","النثرہ","الطرف","الجبہہ","الزبرہ","الصرفہ","العوا","السماک","الغفر","الزبانا","الاکلیل","القلب","الشولہ","النعائم","البلدہ","سعد الذابح","سعد بلع","سعد السعود","سعد الاخبیہ","فرع الدلو المقدم","فرع الدلو المؤخر","بطن الحوت"];
var ASP=[{a:0,n:"قران",id:"qiran"},{a:60,n:"تسدیس",id:"tasdis"},{a:90,n:"تربیع",id:"tarbi"},{a:120,n:"تثلیث",id:"tathlith"},{a:180,n:"مقابلہ",id:"muqabila"}];
function lon(k,ms){
  var t=A.MakeTime(new Date(ms));
  var v=A.GeoVector(A.Body[k],t,true);
  var r=A.RotateVector(A.Rotation_EQJ_ECT(t),v);
  return norm(Math.atan2(r.y,r.x)/R);
}
/* لاہری (چِترا پکشا) اینامَنش: 1956-09-22 پر 23.2455°، پھر عمومی پریسیشن */
function ayan(ms){
  var jd=ms/DAY+2440587.5,T=(jd-2451545)/36525,T0=(2435553.5-2451545)/36525;
  function p(x){return 5028.796195*x+1.1054348*x*x}
  return 23.245524743+(p(T)-p(T0))/3600;
}
function signOf(l){var s=Math.floor(l/30)%12;return{i:s,name:SIGNS[s],deg:l-30*Math.floor(l/30)}}
function fmtDeg(d){var D=Math.floor(d),m=Math.floor((d-D)*60),s=Math.floor(((d-D)*60-m)*60);return D+"° "+(m<10?"0":"")+m+"′ "+(s<10?"0":"")+s+"″"}
function state(ms){
  var ay=ayan(ms),out=[];
  BODIES.forEach(function(b){
    var l=lon(b.k,ms),l2=lon(b.k,ms+HOUR),sp=sdiff(l2-l)*24;
    out.push({k:b.k,n:b.n,sa:b.sa,lon:l,speed:sp,retro:sp<0,west:signOf(l),hind:signOf(norm(l-ay))});
  });
  return{ms:ms,ayan:ay,bodies:out};
}
function sysLon(k,ms,sid){var l=lon(k,ms);return sid?norm(l-ayan(ms)):l}
/* کسی جسم کے موجودہ برج میں داخل ہونے اور نکلنے کے وقت */
function bounds(k,ms,sid,step,maxsteps){
  var s0=Math.floor(sysLon(k,ms,sid)/30);
  function same(t){return Math.floor(sysLon(k,t,sid)/30)===s0}
  function bis(lo,hi){
    var loS=same(lo);
    for(var i=0;i<28;i++){var m=(lo+hi)/2;if(same(m)===loS)lo=m;else hi=m}
    return(lo+hi)/2;
  }
  var a=null,b=null,t,i;
  for(i=1;i<=maxsteps;i++){t=ms-i*step;if(!same(t)){a=bis(t,t+step);break}}
  for(i=1;i<=maxsteps;i++){t=ms+i*step;if(!same(t)){b=bis(t-step,t);break}}
  return{enter:a,leave:b};
}
function pairDiff(a,b,ang,t){return sdiff(lon(b,t)-lon(a,t)-ang)}
function exactTime(a,b,ang,ms,limitDays){
  var t=ms,h=HOUR/4;
  for(var i=0;i<6;i++){
    var d=pairDiff(a,b,ang,t),r=(pairDiff(a,b,ang,t+h)-d)/h;
    if(Math.abs(r)<1e-11)return null;
    var nt=t-d/r;
    if(Math.abs(nt-ms)>limitDays*DAY)return null;
    if(Math.abs(nt-t)<500){t=nt;break}
    t=nt;
  }
  return t;
}
function sepFrom(cur,a){return a===0?Math.min(cur,360-cur):a===180?Math.abs(cur-180):Math.min(Math.abs(cur-a),Math.abs(cur-(360-a)))}
function aspects(ms,orb,st){
  st=st||state(ms);
  var res=[],B=st.bodies;
  for(var i=0;i<B.length;i++)for(var j=i+1;j<B.length;j++){
    var cur=norm(B[j].lon-B[i].lon);
    var cur2=norm((B[j].lon+B[j].speed/24)-(B[i].lon+B[i].speed/24));
    ASP.forEach(function(as){
      var o=sepFrom(cur,as.a);
      if(o>orb)return;
      var applying=sepFrom(cur2,as.a)<o;
      var tg=(as.a===0||as.a===180)?[as.a]:[as.a,360-as.a],best=null;
      tg.forEach(function(g){
        if(Math.abs(sdiff(cur-g))<=orb){var te=exactTime(B[i].k,B[j].k,g,ms,6);if(te!==null&&(best===null||Math.abs(te-ms)<Math.abs(best-ms)))best=te}
      });
      res.push({a:B[i],b:B[j],ai:i,bi:j,asp:as,orb:o,applying:applying,exact:best});
    });
  }
  res.sort(function(x,y){return x.orb-y.orb});
  return res;
}
function newMoons(ms){
  var a=A.SearchMoonPhase(0,new Date(ms-32*DAY),40).date.getTime();
  var b=A.SearchMoonPhase(0,new Date(a+DAY),40).date.getTime();
  if(b<=ms){a=b;b=A.SearchMoonPhase(0,new Date(a+DAY),40).date.getTime()}
  return[a,b];
}
function moonInfo(ms){
  var l1=lon("Sun",ms),l2=lon("Moon",ms),el=norm(l2-l1);
  var nm=newMoons(ms);
  var ill=A.Illumination(A.Body.Moon,A.MakeTime(new Date(ms)));
  return{elong:el,qdate:Math.floor(el/12)+1,lastNew:nm[0],nextNew:nm[1],ageH:(ms-nm[0])/HOUR,illum:ill.phase_fraction,
    mansion:Math.floor(l2/(360/28)),mansionFrac:(l2%(360/28))/(360/28)};
}
function horiz(k,ms,obs){
  var t=A.MakeTime(new Date(ms));
  var eq=A.Equator(A.Body[k],t,obs,true,true);
  var h=A.Horizon(t,obs,eq.ra,eq.dec,null);
  return{alt:h.altitude,az:h.azimuth,ra:eq.ra*15,dec:eq.dec,dist:eq.dist};
}
/* آج کے غروب پر نئے چاند کے نظر آنے کا اندازہ (عودہ پیمانہ) */
function sighting(ms,lat,lon_){
  var obs=new A.Observer(lat,lon_,0);
  var d0=new Date(ms),mid=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()).getTime();
  var ss=A.SearchRiseSet(A.Body.Sun,obs,-1,new Date(mid),1);
  if(!ss)return null;
  var S=ss.date.getTime();
  var nm=newMoons(S),conj=nm[0];
  if(conj>S)return{sunset:S,conj:conj,born:false};
  var m=horiz("Moon",S,obs),s=horiz("Sun",S,obs);
  var ageH=(S-conj)/HOUR;
  var cosL=Math.sin(m.dec*R)*Math.sin(s.dec*R)+Math.cos(m.dec*R)*Math.cos(s.dec*R)*Math.cos((m.ra-s.ra)*R);
  var arcl=Math.acos(Math.max(-1,Math.min(1,cosL)))/R;
  var sd=Math.asin(1737.4/(m.dist*149597870.7))/R*60;
  var W=sd*(1-Math.cos(arcl*R));
  var arcv=m.alt-s.alt;
  var V=arcv-(-0.1018*W*W*W+0.7319*W*W-6.3226*W+7.1651);
  var z;
  if(m.alt<0)z="D0";else if(V>=5.65)z="A";else if(V>=2)z="B";else if(V>=-0.96)z="C";else z="D";
  var mset=A.SearchRiseSet(A.Body.Moon,obs,-1,new Date(S-3600e3),1);
  var ms2=mset?mset.date.getTime():null;
  return{sunset:S,conj:conj,born:true,ageH:ageH,alt:m.alt,arcl:arcl,V:V,zone:z,moonset:ms2,lagMin:ms2?(ms2-S)/60000:null};
}
function sunsetMs(ms,lat,lon_){
  try{var obs=new A.Observer(lat,lon_,0),d0=new Date(ms);
  var mid=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()).getTime();
  var ss=A.SearchRiseSet(A.Body.Sun,obs,-1,new Date(mid),1);return ss?ss.date.getTime():null}catch(e){return null}
}
root.SKY={sunsetMs:sunsetMs,BODIES:BODIES,SIGNS:SIGNS,MANSIONS:MANSIONS,ASP:ASP,lon:lon,ayan:ayan,state:state,bounds:bounds,aspects:aspects,moonInfo:moonInfo,sighting:sighting,fmtDeg:fmtDeg,signOf:signOf,norm:norm};
if(typeof module!=="undefined")module.exports=root.SKY;
})(typeof window!=="undefined"?window:globalThis);
