/* عمل نمبر سے: ایک عمل چنیں، صرف اس کے خانے بھریں، پورا عمل ایک کارڈ میں (کاپی، واٹس ایپ، پرنٹ اوپر والے بٹنوں سے) */
(function(){
const X=id=>document.getElementById(id);
const MAINS={rizq:'رزق و دولت',job:'روزگار / ملازمت',debt:'قرض / تنگدستی',tarakki:'ترقی / مرتبہ',afsar:'افسر کی مہربانی',asbab:'رکا ہوا کام / اسباب',shifa:'شفا / صحت',habit:'بری عادت چھڑانا',ilm:'علم / پڑھائی / مقابلہ',hifazat:'حفاظت',general:'عام حاجت'};
const K83={mal:'مال اور روپیہ',jaidad:'جائیداد، مکان، دکان',job:'ملازمت',safar:'سفر میں حفاظت'};
/* [نمبر، باب، کام، خانے، چلانے کا طریقہ] خانے: n نام، m والدہ، a رقم، q مقصد (لفظوں میں)، main (کس کام کے لیے)، k (قیام و بقا) */
const BAB=['','باب اول: اسماء اللہ','باب دوم: حل المشکلات','','','باب پنجم: رزق','باب ششم: عزت و حفاظت','باب ہفتم: حفاظت و قیام','باب ہشتم: شرفات و نظرات','باب نہم: طب الجفر و متفرقات'];
const A=()=>window.RJA||{},B=()=>window.RJB||{},C=()=>window.RJC||{};
const L=[
 [3,1,'سات اسماء سے ترقی اور کشائشِ رزق','nm',v=>C().A3(v.n,v.m)],
 [5,1,'بیمار کی صحت اور تندرستی','nm',v=>C().A5(v.n,v.m),{n:'مریض کا نام',m:'مریض کی والدہ کا نام'}],
 [10,2,'اسمائے حسنیٰ سے طلبِ حاجات','nmMq',v=>A().A10(v.n,v.m,v.main,v.q),{main:['rizq','debt','job','tarakki','afsar','asbab','shifa','habit','general']}],
 [11,2,'ملفوظی حروف سے حاجت (دوسرا طریقہ)','n',v=>C().A11(v.n)],
 [15,2,'جعفرِ خافیہ: ہر حاجت کا ورد','nmq',v=>C().A15(v.n,v.m,v.q),{q:'حاجت'}],
 [16,2,'حروفِ طلسمِ جعفریہ: اپنا رزق','nm',v=>C().A16(v.n,v.m)],
 [22,2,'تسخیرِ قرآنی: کشادگیِ رزق','nm',v=>C().A22(v.n,v.m)],
 [23,2,'تکسیرِ لطفی','nmM',v=>C().A23(v.n,v.m,v.main),{main:['rizq','debt','job','tarakki','afsar','asbab','ilm','general']}],
 [56,5,'حصولِ رزق','n',v=>A().A56(v.n)],
 [57,5,'روزگار و ملازمت حاصل کرنا','',v=>A().A57()],
 [58,5,'کشائشِ رزق و علوئے مرتبت','nq',v=>A().A58(v.n,v.q),{q:'رزق',qh:'رزق یا ترقی'}],
 [59,5,'رفعِ افلاس','',v=>A().A59()],
 [63,5,'فراخیِ رزق و زیادتیِ آمدن','nmM',v=>C().A63(v.n,v.m,v.main),{main:['rizq','tarakki']}],
 [64,5,'حصولِ ملازمت','nm',v=>A().A64(v.n,v.m,'ملازمت')],
 [65,5,'اسبابِ کار (اسم الباعث)','nmq',v=>A().A65(v.n,v.m,v.q),{q:'رکا ہوا کام'}],
 [66,5,'ادائیگیِ قرض اور معقول آمدنی','nma',v=>A().A66(v.n,v.m,v.a)],
 [70,6,'خلقت میں عزت و وقار','nm',v=>C().A70(v.n,v.m)],
 [73,6,'حاکم یا افسر کے غصے سے حفاظت','',v=>C().A73()],
 [74,6,'بڑوں کا غصہ کم ہونا اور عزت ملنا','',v=>C().A74()],
 [80,7,'حفاظتِ مکان و دکان (آگ اور چوری سے)','',v=>C().A80()],
 [83,7,'قیام و بقا: لوحِ استحکام','nmk',v=>C().A83(v.n,v.m,v.k?[v.k]:null)],
 [93,8,'شرفِ شمس: عروج، ترقی، عزت','nm',v=>B().A93(v.n,v.m)],
 [94,8,'شرفِ مشتری: مال و دولت','nm',v=>B().A94(v.n,v.m)],
 [95,8,'شرفِ قمر: دنیا کے کام','nmMq',v=>B().A95(v.n,v.m,v.main,v.q),{main:['tarakki','rizq','general'],q:'فلاں معاملہ'}],
 [97,8,'شرفِ مریخ: جسمانی قوت، خون کی کمی','nmq',v=>B().A97(v.n,v.m,v.q),{q:'کمزوری اور طاقت',qh:'کمزوری، خون کی کمی یا طاقت'}],
 [98,8,'شرفِ عطارد: علم، تعلیم اور مقابلہ','nmq',v=>B().A98(v.n,v.m,v.q),{q:'امتحان اور مقابلہ',qh:'امتحان، انٹرویو، تقریر'}],
 [99,8,'شرفِ زحل: قیامِ مرتبہ اور ناموری','',v=>B().A99()],
 [100,8,'اوجِ شمس: ترقی، تنخواہ، عہدہ','nmq',v=>B().A100(v.n,v.m,v.q),{q:'ترقی',qh:'ترقی، تنخواہ، عہدہ یا ملازمت'}],
 [101,8,'لوحِ سعادتِ شمس: عزت، روزگار','',v=>B().A101()],
 [102,8,'اوجِ مریخ: خوف اور خطرے سے حفاظت','',v=>B().A102()],
 [104,8,'لوحِ سعادتِ زہرہ: کاروبار اور آمدن','',v=>C().A104()],
 [105,8,'لوحِ سعادتِ مشتری: رزق کی فراوانی','',v=>C().A105()],
 [109,8,'تثلیثِ شمس و مشتری: کاروبار اور مال','',v=>C().A109()],
 [110,8,'تسدیسِ عطارد و زہرہ: علم، امتحان، ترقی','nmM',v=>C().A110(v.n,v.m,v.main),{main:['ilm','job','tarakki','general']}],
 [111,8,'روزی اور مال کی حفاظت (ملازمت والوں کے لیے)','n',v=>C().A111(v.n)],
 [112,8,'تثلیثِ عطارد و زحل: پرانا مرض','',v=>C().A112()],
 [113,8,'قرانِ شمس و عطارد: امتحان، حافظہ','',v=>C().A113()],
 [123,9,'دم سے امراض کا خاتمہ','',v=>A().A123()],
 [124,9,'پیامِ شفا و امید','nmq',v=>C().A124(v.n,v.m,v.q),{n:'مریض کا نام',m:'مریض کی والدہ کا نام',q:'شفا'}],
 [125,9,'ترکِ عادتِ بد','nmq',v=>A().A125(v.n,v.m,v.q),{q:'بری عادت',qh:'کون سی عادت (مثلاً سگریٹ)'}],
 [126,9,'ضعفِ دماغ: یادداشت اور دماغی قوت','',v=>A().A126()],
 [127,9,'کسی مرحوم سے خواب میں ملاقات','',v=>C().A127()],
 [129,9,'جامِ جہاں نما: خواب میں رہنمائی','',v=>C().A129()],
 [130,9,'لوحِ اسمِ ذات (اللہ ۶۶): مرتبہ، عزت، دولت','n',v=>C().A130(v.n)],
 [132,9,'لوحِ قوتِ باہ: اپنی کمزوری کے لیے','',v=>C().A132()],
 [133,9,'قانونِ عمل: جب وقت کا انتظار نہ ہو سکے','nm',v=>C().A133(v.n,v.m)],
 [134,9,'ہفت خواتیم: انگشتریاں','M',v=>C().A134(v.main),{main:['hifazat','tarakki','ilm','general']}]];
const ur=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function opts(){let h='<option value="">— عمل چنیں —</option>',b=-1;
 L.forEach((r,i)=>{if(r[1]!==b){if(b>=0)h+='</optgroup>';b=r[1];h+=`<optgroup label="${BAB[b]}">`}h+=`<option value="${i}">${ur(r[0])}: ${esc(r[2])}</option>`});return h+'</optgroup>'}
function form(){const i=X('anSel').value,f=X('anF');if(i===''){f.innerHTML='';X('anGo').hidden=true;return}
 const r=L[+i],need=r[3],o=r[5]||{},h=[];
 if(need.includes('n'))h.push(`<label>${o.n||'آپ کا نام'} <small>(ضروری)</small></label><input id="anN" placeholder="مثلاً: احمد">`);
 if(need.includes('m'))h.push(`<label>${o.m||'والدہ کا نام'} <small>(اختیاری، کتاب میں نام معہ والدہ)</small></label><input id="anM" placeholder="مثلاً: فاطمہ">`);
 if(need.includes('M'))h.push(`<label>کس کام کے لیے</label><select id="anMain">${(o.main||[]).map(k=>`<option value="${k}">${MAINS[k]}</option>`).join('')}</select>`);
 if(need.includes('k'))h.push(`<label>کس چیز کا قیام</label><select id="anK"><option value="">سب (مال، جائیداد، ملازمت، سفر)</option>${Object.keys(K83).map(k=>`<option value="${k}">${K83[k]}</option>`).join('')}</select>`);
 if(need.includes('q'))h.push(`<label>${o.qh||'مقصد اپنے لفظوں میں'} <small>(اختیاری)</small></label><input id="anQ" placeholder="${esc(o.q||'')}">`);
 if(need.includes('a'))h.push(`<label>رقم یا مطالبہ <small>(اختیاری)</small></label><input id="anA" placeholder="مثلاً: پچاس ہزار روپیہ">`);
 f.innerHTML=`<p class="note">📖 ${ur(r[0])}: ${esc(r[2])} &nbsp;|&nbsp; ${BAB[r[1]]}${need?'':' &nbsp;|&nbsp; اس عمل کے لیے کوئی نام نہیں چاہیے'}</p>`+h.join('');
 try{const s=JSON.parse(localStorage.getItem('rj_amal')||'{}');if(X('anN')&&s.n)X('anN').value=s.n;if(X('anM')&&s.m)X('anM').value=s.m}catch(e){}
 X('anGo').hidden=false}
function go(){const i=X('anSel').value,o=X('xout');if(i==='')return;const r=L[+i],need=r[3],d=r[5]||{};
 const v={n:X('anN')?X('anN').value.trim():'',m:X('anM')?X('anM').value.trim():'',main:X('anMain')?X('anMain').value:'general',k:X('anK')?X('anK').value:'',q:X('anQ')?(X('anQ').value.trim()||d.q||''):'',a:X('anA')?X('anA').value.trim():''};
 if(need.includes('n')&&!v.n){X('anMsg').textContent='پہلے نام لکھیں۔';return}X('anMsg').textContent='';
 try{localStorage.setItem('rj_amal',JSON.stringify({n:v.n,m:v.m}))}catch(e){}
 if(X('xa'))X('xa').value=v.n;if(X('xm'))X('xm').value=v.m;if(X('xq'))X('xq').value='عمل '+ur(r[0])+': '+r[2];
 let body;try{body=r[4](v)}catch(e){body='<p class="bad">خرابی: '+esc(e.message)+'</p>'}
 if(!body)body='<p class="note">اس انتخاب کے لیے کتاب میں اس عمل کا کوئی حصہ نہیں؛ "کس کام کے لیے" بدل کر دیکھیں۔</p>';
 o.innerHTML=`<div class="acard" style="border-right-color:#7a1f1f"><div class="ah">📜 عمل نمبر ${ur(r[0])}: ${esc(r[2])}</div><p style="margin:0">${BAB[r[1]]}${v.n?' &nbsp;|&nbsp; نام: '+esc(v.n)+(v.m?' بن '+esc(v.m):''):''}</p><p class="note" style="margin:6px 0 0">نیچے حساب، نقش، عزیمت، موکلات اور کتاب کے قاعدے سے اگلا وقت ہے۔ کاپی، واٹس ایپ اور پرنٹ کے بٹن اوپر ہیں۔</p></div>`+body+
  `<div class="note">یہ کتاب کے قاعدوں کا حساب ہے؛ اثر کسی تجربے سے ثابت نہیں۔ صحت یا قرض کے معاملے میں ڈاکٹر اور عملی تدبیر ساتھ رکھیں۔</div>`;
 o.scrollIntoView({behavior:'smooth'})}
function init(){if(!X('anSel')||X('anSel').dataset.ok)return;X('anSel').dataset.ok=1;X('anSel').innerHTML=opts();X('anSel').onchange=form;X('anGo').onclick=go;form()}
document.addEventListener('DOMContentLoaded',init);if(document.readyState!=='loading')init();
window.RJAN={L,go,form};
})();
