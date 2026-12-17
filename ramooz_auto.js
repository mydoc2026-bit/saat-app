/* رموز الجفر — خودکار عمل: نام + مقصد سے کتاب کے قاعدے کے مطابق حساب، نقش، عزیمت اور وقت۔ ramooz.html کے V, norm, val, emap, tlLet, tlLines استعمال کرتا ہے۔ */
(function(){
"use strict";
const XC={"ڈہرکی":[28.0477,69.689],"اوباڑو":[28.1648,69.7284],"میرپور ماتھیلو":[28.0167,69.55],"گھوٹکی":[28.0,69.32],"پنو عاقل":[27.8556,69.1119],"سکھر":[27.71,68.86],"روہڑی":[27.6911,68.8962],"خیرپور":[27.5295,68.7592],"صادق آباد":[28.3062,70.1306],"رحیم یار خان":[28.4212,70.2989],"خانپور":[28.6453,70.6622],"لاہور":[31.55,74.34],"اسلام آباد":[33.68,73.05],"پشاور":[34.01,71.58],"کوئٹہ":[30.18,66.99],"ملتان":[30.2,71.47],"فیصل آباد":[31.42,73.08],"حیدرآباد":[25.39,68.37],"مکہ":[21.42,39.83],"دبئی":[25.2,55.27]}
;
const X=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ur=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const DN=["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"];
const PLN=["زحل","مشتری","مریخ","شمس","زہرہ","عطارد","قمر"]; // کلدانی ترتیب
const DR={0:3,1:6,2:2,3:5,4:1,5:4,6:0};
const ELN={fire:'آتشی',wind:'بادی',water:'آبی',earth:'خاکی'};
/* حروف: نام کو صاف کر کے الگ الگ حرف (ء اور خالی جگہ نکال کر) */
const L=s=>[...norm(s||'')].filter(c=>V[c]);
const sum=a=>a.reduce((t,c)=>t+V[c],0);
const sp=a=>a.map(c=>c==='ه'?'ہ':c).join(' ');
const pg=(p)=>`<a class="pgl" href="r/r${String(p-1).padStart(3,'0')}.webp" target="_blank">📖 صفحہ ${ur(p)}</a>`;
/* ---------- نقش ---------- */
/* کتاب کی مربع چال (صفحہ 29 اور 109 کے بھرے ہوئے نقش سے جانچی گئی؛ جیسے چھپی، بائیں سے دائیں) */
const C4={
 kitab:[[5,4,15,10],[16,9,6,3],[2,7,12,13],[11,14,1,8]],
 baais:[[16,11,6,1],[5,2,15,12],[3,8,9,14],[10,13,4,7]],   // صفحہ 119
 adat:[[4,15,10,5],[14,1,8,11],[7,12,13,2],[9,6,3,16]]     // صفحہ 186 (دائیں سے بائیں چھپی)
};
function sq4(N,ch){const b=Math.floor((N-30)/4),k=(N-30)-4*b,st=[0,13,9,5][k];
 const g=ch.map(r=>r.map(x=>b+x-1+(k&&x>=st?1:0)));return{b,k,g}}
function chk(g){const s=g.map(r=>r.reduce((a,b)=>a+b,0)),c=g[0].map((_,j)=>g.reduce((a,r)=>a+r[j],0));return[...s,...c].every(x=>x===s[0])}
function grid(g,rtl){return `<table class="nq" dir="${rtl?'rtl':'ltr'}">`+g.map(r=>'<tr>'+r.map(x=>`<td>${typeof x==='number'?ur(x):esc(x)}</td>`).join('')+'</tr>').join('')+'</table>'}
const elemOf=N=>['earth','fire','wind','water'][N%4];
/* ---------- وقت (ساعات ایپ کا ہی حساب) ---------- */
function loc(){try{const g=JSON.parse(localStorage.getItem('saat_gps')||'null');if(g&&g[0])return{la:g[0],lo:g[1],n:'آپ کا مقام'};const c=localStorage.getItem('saat_city');if(c&&XC[c])return{la:XC[c][0],lo:XC[c][1],n:c}}catch(e){}return{la:28.0477,lo:69.689,n:'ڈہرکی'}}
const RD=Math.PI/180;
function sunUTC(y,m,d,lat,lon){const n=Math.round((Date.UTC(y,m,d)-Date.UTC(y,0,0))/864e5),g=2*Math.PI/365*(n-1);
 const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
 const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
 const c=Math.cos(90.833*RD)/(Math.cos(lat*RD)*Math.cos(dec))-Math.tan(lat*RD)*Math.tan(dec);if(c>1||c<-1)return null;
 const ha=Math.acos(c)/RD,b=Date.UTC(y,m,d);return{rise:b+(720-4*(lon+ha)-eq)*6e4,set:b+(720-4*(lon-ha)-eq)*6e4}}
/* اگلے 45 دن کی ساعتیں جو شرط پوری کریں */
function slots(o){const P=loc(),out=[],now=Date.now();
 for(let i=0;i<46&&out.length<(o.max||3);i++){const d=new Date(now+i*864e5),t=sunUTC(d.getFullYear(),d.getMonth(),d.getDate(),P.la,P.lo);if(!t)continue;
  const d2=new Date(now+(i+1)*864e5),t2=sunUTC(d2.getFullYear(),d2.getMonth(),d2.getDate(),P.la,P.lo);
  const wd=new Date(t.rise).getDay(),dl=(t.set-t.rise)/12,nl=(t2.rise-t.set)/12;
  if(o.days&&!o.days.includes(wd))continue;
  let ld=null;try{if(window.PKL){const q=PKL.lunar(new Date(t.rise+6*36e5));ld=q?q.day:null}}catch(e){}
  if(o.wax&&ld&&!(ld>=1&&ld<=14))continue;
  if(o.nauchandi&&ld&&ld>7)continue;
  for(let k=0;k<24;k++){if(o.dayOnly&&k>=12)break;if(o.nightOnly&&k<12)continue;if(o.first&&k>0)break;
   const a=k<12?t.rise+k*dl:t.set+(k-12)*nl,b=a+(k<12?dl:nl);if(b<now)continue;
   const p=PLN[(DR[wd]+k)%7];if(o.pl&&!o.pl.includes(p))continue;
   out.push({a,b,p,wd,ld,k});if(out.length>=(o.max||3))break}}
 return{P,out}}
const fT=ms=>new Date(ms).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Karachi'});
const fD=ms=>new Date(ms).toLocaleDateString('ur-PK',{day:'numeric',month:'long',timeZone:'Asia/Karachi'});
function when(o,rule){const r=slots(o);let h=`<div class="wq"><b>⏰ کب کریں:</b> ${esc(rule)}<br>`;
 if(!r.out.length)h+='اگلے ڈیڑھ مہینے میں یہ شرط پوری کرنے والی ساعت نہیں ملی۔';
 else h+='<b>اگلے موزوں وقت</b> ('+esc(r.P.n)+'):<ul>'+r.out.map(s=>`<li>${DN[s.wd]} ${fD(s.a)}${s.ld?' (چاند کی '+ur(s.ld)+' تاریخ)':''}: <b>${fT(s.a)} تا ${fT(s.b)}</b> ساعتِ ${s.p}</li>`).join('')+'</ul>';
 return h+'</div>'}
/* ---------- امتزاج ---------- */
/* صفحہ 29: اسم اور نام باری باری، نام ختم ہونے پر اسم کا جاری دور پورا (کتاب کی مثال رزاق + احمد حسن = 787 سے ملایا) */
function imtA(asm,nm){const o=[];let i=0;for(const c of nm){o.push(asm[i%asm.length]);o.push(c);i++}while(i%asm.length){o.push(asm[i%asm.length]);i++}return o}
/* صفحہ 107: پہلا حرف آیت کا، دوسرا نام کی سطر کا؛ نام کی سطر ختم ہو تو آیت کے باقی حروف ویسے ہی */
function imtB(ayat,nm){const o=[];const n=Math.max(ayat.length,nm.length);for(let i=0;i<n;i++){if(i<ayat.length)o.push(ayat[i]);if(i<nm.length)o.push(nm[i])}return o}
const kalim=(a)=>{const k=a.length%2?5:4,o=[];for(let i=0;i<a.length;i+=k)o.push(a.slice(i,i+k).join(''));return o};
/* ---------- صفحہ 29 کے دس اسماء ---------- */
const H10=[['کافی','کفالتِ مہماتِ دنیوی اور تحفظ',3],['غنی','دولت',4],['فتاح','فتوحات',6],['رزاق','رزق و ملازمت',5],['لطیف','افسر یا امراء کی مہربانی',4],['واسع','ترقیِ مرتبہ و ترقیِ رزق',3],['شہید','ہیبت اور وقار',2],['شافی','شفائے امراض',3],['نعم المولی ونعم النصیر','حاجات میں مدد اور رہنمائی',0]];
/* صفحہ 20: پینتالیس اسمائے جمالی (سرِ حرف سے اسم چننے کے لیے) */
const JAM='رحمن رزاق لطیف حکیم معطی ماجد نور احد رحیم فتاح غفور حلیم نافع صمد هادی نعیم سلام باری شکور ودود رشید بر باقی مهیمن باسط کریم ولی حق عفو واحد وهاب معز واسع غنی قیوم رؤف وکیل مومن غفار حفیظ کفیل محی تواب صبور'.split(' ');
/* ---------- مقصد پہچاننا ---------- */
const K=[
 ['debt',/قرض|افلاس|مفلس|غربت|تنگدست|ادھار/],
 ['job',/روزگار|ملازمت|نوکری|بحالی|جاب|کام چاہ/],
 ['shifa',/شفا|صحت|بیمار|مرض|درد|بخار|علاج|تندرست/],
 ['habit',/عادت|نشہ|سگریٹ|نسوار|جوا/],
 ['tarakki',/ترقی|مرتبہ|عہدہ|عزت|وقار/],
 ['afsar',/افسر|حاکم|باس|مالک کی مہربانی/],
 ['asbab',/رکا|رکاوٹ|اسباب|کام نہیں بن|مشکل|کامیابی|فتح|مقدمہ/],
 ['rizq',/رزق|روزی|دولت|مال|پیسہ|پیسے|روپی|روپے|آمدن|آمدنی|کاروبار|تجارت|نفع|فراخی|کشائش|ڈالر|ٹریڈ|برکت|منافع/],
 ['ilm',/تعلیم|پڑھائی|امتحان|علم|ذہن|حافظہ|بچہ|سبق|مقابلہ|تقریر|تحریر/],
 ['quwwat',/کمزوری|طاقت|خون|نقاہت|قوت|جسم/],
 ['hifazat',/حفاظت|نظر بد|آسیب|بلا|خوف|ڈر|سفر|امان/],
 ['khwab',/مرحوم|وفات|فوت ہو|خواب میں ملاقات|خواب میں دیدار/],
 ['faal',/فال|استخارہ|پوشیدہ بات|رہنمائی|خواب میں حال/],
 ['bad',/حب|محبت|عشق|دشمن|عداوت|جدائی|ہلاک|بیمار کر|بغض|نکاح|زبان بند|قابو|حاضر/]
];
function classify(q){const n=norm(q||'');const hit=[];for(const [k,re] of K){if(re.test(q)||re.test(n))hit.push(k)}return hit}
/* ---------- اعمال ---------- */
function A10(nm,m,cls,q){
 const pick={debt:0,rizq:3,job:3,tarakki:5,afsar:4,asbab:2,shifa:7,habit:8};
 let ix=pick[cls];if(ix==null)ix=8;if(cls==='rizq'&&/دولت|ڈالر|مال/.test(q))ix=1;const sel=X('xasm')?X('xasm').value:'';if(sel!=='')ix=+sel;
 const [asm,haj,day]=H10[ix];window.RJ_LASTASM=asm;const aL=L(asm),nL=L(nm),mx=imtA(aL,nL),N=sum(mx),s=sq4(N,C4.kitab),e=elemOf(N);
 return card(10,'اسمائے حسنیٰ سے طلبِ حاجات (جفری طریقہ)',[28,29],
 `<p>مقصد کے مطابق اسم: <b>یا ${esc(asm)}</b> (${esc(haj)}) — عدد ${ur(sum(aL))}، دن ${DN[day]}۔ <small>(دوسرا اسم چاہیں تو اوپر “اسم” والے خانے سے چنیں)</small></p>
 <p>نام: ${sp(nL)} = ${ur(sum(nL))}</p>
 <p><b>امتزاج:</b> <span class="lt">${sp(mx)}</span><br>امتزاج کا عدد: <span class="big">${ur(N)}</span></p>
 <p><b>نقشِ مربع:</b> ${ur(N)} − ۳۰ = ${ur(N-30)}، ÷ ۴ = ${ur(s.b)} (خانہ اول)، کسر ${ur(s.k)}${s.k?' (خانہ '+ur([0,13,9,5][s.k])+' سے ایک بڑھایا)':''}۔ طبع: ${ur(N%4||4)} باقی → <b>${ELN[e]}</b></p>
 ${grid(s.g)}<p class="lt">نقش کے گرد امتزاج کے حروف لکھیں: ${sp(mx)}</p>
 <p><b>ورد:</b> روزانہ ${ur(N)} مرتبہ یا ${esc(asm)}۔ دو نقش لکھیں: ایک خود باندھیں، ایک گھر میں کسی بھاری چیز کے نیچے رکھیں۔ زعفران سے، خوشبو کا بخور۔</p>`+
 when({days:day?[day]:[5],wax:1,first:1},'عروجِ ماہ (چاند کی 1 تا 14)، اسم کے دن ('+DN[day]+') طلوعِ آفتاب پر ساعتِ اول (کتاب کی مثال: رزاق، جمعہ)')+
 `<div class="note">چال: کتاب کے صفحہ 29 اور 109 کے بھرے ہوئے نقش سے لی گئی (دونوں سے ملائی)۔ نقش جانچ: ${chk(s.g)?'✅ ہر سطر اور ہر قطار برابر':'⚠️'}۔ اگر 7 دن میں اثر نہ ہو تو کتاب کا اگلا طریقہ (ملفوظی حروف) صفحہ 29 پر ہے۔</div>`)}
function A58(nm,q){const mt=/ترقی|درج/.test(q)?'ترقی':'رزق',nL=L(nm),mL=L(mt),ay='وللاهیرزقمنیشاابغیرحساب',aL=L(ay),N=sum(nL)+sum(mL)+sum(aL),s=sq4(N,C4.kitab),e=elemOf(N),mx=imtB(aL,[...nL,...mL]);
 return card(58,'کشائشِ رزق و علوئے مرتبت',[106,107,108],
 `<p>اسمِ طالب ${sp(nL)} = ${ur(sum(nL))} &nbsp; مطلوب “${mt}” = ${ur(sum(mL))} &nbsp; آیت وَاللّٰهُ یَرْزُقُ مَنْ یَشَاءُ بِغَیْرِ حِسَابٍ = ${ur(sum(aL))} <small>(کتاب ۲۰۷۴؛ ہمزہ کو الف گنا، جیسا کتاب کی حرفی سطر میں)</small></p>
 <p>میزان: <span class="big">${ur(N)}</span> → خانہ اول ${ur(s.b)}، کسر ${ur(s.k)}؛ ${ur(N)} ÷ ۴ باقی ${ur(N%4)} → <b>${ELN[e]}</b> نقش</p>${grid(s.g)}
 <p><b>امتزاج</b> (پہلا حرف آیت کا، دوسرا نام کی سطر کا): <span class="lt">${sp(mx)}</span></p>
 <p><b>کلمات</b> (${mx.length%2?'طاق حروف، پانچ پانچ':'جفت حروف، چار چار'}): ${mx.length?kalim(mx).map(esc).join(' ۔ '):''}</p>
 <p>کلمات نقش کے گرد لکھیں۔ نقش کے اوپر “یا کنیمول[؟]” اور نیچے “یا علیقول” (کتاب میں یہ دو نام دھندلے ہیں)۔ تعویذ بنا کر پاس رکھیں۔</p>`+
 when({days:[0],pl:['شمس'],dayOnly:1,nauchandi:1},'نوچندی اتوار، علی الصبح ساعتِ شمس میں، باوضو، پاک لباس، خوشبو، بخورِ شمس')+
 `<div class="note">کتاب کی مثال (غلام محمد + رزق + آیت = ۳۵۴۴، خانہ اول ۸۷۸، کسر ۲، خاکی) اس حساب سے بالکل ملتی ہے۔ نام کی سطر ختم ہونے کے بعد آیت کے باقی حروف ویسے ہی لکھے ہیں، کیونکہ کتاب کی مثال کا امتزاج تصویر میں صاف نہیں۔</div>`)}
function A64(nm,m,q){const line=L(nm+' '+(m||'')+' ملازمت');const G={fire:[],wind:[],water:[],earth:[]};line.forEach(c=>G[emap[c]].push(c));
 const ord=Object.keys(G).filter(k=>G[k].length).sort((a,b)=>sum(G[b])-sum(G[a]));const ln=ord.flatMap(k=>G[k]),N=sum(ln),dom=ord[0],s=sq4(N,C4.kitab);
 const MK={fire:['عزرائیل','مشرق'],wind:['اسرافیل','مغرب'],water:['میکائیل','جنوب'],earth:['جبرائیل','شمال']}[dom];
 const f=ln[0],cand=JAM.filter(x=>norm(x)[0]===f),asm=cand[0]||'—';
 return card(64,'حصولِ ملازمت',[118],
 `<p>سطر (نام، والدہ اور لفظ “ملازمت”): ${sp(line)}</p><table><tr><th>عنصر</th><th>حروف</th><th>عدد</th></tr>${ord.map(k=>`<tr class="${k}"><td>${ELN[k]}</td><td>${sp(G[k])}</td><td>${ur(sum(G[k]))}</td></tr>`).join('')}</table>
 <p><b>نئی سطر</b> (زیادہ عدد والا عنصر پہلے): <span class="lt">${sp(ln)}</span> = <span class="big">${ur(N)}</span></p>
 <p>غالب عنصر <b>${ELN[dom]}</b> → ${ELN[dom]} نقش، رُخ ${MK[1]}، مؤکل <b>${MK[0]}</b>۔ پہلا حرف “${sp([f])}” → اسم <b>یا ${esc(asm)}</b>${cand.length>1?' (اسی حرف کے اور اسماء: '+cand.slice(1).map(esc).join('، ')+')':''}</p>
 ${grid(s.g)}<p>نقش کے چاروں طرف یہ سطر لکھیں: ${sp(ln)}</p>
 <p><b>عزیمت (نیچے لکھیں):</b><br><span class="az">اَقْسَمْتُ عَلَیْكُمْ یَا مَلَائِكَةَ هٰذِهِ الْحُرُوفِ ${sp(ln)} یَا ${MK[0]} بِحَقِّ یَا ${esc(asm)} میری ملازمت کا جلد انتظام ہو۔</span></p>
 <p>زعفران سے لکھیں، حسبِ استطاعت ختم اور صدقہ دے کر چاندی کے ورق میں لپیٹ کر بازو پر باندھیں۔</p>`+
 when({days:[3,4,5],pl:['عطارد','مشتری'],dayOnly:1,wax:1},'کتاب: قرانِ عطارد و مشتری یا تثلیثِ قمر و مشتری میں۔ نیچے عطارد/مشتری کی دن کی ساعتیں (بدھ، جمعرات، جمعہ، عروجِ ماہ) دی ہیں؛ قران/تثلیث “آسمان” صفحے پر دیکھ لیں')+
 `<div class="note">کتاب کی مثال (احمد بن بالو) میں اسم باسط آیا کیونکہ سطر “ب” سے شروع ہوئی۔ اسم یہاں صفحہ 20 کے جمالی اسماء میں سے اسی حرف والا پہلا لیا ہے۔ مثال کے بعض حروف کتاب میں دھندلے ہیں۔ نقش کی چال صفحہ 29/109 والی۔</div>`)}
function A65(nm,m,q){const N=604,s=sq4(N,C4.baais),who=(nm+(m?' بن '+m:'')).trim(),aim=q||'کام';
 return card(65,'اسبابِ کار (اسم الباعث)',[119],
 `<p>اسم الباعث = ${ur(N)} (کتاب: ورد ${ur(604)} دفعہ)۔ نقش کتاب کی رفتار سے:</p>${grid(s.g)}
 <p>نقش کے اوپر مؤکل <b>جسائیل</b> لکھیں، نیچے:</p><p class="az">یَا اِلٰهِی یَا مُسَبِّبَ الْاَسْبَابِ ${esc(who)} کی ${esc(aim)} کے اسباب پیدا کر کے ${esc(aim)} دے۔ اَلْبَاعِثُ</p>
 <p>چاندی کی تختی (یا کاغذ) پر، بخور مصطکی۔ لوح کے بعد وہیں بیٹھ کر ${ur(604)} بار یا باعث، پھر دعا، پھر سکون مگر پُر زور الفاظ میں: “اے جسائیل، میں حکمِ خدا سے تم کو کہتا ہوں کہ میرا ${esc(aim)} کا کام فوراً سرانجام دو۔” پھر لپیٹ کر پاس رکھیں، خیرات کریں۔</p>`+
 when({wax:1,dayOnly:1,first:1},'کتاب نے دن مقرر نہیں کیا (“وقتِ مقررہ”)؛ عام قاعدہ کے مطابق عروجِ ماہ میں دن کی پہلی ساعت دی ہے')+
 `<div class="note">کتاب کا چھپا ہوا بھرا نقش جمع میں نہیں ملتا (ذوالکتابت، کچھ ہندسے دھندلے)، اس لیے کتاب کی رفتار (صف میزان ۳۴) سے ۶۰۴ کا نقش خود بھرا: ${chk(s.g)?'✅ ہر طرف ۶۰۴':'⚠️'}۔</div>`)}
function A66(nm,m,amt){const g=[['نَافِعُ','جَبَّارُ[؟]','مُعْطِفُ[؟]'],['مُنْعِمُ','یَا بُ[؟]','مُقَدِّسُ'],['یَا هُو[؟]','اِلٰهُ الْعَالَمِیْنَ[؟]','دَائِمُ اللُّطْفِ']];const d=amt||'(جتنی رقم یا جو مطلب ہو)';
 return card(66,'ادائیگیِ قرض اور معقول آمدنی',[120,121],
 `<p>اوپر لکھیں: یَا رَحْمٰنُ یَا رَزَّاقُ — مثلثِ حرفی (جیسا چھپا):</p>${grid(g)}<p>لکھنے کی رفتار (۱ سے ۹): </p>${grid([[4,9,2],[3,5,7],[8,1,6]])}
 <p><b>نیچے لکھیں:</b></p><p class="az">اُجِبْ یَا هَشَائِیلُ[؟] اُطْلُبُكُمْ ${esc(d)} بِحَقِّ یَا رَحْمٰنُ یَا رَزَّاقُ الْعَجَلَ السَّاعَةَ الْوَحَا</p>
 <p>جو صحیح مطلب کی سطر نہ لکھ سکے وہ بیچ کے خانے میں صرف رقم لکھ دے۔ چاندی کی تختی یا کاغذ پر زعفران سے، بخور عود؛ یا رحمن یا رزاق کچھ سو بار پڑھ کر دم کر کے سیدھے بازو پر باندھیں۔ ورد: روزانہ ${ur(600)} بار، یا چلتے پھرتے بلا تعداد۔</p>`+
 when({pl:['مشتری'],dayOnly:1,max:3},'ساعتِ مشتری')+`<div class="note">مثلث کے بعض الفاظ اور مؤکل کا نام کتاب میں دھندلے ہیں ([؟])؛ صفحہ کھول کر ملا لیں۔</div>`)}
function A59(){const S='ک ه ی ع ص ح م ع س ق'.split(' ');
 return card(59,'رفعِ افلاس',[108,109],
 `<p>دس پرزے، ہر پرزے پر ایک حرف۔ ہر پرزے پر: تین بار درود، پھر حرف کے عدد جتنی بار آیت، پھر تین بار درود:</p><p class="az">وَظَلَّلْنَا عَلَیْكُمُ الْغَمَامَ وَاَنْزَلْنَا عَلَیْكُمُ الْمَنَّ وَالسَّلْوٰی كُلُوْا مِنْ طَیِّبَاتِ مَا رَزَقْنَاكُمْ</p>
 <table><tr><th>پرزہ</th>${S.map((c,i)=>`<th>${ur(i+1)}</th>`).join('')}<th>کل</th></tr><tr><td>حرف</td>${S.map(c=>`<td>${sp([c])}</td>`).join('')}<td></td></tr><tr><td>آیت کتنی بار</td>${S.map(c=>`<td>${ur(V[c])}</td>`).join('')}<td><b>${ur(sum(S))}</b></td></tr></table>
 <p>آخر میں سجدے میں سو بار یا غنی یا مغنی[؟]، پھر رزقِ حلال کی دعا۔ کل مدت ۴۰ دن؛ پہلے دن پورا عمل، پھر ہر دسویں دن۔ پہلے دو رکعت نفل قضائے حاجت۔ غسل، خوشبو، چادر احرام کی طرح، لوبان و صندل کا بخور۔</p>`+
 when({days:[4],nauchandi:1,nightOnly:1,max:1},'نوچندی جمعرات، بعد نمازِ عشاء (یا قبل فجر)')+`<div class="note">“ک” کا عدد ۲۰ (کتاب میں بھی ۲۰ بار لکھا ہے) — باقی پرزوں کی تعداد اسی قاعدے سے۔</div>`)}
function A56(nm){const nL=L(nm),pr=nL.reduce((a,c)=>a*V[c],1),mk=tlLet(pr).join('')+'ایل';
 return card(56,'حصولِ رزق',[106,107],
 `<p>نقش (کتاب میں جیسا چھپا، ہر طرف ۷۵۶):</p>${grid([[251,256,249],[250,252,254],[255,248,253]])}
 <p>بائیں طرف ی ا ح ب ی ب[؟] اور ۷۸۶، نیچے مؤکل کا نام، پھر آیت: <span class="az">وَاللّٰهُ یَرْزُقُ مَنْ یَشَاءُ بِغَیْرِ حِسَابٍ</span></p>
 <p><b>مؤکل:</b> کتاب: “اپنے نام (بلا والدہ) کے اعداد نکال کر ان کو آپس میں ضرب دو، حاصلِ ضرب کے حروف بنا کر آگے ایل لگا دو۔” نام کے حروف کے اعداد آپس میں ضرب: ${nL.map(c=>ur(V[c])).join(' × ')} = ${ur(pr)} → <b>${esc(mk)}</b></p>
 <p>دودھیا سفید کاغذ، زعفران، بالکل نیا قلم۔ ایک نقش چاندی کی تختی پر لگا کر گھر/دفتر میں اونچی جگہ لٹکائیں کہ ہوا سے ہلتا رہے، دوسرا خوشبو لگا کر موم جامہ کر کے بازو پر۔ پھر روزانہ یہ نقش لکھ کر آٹے کی گولیوں میں مچھلیوں والے پانی میں ڈالیں (بیس دن)۔</p>`+
 when({pl:['مشتری','عطارد'],wax:1,dayOnly:1},'ساعتِ مشتری یا عطارد، زائد النور قمر میں')+`<div class="note">⚠️ “آپس میں ضرب” کس کو کس سے، کتاب میں مثال نہیں؛ یہاں حروف کے اعداد آپس میں ضرب دیے ہیں — یہ میری سمجھ ہے، کسی استاد سے پکا کر لیں۔ بڑی ضرب کے حروف بہت لمبے بنتے ہیں۔</div>`)}
function A57(){const ay='لقدجاءکمرسولمنانفسکمعزیزعلیهماعنتمحریصعلیکمبالمؤمنینرءوفرحیم',l=L(ay),Ls=tlLines(l);
 return card(57,'روزگار و ملازمت حاصل کرنا',[106,107],
 `<p>آیت لَقَدْ جَاءَكُمْ رَسُولٌ … رَءُوفٌ رَحِیْمٌ کے ${ur(l.length)} حروف کی تکسیرِ جعفری (صدر و عجز): <b>${ur(Ls.length)} سطریں</b> → ${ur(Ls.length)} بتیاں۔</p>
 <details><summary>تکسیر کی سطریں دیکھیں</summary><div class="lt" style="font-size:14px">${Ls.map((x,i)=>ur(i+1)+'. '+sp(x)).join('<br>')}</div></details>
 <p>ہر سطر کی ایک بتی، روئی لپیٹ کر تلوں کا تیل؛ پاس بیٹھ کر ستر (۷۰) بار یہی آیت؛ ہر بار “مَا عَنِتُّمْ” پر کہیں: یا الٰہی غیب سے روزگار عطا فرما۔</p>`+
 when({days:[4],pl:['مشتری','عطارد'],wax:1},'عروجِ ماہ، جمعرات (دن یا رات) ساعتِ مشتری یا عطارد؛ پہلی رات جو ساعت ملے روزانہ اسی پر')+`<div class="note">تکسیر “صدر و عجز” (آخری، پہلا، آخری سے پہلا…) اسی صفحے کے حروفِ طلسم والے حصے کی جانچی ہوئی تکسیر ہے؛ ہمزہ (ء) گنتی سے باہر۔</div>`)}
function A123(){return card(123,'دم سے امراض کا خاتمہ (طب الجفر)',[184,185],
 `<p class="az">وَنُنَزِّلُ مِنَ الْقُرْاٰنِ مَا هُوَ شِفَآءٌ وَّرَحْمَةٌ لِّلْمُؤْمِنِیْنَ</p><p><b>زکوٰۃ:</b> چاند کی پہلی تاریخ سے، رات کو، روزانہ ۳۱۲۵ بار (سوا لاکھ ÷ ۴۰ دن)، اول آخر سات سات بار درود۔ <b>دم:</b> ایک بار درود، بسم اللہ، سات بار آیت، ایک بار درود = ایک مرتبہ؛ تین مرتبہ پڑھ کر مریض پر پھونکیں؛ اندرونی مرض میں پانی پر دم کر کے پلائیں؛ لمبی بیماری میں ۴۰ دن۔</p>`+
 when({nightOnly:1,max:1},'چاند کی پہلی تاریخ سے رات کو، روز ایک ہی وقت اور جگہ')+`<div class="note">روزانہ کی گنتی کے الفاظ کتاب میں دھندلے ہیں؛ ۳۱۲۵ سوا لاکھ ÷ ۴۰ سے ملا کر پڑھا گیا۔ دوا اور ڈاکٹر کا علاج ساتھ جاری رکھیں۔</div>`)}
function A125(nm,m,q){const a=L('اهدناالصراطالمستقیم'),h=L('هادی'),n=L(nm+(m||'')),N=sum(a)+sum(h)+sum(n),s=sq4(N,C4.adat),bi=(sum(n)%12)||12;
 const B=['حمل','ثور','جوزا','سرطان','اسد','سنبلہ','میزان','عقرب','قوس','جدی','دلو','حوت'][bi-1],LORD={'حمل':'مریخ','ثور':'زہرہ','جوزا':'عطارد','سرطان':'قمر','اسد':'شمس','سنبلہ':'عطارد','میزان':'زہرہ','عقرب':'مریخ','قوس':'مشتری','جدی':'زحل','دلو':'زحل','حوت':'مشتری'}[B];
 const hb=(q.match(/(\S+\s*)?(عادت|نشہ|سگریٹ|نسوار|جوا)(\s*\S+)?/)||[q])[0];
 return card(125,'ترکِ عادتِ بد (طب الجفر)',[186,187],
 `<p>اِھْدِنَا الصِّرَاطَ الْمُسْتَقِیْمَ = ${ur(sum(a))} + هادی = ${ur(sum(h))} + نام معہ والدہ = ${ur(sum(n))} → <span class="big">${ur(N)}</span></p>
 <p>${ur(N)} − ۳۰ = ${ur(N-30)} ÷ ۴ = ${ur(s.b)}، باقی ${ur(s.k)} (کتاب: باقی ۱ تو خانہ ۱۳، ۲ تو خانہ ۹، ۳ تو خانہ ۵ سے ایک زیادہ)</p>${grid(s.g,1)}
 <p class="az">اِھْدِنَا الصِّرَاطَ الْمُسْتَقِیْمَ یا ھادی ${esc(nm)}${m?' بن '+esc(m):''} کی ${esc(hb)} ختم ہو جائے۔</p>
 <p>نام معہ والدہ ÷ ۱۲ → برج <b>${B}</b> → ستارہ <b>${LORD}</b>۔ جب قمر کی ${LORD} سے تثلیث ہو، ${LORD} کی ساعت میں لکھ کر پانی/شربت میں گھول کر روزانہ پلائیں، یا تعویذ گلے میں۔</p>`+
 when({pl:[LORD],max:3},'ساعتِ '+LORD+' (قمر کی تثلیث “آسمان” صفحے پر دیکھیں)')+`<div class="note">یہاں “یا ہادی” میں سے صرف “ہادی” (۲۰) لیا، جیسا صفحہ 20 کی جدول میں ہے۔ چال کتاب کی (دائیں سے بائیں چھپی)۔ نقش جانچ: ${chk(s.g)?'✅':'⚠️'}</div>`)}
function card(no,t,pp,body){return `<div class="acard"><div class="ah">#${ur(no)} ${esc(t)} ${pp.map(pg).join(' ')}</div>${body}</div>`}
function pending(no,t,pp,why){return `<div class="acard pend"><div class="ah">#${ur(no)} ${esc(t)} ${pp.map(pg).join(' ')}</div><p>⏳ ${esc(why)}</p></div>`}
/* ---------- چلانا ---------- */
function go(){const nm=X('xa').value.trim(),m=X('xm').value.trim(),q=X('xq').value.trim(),amt=X('xamt').value.trim(),o=X('xout');
 const tp=window.RJC&&(/قواعد/.test(q)?()=>RJC.qawaid(nm,m):/سیار|ہبوط|هبوط|نظرات/.test(q)?()=>RJC.planets():null);
 if(tp){try{o.innerHTML=tp()}catch(e){o.innerHTML='<p class="bad">خرابی: '+esc(e.message)+'</p>'}try{localStorage.setItem('rj_auto',JSON.stringify([nm,m,q,amt]))}catch(e){}o.scrollIntoView({behavior:'smooth'});return}
 if(window.RJC&&RJC.asma99&&/اسما|ننانوے|۹۹|99/.test(q)){o.innerHTML=RJC.asma99(nm,m);try{localStorage.setItem('rj_auto',JSON.stringify([nm,m,q,amt]))}catch(e){}o.scrollIntoView({behavior:'smooth'});return}
 if(!nm){o.innerHTML='<p class="bad">پہلے اپنا نام لکھیں۔</p>';return}
 const cls=classify(q);let h='';
 if(cls.includes('bad')){h+=`<div class="note bad">یہ مقصد کسی دوسرے شخص کو قابو کرنے، محبت میں باندھنے یا نقصان پہنچانے سے متعلق لگتا ہے۔ ایسے اعمال (باب سوم، باب چہارم، باب ہفتم کے عقود) میں نے جان بوجھ کر اس خودکار حصے میں نہیں ڈالے۔ کتاب کا متن “📖” سے پڑھا جا سکتا ہے۔</div>`}
 const c=cls.filter(x=>x!=='bad');if(cls.includes('bad')&&!c.length){o.innerHTML=h;return}const main=c[0]||'general';
 h+=`<p class="note">مقصد پہچانا: <b>${{rizq:'رزق و دولت',job:'روزگار / ملازمت',debt:'قرض / تنگدستی',tarakki:'ترقی / مرتبہ',afsar:'افسر کی مہربانی',asbab:'رکا ہوا کام / اسباب',shifa:'شفا / صحت',habit:'بری عادت چھڑانا',ilm:'علم / پڑھائی / مقابلہ',quwwat:'جسمانی کمزوری / طاقت',hifazat:'حفاظت / خوف سے امن',khwab:'مرحوم سے خواب میں ملاقات',faal:'فال / خواب میں رہنمائی',general:'عام حاجت'}[main]}</b>۔ نیچے کتاب کے متعلقہ اعمال، ہر ایک کا حساب، نقش، عزیمت اور اگلا موزوں وقت۔</p>`;
 const A=[];const add=f=>{try{A.push(f())}catch(e){A.push('<div class="acard pend">خرابی: '+esc(e.message)+'</div>')}};
 add(()=>A10(nm,m,main,q));
 if(main==='rizq'||main==='tarakki'){add(()=>A58(nm,q));add(()=>A56(nm));add(()=>A65(nm,m,q));A.push(pending(63,'فراخیِ رزق و زیادتیِ آمدن',[116,117],'اس عمل کی “ابجدِ قطب” جدول کے کئی حروف کتاب میں دھندلے ہیں؛ صفحہ 117 کی صاف تصویر ملے تو جوڑ دوں گا۔'));A.push(`<div class="acard"><div class="ah">#۲۴ امہاتِ ابجدی اور #۱۶ حروفِ طلسم</div><p>یہ دونوں اسی صفحے پر نیچے پہلے سے بنے ہیں: <a href="#tk">امہات/تکسیر بطنی ↓</a> &nbsp; <a href="#tl">حروفِ طلسم (اپنے رزق کے لیے) ↓</a> (کتاب کی مثال: رزق کے لیے مرتبہ ہنث، مشتری، جمعرات)</p></div>`)}
 if(main==='job'){add(()=>A64(nm,m,q));add(()=>A57());add(()=>A65(nm,m,q));A.push(pending(61,'بحالیِ ملازمت یا مخصوص ملازمت',[113,114],'اس میں افسر کا نام معہ عہدہ اور نقشِ مسدس (۶×۶) چاہیے؛ مسدس کی چال کتاب میں نہیں دی۔ افسر کا نام دیں تو تکسیر بنا دوں گا۔'))}
 if(main==='debt'){add(()=>A66(nm,m,amt));add(()=>A59());add(()=>A65(nm,m,q))}
 if(main==='asbab'||main==='afsar'||main==='general')add(()=>A65(nm,m,q));
 if(main==='shifa'){add(()=>A123());A.push(pending(124,'پیامِ شفا و امید',[185,186],'اس کا “قانون کا عدد” اور ابجدِ شمسی کی مثال کتاب میں دھندلی ہے ([؟])؛ اندازے سے نقش نہیں بنایا۔ صفحہ 185-186 کی صاف تصویر چاہیے۔'));A.push(pending(126,'ضعفِ دماغ',[187],'اس کے حروف کتاب میں ہاتھ کی باریک لکھائی میں ہیں، پڑھے نہیں جا سکے؛ صفحہ 187 کی صاف تصویر چاہیے۔'))}
 if(main==='habit')add(()=>A125(nm,m,q));
 try{if(window.RJB)RJB.more({nm,m,q,amt,main,cls,A,add})}catch(e){A.push('<div class="acard pend">خرابی: '+esc(e.message)+'</div>')}
 h+=A.join('');
 h+=`<div class="note">یہ کتاب کے قاعدوں کا حساب ہے؛ ان اعمال کا اثر کسی تجربے سے ثابت نہیں، اور صحت یا قرض کے معاملے میں ڈاکٹر/عملی تدبیر ساتھ رکھیں۔ وقت ساعات ایپ کے حساب سے آپ کے محفوظ شہر/مقام کے مطابق ہیں۔</div>`;
 o.innerHTML=h;
 try{if(X('n1')&&!X('n1').value){X('n1').value=nm;X('n2').value=m}}catch(e){}
 try{localStorage.setItem('rj_auto',JSON.stringify([nm,m,q,amt]))}catch(e){}
 o.scrollIntoView({behavior:'smooth'})}
window.RJA={go,sq4,imtA,imtB,L,sum,C4,chk,classify,grid,card,pending,loc,sunUTC,fT,fD,ur,esc,PLN,DR,DN,slots,when,kalim,X};
document.addEventListener('DOMContentLoaded',init);if(document.readyState!=='loading')init();
let did=0;function init(){if(did||!X('xgo'))return;did=1;X('xasm').innerHTML='<option value="">خودکار (مقصد سے)</option>'+H10.map((h,i)=>`<option value="${i}">یا ${h[0]} — ${h[1]}</option>`).join('');X('xgo').onclick=go;
 document.querySelectorAll('#auto .chip').forEach(b=>b.onclick=()=>{X('xq').value=b.textContent.trim();go()});
 try{const s=JSON.parse(localStorage.getItem('rj_auto')||'null');if(s){X('xa').value=s[0];X('xm').value=s[1];X('xq').value=s[2];X('xamt').value=s[3]||''}}catch(e){}}
})();
