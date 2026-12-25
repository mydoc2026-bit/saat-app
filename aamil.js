/* عاملِ کامل (کاش البرنی) حصہ اول و دوم کے حسابی قاعدے
   ہر قاعدے کے ساتھ کتاب کا صفحہ لکھا ہے۔ "ح۱" = حصہ اول، "ح۲" = حصہ دوم۔
   ⚠ والے اعمال (جدائی، زبردستی، دشمن کو نقصان) اس صفحے میں شامل نہیں۔ */
(function(){
'use strict';
const $=id=>document.getElementById(id);

/* ---------- ابجد ---------- */
const V={'ا':1,'ب':2,'ج':3,'د':4,'ه':5,'و':6,'ز':7,'ح':8,'ط':9,'ی':10,'ک':20,'ل':30,'م':40,'ن':50,'س':60,'ع':70,'ف':80,'ص':90,'ق':100,'ر':200,'ش':300,'ت':400,'ث':500,'خ':600,'ذ':700,'ض':800,'ظ':900,'غ':1000};
/* ابجدِ شمسی، ح۱ ص 39 */
const VS={'ا':1,'ب':2,'ت':3,'ث':4,'ج':5,'ح':6,'خ':7,'د':8,'ذ':9,'ر':10,'ز':20,'س':30,'ش':40,'ص':50,'ض':60,'ط':70,'ظ':80,'ع':90,'غ':100,'ف':200,'ق':300,'ک':400,'ل':500,'م':600,'ن':700,'و':800,'ه':900,'ی':1000};
const ORDER='ابجدهوزحطیکلمنسعفصقرشتثخذضظغ'.split('');
function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[يىےۓ]/g,'ی').replace(/ك/g,'ک').replace(/[ہھۃةەۂ]/g,'ه').replace(/[ؤ]/g,'و').replace(/[ئ]/g,'ی').replace(/ڈ/g,'د').replace(/ٹ/g,'ت').replace(/ڑ/g,'ر').replace(/ں/g,'ن').replace(/پ/g,'ب').replace(/چ/g,'ج').replace(/ژ/g,'ز').replace(/گ/g,'ک')}
function lets(s){return [...norm(s)].filter(c=>V[c])}
function skipped(s){return [...norm(s)].filter(c=>!V[c]&&!/[\sء\u0651،,.\-]/.test(c))}
function ab(s,t){t=t||V;return lets(s).reduce((a,c)=>a+(t[c]||0),0)}
const D=s=>String(s).replace(/ه/g,'ہ');
const MALF={'ا':'الف','ب':'با','ج':'جیم','د':'دال','ه':'ها','و':'واو','ز':'زا','ح':'حا','ط':'طا','ی':'یا','ک':'کاف','ل':'لام','م':'میم','ن':'نون','س':'سین','ع':'عین','ف':'فا','ص':'صاد','ق':'قاف','ر':'را','ش':'شین','ت':'تا','ث':'ثا','خ':'خا','ذ':'ذال','ض':'ضاد','ظ':'ظا','غ':'غین'};
const mv=c=>ab(MALF[c]);
const U=['','ا','ب','ج','د','ه','و','ز','ح','ط'],T=['','ی','ک','ل','م','ن','س','ع','ف','ص'],H=['','ق','ر','ش','ت','ث','خ','ذ','ض','ظ'];
/* عدد سے حروف: بڑے مرتبے پہلے (ح۲ ص 176 کی طرح)، ہر ہزار کے لیے ایک غ (ح۱ ص 11) */
function bigFirst(n){n=Math.floor(n);if(n<=0)return '';const k=Math.floor(n/1000),r=n%1000;return (k>9?bigFirst(k)+'غ':'غ'.repeat(k))+H[Math.floor(r/100)]+T[Math.floor(r/10)%10]+U[r%10]}
/* استنطاق ح۱ ص 11: اکائی پہلے */
function smallFirst(n){n=Math.floor(n);if(n<=0)return '';const k=Math.floor(n/1000),r=n%1000;return U[r%10]+T[Math.floor(r/10)%10]+H[Math.floor(r/100)]+'غ'.repeat(k)}
const sp=s=>[...s].join(' ');
function joinSuf(l,suf){if(suf!=='ائیل')return l+suf;if(l==='ا')return 'آئیل';return l.endsWith('ا')?l+'ئیل':l+suf}
const digSum=n=>String(Math.abs(Math.floor(n))).split('').reduce((a,b)=>a+ +b,0);
function mufrad(n){while(n>9)n=digSum(n);return n}
const fmt=n=>Number(n).toLocaleString('en-US');
const pg=s=>'<span class="pgl">'+s+'</span>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- حرفوں کی نسبتیں ---------- */
const PLANET_LET={'زحل':'ابجد','مشتری':'هوزح','مریخ':'طیکل','شمس':'منسع','زهره':'فصقر','عطارد':'شتثخ','قمر':'ذضظغ'}; /* ح۱ ص 27 و ص 103 */
const PL_INFO={'زحل':['اصغر نحس','سیاہ','عود، اگر','ہفتہ'],'مشتری':['اکبر سعد','زرد ناری','مشک، عود','جمعرات'],'مریخ':['اکبر نحس','سرخ','عود، کبابہ (؟)','منگل'],'شمس':['اکبر سعد','زرد طلائی','عود، دارچینی','اتوار'],'زهره':['سعد (چھپائی میں اکبر سعد)','سفید','عود، صندل','جمعہ'],'عطارد':['ممتزج','فیروزی آسمانی','عود، صندل سرخ','بدھ'],'قمر':['چھپائی میں اصغر نحس','سبز','عود، کافور','پیر']};
const ELEM={'آتشی':'اهطمفشذ','بادی':'بوینصتض','آبی':'جزکسقثظ','خاکی':'دحلعرخغ'}; /* ح۱ ص 102 */
const EL_INFO={'آتشی':['عزرائیل','مشرق','حمل، اسد، قوس'],'بادی':['اسرافیل','مغرب','جوزا، میزان، دلو'],'آبی':['میکائیل','جنوب','سرطان، عقرب، حوت'],'خاکی':['جبرائیل','شمال','ثور، سنبلہ، جدی']};
const planetOf=c=>Object.keys(PLANET_LET).find(p=>PLANET_LET[p].includes(c));
const elemOf=c=>Object.keys(ELEM).find(e=>ELEM[e].includes(c));
const BURJ=['حمل','ثور','جوزا','سرطان','اسد','سنبلہ','میزان','عقرب','قوس','جدی','دلو','حوت'];
const BURJ_LORD=['مریخ','زهره','عطارد','قمر','شمس','عطارد','زهره','مریخ','مشتری','زحل','زحل','مشتری']; /* ح۱ ص 27 */
const MANZIL=['شرطین','بطین','ثریا','دبران','ہقعہ','ہنعہ','ذراع','نثرہ','طرفہ','جبہہ','زبرہ','صرفہ','عوا','سماک','غفرہ','زبانا','اکلیل','قلب','شولہ','نعائم','بلدہ','ذابح','بلعہ','سعود','اخبیہ','مقدم','مؤخر','رشا']; /* ح۱ ص 97 */
/* ح۱ ص 96: حروف کے موکل (؟ = کتاب میں دھندلا) */
const L_MUAK={'ا':'اسرافیل','ب':'جبرائیل','ت':'عزرائیل','ث':'میکائیل','ج':'کلکائیل','ح':'تنکفیل','خ':'مہکائیل','د':'دردائیل','ذ':'اسرافیل (؟)','ر':'اموائیل (؟)','ز':'شرفائیل','س':'ہموائیل (؟)','ش':'ہمرائیل','ص':'اہجمائیل','ض':'عطکائیل','ط':'اسماعیل','ظ':'لوزائیل','ع':'لومائیل','غ':'لوخائیل','ف':'سرحاکیل','ق':'عطرائیل','ک':'حروزائیل','ل':'طاطائیل','م':'روبائیل','ن':'خولائیل','و':'فتمائیل','ه':'دوریائیل','ی':'سرکیطائیل'};
const DAY_PL=['شمس','قمر','مریخ','عطارد','مشتری','زهره','زحل'];
const DAYS=['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ'];

/* ---------- اسمائے الٰہی، ح۱ ص 99 تا 100 (اعداد ایپ خود گنتی ہے) ---------- */
const NAMES=('اللہ الہ احد اعلی اولی اعلم اکرم اکبر اول آخر اصدق احکم سمیع سید سبحان ستار سبوح شاہد شہید شافی شفیع شکور صبور صمد '+
'بصیر بدوح باعث باسط بر باری باطن باقی بدیع تواب ثابت جبار جواد غفار غنی غافر فرد فتاح قہار قائم قابض قیوم قادر مقتدر '+
'جلیل جمیل جامع حی حفیظ حنان حمید حاکم حلیم حکیم حسیب حق معز متعالی مغنی معطی ماجد منعم مجید ملہم مطہر معید محی '+
'حکم حافظ خبیر خیر خالق دلیل دیان داعی دائم ذاکر مانع نور ناصر نافع نادر نعیم ولی ودود وارث '+
'رحیم رحمن رقیب رشید رؤف رفیق رب رفیع رزاق رافع زکی سلام واسع وافی والی وہاب واجد واحد وکیل ہادی ہو '+
'صادق طاہر طبیب طالب ظاہر علیم عظیم عالی علی عزیز عالم عدل عفو غیاث غالب غفور قدوس قریب قوی قاہر قاضی کافی کبیر کریم کفیل لطیف مبدی مومن متکبر مہیمن مالک مجیب محصی مکرم '+
'منیر مصور مقسط متین مقیت ملک منشی مقدم مؤخر محیط مغیث مخرج').split(' ');
const NAMES2=['ارحم الراحمین','احکم الحاکمین','ذوالجلال','احسن الخالقین','خیر الناصرین','ذوالجلال والاکرام','حسبنا اللہ ونعم الوکیل','اکرم الاکرمین','مالک الملک','یا حی یا قیوم'];
const NV=NAMES.map(n=>[n,ab(n)]);
function namesEq(n,max){max=max||12;const one=NV.filter(x=>x[1]===n).map(x=>[x[0]]),two=[],three=[];
  if(one.length<3){for(let i=0;i<NV.length&&two.length<max;i++)for(let j=i+1;j<NV.length&&two.length<max;j++)if(NV[i][1]+NV[j][1]===n)two.push([NV[i][0],NV[j][0]]);}
  if(!one.length&&!two.length){for(let i=0;i<NV.length&&three.length<max;i++)for(let j=i+1;j<NV.length&&three.length<max;j++){const r=n-NV[i][1]-NV[j][1];if(r<=0)continue;for(let k=j+1;k<NV.length&&three.length<max;k++)if(NV[k][1]===r)three.push([NV[i][0],NV[j][0],NV[k][0]])}}
  return one.concat(two,three)}
const namesLine=(n,max)=>{const r=namesEq(n,max);return r.length?r.map(g=>g.map(x=>'یا '+x).join(' + ')+' ('+g.map(x=>ab(x)).join('+')+')').join('<br>'):'کتاب کی فہرست میں اس عدد کا اسم یا جوڑا نہیں ملا۔'};

/* ---------- نقش کا انجن ---------- */
const CH=window.AK_CHALS;
function ordPos(g){const n=g.length,P={};for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(g[r][c])P[g[r][c]]=[r,c];return P}
const triSum=k=>k*(k+1)/2;
/* دور k کا قاعدہ (ح۲ ص 79، 124، 136، 143، 148، 154، 157، 160): خانہ شروع n(k−1)+1، تقسیم n+1−k */
function dorParams(n,k,d){const s=n*(k-1)+1,cnt=n+1-k,m=n*cnt;const sub=(triSum(n*(k-1))+d*triSum(m-1))/n;return{s,cnt,sub}}
function fill(o){ /* o: {mode,n,g,N,k,d,grp,pieces} → {v:Map ord→value, steps:[], err} */
  const n=o.n,N=o.N,steps=[],v={};let err='';
  const M=n*(n*n+1)/2;
  if(o.mode==='dor'){const k=o.k||1,d=k===1?(o.d||1):1;const P=dorParams(n,k,d);const rest=N-P.sub;
    if(rest<=0){return{err:'یہ عدد اس نقش کے لیے بہت چھوٹا ہے: کم از کم '+(P.sub+P.cnt)+' چاہیے۔'}}
    const a=Math.floor(rest/P.cnt),r=rest%P.cnt;
    for(let x=1;x<=n*n;x++)v[x]=x<P.s?x:a+(x-P.s)*d;
    const kc=r?(o.last?n*n-n+1:n*n-r*n+1):0;if(r)for(let x=kc;x<=n*n;x++)v[x]+=o.last?r:1;
    steps.push(fmt(N)+' − '+fmt(P.sub)+' = '+fmt(rest)+'؛ '+fmt(rest)+' ÷ '+P.cnt+' = '+fmt(a)+(r?'، باقی '+r:'، باقی کچھ نہیں'));
    if(k>1)steps.push('خانہ 1 سے '+(P.s-1)+' تک 1 سے '+(P.s-1)+'؛ خانہ '+P.s+' میں '+fmt(a)+'، پھر ہر خانے میں ایک بڑھا کر۔');
    else steps.push('خانہ اول میں '+fmt(a)+'، پھر چال کے مطابق ہر خانے میں '+(d>1?d+' ':'')+(d>1?'بڑھا کر':'ایک بڑھا کر')+'۔');
    if(r&&!o.last)steps.push('خانۂ کسر = '+n*n+' + 1 − '+r+'×'+n+' = '+kc+'؛ خانہ '+kc+' سے آخر تک ہر خانے میں ایک کا اضافہ۔');
    if(r&&o.last)steps.push('پوری کسر '+r+' آخری دور میں: خانہ '+kc+' سے آخر تک ہر خانے میں '+r+' کا اضافہ (ح۲ ص 149، 155، 157)۔');
    if(k>1&&a<=P.s-1)err='اس دور میں بڑا عدد چھوٹے اعداد سے ٹکرا رہا ہے، دوسرا دور چنیں۔';
  }else if(o.mode==='grp'){const g=o.grp,c=N-M;
    for(let x=1;x<=n*n;x++)v[x]=x+((Math.ceil(x/n)===g)?c:0);
    steps.push('بلا کسر: خانہ '+((g-1)*n+1)+' تا '+(g*n)+' میں '+fmt((g-1)*n+1+c)+' سے، باقی خانوں میں طبعی اعداد۔ ('+fmt(N)+' − '+(M-(g-1)*n-1)+' = '+fmt((g-1)*n+1+c)+')');
    if(c<0)err='یہ عدد نقش کے طبعی عدد '+M+' سے کم ہے۔';
  }else if(o.mode==='zawj'||o.mode==='fard'){ /* ح۲ ص 114-115 */
    if(N%2){return{err:'یہ نقش صرف جفت عدد کا بنتا ہے۔'}}
    const h=N/2,x0=o.mode==='zawj'?h-16:h-15;
    for(let x=1;x<=16;x++)v[x]=x<=8?(o.mode==='zawj'?2*x:2*x-1):x0+2*(x-9);
    steps.push(fmt(N)+' کا نصف '+fmt(h)+'؛ خانہ 9 میں '+fmt(h)+' − '+(o.mode==='zawj'?16:15)+' = '+fmt(x0)+'، پھر دو دو بڑھا کر۔ خانہ 1 تا 8 میں '+(o.mode==='zawj'?'2، 4 … 16':'1، 3 … 15')+'۔');
    if(o.mode==='zawj'&&x0%2)err='سب اعداد جفت بنانے کے لیے عدد کا نصف بھی جفت ہونا چاہیے۔';
    if(o.mode==='fard'&&x0%2===0)err='سب اعداد طاق بنانے کے لیے عدد کا نصف طاق ہونا چاہیے۔';
  }else if(o.mode==='jauf306'||o.mode==='jauf308'){const d=Math.floor(N/30),R=N%30;
    for(let x=1;x<=16;x++){if(o.mode==='jauf306'){v[x]=x===1?null:(x-1)*d+(x>=13?R:0)}else{if(x<=15)v[x]=x*d+(x>=12?R:0)}}
    steps.push(fmt(N)+' ÷ 30 = '+d+'، باقی '+R+'۔ '+(o.mode==='jauf306'?'خانہ 1 خالی، خانہ k میں (k−1)×'+d+'، خانہ 13 سے '+R+' زیادہ۔':'خانہ k میں k×'+d+'، خانہ 12 سے '+R+' زیادہ، ایک خانہ خالی۔'));
  }else if(o.mode==='qalb1'||o.mode==='qalb2'){let q=Math.floor(N/60),r=N%60;
    if(o.mode==='qalb1'){if(r)err='رفتار ۱ صرف اس عدد سے بنتی ہے جو 60 پر پورا تقسیم ہو؛ رفتار ۲ چنیں۔';for(let x=1;x<=24;x++)v[x]=x*q;steps.push(fmt(N)+' ÷ 60 = '+q+'؛ خانہ k میں k×'+q+'۔')}
    else{if(r>30)q+=1;const R=N-60*q;for(let x=1;x<=24;x++)v[x]=x*q+(x>=20?R:0);steps.push(fmt(N)+' ÷ 60 = '+Math.floor(N/60)+'، باقی '+r+(r>30?' (30 سے زیادہ، اس لیے '+q+')':'')+'؛ خانہ k میں k×'+q+'، خانہ 20 سے '+R+' کا فرق۔')}
  }else if(o.mode==='dobaya'){const q=Math.floor(N/12),rem=N-12*q;
    if(rem%3)err='باقی '+rem+' تین پر پورا تقسیم نہیں ہوتا، اس لیے دوبایہ پورا نہیں بنتا (کتاب ص 62 کا دوسرا قاعدہ ایسے عدد کے لیے صاف نہیں)۔';
    const d=Math.floor(rem/3);for(let x=1;x<=8;x++)v[x]=x*q+(x>=3?d:0)+(x>=6?d:0);
    steps.push(fmt(N)+' ÷ 12 = '+q+'، باقی '+rem+'؛ خانہ k میں k×'+q+(d?'، تیسرے خانے سے '+d+' اور چھٹے سے مزید '+d:'')+'۔');
  }else if(o.mode==='kitabat'){const g=o.g,top=[];for(let c=n-1;c>=0;c--)top.push(g[0][c]);
    const blocks=top.map(t=>Math.ceil(t/n));if(new Set(blocks).size!==n)return{err:'اس چال کی پہلی سطر ذوالکتابت کے لیے موزوں نہیں، دوسری چال چنیں۔'};
    const off={};top.forEach((t,j)=>off[blocks[j]]=o.pieces[j]-t);
    for(let x=1;x<=n*n;x++)v[x]=x+off[Math.ceil(x/n)];
    steps.push('سرِ لوح (دائیں سے بائیں) خانہ '+top.join('، ')+' میں ٹکڑوں کے اعداد؛ ہر دور ('+n+' خانے) اسی ٹکڑے کے حساب سے ایک ایک بڑھا کر۔ میزان = ٹکڑوں کا جوڑ۔');
  }
  return{v,steps,err}}
function grid(g,v){return g.map(r=>r.map(x=>x?v[x]:null))}
function check(G,N){const n=G.length,res=[],z=x=>x==null?0:x;let ok=true;
  for(let r=0;r<n;r++){const s=G[r].reduce((a,b)=>a+z(b),0);res.push(['سطر '+(r+1),s]);}
  for(let c=0;c<n;c++){let s=0;for(let r=0;r<n;r++)s+=z(G[r][c]);res.push(['کالم '+(n-c),s]);}
  let d1=0,d2=0;for(let i=0;i<n;i++){d1+=z(G[i][i]);d2+=z(G[i][n-1-i]);}res.push(['وتر دایاں',d2],['وتر بایاں',d1]);
  const all=G.flat().filter(x=>x!=null),dup=all.length!==new Set(all).size,neg=all.some(x=>x<=0);
  const bad=res.filter(x=>x[1]!==N);return{res,bad,dup,neg,lines:bad.filter(x=>!/وتر/.test(x[0])).length===0,diag:bad.filter(x=>/وتر/.test(x[0])).length===0}}
function maratib(G,N){const n=G.length,f=G[0][n-1],l=G[n-1][0],all=G.flat().filter(x=>x!=null);return{miftah:f,mighlaq:l,adl:(f||0)+(l||0),wafq:N,masaha:all.reduce((a,b)=>a+b,0)}}

/* ---------- موکل (ح۲ ص 174-185، ح۱ ص 25، 97-98) ---------- */
const SUF={ail:['ائیل',41],taish:['طیش',319],yush:['یوش',316],hush:['ہوش',311]};

function muak(num,add,kind){const s=SUF[kind];const x=num+add-s[1];return x>0?{n:x,name:D(joinSuf(bigFirst(x),s[0]))}:{n:x,name:'—'}}
function naqshMuak(G,N,add){const n=G.length,pos=(p)=>{const r=Math.floor((p-1)/n),c=n-1-((p-1)%n);return G[r][c]};
  const corners=[1,n,n*n-n+1,n*n],mr=maratib(G,N),out={mu:[],awn:[],center:null};
  corners.forEach((p,i)=>{const val=pos(p);out.mu.push(['زاویہ '+(i+1)+' (خانہ '+p+')',val,muak(val,add,'ail')])});
  out.mu.push(['عدل',mr.adl,muak(mr.adl,add,'ail')],['وفق',N,muak(N,add,'ail')],['مساحت (ملکِ اعظم)',mr.masaha,muak(mr.masaha,add,'ail')]);
  const edge=[];for(let p=2;p<n;p++)edge.push(p);for(let r=2;r<n;r++)edge.push(r*n);for(let p=n*n-1;p>n*n-n+1;p--)edge.push(p);for(let r=n-1;r>=2;r--)edge.push((r-1)*n+1);
  edge.forEach(p=>{const val=pos(p);if(val!=null)out.awn.push(['خانہ '+p,val,muak(val,add,'yush')])});
  if(n%2){const c=G[(n-1)/2][(n-1)/2];out.center=c}
  return out}

/* ---------- نقش ساز UI ---------- */
const MODES=[['dor','دور (طبعی اور وضعی)'],['grp','بلا کسر دور (کبھی کسر نہیں)'],['kitabat','ذوالکتابت (اسم یا آیت کے ٹکڑے سرِ لوح)'],['zawj','مربع مزوج (سب اعداد جفت)'],['fard','مربع مفرد (سب اعداد طاق)'],['jauf306','مربع جوف خالی (ایک خانے میں اسم)'],['jauf308','مربع جوف خالی، چال ۳۰۸'],['do1','مربع دو بہ ایک (احوج زبدہ)'],['dobaya','مثلث دوبایہ (8 خانے)'],['qalb1','مخمس خالی القلب، رفتار ۱'],['qalb2','مخمس خالی القلب، رفتار ۲']];
const MODE_N={zawj:4,fard:4,jauf306:4,jauf308:4,do1:4,dobaya:3,qalb1:5,qalb2:5};
const SIZE_NAME={3:'مثلث',4:'مربع',5:'مخمس',6:'مسدس',7:'مسبع',8:'مثمن',9:'متسع',10:'معشر',11:'یازدہ',12:'دوازدہ'};
const SIZE_PAGE={3:'ح۱ ص 49، ح۲ ص 33-48',4:'ح۱ ص 50، ح۲ ص 79-82',5:'ح۱ ص 51، ح۲ ص 124',6:'ح۲ ص 136',7:'ح۲ ص 143',8:'ح۲ ص 148',9:'ح۲ ص 154',10:'ح۲ ص 157',11:'ح۲ ص 160',12:'ح۲ ص 162'};
let lastNaqsh=null;
function nqInit(){const sz=$('nqSize');for(let n=3;n<=12;n++)sz.add(new Option(n+'×'+n+' '+SIZE_NAME[n],n));sz.value=4;
  const md=$('nqMode');MODES.forEach(m=>md.add(new Option(m[1],m[0])));
  ['nqSize','nqMode'].forEach(id=>$(id).addEventListener('change',nqOpts));
  $('nqGo').addEventListener('click',nqRun);$('nqText').addEventListener('input',()=>{const t=$('nqText').value.trim();if(t)$('nqN').value=ab(t)});
  nqOpts()}
function nqOpts(){const mode=$('nqMode').value;if(MODE_N[mode])$('nqSize').value=MODE_N[mode];const n=+$('nqSize').value;
  const ch=$('nqChal');ch.innerHTML='';
  if(['dor','grp','kitabat','zawj','fard'].includes(mode)){(CH[n]||[]).forEach((c,i)=>ch.add(new Option(c.l+' ('+c.s+')',i)));ch.disabled=false}
  else{const key=mode==='dobaya'?'dobaya':mode;ch.add(new Option(CH.x[key].l+' ('+CH.x[key].s+')','x'));ch.disabled=true}
  const k=$('nqK');k.innerHTML='';if(mode==='dor'){for(let i=1;i<=n;i++)k.add(new Option('دور '+i+(i===1?' (طبعی)':''),i));}
  else if(mode==='grp'){const QS=['چہارم','سوم','دوم','اول'];for(let i=1;i<=n;i++)k.add(new Option('خانہ '+((i-1)*n+1)+' تا '+(i*n)+' میں بڑے اعداد'+(n===4?' (کتاب کی قسم '+QS[i-1]+')':''),i));}
  $('nqKrow').hidden=!(mode==='dor'||mode==='grp');
  $('nqDrow').hidden=!(mode==='dor'&&(n===3||n===4));$('nqLastRow').hidden=mode!=='dor';
  const d=$('nqD');d.innerHTML='';for(let i=1;i<=8;i++)d.add(new Option(i===1?'ایک ایک (عام)':i+' '+i+' کا اضافہ',i));
  $('nqPieces').hidden=mode!=='kitabat';$('nqNrow').hidden=mode==='kitabat';
  if(mode==='kitabat')$('nqPh').textContent='سرِ لوح کے '+n+' ٹکڑے، ہر سطر میں ایک (دائیں والا خانہ پہلا)۔ عربی یا اردو لفظ لکھیں یا عدد۔'}
function renderGrid(G,kc){return '<table class="nq" dir="ltr">'+G.map(r=>'<tr>'+r.map(x=>'<td>'+(x==null?'<span class="mute">اسم</span>':fmt(x))+'</td>').join('')+'</tr>').join('')+'</table>'}
function nqRun(){const mode=$('nqMode').value,n=+$('nqSize').value,out=$('nqOut');
  let g,src;if(['dor','grp','kitabat','zawj','fard'].includes(mode)){const c=CH[n][+$('nqChal').value];g=c.g;src=c.l+'، '+c.s}else{const c=CH.x[mode==='dobaya'?'dobaya':mode];g=c.g;src=c.l+'، '+c.s}
  let N=Math.floor(+$('nqN').value),pieces=null;
  if(mode==='kitabat'){pieces=$('nqPieceTxt').value.split(/[،,\n]+/).map(s=>s.trim()).filter(Boolean).map(s=>/^\d+$/.test(s)?+s:ab(s));
    if(pieces.length!==n){out.innerHTML='<p class="bad">'+n+' ٹکڑے چاہییں، '+pieces.length+' ملے۔ ٹکڑوں کے بیچ کاما لگائیں۔</p>';return}N=pieces.reduce((a,b)=>a+b,0)}
  if(!N||N<1){out.innerHTML='<p class="bad">پہلے عدد یا اسم لکھیں۔</p>';return}
  const o={mode,n,g,N,k:+$('nqK').value||1,d:+$('nqD').value||1,grp:+$('nqK').value||1,pieces,last:$('nqLast').checked};
  const mm=mode==='do1'?'dor':mode;if(mode==='do1'){o.k=3;o.mode='dor'}
  let r=fill(o);if(r.err&&!r.v){out.innerHTML='<p class="bad">'+r.err+'</p>';return}
  let G=grid(g,r.v),ck=check(G,N),autoLast='';
  if(!ck.lines&&o.mode==='dor'&&!o.last){const t=fill(Object.assign({},o,{last:true}));if(t.v){const G2=grid(g,t.v),k2=check(G2,N);if(k2.lines&&!k2.dup){r=t;G=G2;ck=k2;
    autoLast='اس چال میں کسر کے خانے ایک ہی سطر یا کالم میں جمع ہو جاتے ہیں، اس لیے عام قاعدے (کسر والے خانے سے آخر تک ایک ایک بڑھانا، ح۱ ص 48-49) سے سطریں برابر نہیں بنتیں۔ ایپ نے کتاب ہی کا دوسرا قاعدہ "کسر آخری دور میں" لگایا (ح۲ ص 149، 155، 157)، جس سے نقش پورا اترتا ہے۔';
    if(n===6&&/نمبر 9/.test(src)&&(N-105)%6===3)autoLast+=' کتاب کی مثال "یا جامع 114" (ح۲ ص 136) میں آخری سطر کے 31 اور 32 آپس میں بدلے ہوئے چھپے ہیں تاکہ کالم پورے ہوں، اسی لیے وہاں ایک وتر 113 رہ جاتا ہے؛ یہاں دونوں وتر بھی پورے ہیں۔'}}}
  const mr=maratib(G,N);lastNaqsh={G,N,src};
  let h='<div class="acard"><div class="ah">'+SIZE_NAME[n]+'، وفق '+fmt(N)+' '+pg(src)+'</div>'+renderGrid(G);
  h+='<div class="az">'+r.steps.map(esc).join('<br>')+'</div>';
  if(autoLast)h+='<p class="note">💡 '+autoLast+'</p>';
  if(r.err)h+='<p class="bad">'+r.err+'</p>';
  h+='<p class="'+(ck.lines&&!ck.dup?'ok':'bad')+'">'+(ck.lines?'✓ ہر سطر اور کالم کا جوڑ '+fmt(N):'✗ یہ سطریں/کالم پورے نہیں: '+ck.bad.filter(x=>!/وتر/.test(x[0])).map(x=>x[0]+' = '+fmt(x[1])).join('، '))+'</p>';
  h+='<p class="'+(ck.diag?'ok':'note')+'">'+(ck.diag?'✓ دونوں وتر بھی '+fmt(N):'وتر: '+ck.res.slice(-2).map(x=>x[0]+' '+fmt(x[1])).join('، ')+' (کتاب کے مطابق اس چال یا کسر میں ایک وتر پورا نہ ہونا ممکن ہے)')+'</p>';
  if(!ck.lines&&['dor','kitabat'].includes(mode)){const alt=[];(CH[n]||[]).forEach((c,i)=>{const t=fill(Object.assign({},o,{g:c.g}));if(t.v){const k2=check(grid(c.g,t.v),N);if(k2.lines&&!k2.dup)alt.push(c.l)}});
    let alt2=false;if(mode==='dor'&&!o.last){const t=fill(Object.assign({},o,{last:true}));if(t.v){const k2=check(grid(g,t.v),N);alt2=k2.lines}}
    h+='<p class="note">'+(alt.length?'اس عدد کے لیے یہ چالیں پوری اترتی ہیں: '+alt.join('، ')+'۔ ':'اس سائز کی کوئی چال اس کسر کے ساتھ پوری نہیں اترتی۔ ')+(alt2?'یا "کسر آخری دور میں" پر نشان لگا کر یہی چال آزمائیں، یہ پوری اترتی ہے۔':'')+'</p>'}
  if(mode==='grp'&&(!ck.lines||ck.dup)){const alt=[];(CH[n]||[]).forEach((c,i)=>{const ks=[];for(let q=1;q<=n;q++){const t=fill(Object.assign({},o,{g:c.g,grp:q}));if(t.v&&!t.err){const k2=check(grid(c.g,t.v),N);if(k2.lines&&!k2.dup)ks.push(q)}}if(ks.length)alt.push(c.l+' (گروہ '+ks.join('، ')+')')});
    h+='<p class="note">کتاب نے "دورِ چہارم بلا کسر" صرف مربع (۴×۴) کے لیے دیا ہے (ح۲ ص 80)؛ باقی سائز میں یہ ایپ کی آزمائش ہے اور ہر چال پر پورا نہیں اترتا۔ '+(alt.length?'اس عدد کے لیے یہ چالیں اور گروہ پورے اترتے ہیں: '+alt.join('، ')+'۔':'اس سائز کی کسی چال میں یہ طریقہ اس عدد کے لیے پورا نہیں اترتا؛ "دور" والا طریقہ چنیں۔')+'</p>'}
  if(ck.dup)h+='<p class="bad">✗ کچھ اعداد دہرا گئے ہیں، دوسرا دور یا چال چنیں۔</p>';
  if(ck.neg)h+='<p class="bad">✗ کچھ خانوں میں صفر یا منفی عدد آ گیا۔</p>';
  h+='<table><tr><th>مفتاح</th><th>مغلاق</th><th>عدل</th><th>وفق</th><th>مساحت</th></tr><tr><td>'+fmt(mr.miftah)+'</td><td>'+fmt(mr.mighlaq)+'</td><td>'+fmt(mr.adl)+'</td><td>'+fmt(mr.wafq)+'</td><td>'+fmt(mr.masaha)+'</td></tr></table>'+'<p class="note">پانچ مراتب '+pg('ح۲ ص 14، 174')+'۔ مفتاح اوپر دائیں خانہ، مغلاق نیچے بائیں خانہ، جیسے کتاب کی باسط والی مثال میں۔</p>';
  const nf=nqFacts(N,n);h+=nf;
  h+='<button id="nqToMu">اس نقش کے موکل نکالیں</button></div>';out.innerHTML=h;
  $('nqToMu').addEventListener('click',()=>{show('mu');$('muFromNaqsh').click()})}
function nqFacts(N,n){const el=['خاکی','آتشی','بادی','آبی'][N%4],pl=['زحل','قمر','عطارد','زهره','شمس','مریخ','مشتری'][N%7],bj=BURJ[(N%12||12)-1],jins=['حیوانی','معدنی','نباتاتی'][N%3];
  const days=digSum(N),per=N/days;
  return '<div class="wq"><b>اس عدد کی پہچان</b> '+pg('ح۲ ص 178-181')+'<ul><li>عنصر: '+el+' (÷4)</li><li>کوکب: '+D(pl)+' (÷7)، اس کی ساعت میں لکھیں</li><li>برج (طالع): '+bj+' (÷12، حمل سے)</li><li>جنس: '+jins+' (÷3)</li><li>دن: '+days+' (ہندسوں کا جوڑ)؛ روزانہ نقش: '+(Number.isInteger(per)?fmt(per):per.toFixed(2)+' (پورا تقسیم نہیں)')+'</li></ul></div>'}

/* ---------- دوسری دو کتابوں (رموز، قواعد) سے ملاپ: kutub.js ---------- */
const KB=()=>window.KUTUB;
function kLink(id,t){return KB()?KB().link(id,t):''}
function kQ(pl){const K=KB();if(!K)return '';const p=K.plOf(pl);return p?'<br><span class="mute">قواعد ص 48: رنگ '+p[2].rang+'، بخور '+p[2].bukhur+'، موکل '+p[2].mu+'</span>':''}
function kDir(el){const K=KB();if(!K)return '';const q=K.DIR[3].v[el];return q!==EL_INFO[el][1]?'<br><span class="mute">ح۲ ص 39 اور قواعد ص 39 میں '+el+' کی سمت '+q+' ہے</span>':''}
function kMu(c){const K=KB();if(!K)return '';const r=K.MU.find(x=>x[0]===c);return r&&r[4]>1?'<br><span class="mute">رموز ص 15: '+r[1]+'، قواعد ص 46: '+r[2]+'</span>':''}

/* ---------- نام کا حساب ---------- */
function nameRun(){const s=$('nmIn').value.trim(),o=$('nmOut');if(!s){o.innerHTML='';return}
  const L=lets(s),q=ab(s),sh=ab(s,VS),mal=L.reduce((a,c)=>a+mv(c),0),ban=mal-q,sk=skipped(s);
  const zubr=L.map(c=>D(c)).join(' '),bay=L.map(c=>D(MALF[c].slice(1))).join(' ');
  const naz=L.map(c=>D(ORDER[(ORDER.indexOf(c)+14)%28])).join(' ');
  const tarfa=L.map(c=>{const x=V[c];if(x<10)return T[x];if(x<100)return H[x/10];if(x<1000)return 'غ';return 'غغ'}).map(D).join(' ');
  const tad=L.map(c=>D(bigFirst(V[c]*2))).join(' ');
  const f=L[0],pl=planetOf(f),el=elemOf(f),b=BURJ[(q%12||12)-1];
  let tk=[];let row=L.slice();const first=row.join('');for(let i=0;i<60;i++){const nr=[];let a=0,z=row.length-1;while(a<=z){nr.push(row[z--]);if(a<=z)nr.push(row[a++])}row=nr;tk.push(row.join(''));if(row.join('')===first)break}
  let h='';if(sk.length)h+='<p class="note">یہ حروف گنے نہیں گئے: '+sk.join(' ')+'</p>';
  h+='<table><tr><th>حساب</th><th>نتیجہ</th><th>کتاب</th></tr>'+
  [['ابجد قمری (جملِ کبیر)',fmt(q),'ح۱ ص 9'],['جملِ صغیر (ایقغ)',digSum(q)+' → '+mufrad(q),'ح۲ ص 14'],['ابجد شمسی',fmt(sh),'ح۱ ص 39'],['ملفوظی',fmt(mal)+' <small>('+L.map(c=>D(MALF[c])).join('، ')+')</small>','ح۱ ص 10، 24'],
   ['زبر',zubr+' = '+fmt(q),'ح۱ ص 17'],['بینات (باطن)',bay+' = '+fmt(ban),'ح۱ ص 17-18'],['بینات کے برابر اسم',namesLine(ban,4),'ح۱ ص 18'],['استنطاق (عدد سے حروف)',sp(D(smallFirst(q))),'ح۱ ص 11'],['مراتب جمع',digSum(q)+' → '+sp(D(smallFirst(digSum(q)))),'ح۱ ص 11'],
   ['نظیرہ',naz,'ح۱ ص 35'],['ترفعِ حرفی',tarfa,'ح۱ ص 36-37'],['بسطِ تضعیف',tad+' = '+fmt(2*q),'ح۱ ص 42'],
   ['پہلے حرف کا ستارہ',D(pl)+' ('+PL_INFO[pl][3]+')، رنگ '+PL_INFO[pl][1]+'، بخور '+PL_INFO[pl][2]+kQ(pl),'ح۱ ص 27، 103'],['پہلے حرف کا عنصر',el+'، سمت '+EL_INFO[el][1]+'، فرشتہ '+EL_INFO[el][0]+kDir(el),'ح۱ ص 102'],['پہلے حرف کا موکل',L_MUAK[f]+kMu(f),'ح۱ ص 96'],
   ['برج (عدد ÷ 12)',b+'، اس کا مالک '+D(BURJ_LORD[BURJ.indexOf(b)]),'ح۱ ص 103'],['نام کے عدد کے برابر اسمائے الٰہی',namesLine(q,6),'ح۱ ص 98']
  ].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+pg(r[2])+'</td></tr>').join('')+'</table>';
  h+='<div class="wq"><b>تکسیر صدر مؤخر</b> '+pg('ح۱ ص 15-16')+'<br>'+[first].concat(tk).map((x,i)=>sp(D(x))+(i===tk.length&&tk.length>1&&tk[tk.length-1]===first?' (پہلی سطر لوٹ آئی: سطرِ میزان)':i===tk.length-1&&tk.length>1&&tk[tk.length-1]===first?' ← زمام':'')).join('<br>')+'</div>';
  h+=moreLetters(L)+kLink('calc','یہی نام رموز اور قواعد کے مطابق');o.innerHTML=h}

/* ---------- حروف کے مزید حساب (ح۱ ص 19-23، 28-29، 44، 46-47، 60؛ ح۲ ص 18) ---------- */
const BASAT_ADADI={'ا':['احد',13],'ب':['اثنین',611],'ج':['ثلاثہ',1036],'د':['اربعہ',278],'ه':['خمسہ',705],'و':['ستہ',465],'ز':['سبعہ',137],'ح':['ثمانیہ',606],'ط':['تسعہ',535],
 'ی':['عشرہ',575],'ک':['عشرین',630],'ل':['ثلثین',1091],'م':['اربعین',333],'ن':['خمسین',760],'س':['ستین',520],'ع':['سبعین',192],'ف':['ثمانین',651],'ص':['تسعین',590],'ق':['مائۃ',456],
 'ر':['مائتین',501],'ش':['ثلاثہ مائۃ',1492],'ت':['اربعہ مائۃ',734],'ث':['خمسہ مائۃ',1161],'خ':['ستہ مائۃ',921],'ذ':['سبعہ مائۃ',593],'ض':['ثمانیہ مائۃ',1062],'ظ':['تسعہ مائۃ',991],'غ':['الف',111]}; /* ح۱ ص 60، جیسا چھپا */
const IRAB={'ُ':'جفکحزثس','َ':'هرشوتخذ','ِ':'صقلمندی','ْ':'ابطظعغض'}; /* ح۱ ص 44 */
function makhraj(c){const m=MALF[c],k=mv(c),three=[...m].length>=3,ds=digSum(k);
  return three?[k,ds*10,ds]:[k,null,null]}
function markaz(L){const n=L.length;if(!n)return ['','',''];const mid=n%2?[L[(n-1)/2]]:[L[n/2-1],L[n/2]];return [L[0],mid.join(''),L[n-1]]}
function irab(c){for(const k in IRAB)if(IRAB[k].includes(c))return k;return ''}
function moreLetters(L){if(!L.length)return '';const uniq=a=>a.filter((c,i)=>a.indexOf(c)===i);
  const desc=L.slice().sort((a,b)=>V[b]-V[a]),asc=desc.slice().reverse();
  const mk=markaz(L);let h='<div class="acard"><div class="ah">حروف کے مزید حساب</div><table><tr><th>حساب</th><th>نتیجہ</th><th>کتاب</th></tr>';
  const rows=[];
  rows.push(['حروف کے مرکز','فوقی (پہلا): <b>'+D(mk[0])+'</b>، قلبی (بیچ کا): <b>'+sp(D(mk[1]))+'</b> ('+[...mk[1]].map(c=>elemOf(c)).join('، ')+')، تحتی (آخری): <b>'+D(mk[2])+'</b>۔ کتاب: قلبی حروف سب سے مؤثر؛ نام سے تبرک کے الفاظ (محمد، سید، مولانا) نکال کر اصل نام لیں۔','ح۱ ص 21-23']);
  rows.push(['تکسیر مراتبِ عددی (علوی: بڑا حرف پہلے)',sp(D(desc.join('')))+'<br><span class="mute">تخلیص (دہرائے حروف کاٹ کر): '+sp(D(uniq(desc).join('')))+'</span>','ح۱ ص 28، 47']);
  rows.push(['تکسیر مراتبِ عددی (سفلی: چھوٹا حرف پہلے)',sp(D(asc.join('')))+'<br><span class="mute">تخلیص: '+sp(D(uniq(asc).join('')))+'</span>','ح۱ ص 29']);
  rows.push(['تکسیر عنصری (جس عنصر کی ضرورت ہو اس کے حروف پہلے)',Object.keys(ELEM).map(e=>e+': '+D(L.filter(c=>ELEM[e].includes(c)).concat(L.filter(c=>!ELEM[e].includes(c))).join(''))).join('<br>'),'ح۱ ص 47']);
  const mus=L.map(c=>V[c]*(ORDER.indexOf(c)+1)),jz=L.map(c=>V[c]*V[c]);
  rows.push(['مستحصلہ (حرف کا عدد × ابجد میں اس کا نمبر)',L.map((c,i)=>D(c)+' '+V[c]+'×'+(ORDER.indexOf(c)+1)+' = '+fmt(mus[i])).join('، ')+'<br>کل <b>'+fmt(mus.reduce((a,b)=>a+b,0))+'</b>','ح۱ ص 46']);
  rows.push(['جذر (حرف کا عدد × خود وہی عدد)',L.map((c,i)=>D(c)+' '+fmt(jz[i])).join('، ')+'<br>کل <b>'+fmt(jz.reduce((a,b)=>a+b,0))+'</b>','ح۱ ص 46']);
  const bs=L.map(c=>BASAT_ADADI[c]);rows.push(['ابجد عربی عددی (بسطِ عددی)',L.map((c,i)=>D(c)+' = '+bs[i][0]+' ('+fmt(bs[i][1])+')').join('، ')+'<br>کل <b>'+fmt(bs.reduce((a,b)=>a+b[1],0))+'</b> <span class="mute">(اعداد کتاب کی جدول کے مطابق؛ مائۃ = 456)</span>','ح۱ ص 60']);
  rows.push(['مخارجِ اعداد (ہر حرف کا ملفوظی: کبیر، وسیط، صغیر)',L.map(c=>{const x=makhraj(c);return D(c)+' ('+D(MALF[c])+'): کبیر '+fmt(x[0])+' '+sp(D(bigFirst(x[0])))+(x[1]?'، وسیط '+x[1]+' '+D(bigFirst(x[1]))+'، صغیر '+x[2]+' '+D(bigFirst(x[2])):' (دو حرفی، صرف کبیر)')}).join('<br>')+'<br><span class="mute">کتاب کی مثال: سین 120 = ق ک، وسیط 30 = ل، صغیر 3 = ج۔ کتاب کے مطابق نام کے حروف کا عنصر موافق نہ ہو تو اصل حرف کی جگہ مخارج کے حروف لیے جاتے ہیں۔</span>','ح۱ ص 19-21']);
  {const nx=k=>L.map(c=>D(ORDER[(ORDER.indexOf(c)+k)%28])).join(' ');const tn=L.map(c=>V[c]%2?'—':D(bigFirst(V[c]/2))).join(' ');
   rows.push(['قواعدِ عملیات کے ترفع (ق ص 68)','ترفعِ حرفی (اگلا حرف): <b>'+nx(1)+'</b><br>ترفعِ افرادی (تیسرا حرف): <b>'+nx(2)+'</b><br>ترفعِ زواجی (چوتھا حرف): <b>'+nx(3)+'</b><br>بسطِ تنصیف (آدھا عدد): <b>'+tn+'</b> <span class="mute">(— = کسر آتی ہے، کتاب: وہاں تک کریں جہاں کسر نہ آئے)</span><br><span class="mute">نام کا فرق: اوپر کی "ترفعِ حرفی" (اکائی سے دہائی وغیرہ) عاملِ کامل کا نام ہے؛ قواعد ص 68 اسی کو "ترفعِ عددی" کہتی ہے اور "ترفعِ حرفی" اگلے حرف کو۔</span>','ق ص 67-68']);}
  const words=[],size=L.length%2?5:4;for(let i=0;i<L.length;i+=size)words.push(L.slice(i,i+size).map(c=>c+irab(c)).join(''));
  rows.push(['عبارت بنانے کا قاعدہ ('+L.length+' حروف، '+(L.length%2?'طاق: پانچ پانچ':'جفت: چار چار')+' کے کلمے، ہر حرف پر جدول کا اعراب)','<span style="font-size:20px">'+D(words.join(' '))+'</span><br><span class="mute">پڑھنے کی تعداد: عبارت کے اعداد '+fmt(ab(L.join('')))+'</span>','ح۱ ص 44']);
  return h+rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+pg(r[2])+'</td></tr>').join('')+'</table></div>'}
function adadQism(N){const s=String(N);if(s.length!==3)return 'کتاب کی تینوں مثالیں تین ہندسوں والی ہیں (جیسے 111، 222، 121)؛ اس عدد کے لیے کتاب کچھ نہیں بتاتی۔';
  const o=s.split('').map(d=>d%2===1);if(o[0]&&o[1]&&o[2])return 'فرد الفرد (طاق کے بیچ طاق): مثلث جیسی شکل میں بھریں، کتاب کے مطابق جلالی اعمال کے لیے';
  if(!o[0]&&!o[1]&&!o[2])return 'زوج الزوج (جفت کے بیچ جفت): مربع جیسی شکل میں، کتاب کے مطابق جمالی اعمال کے لیے';
  if(s==='521')return 'ہندسوں کے قاعدے سے زوج الفرد (طاق کے بیچ جفت)؛ مگر کتاب نے 521 کو فرد الفرد کی مثالوں میں لکھا ہے، جو اس قاعدے سے نہیں ملتا؛ قواعد ص 59 میں بھی یہی مثال اسی طرح چھپی ہے (غالباً دونوں میں ایک ہی چوک)';
  if(o[0]&&!o[1]&&o[2])return 'زوج الفرد (طاق کے بیچ جفت): مسدس جیسی شکل میں، کتاب کے مطابق دنیوی کاموں کے لیے';
  if(!o[0]&&o[1]&&!o[2])return 'زوج الفرد (جفت کے بیچ طاق): قواعد ص 59 کی تعریف میں یہ صورت بھی ہے (مثالیں 412، 678)'+(s==='412'||s==='678'?' ✓':'');
  return 'کتاب کی تین قسموں میں سے کسی میں نہیں آتا'}

/* ---------- موکل UI ---------- */
function muRun(fromNaqsh){const o=$('muOut');let h='';const add=+$('muAdd').value;
  if(fromNaqsh){if(!lastNaqsh){o.innerHTML='<p class="bad">پہلے نقش ساز میں نقش بنائیں۔</p>';return}
    const r=naqshMuak(lastNaqsh.G,lastNaqsh.N,add);
    h+='<div class="acard"><div class="ah">نقش (وفق '+fmt(lastNaqsh.N)+') کے موکلات '+pg('ح۲ ص 174-183')+'</div><p class="note">ہر عدد میں '+(add?add+' جمع کر کے ':'بغیر اضافے ')+'41 نکالے، باقی کے حروف + ائیل۔ اعوان میں 316 نکالے + یوش۔</p>';
    h+='<table><tr><th>مقام</th><th>عدد</th><th>موکل</th></tr>'+r.mu.map(x=>'<tr><td>'+x[0]+'</td><td>'+fmt(x[1])+'</td><td>'+x[2].name+' <small>('+fmt(x[2].n)+')</small></td></tr>').join('')+'</table>';
    if(r.awn.length)h+='<table><tr><th>عون</th><th>عدد</th><th>نام</th></tr>'+r.awn.map(x=>'<tr><td>'+x[0]+'</td><td>'+fmt(x[1])+'</td><td>'+x[2].name+' <small>('+fmt(x[2].n)+')</small></td></tr>').join('')+'</table>';
    if(r.center!=null)h+='<p>بیچ کا خانہ '+fmt(r.center)+'، اس کے برابر اسمِ الٰہی '+pg('ح۲ ص 177')+':<br>'+namesLine(r.center,6)+'</p>';
    o.innerHTML=h+'</div>';return}
  const s=$('muIn').value.trim();if(!s){o.innerHTML='';return}
  const N=/^\d+$/.test(s)?+s:ab(s),L=lets(s);
  h+='<table><tr><th>طریقہ</th><th>نتیجہ</th><th>کتاب</th></tr>';
  const rows=[];
  ['ail','taish','yush'].forEach(k=>{const m=muak(N,add,k);rows.push([(k==='ail'?'روحانی موکل':k==='taish'?'سفلی موکل (کتاب: صرف جلالی کام میں)':'عون')+' ('+fmt(N)+(add?' + '+add:'')+' − '+SUF[k][1]+')',m.name+' <small>('+fmt(m.n)+')</small>','ح۲ ص 174-175']) });
  rows.push(['جنی اسم (استنطاق، بغیر تفریق)',D(bigFirst(N))+'ہوش','ح۲ ص 175']);
  rows.push(['مشرقی طریقہ (سیدھے حروف + ائیل)',D(joinSuf(smallFirst(N),'ائیل')),'ح۲ ص 185']);
  rows.push(['مغربی طریقہ (الٹے حروف + ائیل)',D(joinSuf([...smallFirst(N)].reverse().join(''),'ائیل')),'ح۲ ص 185']);
  if(!/^\d+$/.test(s)&&L.length){const r1=(()=>{const t=L.reduce((a,c)=>a+mv(c),0);return t%28||28})();
    const l1=ORDER[r1-1],v2=mv(l1),r2=v2>28?(v2%28||28):v2,l2=ORDER[r2-1],v3=mv(l2),r3=v3>28?(v3%28||28):v3,l3=ORDER[r3-1];
    const fin=(mv(l1)+mv(l2)+mv(l3))%28||28,alt=(r1+r2+r3)%28||28;
    rows.push(['ملفوظی ÷ 28 (پہلا طریقہ): '+D(l1+'، '+l2+'، '+l3),D(joinSuf(ORDER[fin-1],'ائیل')),'ح۱ ص 97-98']);
    rows.push(['تینوں باقی جمع (آسان طریقہ): '+r1+' + '+r2+' + '+r3,D(joinSuf(ORDER[alt-1],'ائیل')),'ح۱ ص 98']);}
  const sq=N*N,dg=String(sq).split('').reverse(),sqL=dg.map(x=>U[+x]).join('');
  rows.push(['آپس میں ضرب ('+fmt(N)+'×'+fmt(N)+' = '+fmt(sq)+')',D(joinSuf(sqL,'ائیل')),'ح۱ ص 25']);
  if(KB())KB().muakkil(N).filter(r=>r.k==='ق').forEach(r=>rows.push(['قواعدِ عملیات: '+r.how+'<br><span class="mute">'+r.note+'</span>',r.name,r.src.replace('قواعد ','ق ')]));
  h+=rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+pg(r[2])+'</td></tr>').join('')+'</table>';
  h+='<p class="note">⚠ دونوں کتابیں 41 گھٹاتی ہیں مگر حروف کی ترتیب الٹ ہے: جو نام اوپر "روحانی موکل" میں بنتا ہے (بڑا مرتبہ پہلے)، قواعد اسے مقلوب کہتی ہے اور صرف شر کے کاموں میں رکھتی ہے؛ بھلائی کے لیے قواعد منسوب (چھوٹا مرتبہ پہلے) لیتی ہے '+pg('ق ص 50')+'۔</p>'+kLink('banana');
  h+='<p class="note">موکل کے نام کتاب کے قاعدوں سے بنتے ہیں؛ کتاب خود کہتی ہے کہ ہر عمل کا موکل ایک ہی قاعدے سے نہیں آتا '+pg('ح۱ ص 98، ح۲ ص 185')+'۔</p>';
  o.innerHTML=h}

/* ---------- زکات ---------- */
function zkRun(){const s=$('zkIn').value.trim(),o=$('zkOut');if(!s){o.innerHTML='';return}
  const N=/^\d+$/.test(s)?+s:ab(s),L=/^\d+$/.test(s)?String(s).length:lets(s).length,h2=x=>Math.ceil(x/2);
  const hz=N-1,kf=hz+N,kh=kf*N,kb=N*L;
  let h='<div class="acard"><div class="ah">سات زکاتیں (اصل '+fmt(N)+'، '+L+' حروف) '+pg('ح۲ ص 173')+'</div><table><tr><th>زکات</th><th>تعداد</th></tr>'+
  [['صغیر (حروف کی گنتی)',L],['وسیط (×10)',L*10],['کبیر (×100)',L*100],['نصاب (×1000)',L*1000],['حظ (اصل − 1)',hz],['کفو (حظ + اصل)',kf],['خاتم (کفو × اصل)',kh]].map(r=>'<tr><td>'+r[0]+'</td><td>'+fmt(r[1])+'</td></tr>').join('')+'</table><p class="note">کتاب: یہ ساتوں سات دن میں ادا کریں۔</p></div>';
  h+='<div class="acard"><div class="ah">دوسرا طریقہ '+pg('ح۲ ص 173')+'</div><table><tr><th>نام</th><th>تعداد</th></tr>'+
  [['کبیر (اصل × حروف)',kb],['اکبر (×3)',kb*3],['کبائر (×3)',kb*9],['اکبر کبائر (×3)',kb*27],['صغیر (اصل)',N],['اصغر (آدھا)',h2(N)],['صغائر (آدھا)',h2(h2(N))],['اصغر صغائر (آدھا)',h2(h2(h2(N)))]].map(r=>'<tr><td>'+r[0]+'</td><td>'+fmt(r[1])+'</td></tr>').join('')+'</table><p class="note">آدھا پورا نہ ہو تو کتاب اوپر والا (زائد) لیتی ہے۔</p>'+(L!==3?'<p class="note">[؟] یہاں اور قواعد ص 71 میں مثال صرف حسن (تین حروف) کی ہے، اس لیے یہ صاف نہیں کہ ہر بار ×3 ہے یا ×حروف۔ اگر ×حروف ('+L+') لیں تو: اکبر '+fmt(kb*L)+'، کبائر '+fmt(kb*L*L)+'، اکبر کبائر '+fmt(kb*L*L*L)+'۔</p>':'')+'</div>';
  h+='<div class="acard"><div class="ah">زکاتِ اصغر '+pg('ح۱ ص 95')+'</div>عمل کے ابجد اعداد جتنی بار: <b>'+fmt(N)+'</b> مرتبہ۔</div>';
  const K=KB();if(K){h+='<div class="acard"><div class="ah">📗 قواعدِ عملیات میں '+pg('ق ص 70-74')+'</div><p class="ok">اوپر کے دونوں طریقے قواعد ص 70-71 میں بھی یہی ہیں (طریقہ دوم اور سوم)؛ کتاب کی مثال حسن 118 کے حظ 117، کفو 235، ختم 27730 اسی حساب سے نکلتے ہیں۔</p><b>طریقہ اول (صرف قواعد میں) '+pg('ق ص 70')+'</b><table><tr><th>نام</th><th>تعداد</th></tr>'+K.zakatQ1(L).map(r=>'<tr><td>'+r[0]+'</td><td>'+fmt(r[1])+'</td></tr>').join('')+'</table><table><tr><th>زکات</th><th>طریقہ</th><th>صفحہ</th></tr>'+K.ZAKAT_Q.map(r=>'<tr><td>'+r[0]+'</td><td>'+esc(r[1])+'</td><td>'+pg(r[2])+'</td></tr>').join('')+'</table>'+K.link('zakat')+'</div>'}
  o.innerHTML=h}
function splitRun(){const T=Math.floor(+$('spT').value),d=Math.floor(+$('spD').value),o=$('spOut');if(!T||!d){o.innerHTML='';return}
  const q=Math.floor(T/d),r=T%d;o.innerHTML='<p>'+(r?'پہلے '+r+' دن روزانہ <b>'+fmt(q+1)+'</b>، باقی '+(d-r)+' دن روزانہ <b>'+fmt(q)+'</b>':'ہر دن <b>'+fmt(q)+'</b>')+'۔ کل '+fmt(T)+' '+pg('ح۱ ص 116، ح۲ ص 75')+'</p>'}

/* ---------- عدد کی پہچان ---------- */
function idRun(){const s=$('idIn').value.trim(),o=$('idOut');if(!s){o.innerHTML='';return}const N=/^\d+$/.test(s)?+s:ab(s);
  const pl=['زحل','قمر','عطارد','زهره','شمس','مریخ','مشتری'][N%7];const EAST={'قمر':'مثلث','عطارد':'مربع','زهره':'مخمس','شمس':'مسدس','زحل':'مسبع (کتاب میں یوں چھپا)','مشتری':'مثمن'},WEST={'زحل':'مثلث','مشتری':'مربع','مریخ':'مخمس','شمس':'مسدس','زهره':'مسبع','عطارد':'مثمن','قمر':'متسع'};
  const days=digSum(N);
  o.innerHTML='<p>عدد: <b>'+fmt(N)+'</b></p>'+nqFacts(N,0)+'<table><tr><th>بات</th><th>نتیجہ</th><th>کتاب</th></tr>'+
  [['کوکب کا نقش (مشرقی)',EAST[pl]||'کتاب میں درج نہیں','ح۲ ص 179'],['کوکب کا نقش (مغربی)',WEST[pl],'ح۲ ص 179'],['روزانہ ورد (عدد × روزانہ نقش)',Number.isInteger(N/days)?fmt(N*N/days):'—','ح۲ ص 178'],
   ['عنصر کے لحاظ سے استعمال',{'خاکی':'پاک زمین یا ریت پر انگلی سے لکھ کر مٹائیں، یا جاری پانی میں ڈالیں','آبی':'جاری پانی میں ڈالیں','بادی':'میوہ دار درخت پر لٹکائیں','آتشی':'آگ یا تیز دھوپ میں رکھیں'}[['خاکی','آتشی','بادی','آبی'][N%4]],'ح۲ ص 180'],
   ['عدد کی قسم',adadQism(N),'ح۲ ص 17-18'],['جلالی یا جمالی','اعداد '+(N%2?'طاق: کتاب کے مطابق جلالی':'جفت: کتاب کے مطابق جمالی، سعد کاموں میں مؤثر'),'ح۲ ص 181'],['جملِ صغیر',mufrad(N)+' ('+['','ایقغ','بکر','جلش','دمت','ہنث','وسخ','زعذ','حفض','طصظ'][mufrad(N)]+')','ح۲ ص 14'],
   ['روزانہ تعداد (÷12، ÷7، ÷4 کا باقی × مرتبہ)',[12,7,4].map(d=>'÷'+d+' باقی '+(N%d||d)+' → '+[1,10,100,1000].map(m=>fmt((N%d||d)*m)).join('، ')).join('<br>'),'ح۱ ص 104']
  ].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+pg(r[2])+'</td></tr>').join('')+'</table>'}

/* ---------- حروف کا جدول ---------- */
function lettersTable(){let h='<table><tr><th>حرف</th><th>قمری</th><th>شمسی</th><th>ملفوظی</th><th>عنصر</th><th>ستارہ</th><th>قمری منزل</th><th>نظیرہ</th><th>موکل</th></tr>';
  ORDER.forEach((c,i)=>{h+='<tr><td><b>'+D(c)+'</b></td><td>'+V[c]+'</td><td>'+VS[c]+'</td><td>'+D(MALF[c])+' '+mv(c)+'</td><td>'+elemOf(c)+'</td><td>'+D(planetOf(c))+'</td><td>'+(i+1)+'. '+MANZIL[i]+'</td><td>'+D(ORDER[(i+14)%28])+'</td><td>'+L_MUAK[c]+'</td></tr>'});
  $('ltOut').innerHTML=h+'</table><p class="note">'+pg('ح۱ ص 9، 13، 24، 27، 35، 39، 96، 97، 102، 103')+' "؟" والے نام کتاب میں دھندلے ہیں۔ ح۱ ص 46 پر ستاروں کے حروف کی ایک اور ترتیب بھی ہے؛ یہاں ص 27 والی ہے۔ رموز ص 15 اور قواعد ص 46 میں یہی موکل جدول ہے؛ جن حروف میں فرق ہے وہ ملاپ صفحے پر ہیں۔</p>'+kLink('muakkil','موکلوں کا تینوں کتابوں سے ملاپ')}

/* ---------- وقت ---------- */
function timeTab(){const now=new Date(),wd=now.getDay(),pl=DAY_PL[wd];
  const K=KB(),kp=K&&K.plOf(pl),kd=K&&K.DAYMU[wd];
  let h='<div class="acard"><div class="ah">آج '+DAYS[wd]+': دن کا ستارہ '+D(pl)+' '+pg('ح۱ ص 59')+'</div>رنگ '+PL_INFO[pl][1]+'، بخور '+PL_INFO[pl][2]+'۔ اس وقت کون سی ساعت چل رہی ہے، یہ <a href="index.html">⏳ ساعات</a> صفحہ بتاتا ہے۔'+(kp?'<div class="wq">📗 <b>قواعدِ عملیات</b> '+pg('ق ص 47-48')+': '+D(pl)+' کا رنگ '+kp[2].rang+'، بخور '+kp[2].bukhur+'، دھات '+kp[2].dhat+'، موکل '+kp[2].mu+'۔ آج کا فرشتہ '+kd[1]+'، موکل علوی '+kd[2]+'، سفلی '+kd[3]+'۔<br><span class="mute">رنگ اور بخور دونوں کتابوں میں مختلف ہیں؛ جس کتاب کا عمل ہو اسی کی بات لیں۔</span></div>'+K.link('sitare'):'')+'</div>';
  h+='<div class="acard"><div class="ah">دن یا ساعت سے مثلث کا پہلا عدد '+pg('ح۲ ص 38')+'</div><table><tr><th>دن / ساعت</th><th>پہلے لکھیں</th></tr>'+[['اتوار / شمس',1],['پیر / قمر',2],['منگل / مریخ',3],['بدھ / عطارد',4],['جمعرات / مشتری',5],['جمعہ / زہرہ',6],['ہفتہ / زحل',7]].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table><p class="note">کتاب میں جمعہ اور زحل ایک ہی سطر میں چھپ گئے ہیں؛ خانوں کے کواکب (ص 38) کے حساب سے جمعہ 6 اور ہفتہ 7۔ مثلث کے خانوں کے کواکب: 1 شمس، 2 قمر، 3 مریخ، 4 عطارد، 5 مشتری، 6 زہرہ، 7 زحل، 8 راس، 9 ذنب۔</p></div>';
  h+='<div class="acard"><div class="ah">شرف کے وقت کون سا نقش '+pg('ح۲ ص 170-171')+'</div><table><tr><th>شرف</th><th>نقش</th></tr>'+[['قمر','مثلث'],['زحل (21 درجہ میزان)','مسدس'],['مشتری','مثمن'],['مریخ (زہرہ کی تثلیث کے ساتھ)','مسبع'],['زہرہ (قمر ثور یا سرطان میں)','مخمس'],['عطارد','مسبع'],['آفتاب','مطلوبہ اعداد، سونے کی لوح پر']].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table><p class="note">نقش اور فرشتے: مثلث عزرائیل (ہفتہ)، مربع اسرافیل (جمعرات)، مسبع جبرائیل (منگل)، مثمن میکائیل (بدھ)۔ بھلائی کے کام بڑھتے چاند اور سعد ساعت میں '+pg('ح۲ ص 171')+'۔ شرف کے درجے اور تاریخیں رموز صفحے کے "سیاروں کے اوقات" میں ہیں۔</p></div>';
  h+='<div class="acard"><div class="ah">کس نقش کا کون سا کوکب '+pg('ح۲ ص 179')+'</div>مشرقی: مثلث قمر، مربع عطارد، مخمس زہرہ، مسدس شمس، مسبع زحل (یوں چھپا)، مثمن مشتری۔<br>مغربی: مثلث زحل، مربع مشتری، مخمس مریخ، مسدس شمس، مسبع زہرہ، مثمن عطارد، متسع قمر۔<br>نقش اسی کوکب کے دن لکھیں۔</div>';
  $('tmOut').innerHTML=h}

/* ---------- وظائف کی گنتی ---------- */
const FATIHA=[['اتوار','الحمد للہ رب العالمین',582],['پیر','الرحمن الرحیم',618],['منگل','ملک یوم الدین',241],['بدھ','ایاک نعبد وایاک نستعین',836],['جمعرات','اہدنا الصراط المستقیم',1073],['جمعہ','صراط الذین انعمت علیہم',null],['ہفتہ','غیر المغضوب علیہم ولا الضالین',4203]];
const BISM='بسم اللہ الرحمن الرحیم';
function wzTab(){let h='<div class="acard"><div class="ah">سورۃ فاتحہ: ہر دن ایک آیت، اس کے اعداد جتنی بار '+pg('ح۱ ص 89-90')+'</div><table><tr><th>دن</th><th>آیت</th><th>ایپ کا حساب</th><th>کتاب</th></tr>'+
  FATIHA.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+fmt(ab(r[1]))+'</td><td>'+(r[2]?fmt(r[2]):'آخری ہندسہ دھندلا')+'</td></tr>').join('')+'</table><p class="note">شروع چاند میں اتوار سے؛ ہر دن اول آخر 7، 7 بار درود (پہلے دن 11)۔ "ملک" قرآنی املا میں الف کے بغیر گنا گیا۔</p></div>';
  const bl=lets(BISM);h+='<div class="acard"><div class="ah">عمل بسم اللہ، 19 دن '+pg('ح۱ ص 92-93')+'</div><table><tr><th>دن</th><th>حرف</th><th>تعداد</th></tr>'+bl.map((c,i)=>'<tr><td>'+(i+1)+'</td><td>'+D(c)+'</td><td>'+fmt(786+V[c])+'</td></tr>').join('')+'</table><p class="note">ہر دن کی تعداد = 786 + اس دن کے حرف کا عدد (کتاب کی جدول اسی سے بنتی ہے)۔</p></div>';
  $('wzStatic').innerHTML=h}
function wzRun(){const name=$('wzName').value.trim(),mother=$('wzMother').value.trim(),o=$('wzOut');if(!name){o.innerHTML='';return}
  const nv=ab(name),mvv=ab(mother),date=Math.floor(+$('wzDate').value)||0;let h='';
  h+='<div class="acard"><div class="ah">گم شدہ کی واپسی '+pg('ح۱ ص 90')+'</div>تاریخ '+(date||'—')+' + نام کے اعداد '+nv+' = <b>'+fmt(date+nv)+'</b> بار روزانہ، سورج نکلنے سے پہلے: "انی لاجد ریح یوسف لولا ان تفندون"، اول آخر 3، 3 بار درود، کھلے آسمان تلے۔</div>';
  let nh=nv+mvv,parts=['نام '+nv,'والدہ '+mvv];const st=$('wzStar').value;if(st){const sv=ab(st);nh+=sv;parts.push(D(st)+' '+sv)}if($('wzSihr').checked){nh+=ab('سحر');parts.push('سحر '+ab('سحر'))}
  const fpl=planetOf(lets(name)[0]);
  h+='<div class="acard"><div class="ah">دفعِ نحوست کی تعداد '+pg('ح۱ ص 133-134')+'</div>'+parts.join(' + ')+' = <b>'+fmt(nh)+'</b> مرتبہ روزانہ، 9 دن۔ شروع مریض کے ستارے کے دن سے: '+(fpl?D(fpl)+' ('+PL_INFO[fpl][3]+')':'—')+'۔ بخور تل، گھی، کافور۔</div>';
  /* اسم عجیب ح۱ ص 101 */
  const L=lets(name),cand=NAMES.filter(x=>lets(x).length===L.length).sort((a,b)=>(b==='مغنی'?1:0)-(a==='مغنی'?1:0));const ajE=$('wzAjib'),ajV=ajE?ajE.value:'',pick=ajV&&cand.includes(ajV)?ajV:cand[0];
  if(cand.length){const A=lets(pick),mix=[];for(let i=0;i<L.length;i++){mix.push(A[i],L[i])}
    const mz=mix.join(''),val=ab(mz),mu=[];for(let i=0;i<mix.length;i+=3){let t=mix.slice(i,i+3);if(t.length<3)t=t.concat(mix.slice(0,3-t.length));mu.push(D(joinSuf(t.join(''),'ائیل')))}
    h+='<div class="acard"><div class="ah">اسمِ عجیب '+pg('ح۱ ص 101')+'</div>اسم چنیں: <select id="wzAjib">'+cand.map(x=>'<option'+(x===pick?' selected':'')+'>'+x+'</option>').join('')+'</select>سطرِ ممزوجہ: <b>'+sp(D(mz))+'</b> = '+fmt(val)+'<br>موکلات: '+mu.join('، ')+'<br>روزانہ '+fmt(val)+' بار، کل '+mix.length+' دن؛ عروجِ ماہ میں پیر، بدھ، جمعرات یا جمعہ سے، ساعتِ مشتری، قمر یا شمس میں۔ مثلث بادی چال میں '+fmt(val)+' بھریں۔<br>پڑھنے کا صیغہ: اَجیبوا '+mu.map(x=>'یا '+x).join(' ')+' بحقِّ یا '+pick+'</div>'}
  else h+='<p class="note">اسمِ عجیب کے لیے کتاب کی فہرست میں '+L.length+' حروف والا اسم نہیں ملا۔</p>';
  o.innerHTML=h;const s=$('wzAjib');if(s)s.addEventListener('change',wzRun)}
/* جفر خافیہ ح۱ ص 100-101 */
function jkRun(){const s=$('jkIn').value.trim(),o=$('jkOut');if(!s){o.innerHTML='';return}
  const L=[...new Set(lets(s))];const prev={};document.querySelectorAll('.jkSel').forEach(e=>prev[e.dataset.c]=e.value);
  let tot=0,picks=[];let h='<p>مکرر حروف کاٹ کر: <b>'+sp(D(L.join('')))+'</b></p><table><tr><th>حرف</th><th>اسم</th><th>عدد</th></tr>';
  const PREF=['مومن','لطیف','اللہ','زکی','تواب'];L.forEach(c=>{const cand=NAMES.filter(x=>lets(x)[0]===c).sort((a,b)=>(PREF.includes(b)?1:0)-(PREF.includes(a)?1:0));if(!cand.length){h+='<tr><td>'+D(c)+'</td><td colspan="2">کتاب کی فہرست میں اس حرف سے اسم نہیں</td></tr>';return}
    const p=prev[c]&&cand.includes(prev[c])?prev[c]:cand[0];tot+=ab(p);picks.push(p);
    h+='<tr><td>'+D(c)+'</td><td><select class="jkSel" data-c="'+c+'">'+cand.map(x=>'<option'+(x===p?' selected':'')+'>'+x+'</option>').join('')+'</select></td><td>'+ab(p)+'</td></tr>'});
  h+='</table><p>میزان <b>'+fmt(tot)+'</b>: بعد نمازِ فجر روزانہ '+fmt(tot)+' بار، اول آخر 11 بار درود۔ دن: '+String(tot).split('').join('+')+' = <b>'+digSum(tot)+'</b>۔ قمری مہینے کے شروع سے۔<br>صیغہ: '+picks.map(x=>'یا '+x).join(' ')+'</p>';
  o.innerHTML=h;document.querySelectorAll('.jkSel').forEach(e=>e.addEventListener('change',jkRun))}
/* دعوتِ حروف ح۱ ص 105-106 */
function dhRun(){const s=$('dhIn').value.trim(),o=$('dhOut');if(!s){o.innerHTML='';return}const c=lets(s)[0];if(!c){o.innerHTML='';return}
  const el=elemOf(c),m=mv(c),md=m<28?m:(m%28||28),ml=ORDER[md-1],mm=mv(ml);
  o.innerHTML='<table><tr><th>طریقہ</th><th>نتیجہ</th></tr>'+
  [['پہلا حرف',D(c)+' ('+D(MALF[c])+')، '+el],['طالع (اسی عنصر کے برج)',EL_INFO[el][2]],['زبریہ: روزانہ (40 دن)',[1,10,100,1000].map(x=>fmt(m*x)).join(' یا ')],['موکل',L_MUAK[c]+' اور '+D(joinSuf(c,'ائیل'))],
   ['بینہ: آخری اسم جس کا عدد '+m+' ہو',namesLine(m,4)],['مداریہ: '+m+(m<28?' (28 سے کم، تقسیم نہیں)':' ÷ 28 باقی '+md)+' → '+D(ml),D(MALF[ml])+' '+mm+' → روزانہ '+[1,10,100,1000].map(x=>fmt(mm*x)).join(' یا ')],
   ['مجموعہ',fmt(m)+' + '+fmt(mm)+' = '+fmt(m+mm)+' → '+[1,10,100,1000].map(x=>fmt((m+mm)*x)).join(' یا ')]
  ].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table><p class="note">ترتیب: ایک چلہ زبریہ، پھر بینہ، پھر مجموعہ؛ ہر دعوت چار چلّوں پر ختم '+pg('ح۱ ص 105-106')+'۔</p>'}
/* عناصر کی سطر ح۱ ص 102 */
function elRun(){const s=$('elIn').value.trim(),o=$('elOut');if(!s){o.innerHTML='';return}const L=lets(s);const g={};Object.keys(ELEM).forEach(e=>g[e]=L.filter(c=>ELEM[e].includes(c)));
  const tot=e=>g[e].reduce((a,c)=>a+V[c],0),ord=Object.keys(ELEM).filter(e=>g[e].length).sort((a,b)=>tot(b)-tot(a)),line=ord.map(e=>g[e].join('')).join(''),top=ord[0],f=line[0];
  const nm=NAMES.find(x=>lets(x)[0]===f);
  o.innerHTML='<table><tr><th>عنصر</th><th>حروف</th><th>اعداد</th></tr>'+ord.map(e=>'<tr><td>'+e+'</td><td>'+sp(D(g[e].join('')))+'</td><td>'+tot(e)+'</td></tr>').join('')+'</table><p>سطر: <b>'+sp(D(line))+'</b> = '+fmt(ab(line))+'<br>غالب عنصر <b>'+top+'</b>: '+top+' نقش، منہ '+EL_INFO[top][1]+' کی طرف، فرشتہ '+EL_INFO[top][0]+'۔<br>پہلا حرف '+D(f)+' → اسم '+(nm?'یا '+nm+' ('+ab(nm)+')':'—')+'۔<br>وقت: عطارد اور مشتری کا قران، یا ان کی تثلیث یا تسدیس۔</p><p class="note">کتاب کی مثال (احمد بن بانو، ملازمت) میں نقش کا عدد 2186 چھپا ہے جبکہ سطر کا جوڑ 630 بنتا ہے؛ یہ فرق کتاب سے صاف نہیں '+pg('ح۱ ص 102')+'۔ نقش ساز میں سطر کا عدد ڈال کر '+top+' چال سے مربع بنا سکتے ہیں۔</p>'}

/* ---------- مثلث کی خاص قسمیں ---------- */
const MS_TYPES={
  harfi:['حرفی مثلث (اعداد کی جگہ حروف)','ح۲ ص 30'],
  batn:['مثلث خالی البطن (بیچ کا خانہ خالی)','ح۱ ص 118-121'],
  wast:['مثلث خالی الوسط (8 خانے، ضرب والی چال)','ح۲ ص 65-66'],
  khatam:['خاتمِ سلیمانی (7 خانے)','ح۲ ص 66-68'],
  barni:['مثلث برنیہ (اپنا نام اور مقصد نقش کے اندر)','ح۲ ص 59-61'],
  kit3:['مثلث ذوالکتابہ (اسم کے تین ٹکڑے سرِ لوح)','ح۲ ص 71']};
function msInit(){const s=$('msType');Object.keys(MS_TYPES).forEach(k=>s.add(new Option(MS_TYPES[k][0],k)));s.value='batn';
  s.addEventListener('change',msOpts);$('msGo').addEventListener('click',msRun);
  $('msText').addEventListener('input',()=>{const v=ab($('msText').value);$('msN').value=v||''});msOpts()}
function msOpts(){const t=$('msType').value;$('msBarni').hidden=t!=='barni';$('msKit').hidden=t!=='kit3';$('msNbox').hidden=t==='kit3';$('msOut').innerHTML=''}
function msNum(id){const s=$(id).value.trim();return /^\d+$/.test(s)?+s:ab(s)}
function msCell(x,harf){if(x==null)return '';if(typeof x==='string')return x;return harf?'<b>'+D(bigFirst(x))+'</b><br><span class="mute">'+fmt(x)+'</span>':fmt(x)}
/* 3×3 grid of chāl positions (visual, left to right), value per position */
function msGrid(lay,val){return lay.map(r=>r.map(p=>p===0?null:val[p]))}
function msLines(G,names){const L=[];const v=(r,c)=>G[r][c];
  const add=(nm,cells)=>{if(cells.some(x=>typeof x!=='number'))return;L.push([nm,cells.reduce((a,b)=>a+b,0)])};
  if(names.includes('rows'))G.forEach((r,i)=>add('سطر '+(i+1),r));
  if(names.includes('cols'))for(let c=G[0].length-1;c>=0;c--)add('کالم '+(G[0].length-c),G.map(r=>r[c]));
  if(names.includes('d1'))add('وتر (اوپر بائیں سے)',[v(0,0),v(1,1),v(2,2)]);
  if(names.includes('d2'))add('وتر (اوپر دائیں سے)',[v(0,2),v(1,1),v(2,0)]);
  if(names.includes('sides')){add('اوپر کی طرف',G[0]);add('نیچے کی طرف',G[2]);add('دائیں طرف',G.map(r=>r[2]));add('بائیں طرف',G.map(r=>r[0]))}
  return L}
function msReport(L,N){const bad=L.filter(x=>x[1]!==N);return bad.length?'<p class="bad">✗ یہ پورے نہیں: '+bad.map(x=>x[0]+' = '+fmt(x[1])).join('، ')+'</p>':'<p class="ok">✓ '+L.map(x=>x[0]).join('، ')+': سب '+fmt(N)+'</p>'}
function msDup(vals){const v=vals.filter(x=>typeof x==='number');return new Set(v).size!==v.length||v.some(x=>x<=0)}
function msTable(G,harf,cls){return '<table class="nq" dir="ltr">'+G.map(r=>'<tr>'+r.map(x=>'<td'+(x==null?' style="background:#f3efe2"':'')+'>'+msCell(x,harf)+'</td>').join('')+'</tr>').join('')+'</table>'}
function msRun(){const t=$('msType').value,o=$('msOut'),harf=$('msHarf').checked;let N=Math.floor(+$('msN').value);
  const src=MS_TYPES[t];let h='<div class="acard"><div class="ah">'+src[0]+' '+pg(src[1])+'</div>';
  const need=()=>{o.innerHTML='<p class="bad">پہلے اسم، آیت یا عدد لکھیں۔</p>'};
  if(t==='harfi'||t==='batn'){if(!N||N<15){if(!N)return need();o.innerHTML='<p class="bad">مثلث کے لیے عدد کم از کم 15 ہو۔</p>';return}
    const a=Math.floor((N-12)/3),r=(N-12)%3,from=r?10-3*r:99,val={};for(let k=1;k<=9;k++)val[k]=a+k-1+(k>=from?1:0);
    const lay=[[4,9,2],[3,t==='batn'?0:5,7],[8,1,6]],G=msGrid(lay,val);
    if(t==='batn')G[1][1]='<span class="mute">اَجیبوا بما امرتکم بہ<br>+ مطلب</span>';
    h+=msTable(G,harf||t==='harfi');
    h+='<div class="az">'+fmt(N)+' − 12 = '+fmt(N-12)+'؛ ÷ 3 = '+fmt(a)+(r?'، باقی '+r+' (خانہ '+from+' سے آخر تک ایک کا اضافہ، ح۱ ص 48-49)':'، باقی کچھ نہیں')+'۔ خانہ اول میں '+fmt(a)+'، پھر ایک ایک بڑھا کر۔'+
      (t==='batn'?'<br>بیچ کا خانہ (خانہ 5 = '+fmt(val[5])+') نہیں لکھا جاتا؛ وہاں "اَجیبوا بما امرتکم بہ" اور مطلب لکھیں۔ چاروں طرف ضلع "قولہ الحق ولہ الملک" اور فرشتے جبرائیل، میکائیل، اسرافیل، عزرائیل۔ موکل: عدد کے حروف (چھوٹے سے بڑا) + ائیل = <b>'+D(joinSuf(smallFirst(N),'ائیل'))+'</b> (کتاب کی مثال: انار 252 → بنرائیل)۔':
       '<br>کتاب کی مثال: سورتوں کی تعداد 114 → خانہ اول 34 = ل د؛ ہر عدد اس کے ابجدی حروف میں (بڑا حرف پہلے)۔')+'</div>';
    const L=msLines(G,t==='batn'?['sides']:['rows','cols','d1','d2']);h+=msReport(L,N);if(msDup(Object.values(val)))h+='<p class="bad">✗ کچھ اعداد دہرا گئے۔</p>'}
  else if(t==='wast'){if(!N)return need();if(N<12){o.innerHTML='<p class="bad">عدد کم از کم 12 ہو۔</p>';return}
    const q=Math.floor(N/12),R=N%12,val={};for(let k=1;k<=8;k++)val[k]=k*q+(k>=6?R:0);
    const G=msGrid([[3,8,1],[7,0,5],[2,4,6]],val);G[1][1]='<span class="mute">اسم یا مطلب</span>';h+=msTable(G,harf);
    h+='<div class="az">'+fmt(N)+' ÷ 12 = '+fmt(q)+'، باقی '+R+'۔ چال کے ہر مقام k پر k × '+fmt(q)+(R?'، اور مقام 6، 7، 8 میں باقی '+R+' کا اضافہ':'')+'۔ کتاب کی مثالیں: یا وہاب 14 → 3، 10، 1 / 9، 5 / 2، 4، 8؛ لوح بدوح 20 (ح۲ ص 66)۔</div>';
    h+=msReport(msLines(G,['sides']),N);if(msDup(Object.values(val)))h+='<p class="bad">✗ کچھ اعداد دہرا گئے یا صفر آیا؛ اتنے چھوٹے عدد کے لیے یہ چال کام نہیں کرتی۔</p>'}
  else if(t==='khatam'){if(!N)return need();if(N<14){o.innerHTML='<p class="bad">خاتمِ سلیمانی کے لیے عدد کم از کم 14 ہو (ح۲ ص 67)۔</p>';return}
    let p,how;if(N%3===0&&N>=21){const s=N/3;p={1:1,2:2,3:3,7:s-1,6:s-2,5:s-3,4:N-s};how='عدد عدل '+fmt(N)+' ÷ 3 = '+fmt(s)+'؛ باہر کے آمنے سامنے جوڑے (1، '+fmt(s-1)+')، (2، '+fmt(s-2)+')، (3، '+fmt(s-3)+') ہر ایک '+fmt(s)+'؛ مرکز '+fmt(N)+' − '+fmt(s)+' = '+fmt(N-s)+'۔ کتاب کی مثال: آدم 45 → مرکز 30 (ح۲ ص 68)۔'}
    else{p={1:1,2:2,3:3,5:4,6:5,7:6,4:N-7};how='باہر 1 سے 6 تک، آمنے سامنے جوڑے ہر ایک 7؛ مرکز '+fmt(N)+' − 7 = '+fmt(N-7)+'۔ کتاب کی مثال: 15 → مرکز 8 (ح۲ ص 67، دفعہ 167)۔'}
    const G=[[null,p[1],null],[p[2],null,p[5]],[null,p[4],null],[p[3],null,p[6]],[null,p[7],null]];
    h+='<table class="nq" dir="ltr">'+G.map(r=>'<tr>'+r.map(x=>'<td'+(x==null?' style="border:0;background:none"':'')+'>'+msCell(x,harf)+'</td>').join('')+'</tr>').join('')+'</table>';
    h+='<p class="mute">شکل: دو تکونیں ایک دوسرے میں؛ اوپر، اوپر بائیں، نیچے بائیں، مرکز، اوپر دائیں، نیچے دائیں، نیچے۔ تین سیدھی لکیریں مرکز سے گزرتی ہیں۔</p><div class="az">'+how+'</div>';
    if(msDup(Object.values(p))){o.innerHTML='<p class="bad">اس عدد سے خانے دہرا جاتے ہیں؛ بڑا عدد لیں۔</p>';return}
    const L=[['اوپر سے نیچے',p[1]+p[4]+p[7]],['اوپر بائیں سے نیچے دائیں',p[2]+p[4]+p[6]],['نیچے بائیں سے اوپر دائیں',p[3]+p[4]+p[5]]];h+=msReport(L,N)}
  else if(t==='barni'){if(!N)return need();const tt=msNum('msSelf'),m=msNum('msGoal');if(!tt||!m){o.innerHTML='<p class="bad">اپنا نام اور مقصد کی چیز دونوں لکھیں۔</p>';return}
    const c8=N-(m+tt);let val={1:m,2:m+1,3:m+2,4:tt-2,5:tt-1,6:tt,8:c8,7:c8-1,9:c8+1},how;
    if(!msDup(Object.values(val)))how='خانہ 1، 2، 3: مقصد کا عدد '+fmt(m)+' سے؛ خانہ 4، 5، 6: آپ کے نام کا عدد اس طرح کہ '+fmt(tt)+' خانہ 6 میں؛ خانہ 8 = '+fmt(N)+' − ('+fmt(m)+' + '+fmt(tt)+') = '+fmt(c8)+'؛ خانہ 7 ایک کم، خانہ 9 ایک زیادہ۔ اس طریقے میں تقسیم نہیں، اس لیے کسر کا مسئلہ نہیں۔ کتاب کی مثال: احمد 53، زر 207، یا غنی 1060 (ح۲ ص 61، دفعہ 146)۔';
    else if(tt%3===0&&m%3===0){const a=tt/3,b=m/3,c7=N-(a+1)-(b+2);val={1:a,2:a+1,3:a+2,4:b,5:b+1,6:b+2,7:c7,8:c7+1,9:c7+2};
      how='پورے اعداد سے خانے دہرا جاتے، اس لیے کتاب کا پہلا طریقہ (دفعہ 144-145) لگایا: آپ کے نام کا ثلث '+fmt(a)+' خانہ 1، 2، 3 میں؛ مقصد کا ثلث '+fmt(b)+' خانہ 4، 5، 6 میں؛ خانہ 7 = '+fmt(N)+' − ('+fmt(a+1)+' + '+fmt(b+2)+') = '+fmt(c7)+'، پھر خانہ 8 اور 9 میں ایک ایک بڑھا کر۔ کتاب کی مثال: لطیف 129، زر 207، یا منعم 200 (ح۲ ص 60)۔'}
    if(!how||msDup(Object.values(val))){o.innerHTML='<p class="bad">اس عدد کے ساتھ خانے دہرا جاتے ہیں یا منفی آتے ہیں۔ کتاب کے دونوں طریقے نہیں بیٹھتے: یا تو اسم یا آیت کا عدد نام اور مقصد کے جوڑ سے بڑا ہو، یا نام اور مقصد دونوں کے اعداد 3 پر پورے تقسیم ہوں (ح۲ ص 60-61)۔</p>';return}
    const G=msGrid([[8,1,6],[3,5,7],[4,9,2]],val);h+=msTable(G,harf);
    h+='<div class="az">'+how+'</div>';
    h+=msReport(msLines(G,['rows','cols','d1']),N)+'<p class="note">کتاب کے مطابق اس چال میں دوسرا وتر پورا نہیں اترتا۔ یہ نقش صرف اپنے نام اور کسی چیز یا کام (رزق، زر، ملازمت) کے لیے ہے؛ کسی دوسرے شخص کا نام ڈالنے والے حصے ایپ میں شامل نہیں۔</p>'}
  else if(t==='kit3'){const P=$('msPieces').value.split(/[،,\n]+/).map(s=>s.trim()).filter(Boolean);if(P.length!==3){o.innerHTML='<p class="bad">تین ٹکڑے چاہییں، '+P.length+' ملے۔ ٹکڑوں کے بیچ کاما لگائیں۔</p>';return}
    const nv=P.map(s=>/^\d+$/.test(s)?+s:ab(s)),a=nv[0],b=nv[1],c=nv[2];N=a+b+c;
    if(N%3){o.innerHTML='<p class="bad">تینوں ٹکڑوں کا جوڑ '+fmt(N)+' ہے، جو 3 پر پورا تقسیم نہیں ہوتا۔ کتاب کی شرط کے مطابق اس قاعدے سے نقش نہیں بنتا؛ ٹکڑے بدل کر دیکھیں (مثلاً "یا" یا "ال" بڑھا کر، ح۲ ص 72)۔</p>';return}
    const mm=N/3,bl=N-a-mm,br=N-c-mm,G=[[c,b,a],[N-c-bl,mm,N-a-br],[bl,N-mm-b,br]];
    h+='<table class="nq" dir="ltr"><tr>'+[2,1,0].map(i=>'<td><b>'+D(P[i])+'</b><br><span class="mute">'+fmt(nv[i])+'</span></td>').join('')+'</tr>'+G.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+msCell(x,harf)+'</td>').join('')+'</tr>').join('')+'</table>';
    h+='<div class="az">میزان '+fmt(N)+'؛ ثلث '+fmt(mm)+' بیچ کے خانے میں؛ نیچے بیچ = '+fmt(N)+' − '+fmt(mm)+' − '+fmt(b)+'؛ کونوں اور باقی خانوں میں جو کم ہو وہ '+fmt(N)+' سے نکال کر۔ کتاب کی مثال: مالک، الملک، المجید = 300 (ح۲ ص 71)۔</div>';
    h+=msReport(msLines(G,['rows','cols','d1','d2']),N);if(msDup(G.flat()))h+='<p class="bad">✗ کچھ اعداد دہرا گئے یا منفی آئے۔</p>'}
  h+='</div>';o.innerHTML=h}

/* ---------- مربع اور بڑے نقش (ح۲ ص 91-93، 100، 118-120، 162-169) ---------- */
/* چالیں دائیں سے بائیں (کتاب کی طرح)؛ خانہ [سطر، کالم] بھی دائیں سے */
const ASMA_KINDS={
  watri:['اسماء وتری (حروف وتر پر)',[[8,13,3,10],[11,2,16,5],[14,7,9,4],[1,12,6,15]],[[0,0],[1,1],[2,2],[3,3]],'صبور'],
  sar:['اسماء سرِ لوح (حروف اوپر کی سطر میں)',[[1,14,11,8],[12,7,2,13],[6,9,16,3],[15,4,5,10]],[[0,0],[0,1],[0,2],[0,3]],'ر، ب، ہب، لی'],
  qalb:['اسماء قلبِ لوح (حروف بیچ کے چار خانوں میں)',[[2,13,12,7],[11,8,1,14],[5,10,15,4],[16,3,6,9]],[[1,1],[1,2],[2,1],[2,2]],'مانع'],
  zer:['اسماء زیرِ لوح (حروف نیچے کی سطر میں)',[[1,14,11,8],[12,7,2,13],[6,9,16,3],[15,4,5,10]],[[3,0],[3,1],[3,2],[3,3]],'لطیف'],
  gosha:['اسماء گوشہ ہائے لوح (حروف چاروں کونوں میں)',[[4,15,10,5],[9,6,3,16],[7,12,13,2],[14,1,8,11]],[[0,0],[0,3],[3,0],[3,3]],'وکیل']};
const MUD_PRESETS=[ /* ح۲ ص 118-120؛ اعداد کتاب کے مطابق */
  ['حصولِ عزت (شرفِ شمس)',[['و',6],['تعز',477],['من',90],['تشاء',702]]],
  ['حصولِ دولت (شرفِ مشتری)',[['نغنیہم',1115],['اللہ',66],['من',90],['فضلہ',915]],'نغنیہم کا ابجد 1155 بنتا ہے، کتاب نے 1115 لکھا اور اندر کے اعداد بھی اسی سے بنائے؛ یہاں کتاب کا عدد لیا ہے۔'],
  ['فتح و نصرت (شرفِ مریخ)',[['نصر',340],['من اللہ',156],['وفتح',494],['قریب',312]]],
  ['صلح',[['وا',7],['صلحوا',135],['بین',62],['اخویکم',677]]],
  ['امن و حفاظت',[['وجعلنا',160],['من بین',152],['ایدیہم',70],['سدا',65]]],
  ['شفائے امراض (شرفِ عطارد)',[['وننزل',143],['من القرآن',472],['ما',41],['ہو شفاء',392]]],
  ['محافظت',[['وا',7],['نالہ',86],['لحا',39],['فظون',1036]]],
  ['قضائے حاجت',[['حاجۃ',412],['فی نفس',280],['یعقوب',188],['قضاہا',907]]],
  ['طلبِ علم',[['تؤتی',816],['الملک',121],['من',90],['تشاء',702]]],
  ['ادائیگیِ قرض و رزق (دفعہ 260، مربع)',[['ان تقرضوا اللہ قرضا حسنا',2843],['یضعفہ لکم ویغفر لکم',2441],['واللہ شکور حلیم',686],['عالم الغیب والشہادۃ العزیز الحکیم',2164]],'وقت کتاب کے مطابق: ساعتِ مشتری، جمعرات، چاند بڑھتا ہوا (ح۲ ص 93)۔']];
function mrPieces(txt){return txt.split(/[،,\n]+/).map(s=>s.trim()).filter(Boolean).map(s=>{const m=s.match(/^(.*?)\s*\((\d+)\)\s*$/);if(m)return [m[1].trim()||m[2],+m[2]];return /^\d+$/.test(s)?[s,+s]:[s,ab(s)]})}
/* ٹکڑے دیے ہوئے خانوں میں؛ ہر دور (4 خانے) میں ایک ٹکڑا؛ باقی خانے اسی ٹکڑے سے ایک ایک بڑھا کر */
function mrKitab(chal,cells,P){const off={},grp=o=>Math.ceil(o/4);
  for(let i=0;i<4;i++){const [r,c]=cells[i],o=chal[r][c],g=grp(o);if(off[g]!=null)return null;off[g]=P[i][1]-o}
  if(Object.keys(off).length!==4)return null;
  const G=chal.map((row,r)=>row.map((o,c)=>{const k=cells.findIndex(x=>x[0]===r&&x[1]===c);return k>=0?{p:P[k]}:o+off[grp(o)]}));return G}
function mrShow(G){/* دائیں سے بائیں کو بائیں سے دائیں تصویر میں */
  return '<table class="nq" dir="ltr">'+G.map(r=>'<tr>'+r.slice().reverse().map(x=>'<td>'+(typeof x==='object'?'<b>'+D(x.p[0])+'</b><br><span class="mute">'+fmt(x.p[1])+'</span>':fmt(x))+'</td>').join('')+'</tr>').join('')+'</table>'}
function mrNum(G){return G.map(r=>r.map(x=>typeof x==='object'?x.p[1]:x))}
function mrCheck(G,N){const n=G.length,L=[];for(let i=0;i<n;i++){L.push(['سطر '+(i+1),G[i].reduce((a,b)=>a+b,0)]);L.push(['کالم '+(i+1),G.reduce((a,r)=>a+r[i],0)])}
  L.push(['وتر',G.reduce((a,r,i)=>a+r[i],0)]);L.push(['دوسرا وتر',G.reduce((a,r,i)=>a+r[n-1-i],0)]);
  const bad=L.filter(x=>x[1]!==N),dup=new Set(G.flat()).size!==n*n;
  return (bad.length?'<p class="bad">✗ یہ پورے نہیں: '+bad.map(x=>x[0]+' = '+fmt(x[1])).join('، ')+'</p>':'<p class="ok">✓ ہر سطر، کالم اور دونوں وتر '+fmt(N)+'</p>')+(dup?'<p class="bad">✗ کچھ اعداد دہرا گئے؛ ٹکڑے بدل کر دیکھیں۔</p>':'')}
function mrRing(G){/* گول لوح: باہر 12، اندر 4 (ح۲ ص 118) */
  const val=(r,c)=>{const x=G[r][c];return typeof x==='object'?D(x.p[0]):fmt(x)};
  const outer=[[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1]],inner=[[1,1],[1,2],[2,2],[2,1]];
  let s='<svg viewBox="-160 -160 320 320" style="max-width:320px;display:block;margin:8px auto" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle"><circle r="150" fill="#fff" stroke="#1f5f4a"/><circle r="80" fill="#fffdf7" stroke="#1f5f4a"/>';
  for(let k=0;k<12;k++){const a=(-60+k*30)*Math.PI/180;s+='<line x1="'+(80*Math.cos(a)).toFixed(1)+'" y1="'+(80*Math.sin(a)).toFixed(1)+'" x2="'+(150*Math.cos(a)).toFixed(1)+'" y2="'+(150*Math.sin(a)).toFixed(1)+'" stroke="#d9d2bf"/>';
    const b=(-45+k*30)*Math.PI/180,[r,c]=outer[k];s+='<text x="'+(115*Math.cos(b)).toFixed(1)+'" y="'+(115*Math.sin(b)+3).toFixed(1)+'">'+val(r,c)+'</text>'}
  s+='<line x1="-80" y1="0" x2="80" y2="0" stroke="#d9d2bf"/><line x1="0" y1="-80" x2="0" y2="80" stroke="#d9d2bf"/>';
  [[40,-40],[-40,-40],[-40,40],[40,40]].forEach((p,k)=>{const [r,c]=inner[k];s+='<text x="'+p[0]+'" y="'+(p[1]+3)+'">'+val(r,c)+'</text>'});
  return s+'</svg><p class="mute">باہر کا حلقہ اوپر دائیں سے گھڑی کی سمت، اندر کے چار خانے بیچ کے۔ ٹکڑوں کی لمبی عبارت لوح پر اوپر کی چار قاشوں میں لکھی جاتی ہے۔</p>'}
/* صد در صد (نصف الدور، دوازدہ جمالی کی طرح، ح۲ ص 162، 165) */
function sadGen(n){const S=n*n,B=n/4,P=[[['k',1],['b',6],['b',3],['k',8]],[['b',4],['k',7],['k',2],['b',5]],[['k',6],['b',1],['b',8],['k',3]],[['b',7],['k',4],['k',5],['b',2]]];
  const G=Array.from({length:n},()=>new Array(n));
  for(let band=0;band<B;band++)for(let col=0;col<B;col++){const m=band*B+col+1;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const [t,a]=P[i][j];G[band*4+i][col*4+j]=t==='k'?8*(m-1)+a:S-8*m+a}}
  return G} /* دائیں سے بائیں */
let SAD=null;
function sadFind(x){for(let r=0;r<100;r++){const c=SAD[r].indexOf(x);if(c>=0)return [r,c]}return null}
function sadWhere(x){const p=sadFind(x);if(!p)return '—';const [r,c]=p,m=Math.floor(r/4)*25+Math.floor(c/4)+1;return 'سطر '+(r+1)+'، دائیں سے خانہ '+(c+1)+' (مربع نمبر '+m+')'}
function mrInit(){const t=$('mrType');[['asma','الواح الاسماء (اسم کے حروف مربع میں)'],['kit','ذوالکتابت مربع اور گول لوحیں (آیت کے ٹکڑے)'],['sad','صد در صد 100×100 (لوحِ کاویانی)']].forEach(x=>t.add(new Option(x[1],x[0])));
  const k=$('mrKind');Object.keys(ASMA_KINDS).forEach(x=>k.add(new Option(ASMA_KINDS[x][0],x)));
  const p=$('mrPreset');p.add(new Option('اپنے ٹکڑے لکھیں','-1'));MUD_PRESETS.forEach((x,i)=>p.add(new Option(x[0],i)));
  t.addEventListener('change',mrOpts);k.addEventListener('change',()=>{$('mrPieces').placeholder='مثلاً: '+ASMA_KINDS[k.value][3]});
  p.addEventListener('change',()=>{const i=+p.value;if(i>=0)$('mrPieces').value=MUD_PRESETS[i][1].map(x=>x[0]+' ('+x[1]+')').join('، ')});
  $('mrGo').addEventListener('click',mrRun);mrOpts()}
function mrOpts(){const t=$('mrType').value;$('mrAsma').hidden=t!=='asma';$('mrKit').hidden=t!=='kit';$('mrPiecesBox').hidden=t==='sad';$('mrSad').hidden=t!=='sad';$('mrOut').innerHTML='';
  if(t==='asma')$('mrPieces').placeholder='مثلاً: '+ASMA_KINDS[$('mrKind').value][3]}
function mrRun(){const t=$('mrType').value,o=$('mrOut');let h='<div class="acard">';
  if(t==='asma'||t==='kit'){let txt=$('mrPieces').value.trim();if(!txt){o.innerHTML='<p class="bad">پہلے اسم یا چار ٹکڑے لکھیں۔</p>';return}
    let P=mrPieces(txt);if(P.length===1){const L=lets(P[0][0]);if(L.length===4)P=L.map(c=>[c,V[c]])}
    if(P.length!==4){o.innerHTML='<p class="bad">چار حروف والا اسم، یا کاما سے الگ چار ٹکڑے چاہییں؛ '+P.length+' ملے۔</p>';return}
    const kind=t==='asma'?ASMA_KINDS[$('mrKind').value]:['ذوالکتابت مربع (آتشی چال، ترفع تنزل)',ASMA_KINDS.sar[1],ASMA_KINDS.sar[2]];
    const G=mrKitab(kind[1],kind[2],P),N=P.reduce((a,b)=>a+b[1],0);
    h+='<div class="ah">'+kind[0]+'، وفق '+fmt(N)+' '+pg(t==='asma'?'ح۲ ص 99-100':'ح۲ ص 91-93، 118-120')+'</div>'+mrShow(G);
    h+='<div class="az">ہر ٹکڑا اپنے دور (چار خانوں) میں بیٹھتا ہے اور اسی دور کے باقی خانے چال کے مطابق ایک ایک بڑھا یا گھٹا کر (ح۲ ص 91، 100)۔ ٹکڑے: '+P.map(x=>D(x[0])+' '+fmt(x[1])).join('، ')+'۔</div>';
    h+=mrCheck(mrNum(G),N);
    if(t==='kit'){const i=+$('mrPreset').value;if($('mrRound').checked)h+=mrRing(G);if(i>=0&&MUD_PRESETS[i][2])h+='<p class="note">'+MUD_PRESETS[i][2]+'</p>';
      h+='<p class="note">گول لوح کتاب کے مطابق کوکب کے شرف میں لکھی جاتی ہے: شمس عزت، مشتری دولت، زہرہ عام مقبولیت، عطارد شفا و علم، مریخ فتح و حفاظت، زحل جائیداد (ح۲ ص 118)۔</p>'}}
  else{if(!SAD)SAD=sadGen(100);const T=500050;let ok=true;for(let i=0;i<100;i++){let r=0,c=0;for(let j=0;j<100;j++){r+=SAD[i][j];c+=SAD[j][i]}if(r!==T||c!==T)ok=false}
    let d1=0,d2=0;for(let i=0;i<100;i++){d1+=SAD[i][i];d2+=SAD[i][99-i]}ok=ok&&d1===T&&d2===T;
    h+='<div class="ah">صد در صد، 1 سے 10,000 تک '+pg('ح۲ ص 162، 165-169')+'</div><p class="'+(ok?'ok':'bad')+'">'+(ok?'✓ ایپ نے پوری لوح بنا کر جانچی: 100 سطریں، 100 کالم اور دونوں وتر سب 500,050':'✗ جانچ پوری نہیں اتری')+'</p>';
    h+='<div class="az">طریقہ سوم "نصف الدور" (کتاب کے مطابق سب سے بہتر): لوح کو 625 مربعوں (4×4) میں بانٹ کر ہر مربع کے پہلے 8 خانے 1، 2، 3 … سے بھرے، آخری مربع سے لوٹ کر باقی 8 خانے؛ بالکل دوازدہ جمالی کی طرح (ح۲ ص 162)۔ مربع نمبر دائیں سے بائیں، اوپر سے نیچے۔</div>';
    const bm=Math.min(625,Math.max(1,Math.floor(+$('mrBlock').value)||1)),br=Math.floor((bm-1)/25)*4,bc=((bm-1)%25)*4,bg=[0,1,2,3].map(i=>SAD[br+i].slice(bc,bc+4));
    h+='<p><b>مربع نمبر '+bm+'</b> (سطریں '+(br+1)+' تا '+(br+4)+'، دائیں سے خانے '+(bc+1)+' تا '+(bc+4)+'):</p>'+mrShow(bg);
    const x=Math.floor(+$('mrX').value);
    if(x>=1&&x<=10000){h+='<p>عدد <b>'+fmt(x)+'</b> لوح میں: '+sadWhere(x)+'۔</p>';
      const g=CH[4][0].g,N2=2*x;let r=fill({mode:'dor',n:4,g,N:N2,k:1,d:2});let G2=r.v?grid(g,r.v):null,k2=G2?check(G2,N2):null,how='('+fmt(N2)+' − 60) ÷ 4، دو دو کے فرق سے';
      if(!k2||!k2.lines||k2.dup){r=fill({mode:'dor',n:4,g,N:N2,k:1,d:1});G2=r.v?grid(g,r.v):null;k2=G2?check(G2,N2):null;how='('+fmt(N2)+' − 30) ÷ 4، کسر کے ساتھ'}
      if(G2){h+='<div class="wq"><b>مقصدِ معین کا مربع</b> '+pg('ح۲ ص 168-169')+'<br>اس خانے کا عدد '+fmt(x)+' دو بار = وفق '+fmt(N2)+'؛ '+how+'۔ یہ مربع لوح میں اسی خانے کے ساتھ لکھا جاتا ہے۔ کتاب کی مثال: محمد 92 + دولت 440 = 532 → وفق 1064 → 251 سے شروع۔'+renderGrid(G2)+'<span class="'+(k2.lines?'ok':'bad')+'">'+(k2.lines?'✓ سطریں اور کالم '+fmt(N2):'✗ پورا نہیں اترا')+'</span></div>'}}
    else if($('mrX').value)h+='<p class="bad">عدد 1 سے 10,000 کے بیچ ہو۔</p>';
    const SP=[['حی',18],['عزیز',94],['نافع',201],['شافی',391],['رحیم',258],['عظیم',1020],['غنی',1060],['آخری مربع کا خانہ 9 (دوسرا دور شروع)',5001],['پہلے مربع کا خانہ 16 (لوح کا آخری عدد)',10000]];
    h+='<details><summary>کتاب کے خاص اعداد لوح میں کہاں آتے ہیں (ح۲ ص 167-168)</summary><table><tr><th>اسم یا مقام</th><th>عدد</th><th>جگہ</th></tr>'+SP.map(s=>'<tr><td>'+s[0]+'</td><td>'+fmt(s[1])+'</td><td>'+sadWhere(s[1])+'</td></tr>').join('')+'</table><p class="mute">"شافی" کا عدد کتاب میں نہیں لکھا، ابجد سے 391۔ "وسطِ حقیقی" (بیچ کے مربع کا خانہ 16) کی جگہ کتاب سے پوری طرح صاف نہیں۔</p></details>';
    h+='<p><a id="mrCsv" href="#">پوری لوح فائل (CSV) میں لیں</a></p>'}
  o.innerHTML=h+'</div>';
  const a=$('mrCsv');if(a)a.addEventListener('click',e=>{e.preventDefault();const csv=SAD.map(r=>r.slice().reverse().join(',')).join('\n');const b=new Blob([csv],{type:'text/csv'});const u=URL.createObjectURL(b);const l=document.createElement('a');l.href=u;l.download='sad-dar-sad.csv';document.body.appendChild(l);l.click();l.remove()})}

/* ---------- وقت کے قاعدے (ح۲ ص 7-13) ---------- */
const BR_TYPE={munqalib:[0,3,6,9],sabit:[1,4,7,10],zujasad:[2,5,8,11]}; /* ح۲ ص 8-9 */
const BR_MUSTAQIM=[3,4,5,6,7,8]; /* سرطان تا قوس، ح۲ ص 7؛ باقی معوج ص 8 */
const BR_EL=['آتشی','خاکی','بادی','آبی','آتشی','خاکی','بادی','آبی','آتشی','خاکی','بادی','آبی'];
const BR_TAB={'آتشی':'گرم خشک','خاکی':'سرد خشک','بادی':'گرم تر','آبی':'سرد تر'};
const BUKHUR={'زحل':'میعہ','مریخ':'سندروس','مشتری':'حب الغار','شمس':'عود','زهره':'زعفران','عطارد':'مصطگی','قمر':'لوبان'}; /* ح۲ ص 12 */
const WQ_TASKS={ /* صرف خیر کے کام؛ منسوبی کوکب ح۲ ص 10-11 */
  sabat:['ثبات و قیام: ملازمت قائم رہے، جائیداد اور روپیہ ٹھہرے، رزق میں کشائش','مشتری','sabit'],
  daulat:['دولت، کاروبار کی ترقی، مرادیں بر آنا','مشتری','mustaqim'],
  izzat:['عزت، مرتبہ، ترقی، افسران کے ہاں قدر','شمس','mustaqim'],
  ilm:['علم، حافظہ، ذہن کی تیزی، وسوسہ دور کرنا','عطارد','mustaqim'],
  sihat:['صحت و شفا، درد میں سکون، نظرِ بد اور خوف کا دور ہونا','قمر','mustaqim'],
  mel:['دوستی، رشتہ، شادی، دو لوگوں میں میل (اپنا معاملہ)','زهره','mustaqim']};
const PL_K={'شمس':'Sun','قمر':'Moon','عطارد':'Mercury','زهره':'Venus','مریخ':'Mars','مشتری':'Jupiter','زحل':'Saturn'};
function brTypeName(i){return BR_TYPE.munqalib.includes(i)?'منقلب':BR_TYPE.sabit.includes(i)?'ثابت':'ذوجسدین'}
function wqAsc(ms,lat,lon){const A=window.Astronomy,R=Math.PI/180,t=A.MakeTime(new Date(ms)),ramc=((A.SiderealTime(t)*15+lon)%360+360)%360,e=(23.4392911-0.0130042*t.tt/36525)*R,r=ramc*R;
  return ((Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(e)+Math.tan(lat*R)*Math.sin(e)))/R)+360)%360}
function wqPlace(){try{const g=JSON.parse(localStorage.getItem('saat_gps')||'null');if(g&&isFinite(g[0])&&isFinite(g[1]))return [+g[0],+g[1],localStorage.getItem('saat_place')||localStorage.getItem('saat_city')||'آپ کی جگہ']}catch(e){}
  return [28.0477,69.689,'ڈہرکی']}
function wqBrTable(){return '<table><tr><th>برج</th><th>ستارہ</th><th>ماہیت</th><th>عنصر، طبع</th><th>روزی/لیلی</th><th>طلوع</th></tr>'+BURJ.map((b,i)=>'<tr><td>'+b+'</td><td>'+D(BURJ_LORD[i])+'</td><td>'+brTypeName(i)+'</td><td>'+BR_EL[i]+'، '+BR_TAB[BR_EL[i]]+'</td><td>'+(i%2?'لیلی (مونث)':'روزی (مذکر)')+'</td><td>'+(BR_MUSTAQIM.includes(i)?'مستقیم':'معوج')+'</td></tr>').join('')+'</table>'}
function wqRun(){const o=$('wqOut');const S=window.SKY,A=window.Astronomy;
  if(!S||!A){o.innerHTML='<p class="bad">آسمان کا حساب لوڈ نہیں ہوا؛ صفحہ ایک بار انٹرنیٹ کے ساتھ کھولیں۔</p>';return}
  const task=WQ_TASKS[$('wqTask').value],ms=Date.now(),[lat,lon,pn]=wqPlace(),st=S.state(ms),mi=S.moonInfo(ms),ay=st.ayan;
  const b=k=>st.bodies.find(x=>x.k===k);const moon=b('Moon'),sun=b('Sun'),obs=new A.Observer(lat,lon,0),tt=A.MakeTime(new Date(ms));
  const eq=A.Equator('Sun',tt,obs,true,true),alt=A.Horizon(tt,obs,eq.ra,eq.dec,'normal').altitude,isDay=alt>-0.83;
  const ascW=wqAsc(ms,lat,lon),ascH=S.norm(ascW-ay);
  const sys=[['مغربی',Math.floor(ascW/30),moon.west.i,moon.lon],['ہندی',Math.floor(ascH/30),moon.hind.i,S.norm(moon.lon-ay)]];
  const ok=v=>v?'<span class="ok">✓</span> ':'<span class="bad">✗</span> ';
  const sep=(a,c)=>{let d=Math.abs(S.norm(a-c));return d>180?360-d:d};
  const asp=k=>{const d=sep(moon.lon,b(k).lon);const f=S.ASP?S.ASP.find(x=>Math.abs(d-x.a)<=6):null;return f?f.n:''};
  const want=task[2];let h='<div class="acard"><div class="ah">ابھی: '+new Date(ms).toLocaleString('ur-PK',{hour:'numeric',minute:'2-digit',weekday:'long'})+'، '+esc(pn)+' '+pg('ح۲ ص 7-13')+'</div>';
  h+='<p>'+(isDay?'☀ ابھی دن ہے، اس لیے کتاب کے مطابق طالع اور قمر دونوں روزی برجوں میں ہوں۔':'🌙 ابھی رات ہے، اس لیے کتاب کے مطابق طالع اور قمر دونوں لیلی برجوں میں ہوں۔')+'</p>';
  h+='<table><tr><th>شرط</th>'+sys.map(s=>'<th>'+s[0]+' برج</th>').join('')+'</tr>';
  const row=(t,f)=>'<tr><td>'+t+'</td>'+sys.map(f).join('')+'</tr>';
  h+=row('طالع',s=>'<td>'+BURJ[s[1]]+' ('+brTypeName(s[1])+'، '+(s[1]%2?'لیلی':'روزی')+'، '+(BR_MUSTAQIM.includes(s[1])?'مستقیم':'معوج')+')</td>');
  h+=row('طالع '+(isDay?'روزی':'لیلی')+' ہو',s=>'<td>'+ok((s[1]%2===0)===isDay)+'</td>');
  h+=row(want==='sabit'?'طالع برجِ ثابت ہو (ثبات کے کام، ص 9)':'طالع مستقیم الطلوع ہو (سعد کام، ص 7)',s=>'<td>'+ok(want==='sabit'?BR_TYPE.sabit.includes(s[1]):BR_MUSTAQIM.includes(s[1]))+'</td>');
  h+=row('قمر',s=>'<td>'+BURJ[s[2]]+'</td>');
  h+=row('قمر بھی '+(isDay?'روزی':'لیلی')+' برج میں ہو (ص 7)',s=>'<td>'+ok((s[2]%2===0)===isDay)+'</td>');
  h+=row('قمر عقرب (ہبوط) یا جدی (وبال) میں نہ ہو (ص 8)',s=>'<td>'+ok(s[2]!==7&&s[2]!==9)+'</td>');
  h+='</table>';
  const el=mi.elong,under=el<17||el>343,comb=moon.lon>=195&&moon.lon<=225,nahs=['Saturn','Mars'].map(k=>[k,asp(k)]).filter(x=>['قران','تربیع','مقابلہ'].includes(x[1]));
  const pk=PL_K[task[1]],pa=pk==='Moon'?'':asp(pk);
  h+='<table><tr><th>قمر اور کوکب</th><th>حال</th></tr>'+[
    ['قمر تحت الشعاع نہ ہو (سورج کے بہت قریب)',ok(!under)+'سورج سے '+Math.round(el)+'°'],
    ['قمر طریقۂ محترقہ میں نہ ہو',ok(!comb)+(comb?'مغربی میزان 15° سے عقرب 15° کے بیچ':'نہیں')],
    ['قمر نحس نظر میں نہ ہو (زحل، مریخ)',ok(!nahs.length)+(nahs.length?nahs.map(x=>({Saturn:'زحل',Mars:'مریخ'})[x[0]]+' سے '+x[1]).join('، '):'کوئی نحس نظر نہیں (6° کے اندر)')],
    ['چاند',(el<180?'بڑھتا ہوا (خیر کے کاموں کے لیے بہتر)':'گھٹتا ہوا')+'، قمری تاریخ تقریباً '+mi.qdate],
    ['کام کا منسوبی کوکب',D(task[1])+(pk==='Moon'?'':pa?'؛ قمر سے '+pa+(['تسدیس','تثلیث'].includes(pa)?' <span class="ok">سعد</span>':['تربیع','مقابلہ'].includes(pa)?' <span class="bad">نحس</span>':''):'؛ ابھی قمر سے کوئی نظر نہیں')]
  ].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table>';
  const qe=BR_EL[moon.west.i],qeH=BR_EL[moon.hind.i];
  h+='<div class="az"><b>لوازمات</b> '+pg('ح۲ ص 11-12')+'<br>ساعت: '+D(task[1])+' کی ساعت، دن '+PL_INFO[task[1]][3]+'۔ موجودہ ساعت <a href="index.html">⏳ ساعات</a> میں دیکھیں۔<br>بخور: '+BUKHUR[task[1]]+'۔ سیاہی: زعفران کی سرخ (خیر کے کام)۔ کاغذ: سفید۔ نقش: مربع (دو چیزوں کا میل، دولت اور دنیا کے کام، ص 12)۔<br>قلم بناتے وقت "یا مستعان اقض حاجتی"، پھر قمر کے برج کے عنصر کے حروف: '+(qe===qeH?qe+' → '+D(ELEM[qe]):'مغربی '+qe+' → '+D(ELEM[qe])+'؛ ہندی '+qeH+' → '+D(ELEM[qeH]))+'۔</div>';
  h+='<p class="note">کتاب کہتی ہے: سب شرطیں پوری نہ ہوں تو جتنی شرطیں ملیں اتنا اثر (ص 9)۔ گرہن اور اپنی پیدائش کا ستارہ یہاں نہیں دیکھا جاتا۔ کتاب کے مطابق کون سا برج (مغربی یا ہندی) مانا جائے، یہ طے نہیں، اس لیے دونوں دکھائے ہیں۔</p></div>';
  if(typeof GHM!=='undefined')h+=GHM.mini(ms,st,mi,3);
  o.innerHTML=h}

function wqInit(){const t=$('wqTask');Object.keys(WQ_TASKS).forEach(k=>t.add(new Option(WQ_TASKS[k][0],k)));$('wqGo').addEventListener('click',wqRun);$('wqBr').innerHTML=wqBrTable()}
/* ---------- ٹیب ---------- */
function show(id){document.querySelectorAll('.tab').forEach(t=>t.hidden=t.id!=='t-'+id);document.querySelectorAll('#tabs .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===id));if(history.replaceState)history.replaceState(null,'','#'+id)}
function init(){
  document.querySelectorAll('#tabs .chip').forEach(c=>c.addEventListener('click',()=>show(c.dataset.t)));
  nqInit();msInit();mrInit();wqInit();lettersTable();timeTab();wzTab();
  $('nmIn').addEventListener('input',nameRun);$('muGo').addEventListener('click',()=>muRun(false));$('muIn').addEventListener('keydown',e=>{if(e.key==='Enter')muRun(false)});
  $('muFromNaqsh').addEventListener('click',()=>muRun(true));$('muAdd').addEventListener('change',()=>{if($('muIn').value.trim())muRun(false)});
  $('zkIn').addEventListener('input',zkRun);['spT','spD'].forEach(i=>$(i).addEventListener('input',splitRun));$('idIn').addEventListener('input',idRun);
  ['wzName','wzMother','wzDate','wzStar','wzSihr'].forEach(i=>$(i).addEventListener('input',wzRun));$('wzSihr').addEventListener('change',wzRun);
  $('jkIn').addEventListener('input',jkRun);$('dhIn').addEventListener('input',dhRun);$('elIn').addEventListener('input',elRun);
  const h=location.hash.slice(1);show(document.getElementById('t-'+h)?h:'nq');splitRun()}
window.AK={ab,lets,mv,bigFirst,smallFirst,fill,grid,check,maratib,naqshMuak,muak,namesEq,dorParams,CH,MALF,ORDER,VS,mufrad,digSum};
if(typeof document!=='undefined'&&document.getElementById('tabs'))document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
