// غایۃ الحکیم، مقالہ ۲ فصل ۳ (ص۶۳–۶۹): چاند کی پانچ حالتیں اور "بگڑے چاند" کی شرطیں۔
// صرف حساب سے جانچی جا سکنے والی شرطیں لی گئی ہیں؛ طالع/گھر والی شرطیں (ساقط، مالک سے خالی) ابھی نہیں۔
const GHM={
 src:"غایۃ الحکیم (Picatrix)، مقالہ ۲ فصل ۳",
 states:[
  {r:"سورج سے جدا ہونے کے بعد پہلی تربیع تک (۰°–۹۰°)",t:"رطوبتوں کو حرکت دینے میں قوی؛ رطوبت زیادہ، حرارت کم۔ اس وقت اس کا فعل تمام نباتات کے نمو میں ہے؛ اگنا اور پھیلنا زیادہ ظاہر، خصوصاً زمین پر پھیلنے والی چیزوں میں۔",p:"ص۶۳–۶۴"},
  {r:"پہلی تربیع کے بعد استقبال (آمنے سامنے) تک (۹۰°–۱۸۰°)",t:"حرارت اور رطوبت کو برابر حرکت دیتا ہے؛ نباتات کا پھیلنا اور بڑھنا سب سے شدید؛ حیوان، نبات اور معدن کے بدنوں میں اس کا اثر سب سے زیادہ ظاہر۔ اس کا کمال سورج کے استقبال کا وقت ہے۔",p:"ص۶۴"},
  {r:"استقبال کے بعد دوسرے نصف تک (۱۸۰°–۲۷۰°)",t:"رطوبت کے لیے ذرا کم اور حرارت کے لیے ذرا زیادہ؛ بدنوں کو پھیلاتا، بڑھاتا اور کھولتا ہے، مگر حرارت کے ذریعے رطوبت سے زیادہ۔",p:"ص۶۴"},
  {r:"دوسرے نصف سے سورج کی شعاع میں چھپنے تک (۲۷۰°–۳۶۰°)",t:"اس کا فعل بہت تھوڑا رہ جاتا ہے؛ کتاب کہتی ہے اس چوتھائی میں بہت ٹھنڈا کرتا اور تھوڑا خشک کرتا ہے۔",p:"ص۶۴"}
 ],
 conj:"پانچویں حالت: سورج کے ساتھ ایک ہی دقیقے میں اجتماع۔ کلدانیوں کے نزدیک سب حالتوں میں بہترین؛ ہندیوں کے نزدیک سب سے بگڑی اور کمزور؛ فارسیوں کے نزدیک اس برج پر منحصر جس میں اجتماع ہو؛ یونانی اور مصری اسے زیادہ قوی مانتے ہیں۔ مصنف کہتا ہے ہمارے پرانے لوگ اسے اس کی سب سے بڑی اور قوی حالت مانتے ہیں۔ (ص۶۴–۶۵)",
 sep(a,b){let d=Math.abs(((a-b)%360+360)%360);return d>180?360-d:d},
 tailLon(ms){const T=(ms/864e5+2440587.5-2451545)/36525;const om=125.04452-1934.136261*T;return(((om+180)%360)+360)%360},
 lat(ms){try{return Astronomy.EclipticGeoMoon(Astronomy.MakeTime(new Date(ms))).lat}catch(e){return null}},
 /* صرف حساب والی شرطیں ایک فہرست میں، تاکہ عاملِ کامل اور قواعد کے اوقات خانے بھی یہی استعمال کریں (ص۶۶–۶۷) */
 checks(ms,st,mo,orb){
  const B=k=>st.bodies.find(x=>x.k===k)||{},moon=B("Moon"),mars=B("Mars"),sat=B("Saturn"),R=[];
  const f2=d=>(+d).toFixed(1)+"°";
  const sM=GHM.sep(moon.lon,mars.lon),sS=GHM.sep(moon.lon,sat.lon);
  R.push({t:"نحس ستارے (مریخ یا زحل) سے قران",on:sM<orb||sS<orb,d:"مریخ سے "+f2(sM)+"، زحل سے "+f2(sS)+" (حد "+orb+"°)"});
  const l0=GHM.lat(ms),l1=GHM.lat(ms+36e5);
  if(l0!=null&&l1!=null)R.push({t:"جنوب کی طرف اترنا",on:l0<0&&l1<l0,d:"عرض "+l0.toFixed(2)+"° "+(l0<0?"جنوبی":"شمالی")+"، "+(l1<l0?"گھٹ رہا":"بڑھ رہا")});
  const dw=moon.west.deg,dh=moon.hind.deg;
  R.push({t:"برج کے آخری درجے میں",on:dw>=29||dh>=29,d:"مغربی "+f2(dw)+"، ہندی "+f2(dh)});
  R.push({t:"برج کے پہلے درجے میں",on:dw<1||dh<1,d:(dw<1||dh<1)?"ہاں":"نہیں"});
  R.push({t:"ہبوط: قمر عقرب میں",on:moon.west.name==="عقرب"||moon.hind.name==="عقرب",d:"مغربی "+moon.west.name+"، ہندی "+moon.hind.name});
  const sT=GHM.sep(moon.lon,GHM.tailLon(ms));
  R.push({t:"ذنب (جوزہر کی دم) کے ساتھ",on:sT<orb,d:"فاصلہ "+f2(sT)+" (حد "+orb+"°)"});
  const el=mo.elong;R.push({t:"سورج کے ساتھ اجتماع (کتاب میں اس پر اختلاف ہے)",on:Math.min(el,360-el)<6,d:"سورج سے "+f2(el),info:true});
  return R},
 /* چھوٹا خانہ: دوسری کتابوں کے اوقات کے ساتھ چوتھی گواہی */
 mini(ms,st,mo,orb){orb=orb||3;let R;try{R=GHM.checks(ms,st,mo,orb)}catch(e){return ""}
  const bad=R.filter(r=>r.on&&!r.info);
  return '<div class="acard ghm"><div class="ah">🌙 چوتھی گواہی: غایۃ الحکیم میں بگڑے چاند کی شرطیں <span class="pgl">غ مقالہ ۲ فصل ۳، ص۶۶–۶۷</span></div>'+
   '<p><b>'+(bad.length?'⚠ اس وقت '+bad.length+' شرط لاگو ہے، کتاب کہتی ہے ایسے وقت کام کی ابتدا پائیدار نہیں ہوتی':'✔ اس وقت ان میں سے کوئی شرط لاگو نہیں')+'</b></p>'+
   '<table><tr><th>شرط</th><th>ابھی</th></tr>'+R.map(r=>'<tr><td>'+(r.info?'ℹ':r.on?'⚠':'✔')+' '+r.t+'</td><td>'+r.d+'</td></tr>').join('')+'</table>'+
   '<p class="mute">یہ یونانی طرز کی کتاب ہے؛ اوپر والی کتاب کی اپنی شرطیں مقدم ہیں، یہ صرف ساتھ کی گواہی ہے۔ "برج کے آخر/پہلے" کی حد کتاب نہیں بتاتی، یہاں ایک درجہ لیا ہے؛ ساقط ہونا اور مالکِ برج سے خالی ہونا ابھی نہیں جانچا جاتا۔ پوری تفصیل اور کتاب کے صفحے: <a href="asman.html#ghmoon">🌙 آسمان آج</a></p></div>'},
 html(ms,st,mo,orb,fmtDeg){
  const moon=st.bodies[1],mars=st.bodies[4],sat=st.bodies[6];
  const el=mo.elong,i=el<90?0:el<180?1:el<270?2:3,near=Math.min(el,360-el)<6;
  const S=GHM.states[i];
  let h=`<h2>🌙 چاند کی حالت — غایۃ الحکیم</h2><div class="mute">حوالہ: ${GHM.src}، ص۶۳–۶۹</div>`;
  h+=`<div class="bk" style="margin-top:6px"><b>${near?"اجتماع کے قریب (سورج سے "+el.toFixed(1)+"° فاصلہ)":"حالت "+(i+1)+" از ۴"}:</b> ${near?GHM.conj:S.r+"۔ "+S.t+" <span class=mute>("+S.p+")</span>"}</div>`;
  if(near)h+=`<div class="mute">چاند کی چاروں چوتھائیوں کی حالتیں نیچے "پوری ترتیب" میں ہیں۔</div>`;
  // بگڑے چاند کی شرطیں
  const l0=GHM.lat(ms),l1=GHM.lat(ms+36e5);
  const rows=[];
  const bad=(t,on,d)=>rows.push(`<tr><td class="${on?"na":"sa"}">${on?"⚠":"✔"} ${t}</td><td>${d}</td></tr>`);
  const sM=GHM.sep(moon.lon,mars.lon),sS=GHM.sep(moon.lon,sat.lon);
  bad("نحس ستارے سے قران (مریخ/زحل)",sM<orb||sS<orb,`مریخ <span class=t>${sM.toFixed(1)}°</span> · زحل <span class=t>${sS.toFixed(1)}°</span> (حد ${orb}°)`);
  if(l0!=null&&l1!=null){const south=l0<0&&l1<l0;bad("جنوب کی طرف اترنا",south,`چاند کا عرض <span class=t>${l0.toFixed(2)}°</span> ${l0<0?"جنوبی":"شمالی"}، ${l1<l0?"گھٹ رہا ہے":"بڑھ رہا ہے"}`);}
  const dw=moon.west.deg,dh=moon.hind.deg;
  const endW=dw>=29,endH=dh>=29,begW=dw<1,begH=dh<1;
  bad("برج کے آخر میں",endW||endH,`آخری درجہ (۲۹° کے بعد): مغربی <span class=t>${fmtDeg(dw)}</span> · ہندی <span class=t>${fmtDeg(dh)}</span>`);
  bad("برج کے پہلے درجے میں اور اسے پورا نہ کیا",begW||begH,`پہلا درجہ (۱° سے کم): ${begW?"مغربی ":""}${begH?"ہندی ":""}${(begW||begH)?"ہاں":"نہیں"}`);
  const scW=moon.west.name==="عقرب",scH=moon.hind.name==="عقرب";
  bad("ہبوط (قمر در عقرب)",scW||scH,`مغربی: ${moon.west.name} · ہندی: ${moon.hind.name}`);
  const tl=GHM.tailLon(ms),sT=GHM.sep(moon.lon,tl);
  bad("جوزہر کی دم (ذنب) کے ساتھ",sT<orb,`فاصلہ <span class=t>${sT.toFixed(1)}°</span> (حد ${orb}°؛ ذنب اوسط حساب سے)`);
  const any=rows.some(r=>r.includes("⚠"));
  h+=`<div style="margin-top:8px"><b>${any?'<span class="na">⚠ کتاب کی بعض شرطیں اس وقت لاگو ہیں</span>':'<span class="sa">✔ ان شرطوں میں سے کوئی اس وقت لاگو نہیں</span>'}</b></div><table>${rows.join("")}</table>`;
  h+=`<div class="mute">کتاب (ص۶۷) کہتی ہے: ایسی حالت میں کام کی ابتدا کی کوئی پائیداری نہیں۔ یہ شرطیں کتاب کی اپنی ہیں، "سعد/نحس" کا آخری فیصلہ نہیں۔ ابھی نہیں جانچی جا سکتیں: ساقط ہونا، مالکِ برج سے خالی ہونا (اس کے لیے طالع اور گھر چاہئیں)۔ کتاب "برج کے آخر/پہلے" کی کوئی حد نہیں بتاتی؛ میں نے ایک درجہ لیا ہے۔ "متصل" سے یہاں صرف قران (حد کے اندر) لیا گیا۔</div>`;
  h+=`<details><summary>پوری ترتیب: چاند کی پانچوں حالتیں</summary><div class="bk">`+GHM.states.map((s,k)=>`<b>${k+1}) ${s.r}:</b> ${s.t} (${s.p})`).join("<br>")+`<br><b>۵)</b> ${GHM.conj}</div></details>`;
  h+=`<div class="row" style="margin-top:4px"><button data-gm="g/g041.webp" data-gt="ص۶۲–۶۳">📖 ص۶۲–۶۳</button><button data-gm="g/g042.webp" data-gt="ص۶۴–۶۵ حالتیں">📖 ص۶۴–۶۵ (حالتیں)</button><button data-gm="g/g043.webp" data-gt="ص۶۶–۶۷ شرطیں">📖 ص۶۶–۶۷ (شرطیں)</button><button data-gm="g/g044.webp" data-gt="ص۶۸–۶۹">📖 ص۶۸–۶۹</button></div>`;
  return h;
 }
};
