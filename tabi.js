// ستاروں کی طبع: صرف وہ بات جو سب کتابوں میں ایک جیسی ہے (اختلاف والی نہیں لی)
const TB={
 n:{
  "شمس":["گرم خشک","الساعات ص۲۵۳؛ قواعدِ عملیات ص۲۳ اور ۸۷؛ بطلیموس بھی گرم"],
  "مریخ":["گرم خشک","قواعدِ عملیات ص۲۳ اور ۸۷؛ غایۃ الحکیم ص۱۲؛ بطلیموس: شدید گرمی"],
  "قمر":["سرد","قواعدِ عملیات ص۲۳ اور ۸۶؛ الساعات ص۲۵۹ (طبع آبی)؛ غایۃ الحکیم ص۱۲ (سردی اور تری)"]
 },
 html(name){
  const x=TB.n[name];
  if(x)return `<div class="kbox" style="border-color:#3f8a5a;background:#0f2118"><div style="color:#8fe0a8;font-size:.82rem">🌡 ${name} کی طبع (سب کتابوں میں متفق)</div><div style="margin-top:4px"><b>${x[0]}</b></div><div class="mute" style="font-size:.74rem;margin-top:3px">${x[1]}</div></div>`;
  return `<div class="kbox" style="border-color:#8a6a3f;background:#211a0f"><div style="color:#e0b88f;font-size:.82rem">🌡 ${name} کی طبع</div><div class="mute" style="margin-top:4px">کتابوں میں آپس میں اختلاف ہے، اس لیے یہاں نہیں لکھی۔ (قواعدِ عملیات ص۸۶–۸۷ دیکھیں)</div></div>`;
 }
};
