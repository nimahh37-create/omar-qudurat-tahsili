// مبادرة لتحفيز ودعم طلاب ثاني وثالث ثانوي في القدرات والتحصيلي — مدرسة الأمير نايف الثانوية — منطق المنصة
const LS_USER='omar_user', LS_USERS='omar_users', LS_RESULTS='omar_results';
const OWNER_CODE='0199';

const QUIZZES={
quant:{title:'محاكي القدرات الكمي',time:15*60,qs:[
{q:'إذا كان 15% من عدد = 45 فما العدد؟',o:['200','250','300','350'],a:2},
{q:'متوسط الأعداد: 12، 18، 30 هو؟',o:['18','20','22','24'],a:1},
{q:'سيارة تسير 240 كم في 3 ساعات، سرعتها؟',o:['70 كم/س','80 كم/س','90 كم/س','100 كم/س'],a:1},
{q:'قارن: القيمة الأولى 3/8 والقيمة الثانية 2/5',o:['الأولى أكبر','الثانية أكبر','متساويتان','لا يمكن التحديد'],a:1},
{q:'مثلث قائم ضلعاه 6 و 8، طول الوتر؟',o:['9','10','12','14'],a:1},
{q:'إذا كان س+ص=12 وس−ص=4 فإن س =؟',o:['6','7','8','9'],a:2},
{q:'احتمال ظهور عدد فردي عند رمي حجر نرد؟',o:['1/6','1/3','1/2','2/3'],a:2},
{q:'مربع طول ضلعه 5، مساحته ومحيطه؟',o:['25 و 20','20 و 25','10 و 25','25 و 25'],a:0},
{q:'متتابعة: 3، 7، 11، 15... الحد التالي؟',o:['18','19','20','21'],a:1},
{q:'اشترى تاجر بضاعة بـ 200 وباعها بـ 250، نسبة الربح؟',o:['20%','25%','30%','15%'],a:1}]},
verbal:{title:'محاكي القدرات اللفظي',time:15*60,qs:[
{q:'التناظر: قلم : كتابة — فما المشابه؟',o:['سكين : تقطيع','كتاب : قراءة فقط','ماء : شرب فقط','باب : خشب'],a:0},
{q:'التناظر: مدرسة : تعليم — فما المشابه؟',o:['مستشفى : علاج','شارع : سيارة','بيت : نوم فقط','سوق : مال فقط'],a:0},
{q:'أكمل الجملة: من ___ على دراسته ___ ثمار التفوق.',o:['تكاسل / جنى','واظب / حصد','أهمل / نال','نام / حصد'],a:1},
{q:'أكمل الجملة: النجاح يحتاج إلى ___ و ___ .',o:['الكسل والتسويف','المثابرة والاجتهاد','النوم والراحة','التردد والخوف'],a:1},
{q:'حدد الخطأ السياقي: كان الجو جميلاً ومنعشاً وخانقاً',o:['جميلاً','منعشاً','خانقاً','كان'],a:2},
{q:'المفردة الشاذة: سيف - رمح - درع - قوس',o:['سيف','رمح','درع','قوس'],a:2},
{q:'المفردة الشاذة: تفاح - برتقال - موز - جزر',o:['تفاح','برتقال','موز','جزر'],a:3},
{q:'التناظر: عين : إبصار — فما المشابه؟',o:['أذن : سمع','يد : ذهب','رجل : جلس','فم : صمت'],a:0},
{q:'أكمل: القراءة ___ للعقل توسّع ___ .',o:['غذاء / المدارك','سم / العقول','تعب / الجسد','نوم / الفكر'],a:0},
{q:'استيعاب: الكلمة التي تعني الثبات والاستمرار؟',o:['التذبذب','الاستدامة','التراجع','الانقطاع'],a:1}]},
tahsili:{title:'محاكي التحصيلي العلمي الشامل',time:20*60,qs:[
{q:'مشتقة الدالة س³ + 2س هي؟',o:['3س²+2','3س+2','س²+2','2س²+3'],a:0},
{q:'لو2 + لو5 يساوي؟',o:['لو7','لو10=1','2','5'],a:1},
{q:'قوة تؤثر على جسم كتلته 5 كجم فأكسبته تسارع 4 م/ث²، القوة؟',o:['9 نيوتن','20 نيوتن','1.25 نيوتن','40 نيوتن'],a:1},
{q:'مقاومتان 6 و 3 أوم على التوازي، المكافئة؟',o:['9 أوم','2 أوم','4.5 أوم','3 أوم'],a:1},
{q:'عدد مولات 36 جم من الماء (الكتلة المولية 18)؟',o:['1 مول','2 مول','3 مول','18 مول'],a:1},
{q:'محلول pH=3 يعتبر؟',o:['قاعدي','متعادل','حمضي','ملح'],a:2},
{q:'الرابطة في NaCl؟',o:['تساهمية','أيونية','فلزية','هيدروجينية'],a:1},
{q:'تزاوج Aa × Aa يعطي نسبة السائد إلى المتنحي؟',o:['1:1','2:1','3:1','4:0'],a:2},
{q:'عضية إنتاج الطاقة في الخلية؟',o:['النواة','الريبوسوم','الميتوكندريا','الجدار الخلوي'],a:2},
{q:'فصيلة الدم المعطي العام؟',o:['AB','A','B','O'],a:3},
{q:'جا²θ + جتا²θ يساوي؟',o:['0','1','2','θ'],a:1},
{q:'وحدة قياس القدرة الكهربائية؟',o:['الفولت','الأمبير','الواط','الأوم'],a:2}]},
quant2:{title:'محاكي القدرات الكمي (2) متقدم',time:15*60,qs:[
{q:'إذا كان 2س + 5 = 17 فإن س =؟',o:['5','6','7','8'],a:1},
{q:'قارن: س² حيث س = -3 مقابل 9',o:['الأول أكبر','الثاني أكبر','متساويان','لا يمكن'],a:2},
{q:'عدد يقبل القسمة على 2 و 3 و 5 معاً؟',o:['25','30','35','45'],a:1},
{q:'قطار طوله 200م يعبر نفقاً طوله 400م بسرعة 20م/ث، الزمن؟',o:['20ث','30ث','40ث','15ث'],a:1},
{q:'إذا كان عمر الأب 3 أضعاف الابن ومجموعهما 48 فعمر الابن؟',o:['10','12','14','16'],a:1},
{q:'مساحة دائرة نصف قطرها 7 (π≈22/7)؟',o:['144','154','164','174'],a:1},
{q:'الوسيط للأعداد 5، 2، 9، 1، 7 هو؟',o:['5','7','2','9'],a:0},
{q:'إذا زاد سعر سلعة من 80 إلى 100 فنسبة الزيادة؟',o:['20%','25%','30%','15%'],a:1},
{q:'ناتج (س+3)(س−3)؟',o:['س²+9','س²−9','س²+6','س²−6'],a:1},
{q:'متتابعة: 2، 6، 12، 20... الحد التالي؟',o:['28','30','32','26'],a:1}]},
verbal2:{title:'محاكي القدرات اللفظي (2) متقدم',time:15*60,qs:[
{q:'التناظر: سفينة : ربان — فما المشابه؟',o:['طائرة : قائد','سيارة : طريق','بحر : موج','ميناء : رصيف'],a:0},
{q:'التناظر: شجرة : غابة — فما المشابه؟',o:['نجم : مجرة','ورقة : غصن','جذر : تربة','زهرة : عطر'],a:0},
{q:'أكمل: ___ العلم نور يبدد ظلام ___ .',o:['إن / الجهل','ليت / النور','هل / العلم','قد / النور'],a:0},
{q:'أكمل: من ___ الوقت احترم ___ .',o:['أضاع / نفسه','قدّر / ذاته','نام / يومه','لعب / أهله'],a:1},
{q:'الخطأ السياقي: تميز الطالب بذكائه واجتهاده وإهماله',o:['ذكائه','اجتهاده','إهماله','تميز'],a:2},
{q:'الشاذة: قمح - شعير - أرز - قطن',o:['قمح','شعير','أرز','قطن'],a:3},
{q:'قطعة: ورد في النص أن الأمن السيبراني يحمي البيانات. ما الفكرة الرئيسة؟',o:['الطبخ','حماية المعلومات','الرياضة','السفر'],a:1},
{q:'قطعة: يشير الكاتب إلى أن القراءة توسع المدارك. نستنتج أن:',o:['القراءة مضيعة للوقت','القراءة تنمي الفكر','النوم أفضل','اللعب أفضل'],a:1},
{q:'معنى كلمة (التأني)؟',o:['العجلة','التروي والتمهل','الإهمال','السرعة'],a:1},
{q:'التناظر: طبيب : مستشفى — فما المشابه؟',o:['معلم : مدرسة','طالب : قلم','دواء : صيدلية فقط','مريض : شفاء'],a:0}]},
tahsili2:{title:'محاكي التحصيلي (2) التجميعات المركزة',time:20*60,qs:[
{q:'نهاية (س²−1)/(س−1) عندما س→1؟',o:['0','1','2','لا توجد'],a:2},
{q:'إذا كان جا30 = ½ فإن جتا60 =؟',o:['0','½','1','√3/2'],a:1},
{q:'سيارة قطعت 100م في 5ث، سرعتها؟',o:['15م/ث','20م/ث','25م/ث','500م/ث'],a:1},
{q:'الشغل المبذول بقوة 10 نيوتن لمسافة 5م؟',o:['2 جول','15 جول','50 جول','5 جول'],a:2},
{q:'العدد الذري يساوي عدد؟',o:['النيوترونات','البروتونات','الكتلة','المدارات'],a:1},
{q:'المجموعة الوظيفية للكحولات؟',o:['COOH-','OH-','NH2-','CHO-'],a:1},
{q:'نسبة الطرز المظهرية في الجيل الثاني لمندل (أحادي الهجين)؟',o:['1:1','9:3:3:1','3:1','1:2:1'],a:2},
{q:'الهرمون الذي يخفض سكر الدم؟',o:['الثيروكسين','الأنسولين','الأدرينالين','النمو'],a:1},
{q:'5! (مضروب الخمسة) يساوي؟',o:['25','60','120','720'],a:2},
{q:'أي مما يلي مركب أيوني؟',o:['H2','NaCl','O2','CH4'],a:1},
{q:'مقاومة 4 و 4 على التوالي تساوي؟',o:['2 أوم','4 أوم','8 أوم','16 أوم'],a:2},
{q:'أين يحدث التلقيح في الجهاز التناسلي الأنثوي؟',o:['الرحم','المبيض','قناة فالوب','المهبل'],a:2}]}
};

function getUser(){try{return JSON.parse(localStorage.getItem(LS_USER))}catch{return null}}
function getUsers(){try{return JSON.parse(localStorage.getItem(LS_USERS))||[]}catch{return[]}}
function getResults(){try{return JSON.parse(localStorage.getItem(LS_RESULTS))||[]}catch{return[]}}
function saveUsers(u){localStorage.setItem(LS_USERS,JSON.stringify(u))}
function saveResults(r){localStorage.setItem(LS_RESULTS,JSON.stringify(r))}

// أدوات عرض لوحة المعلم والتقارير
function escHtml(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function pad2(n){return String(n).padStart(2,'0');}
function localDayKey(d){return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function normalizeDigits(v){return String(v==null?'':v).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);});}
let hijriFormatterCache=null;
const hijriDateCache={};
function normalizeArabicName(s){return String(s==null?'':s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();}
function hijriFormatter(){
  if(!hijriFormatterCache){
    try{hijriFormatterCache=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{year:'numeric',month:'numeric',day:'numeric'});}catch(e){hijriFormatterCache=null;}
  }
  return hijriFormatterCache;
}
function hijriApproxDate(hy,hm,hd){
  const jd=hd+Math.ceil(29.5*(hm-1))+(hy-1)*354+Math.floor((3+11*hy)/30)+1948439;
  let l=jd+68569;
  const n=Math.floor((4*l)/146097);l=l-Math.floor((146097*n+3)/4);
  const i=Math.floor((4000*(l+1))/1461001);l=l-Math.floor((1461*i)/4)+31;
  const j=Math.floor((80*l)/2447);
  const day=l-Math.floor((2447*j)/80);l=Math.floor(j/11);
  const month=j+2-12*l,year=100*(n-49)+i+l;
  return {year:year,month:month,day:day};
}
function parseHijriDate(raw){
  const text=normalizeDigits(raw).replace(/[\u200e\u200f\u061c]/g,' ').replace(/\s+/g,' ').trim();
  if(!text)return null;
  const match=text.match(/(\d{1,2})\s+([\u0621-\u064A]+(?:\s+[\u0621-\u064A]+)*?)\s*[،,]?\s*(\d{4})/);
  if(!match)return null;
  const months={'محرم':1,'صفر':2,'ربيع الاول':3,'ربيع الاخر':4,'ربيع الثاني':4,'جمادى الاولي':5,'جمادى الاخرة':6,'جمادى الثانية':6,'رجب':7,'شعبان':8,'رمضان':9,'شوال':10,'ذو القعده':11,'ذو القعدة':11,'ذو الحجه':12,'ذو الحجة':12};
  const hm=months[normalizeArabicName(match[2])];
  const hd=parseInt(match[1],10),hy=parseInt(match[3],10);
  if(!hm||!hy||hy<1300||hy>1600||hd<1||hd>30)return null;
  let h=12,mi=0,se=0;
  const tm=text.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([صم])?/);
  if(tm){
    h=parseInt(tm[1],10);mi=parseInt(tm[2],10);se=parseInt(tm[3]||'0',10);
    if(tm[4]==='م'&&h<12)h+=12;
    if(tm[4]==='ص'&&h===12)h=0;
  }
  const key=hy+'-'+hm+'-'+hd;
  if(Object.prototype.hasOwnProperty.call(hijriDateCache,key)){
    const cached=new Date(hijriDateCache[key]);cached.setHours(h,mi,se,0);return cached;
  }
  const fmt=hijriFormatter();
  if(!fmt)return null;
  const approx=hijriApproxDate(hy,hm,hd);
  const searchStart=new Date(approx.year,approx.month-1,approx.day-8,12,0,0,0);
  let found=null;
  for(let i=0;i<17;i++){
    const cand=new Date(searchStart);cand.setDate(searchStart.getDate()+i);
    const parts=fmt.formatToParts(cand);
    let py=0,pm=0,pd=0;
    parts.forEach(function(p){
      if(p.type==='year')py=parseInt(p.value,10);
      else if(p.type==='month')pm=parseInt(p.value,10);
      else if(p.type==='day')pd=parseInt(p.value,10);
    });
    if(py===hy&&pm===hm&&pd===hd){found=cand;break;}
  }
  if(!found){
    const approxYear=Math.floor(hy+622-hy/33);
    const start=new Date(approxYear,0,1,12,0,0,0);
    for(let i=0;i<800&&!found;i++){
      const cand=new Date(start);cand.setDate(start.getDate()+i);
      const parts=fmt.formatToParts(cand);
      let py=0,pm=0,pd=0;
      parts.forEach(function(p){
        if(p.type==='year')py=parseInt(p.value,10);
        else if(p.type==='month')pm=parseInt(p.value,10);
        else if(p.type==='day')pd=parseInt(p.value,10);
      });
      if(py===hy&&pm===hm&&pd===hd)found=cand;
    }
  }
  if(!found)return null;
  const base=new Date(found);base.setHours(12,0,0,0);
  hijriDateCache[key]=base.getTime();
  const out=new Date(base);out.setHours(h,mi,se,0);
  return out;
}
function resultTime(r){
  if(!r)return 0;
  const ts=Number(r.ts);
  if(Number.isFinite(ts)&&ts>0)return ts;
  if(r.dateISO){
    const isoKey=String(r.dateISO).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if(isoKey){const t=new Date(parseInt(isoKey[1],10),parseInt(isoKey[2],10)-1,parseInt(isoKey[3],10)).getTime();if(!Number.isNaN(t))return t;}
    const iso=new Date(r.dateISO).getTime();if(!Number.isNaN(iso))return iso;
  }
  const raw=normalizeDigits(r.date).replace(/[\u200e\u200f\u061c]/g,' ').trim();
  if(!raw)return 0;
  const hijriDate=parseHijriDate(raw);
  if(hijriDate)return hijriDate.getTime();
  const m=raw.match(/(\d{1,2})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{4})(?:[^\d]{0,12}(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([صم])?)?/);
  if(m){
    let h=parseInt(m[4]||'0',10),mi=parseInt(m[5]||'0',10),se=parseInt(m[6]||'0',10);
    if(m[7]==='م'&&h<12)h+=12;
    if(m[7]==='ص'&&h===12)h=0;
    const t=new Date(parseInt(m[3],10),parseInt(m[2],10)-1,parseInt(m[1],10),h,mi,se).getTime();
    if(!Number.isNaN(t))return t;
  }
  const fallback=Date.parse(raw);
  return Number.isNaN(fallback)?0:fallback;
}
function resultDay(r){const t=resultTime(r);return t?localDayKey(new Date(t)):'';}
function migrateResultDates(){
  try{
    const rows=getResults();let changed=false;
    rows.forEach(function(r){
      if(!r||(Number.isFinite(Number(r.ts))&&Number(r.ts)>0))return;
      if(r.dateISO&&/^\d{4}-\d{2}-\d{2}/.test(String(r.dateISO)))return;
      const t=resultTime(r);
      if(!t)return;
      r.ts=t;r.dateISO=localDayKey(new Date(t));changed=true;
    });
    if(changed)saveResults(rows);
  }catch(e){}
}
function resultDateLabel(r){
  const raw=String(r&&r.date!=null?r.date:'').trim();
  if(raw){
    const short=raw.split(/[،,]/)[0].replace(/[\u200e\u200f\u061c]/g,'').trim();
    if(short)return short;
  }
  const day=resultDay(r);
  return day?fmtDayKey(day):'—';
}
function fmtDayKey(key){
  if(!key)return '—';
  const p=key.split('-').map(Number);
  if(p.length!==3||p.some(n=>!Number.isFinite(n)))return key;
  return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('ar-SA');
}
function weekRange(offset){
  const now=new Date();now.setHours(12,0,0,0);
  const start=new Date(now);start.setDate(now.getDate()-now.getDay()+(offset||0)*7);
  const end=new Date(start);end.setDate(start.getDate()+6);
  return {from:localDayKey(start),to:localDayKey(end)};
}
function inDashPeriod(day,range){
  if(!range||range.kind==='all')return true;
  if(!day)return false;
  return day>=range.from&&day<=range.to;
}

// تنقل
function go(id){document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.sec===id));document.querySelectorAll('.panel').forEach(p=>p.classList.remove('show'));document.getElementById('sec-'+id).classList.add('show');window.scrollTo({top:0,behavior:'smooth'});if(id==='exams')renderMyResults();if(id==='home')renderStats();if(id==='courses')renderCourses();if(id==='videos')renderVideos();if(id==='mustaqbal'){applyStoreLinks();renderMustaqbalList();}if(id==='dashboard'&&document.getElementById('dashBody')&&document.getElementById('dashBody').style.display!=='none')renderDashboard();}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.sec));
function switchTab(id,btn){btn.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));btn.classList.add('active');btn.parentElement.parentElement.querySelectorAll('.tabpanel').forEach(p=>p.classList.remove('show'));document.getElementById('tab-'+id).classList.add('show');}

// دخول
function isStaffRole(role){return role==='صاحب المبادرة'||role==='معلم'||role==='مدير';}
document.getElementById('inRole').addEventListener('change',e=>{document.getElementById('ownerPassWrap').style.display=isStaffRole(e.target.value)?'block':'none';});
function login(){
 const school=document.getElementById('inSchool').value.trim();
 const name=document.getElementById('inName').value.trim();
 const role=document.getElementById('inRole').value;
 if(!school||!name){alert('فضلاً أدخل اسم المدرسة والاسم الكامل');return;}
 const staff=isStaffRole(role);
 if(staff&&document.getElementById('inPass').value!==OWNER_CODE){alert('رمز الدخول الإداري غير صحيح');return;}
 const now=new Date();
 const user={school,name,role,date:now.toLocaleDateString('ar-SA'),dateISO:localDayKey(now)};
 localStorage.setItem(LS_USER,JSON.stringify(user));
 const users=getUsers();
 if(!users.find(u=>u.name===name&&u.school===school)) {users.push(user);saveUsers(users);}
 renderUser();renderStats();
 alert('أهلاً '+name+' ('+role+') في مبادرة مدرسة الأمير نايف الثانوية');
 cloudPushSoon(true);
 if(role==='ولي أمر')go('parent');else if(staff){unlockDashboard();go('dashboard');}else go('exams');
}
function logout(){
 localStorage.removeItem(LS_USER);renderUser();stopCloudPolling();
 const gate=document.getElementById('dashGate'),body=document.getElementById('dashBody'),pass=document.getElementById('dashPass');
 if(gate)gate.style.display='block';
 if(body)body.style.display='none';
 if(pass)pass.value='';
}
function renderUser(){
 const u=getUser();const box=document.getElementById('userbox');
 box.innerHTML=u?('👤 '+u.name+' • '+u.role+' • '+u.school+' <button onclick="logout()">خروج</button>'):('زائر — سجّل الدخول للاختبار وحفظ نتيجتك');
}
function renderStats(){
 const users=getUsers(),res=getResults();
 const students=users.filter(u=>u.role==='طالب'||(u.role!=='ولي أمر'&&!isStaffRole(u.role)));
 document.getElementById('stStudents').textContent=students.length;
 document.getElementById('stTests').textContent=res.length;
 document.getElementById('stAvg').textContent=(res.length?Math.round(res.reduce((s,r)=>s+r.score,0)/res.length):0)+'%';
}

// اختبارات
let timerInt=null,currentExam=null,answers=[];
function startExam(id){
 const u=getUser();
 if(!u){alert('سجّل الدخول أولاً (اسم المدرسة + اسمك + صفتك)');go('home');return;}
 currentExam=id;const ex=QUIZZES[id];answers=new Array(ex.qs.length).fill(null);
 let html='<div class="timer" id="timer"></div><h3>'+ex.title+'</h3>';
 ex.qs.forEach((q,i)=>{html+='<div class="q"><h4>'+(i+1)+') '+q.q+'</h4>'+q.o.map((op,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" onchange="answers['+i+']='+j+'"> '+op+'</label>').join('')+'</div>';});
 html+='<button class="btn primary" onclick="submitExam()">تسليم الاختبار واعتماد الدرجة</button>';
 document.getElementById('examArea').innerHTML=html;document.getElementById('certArea').innerHTML='';
 window.scrollTo({top:document.getElementById('examArea').offsetTop-80,behavior:'smooth'});
 let t=ex.time;clearInterval(timerInt);
 const tick=()=>{const m=Math.floor(t/60),s=t%60;document.getElementById('timer').textContent='⏱ المتبقي: '+m+':'+String(s).padStart(2,'0');if(t<=0){clearInterval(timerInt);submitExam(true);}t--;};
 tick();timerInt=setInterval(tick,1000);
}
function submitExam(auto){
 clearInterval(timerInt);
 const ex=QUIZZES[currentExam];let correct=0;
 ex.qs.forEach((q,i)=>{if(answers[i]===q.a)correct++;});
 const score=Math.round(correct/ex.qs.length*100);
 const u=getUser();
 const now=new Date();
 const rec={student:u.name,school:u.school,role:u.role,exam:ex.title,examId:currentExam,score,correct,total:ex.qs.length,date:now.toLocaleString('ar-SA'),dateISO:localDayKey(now),ts:now.getTime()};
 const res=getResults();res.push(rec);saveResults(res);
 cloudPushSoon(true);
 let html='<div class="result"><h3>'+(score>=60?'🎉 أحسنت '+u.name+'!':'📝 نتيجتك يا '+u.name)+'</h3><p style="font-size:40px;margin:6px"><b>'+score+'%</b></p><p>الإجابات الصحيحة: '+correct+' من '+ex.qs.length+(auto?' (انتهى الوقت وتم التسليم تلقائياً)':'')+'</p>';
 if(score>=60){html+='<button class="btn primary" onclick=\'showCert('+JSON.stringify(score)+','+JSON.stringify(ex.title)+')\'>🎓 إصدار شهادة الشكر</button>';}
 else{html+='<p class="muted">تحتاج 60% للحصول على الشهادة — راجع الإثراءات وحاول مجدداً.</p>';}
 // مراجعة الإجابات
 html+='<div style="text-align:right;margin-top:12px"><h4>مراجعة الإجابات:</h4>';
 ex.qs.forEach((q,i)=>{const ok=answers[i]===q.a;html+='<div class="q" style="border-color:'+(ok?'green':'red')+'">'+(ok?'✅':'❌')+' '+(i+1)+') '+q.q+'<br><small>إجابتك: '+(answers[i]==null?'لم تجب':q.o[answers[i]])+' | الصحيحة: '+q.o[q.a]+'</small></div>';});
 html+='</div></div>';
 document.getElementById('examArea').innerHTML=html;renderMyResults();renderStats();
}
function showCert(score,title){
 const u=getUser();
 document.getElementById('certArea').innerHTML='<div class="cert" id="certPrint"><div class="seal">🏅</div><p>مدرسة الأمير نايف الثانوية — مبادرة لتحفيز ودعم طلاب ثاني وثالث ثانوي في القدرات والتحصيلي</p><h2>شهادة شكر وتقدير</h2><p>تشهد المبادرة بأن</p><div class="cname">'+u.name+'</div><p>من مدرسة: <b>'+u.school+'</b></p><p>قد أتمّ مهمة <b>'+title+'</b> بتفوق وحصل على درجة <b>'+score+'%</b></p><p class="muted">بتاريخ '+new Date().toLocaleDateString('ar-SA')+'</p><div style="display:flex;justify-content:space-between;margin-top:20px"><span>إدارة المبادرة<br><b>مدرسة الأمير نايف الثانوية</b></span><span>التوقيع<br>________</span></div><br><button class="btn primary" onclick="window.print()">🖨️ طباعة الشهادة</button></div>';
 window.scrollTo({top:document.getElementById('certArea').offsetTop-80,behavior:'smooth'});
}
function renderMyResults(){
 const u=getUser();if(!u){document.getElementById('myResults').innerHTML='<p class="muted">سجّل الدخول لعرض نتائجك.</p>';return;}
 const mine=getResults().filter(r=>r.student===u.name);
 if(!mine.length){document.getElementById('myResults').innerHTML='<p class="muted">لا توجد نتائج بعد — ابدأ أول اختبار محاكٍ.</p>';return;}
 const syncNote=(u.role!=='ولي أمر'&&!isStaffRole(u.role))?'<div class="notice" style="margin-top:10px">🔄 <b>مزامنة النتائج:</b> تُرسل نتائجك تلقائياً إلى لوحة معلم المبادرة عند فتح المنصة.<br><button class="btn" type="button" onclick="cloudPushNow(true)">📤 إرسال نتائجي الآن</button> <small id="mySyncStatus" class="muted"></small></div>':'';
 document.getElementById('myResults').innerHTML=('<table><tr><th>الاختبار</th><th>الدرجة</th><th>صح/كلي</th><th>التاريخ</th><th>شهادة</th></tr>'+mine.map(m=>'<tr><td>'+m.exam+'</td><td><b>'+m.score+'%</b></td><td>'+m.correct+'/'+m.total+'</td><td>'+m.date+'</td><td>'+(m.score>=60?'🎓 مستحقة':'—')+'</td></tr>').join('')+'</table>'+syncNote);
}

// ولي الأمر
function parentFollow(all){
 const u=getUser();
 const key=(document.getElementById('parentSearch').value||'').trim();
 const res=getResults();let list=res;
 if(!all){
  if(!key){alert('أدخل اسم الطالب للمتابعة');return;}
  list=res.filter(r=>r.student.includes(key));
 }else if(u){list=res.filter(r=>r.school===u.school);}
 if(!list.length){document.getElementById('parentResult').innerHTML='<div class="card">لا توجد نتائج مطابقة — تأكد من الاسم كما سجّل به الطالب.</div>';return;}
 const bySt={};list.forEach(r=>{(bySt[r.student]=bySt[r.student]||[]).push(r);});
 let html='';
 Object.keys(bySt).forEach(st=>{
  const arr=bySt[st];const avg=Math.round(arr.reduce((s,r)=>s+r.score,0)/arr.length);
  const certs=arr.filter(r=>r.score>=60).length;
  html+='<div class="card"><h3>📌 '+st+' <small class="muted">'+arr[0].school+'</small></h3><p>عدد الاختبارات: <b>'+arr.length+'</b> • المتوسط: <b>'+avg+'%</b> • الشهادات المستحقة: <b>'+certs+'</b> • الحالة: '+(avg>=80?'🌟 ممتاز':avg>=60?'✅ جيد':'⚠️ يحتاج دعم')+'</p><table><tr><th>الاختبار</th><th>الدرجة</th><th>المصدر</th><th>التاريخ</th></tr>'+arr.map(r=>'<tr><td>'+r.exam+'</td><td>'+r.score+'%</td><td>'+(r.source||'المنصة')+'</td><td>'+r.date+'</td></tr>').join('')+'</table></div>';
 });
 document.getElementById('parentResult').innerHTML=html;
}

// لوحة المعلم وصاحب المبادرة
let dashRange='all';

function unlockDashboard(){
  const gate=document.getElementById('dashGate'),body=document.getElementById('dashBody');
  if(gate)gate.style.display='none';
  if(body)body.style.display='block';
  renderDashboard();
  startCloudPolling();
  cloudPullResults(false);
}
function openDashboard(){
  if(document.getElementById('dashPass').value!==OWNER_CODE){alert('الرمز غير صحيح');return;}
  unlockDashboard();
}
function dashRangeInfo(){
  let kind=dashRange,from='',to='';
  if(kind==='this'||kind==='last'){
    const r=weekRange(kind==='last'?-1:0);from=r.from;to=r.to;
  }else if(kind==='custom'){
    const f=document.getElementById('dashFrom'),t=document.getElementById('dashTo');
    from=f?f.value:'';to=t?t.value:'';
  }else{
    kind='all';
  }
  if(kind!=='all'&&(!from||!to||from>to)){kind='all';from='';to='';}
  if(kind==='all')return {kind:'all',from:'',to:'',label:'كل الفترات',note:'جميع النتائج المحلية والمزامنة من أجهزة الطلاب حتى تاريخ العرض.'};
  return {kind:kind,from:from,to:to,label:kind==='this'?'هذا الأسبوع':kind==='last'?'الأسبوع الماضي':'فترة مخصصة',note:'من '+fmtDayKey(from)+' إلى '+fmtDayKey(to)};
}
function syncDashRangeUI(){
  const info=dashRangeInfo();
  const f=document.getElementById('dashFrom'),t=document.getElementById('dashTo');
  if(f)f.value=info.from||'';
  if(t)t.value=info.to||'';
  [['wkAll','all'],['wkThis','this'],['wkLast','last']].forEach(function(x){
    const b=document.getElementById(x[0]);if(b)b.classList.toggle('active',info.kind===x[1]);
  });
}
function setDashRange(kind){
  dashRange=kind||'all';
  renderDashboard();
}
function applyDashRange(showAlert){
  const f=document.getElementById('dashFrom'),t=document.getElementById('dashTo');
  const from=f?f.value:'',to=t?t.value:'';
  if(!from||!to){if(showAlert!==false)alert('اختر تاريخ البداية والنهاية لعرض الفترة.');return;}
  if(from>to){alert('تاريخ البداية يجب أن يسبق تاريخ النهاية.');return;}
  dashRange='custom';
  renderDashboard();
}
function collectDashData(){
  const searchEl=document.getElementById('dashSearch');
  const q=searchEl?searchEl.value.trim():'';
  const range=dashRangeInfo();
  const users=getUsers(),results=getResults();
  const map=new Map();
  function addStudent(name,school,isRegistered,regDate){
    const nm=String(name||'').replace(/\s+/g,' ').trim();
    const sc=String(school||'').replace(/\s+/g,' ').trim();
    if(!nm)return null;
    const key=nm+'||'+sc;
    let st=map.get(key);
    if(!st){st={key:key,name:nm,school:sc,registered:false,regDate:'',allResults:[]};map.set(key,st);}
    if(isRegistered)st.registered=true;
    if(regDate&&!st.regDate)st.regDate=regDate;
    return st;
  }
  users.forEach(function(u){
    if(!u||!u.name)return;
    if(u.role==='ولي أمر'||isStaffRole(u.role))return;
    addStudent(u.name,u.school,true,u.dateISO?String(u.dateISO).slice(0,10):'');
  });
  results.forEach(function(r){
    if(!r||!r.student)return;
    const st=addStudent(r.student,r.school,false,'');
    if(st)st.allResults.push(r);
  });
  const qLower=q.toLowerCase();
  const students=[];
  map.forEach(function(st){
    st.allResults.sort(function(a,b){return resultTime(b)-resultTime(a);});
    st.periodResults=st.allResults.filter(function(r){return inDashPeriod(resultDay(r),range);});
    st.tests=st.periodResults.length;
    const scores=st.periodResults.map(function(r){const n=Number(r.score);return Number.isFinite(n)?n:0;});
    st.scoreSum=scores.reduce(function(a,b){return a+b;},0);
    st.best=st.tests?Math.max.apply(null,scores):0;
    st.avg=st.tests?Math.round(st.scoreSum/scores.length):0;
    st.passed=st.tests>0&&st.best>=60;
    st.achievements=st.allResults.filter(function(r){const n=Number(r.score);return Number.isFinite(n)&&n>=60;}).length;
    st.last=st.periodResults[0]||null;
    st.lastAll=st.allResults[0]||null;
    if(!qLower||st.name.toLowerCase().includes(qLower)||st.school.toLowerCase().includes(qLower))students.push(st);
  });
  students.sort(function(a,b){
    if(a.passed!==b.passed)return a.passed?-1:1;
    if(b.best!==a.best)return b.best-a.best;
    if(b.tests!==a.tests)return b.tests-a.tests;
    return a.name.localeCompare(b.name,'ar');
  });
  const periodResults=[];
  students.forEach(function(st){st.periodResults.forEach(function(r){periodResults.push({r:r,st:st});});});
  periodResults.sort(function(a,b){return resultTime(b.r)-resultTime(a.r);});
  let registered=0,tested=0,passed=0,tests=0,achievements=0,sum=0,scored=0;
  students.forEach(function(st){
    if(st.registered)registered++;
    if(st.tests){tested++;sum+=st.scoreSum;scored+=st.tests;}
    if(st.passed)passed++;
    tests+=st.tests;
    achievements+=st.achievements;
  });
  return {search:q,range:range,students:students,periodResults:periodResults,stats:{students:students.length,registered:registered,resultOnly:Math.max(0,students.length-registered),tested:tested,passed:passed,tests:tests,achievements:achievements,avg:scored?Math.round(sum/scored):0}};
}
function dashStatus(st){
  if(!st.tests)return st.allResults.length?{label:'لا نشاط في الفترة',cls:'muted'}:{label:'لم يختبر',cls:'muted'};
  if(st.passed)return st.best>=80?{label:'متميز',cls:'ok'}:{label:'مجتاز',cls:'ok'};
  return {label:'يحتاج دعماً',cls:'warn'};
}
function renderDashboard(){
  if(!document.getElementById('dashCards'))return;
  syncDashRangeUI();
  const data=collectDashData(),s=data.stats;
  const support=Math.max(0,s.tested-s.passed);
  const studentsLabel=data.search?'طلاب مطابقون':'إجمالي الطلاب';
  document.getElementById('dashPeriod').innerHTML='<b>📅 '+escHtml(data.range.label)+':</b> '+escHtml(data.range.note)+(data.search?' • <b>البحث:</b> «'+escHtml(data.search)+'»':'')+'<br><small class="muted">تُدمج البيانات المحلية مع النتائج التي يرسلها الطلاب عند فتح المنصة.</small>';
  document.getElementById('dashCards').innerHTML=
    '<div class="card dash-kpi"><b>'+s.students+'</b><span>'+studentsLabel+'</span><small>'+s.registered+' مسجل • '+s.resultOnly+' من النتائج</small></div>'+
    '<div class="card dash-kpi"><b>'+s.tested+'</b><span>اختبروا في الفترة</span><small>من أصل '+s.students+' طالب</small></div>'+
    '<div class="card dash-kpi"><b>'+s.passed+'</b><span>مجتازون (60%+)</span><small>'+support+' بحاجة إلى دعم</small></div>'+
    '<div class="card dash-kpi"><b>'+s.tests+'</b><span>اختبارات الفترة</span><small>محاولة مسجلة</small></div>'+
    '<div class="card dash-kpi"><b>'+s.achievements+'</b><span>إنجازات / شهادات</span><small>تراكمي (60%+)</small></div>'+
    '<div class="card dash-kpi"><b>'+s.avg+'%</b><span>متوسط الدرجات</span><small>خلال الفترة المحددة</small></div>';
  const tableHost=document.getElementById('dashTable');
  if(data.students.length){
    let html='<div class="table-wrap"><table class="dash-table"><thead><tr><th>الطالب / المدرسة</th><th>اختبارات الفترة</th><th>أفضل نتيجة</th><th>المتوسط</th><th>الاجتياز</th><th>الإنجازات</th><th>آخر اختبار</th><th>الحالة</th></tr></thead><tbody>';
    data.students.forEach(function(st){
      const status=dashStatus(st);
      const last=st.last?resultDateLabel(st.last):'—';
      const studentNote=st.registered?'':'<br><small class="muted">من النتائج المرفوعة</small>';
      html+='<tr><td class="dash-name"><b>'+escHtml(st.name)+'</b><br><small class="muted">'+escHtml(st.school||'—')+studentNote+'</small></td>'+
        '<td>'+st.tests+'</td><td>'+(st.tests?'<b>'+st.best+'%</b>':'—')+'</td><td>'+(st.tests?st.avg+'%':'—')+'</td>'+
        '<td>'+(st.tests?(st.passed?'✅ ناجح':'❌ لم يجتز'):'—')+'</td><td><b>'+st.achievements+'</b></td>'+
        '<td>'+escHtml(last)+'</td><td><span class="dash-tag '+status.cls+'">'+status.label+'</span></td></tr>';
    });
    html+='</tbody></table></div><p class="muted">الاجتياز = أفضل نتيجة اختبار خلال الفترة ≥ 60% • الإنجازات = عدد الشهادات التراكمية المستحقة (كل اختبار 60%+).</p>';
    tableHost.innerHTML=html;
  }else{
    tableHost.innerHTML='<div class="card"><p class="muted">'+(data.search?'لا يوجد طلاب أو نتائج مطابقة للبحث.':'لا توجد بيانات طلاب بعد — سجّل الطلاب نتائجهم أو ارفع تقدّمهم من تطبيق مستقبلهم.')+'</p></div>';
  }
  const detailHost=document.getElementById('dashResults');
  if(data.periodResults.length){
    let html='<div class="table-wrap"><table class="dash-table"><thead><tr><th>الطالب</th><th>المدرسة</th><th>الاختبار</th><th>الدرجة</th><th>صح / الكلي</th><th>المصدر</th><th>التاريخ</th></tr></thead><tbody>';
    data.periodResults.forEach(function(x){
      const r=x.r;
      const correct=(r.correct!=null&&r.correct!=='—'&&r.total!=null&&r.total!=='—')?r.correct+' / '+r.total:'—';
      html+='<tr><td class="dash-name"><b>'+escHtml(x.st.name)+'</b></td><td>'+escHtml(x.st.school||'—')+'</td><td>'+escHtml(r.exam||'—')+'</td><td><b>'+escHtml(r.score)+'%</b></td><td>'+escHtml(correct)+'</td><td>'+escHtml(r.source||'المنصة')+'</td><td>'+escHtml(resultDateLabel(r))+'</td></tr>';
    });
    html+='</tbody></table></div>';
    detailHost.innerHTML=html;
  }else{
    const msg=data.search?'لا توجد نتائج مطابقة للبحث في الفترة المحددة.':(data.range.kind==='all'?'لا توجد نتائج مسجلة بعد.':'لا توجد نتائج داخل الفترة المحددة.');
    detailHost.innerHTML='<div class="card"><p class="muted">'+msg+'</p></div>';
  }
  const bars={};
  data.periodResults.forEach(function(x){
    const key=x.r.exam||'اختبار';
    if(!bars[key])bars[key]={sum:0,count:0};
    const n=Number(x.r.score);bars[key].sum+=Number.isFinite(n)?n:0;bars[key].count++;
  });
  const examKeys=Object.keys(bars);
  document.getElementById('dashBars').innerHTML=examKeys.length?examKeys.map(function(e){
    const avg=Math.round(bars[e].sum/bars[e].count);
    return '<div><b>'+escHtml(e)+' ('+bars[e].count+')</b><div class="bar"><i style="width:'+Math.max(0,Math.min(100,avg))+'%"></i><span>'+avg+'%</span></div></div>';
  }).join(''):'<p class="muted">لا اختبارات داخل الفترة المحددة.</p>';
  let insight;
  if(!data.students.length){
    insight='ابدأ بنشر رابط المنصة على المدارس لجمع أول دفعة بيانات.';
  }else if(!s.tests){
    insight='لا توجد اختبارات في الفترة المحددة. جرّب «كل الفترات» أو الأسبوع الماضي، أو تابع الطلاب غير المختبرين.';
  }else{
    const rate=Math.round(s.passed/Math.max(1,s.tested)*100);
    const top=data.students.filter(function(st){return st.tests;})[0];
    const tone=s.avg>=75?'المستوى ممتاز — كرّم المتفوقين ووسّع التجميعات.':s.avg>=60?'المستوى جيد — ركّز الدعم على الحاصلين تحت 60%.':'المستوى يحتاج تدخلاً — كثّف حصص التأسيس في الكمي والمفاهيم العلمية.';
    insight='متوسط الفترة '+s.avg+'%، واجتاز '+s.passed+' من '+s.tested+' طالباً ('+rate+'%). '+tone+
      (top?' أعلى نتيجة: '+escHtml(top.name)+' ('+top.best+'%).':'')+
      ' الإنجازات التراكمية: '+s.achievements+'.';
  }
  document.getElementById('dashInsight').innerHTML='<b>📈 تحليل تلقائي:</b> '+insight;
}
function printWeeklyReport(){
  const data=collectDashData(),s=data.stats;
  const support=Math.max(0,s.tested-s.passed);
  const rangeText=data.range.kind==='all'?'كل الفترات':fmtDayKey(data.range.from)+' — '+fmtDayKey(data.range.to);
  const reportTitle=data.range.kind==='all'?'تقرير أداء الطلاب — كل الفترات':'التقرير الأسبوعي لأداء الطلاب';
  const studentsRows=data.students.length?data.students.map(function(st){
    const status=dashStatus(st);
    const last=st.last?resultDateLabel(st.last):'—';
    return '<tr><td class="name">'+escHtml(st.name)+'<br><small>'+escHtml(st.school||'—')+'</small></td>'+
      '<td>'+st.tests+'</td><td>'+(st.tests?st.best+'%':'—')+'</td><td>'+(st.tests?st.avg+'%':'—')+'</td>'+
      '<td>'+(st.tests?(st.passed?'✅ ناجح':'❌ لم يجتز'):'—')+'</td><td>'+st.achievements+'</td>'+
      '<td>'+escHtml(last)+'</td><td><span class="tag '+status.cls+'">'+status.label+'</span></td></tr>';
  }).join(''):'<tr><td colspan="8">لا توجد بيانات طلاب في هذه الفترة.</td></tr>';
  const detailRows=data.periodResults.length?data.periodResults.map(function(x){
    const r=x.r;
    const correct=(r.correct!=null&&r.correct!=='—'&&r.total!=null&&r.total!=='—')?r.correct+' / '+r.total:'—';
    return '<tr><td class="name">'+escHtml(x.st.name)+'</td><td>'+escHtml(x.st.school||'—')+'</td><td>'+escHtml(r.exam||'—')+'</td><td>'+escHtml(r.score)+'%</td><td>'+escHtml(correct)+'</td><td>'+escHtml(r.source||'المنصة')+'</td><td>'+escHtml(resultDateLabel(r))+'</td></tr>';
  }).join(''):'<tr><td colspan="7">لا توجد نتائج تفصيلية في الفترة المحددة.</td></tr>';
  const searchNote=data.search?'<p class="note"><b>نتائج البحث:</b> '+escHtml(data.search)+' — التقرير يعرض الطلاب المطابقين فقط.</p>':'';
  const html=[
    '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+escHtml(reportTitle)+' — مدرسة الأمير نايف الثانوية</title>',
    '<style>',
    '@page{size:A4 landscape;margin:10mm}',
    '*{box-sizing:border-box}body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;color:#0f172a;background:#fff;margin:0;padding:18px;line-height:1.6}',
    '.no-print{text-align:left;margin-bottom:8px}.no-print button{border:0;border-radius:8px;padding:8px 16px;margin-right:6px;background:#0f766e;color:#fff;font-weight:700;cursor:pointer}',
    '.rep-head{display:flex;justify-content:space-between;gap:20px;border-bottom:3px solid #0f766e;padding-bottom:10px;margin-bottom:10px}',
    '.rep-head h1{margin:0 0 4px;font-size:21px;color:#115e59}.rep-head p{margin:2px 0;font-size:12px;color:#475569}.rep-brand{text-align:left;font-size:12px;color:#475569;white-space:nowrap}',
    '.meta{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;background:#f1f5f9;border-radius:8px;padding:8px 10px;font-size:12px;margin-bottom:10px}',
    '.kpis{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:10px 0 12px}.kpi{border:1px solid #e2e8f0;border-radius:8px;text-align:center;padding:7px 4px}.kpi b{display:block;font-size:20px;color:#0f766e}.kpi span{font-size:11px;color:#475569}',
    'h2{font-size:15px;margin:14px 0 6px;color:#115e59;border-right:4px solid #f59e0b;padding-right:8px}',
    'table{width:100%;border-collapse:collapse;font-size:11px;margin-bottom:8px}th,td{border:1px solid #cbd5e1;padding:5px;text-align:center;vertical-align:middle}th{background:#115e59;color:#fff;font-weight:700}tbody tr:nth-child(even){background:#f8fafc}.name{text-align:right;font-weight:700}.name small{font-weight:400;color:#64748b}',
    '.tag{display:inline-block;border-radius:20px;padding:1px 7px;font-size:10px;font-weight:700;white-space:nowrap}.tag.ok{background:#dcfce7;color:#166534}.tag.warn{background:#fee2e2;color:#991b1b}.tag.muted{background:#e2e8f0;color:#475569}',
    '.note{background:#e0f2fe;border-radius:6px;padding:7px 9px;font-size:11px;margin:6px 0}.muted{color:#64748b}',
    '.sign{display:flex;justify-content:space-between;margin-top:22px;font-size:12px;color:#334155}',
    '.foot{margin-top:14px;border-top:1px solid #cbd5e1;padding-top:7px;font-size:10px;color:#64748b;text-align:center}',
    '@media print{.no-print{display:none!important}body{padding:0}tr{page-break-inside:avoid}thead{display:table-header-group}.kpis{grid-template-columns:repeat(6,1fr)}th{background:#e2e8f0!important;color:#0f172a!important}}',
    '</style></head><body>',
    '<div class="no-print"><button onclick="window.print()">🖨️ طباعة</button><button onclick="window.close()">إغلاق</button></div>',
    '<div class="rep-head"><div><h1>'+escHtml(reportTitle)+'</h1><p>مبادرة لتحفيز ودعم طلاب ثاني وثالث ثانوي في القدرات والتحصيلي</p><p>مدرسة الأمير نايف الثانوية</p></div><div class="rep-brand">إدارة المبادرة<br><b>مدرسة الأمير نايف الثانوية</b></div></div>',
    '<div class="meta"><div><b>الفترة:</b> '+escHtml(rangeText)+'</div><div><b>تاريخ الإصدار:</b> '+escHtml(new Date().toLocaleDateString('ar-SA'))+'</div><div><b>الطلاب في التقرير:</b> '+s.students+' • <b>اختبروا:</b> '+s.tested+' • <b>اجتازوا:</b> '+s.passed+'</div></div>',
    searchNote,
    '<div class="kpis">'+
      '<div class="kpi"><b>'+s.students+'</b><span>طالب</span></div>'+
      '<div class="kpi"><b>'+s.registered+'</b><span>مسجل</span></div>'+
      '<div class="kpi"><b>'+s.tested+'</b><span>اختبروا</span></div>'+
      '<div class="kpi"><b>'+s.passed+'</b><span>مجتازون 60%+</span></div>'+
      '<div class="kpi"><b>'+s.tests+'</b><span>اختبار</span></div>'+
      '<div class="kpi"><b>'+s.achievements+'</b><span>إنجاز/شهادة</span></div>'+
    '</div>',
    '<h2>ملخص أداء الطلاب</h2>',
    '<table><thead><tr><th>الطالب / المدرسة</th><th>اختبارات الفترة</th><th>أفضل نتيجة</th><th>المتوسط</th><th>الاجتياز</th><th>الإنجازات التراكمية</th><th>آخر اختبار</th><th>الحالة</th></tr></thead><tbody>'+studentsRows+'</tbody></table>',
    '<p class="note">الاجتياز = أفضل نتيجة اختبار خلال الفترة ≥ 60%، والإنجازات = عدد الشهادات التراكمية المستحقة (كل اختبار 60%+). الطلاب الذين لم يختبروا يظهرون أيضاً لمتابعة بياناتهم.</p>',
    '<h2>سجل الاختبارات التفصيلي في الفترة</h2>',
    '<table><thead><tr><th>الطالب</th><th>المدرسة</th><th>الاختبار</th><th>الدرجة</th><th>صح / الكلي</th><th>المصدر</th><th>التاريخ</th></tr></thead><tbody>'+detailRows+'</tbody></table>',
    '<p class="note"><b>ملخص الدعم:</b> '+s.passed+' مجتاز • '+support+' بحاجة إلى دعم • متوسط الدرجات '+s.avg+'%.</p>',
    '<div class="sign"><span>إعداد: إدارة المبادرة — مدرسة الأمير نايف الثانوية</span><span>التوقيع: ____________________</span></div>',
    '<div class="foot">تم إصدار هذا التقرير من منصة المبادرة • البيانات المحلية والنتائج المزامنة من أجهزة الطلاب.</div>',
    '</body></html>'
  ].join('');
  const win=window.open('','_blank');
  if(!win){alert('يرجى السماح بالنوافذ المنبثقة لطباعة التقرير.');return;}
  win.document.open();win.document.write(html);win.document.close();win.focus();
  setTimeout(function(){try{win.print();}catch(e){}},400);
}
function clearData(){if(confirm('مسح كل النتائج والمستخدمين؟')){localStorage.removeItem(LS_RESULTS);localStorage.removeItem(LS_USERS);dashRange='all';renderDashboard();renderStats();renderMyResults();}}

// ===== مزامنة نتائج الطلاب بين الأجهزة =====
const CLOUD_DEFAULT_TOPIC='omar-sync-8d3f6a1c9e4b7f20';
let cloudPulling=false,cloudPollTimer=null,cloudPushTimer=null;

function cloudTopic(){return localStorage.getItem('omar_cloud_topic')||CLOUD_DEFAULT_TOPIC;}
function cloudUrl(path){return 'https://ntfy.sh/'+encodeURIComponent(cloudTopic())+(path||'');}
function cloudText(v,max){
  return String(v==null?'':v).replace(/[\u0000-\u001F<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,max||120);
}
function cloudScore(v){const n=Number(v);return Number.isFinite(n)?Math.max(0,Math.min(100,Math.round(n))):0;}
function cloudCurrentStudent(){
  const u=getUser();
  if(!u||!u.name)return null;
  if(u.role==='ولي أمر'||isStaffRole(u.role))return null;
  return u;
}
function cloudStudentStatus(msg){const el=document.getElementById('mySyncStatus');if(el)el.textContent=msg;}
function compactCloudResult(r){
  const rec={e:cloudText(r.exam,120),i:cloudText(r.examId,40),sc:cloudScore(r.score),d:cloudText(r.date,80),di:cloudText(r.dateISO,10),ts:Number(r.ts)||0};
  if(r.correct!=null&&Number.isFinite(Number(r.correct)))rec.c=Number(r.correct);
  if(r.total!=null&&Number.isFinite(Number(r.total)))rec.t=Number(r.total);
  return rec;
}
function cloudResultKey(r){
  return [cloudText(r.student,120),cloudText(r.school,120),cloudText(r.exam,120),Number(r.ts)||cloudText(r.date,80),cloudScore(r.score)].join('|');
}
function cloudPushNow(force){
  const u=cloudCurrentStudent();
  if(!u)return Promise.resolve(false);
  const last=Number(localStorage.getItem('omar_cloud_push_last')||0);
  if(!force&&Date.now()-last<6*60*60*1000)return Promise.resolve(false);
  const mine=getResults().filter(function(r){return r&&r.student===u.name;});
  const payload={t:'omar-results',v:1,n:cloudText(u.name,120),s:cloudText(u.school,120),r:mine.slice(-40).map(compactCloudResult)};
  let body=JSON.stringify(payload);
  while(body.length>3600&&payload.r.length>1){payload.r=payload.r.slice(1);body=JSON.stringify(payload);}
  if(body.length>3600){payload.r=[];body=JSON.stringify(payload);}
  cloudStudentStatus('⏳ جاري إرسال النتائج...');
  return fetch(cloudUrl(''),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body})
    .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);localStorage.setItem('omar_cloud_push_last',String(Date.now()));cloudStudentStatus('✅ تم إرسال نتائجك إلى لوحة المعلم');return true;})
    .catch(function(){cloudStudentStatus('⚠️ تعذر الإرسال — سيُعاد عند فتح المنصة أو عبر زر الإرسال');return false;});
}
function cloudPushSoon(force){
  if(cloudPushTimer)clearTimeout(cloudPushTimer);
  cloudPushTimer=setTimeout(function(){cloudPushTimer=null;cloudPushNow(force);},force?400:1200);
}
function mergeCloudPayload(p){
  const name=cloudText(p&&p.n,120),school=cloudText(p&&p.s,120);
  if(!name)return {results:0,students:0};
  const users=getUsers();let addedStudents=0;
  if(!users.some(function(u){return u&&u.name===name&&(u.school||'')===school&&u.role!=='ولي أمر'&&!isStaffRole(u.role);})){
    users.push({name:name,school:school,role:'طالب',date:new Date().toLocaleString('ar-SA'),dateISO:localDayKey(new Date()),source:'مزامنة'});
    saveUsers(users);addedStudents=1;
  }
  const rows=getResults();let addedResults=0;
  (Array.isArray(p&&p.r)?p.r:[]).slice(0,40).forEach(function(x){
    if(!x||!x.e)return;
    const rec={student:name,school:school,role:'طالب',exam:cloudText(x.e,120),examId:cloudText(x.i,40),score:cloudScore(x.sc),date:cloudText(x.d,80),dateISO:cloudText(x.di,10),ts:Number(x.ts)||0,source:'مزامنة'};
    if(x.c!=null&&Number.isFinite(Number(x.c)))rec.correct=Number(x.c);
    if(x.t!=null&&Number.isFinite(Number(x.t)))rec.total=Number(x.t);
    if(!rec.dateISO||!rec.ts){const t=resultTime(rec);if(t){rec.ts=t;rec.dateISO=localDayKey(new Date(t));}}
    if(!rec.date)rec.date=rec.dateISO||new Date(rec.ts||Date.now()).toLocaleString('ar-SA');
    if(rows.some(function(r){return cloudResultKey(r)===cloudResultKey(rec);}))return;
    rows.push(rec);addedResults++;
  });
  if(addedResults)saveResults(rows);
  return {results:addedResults,students:addedStudents};
}
function cloudStatusLine(msg){
  const el=document.getElementById('cloudStatus');if(!el)return;
  const last=Number(localStorage.getItem('omar_cloud_last')||0);
  const stamp=last?'آخر مزامنة: '+new Date(last).toLocaleTimeString('ar-SA'):'آخر مزامنة: لم تتم بعد';
  el.innerHTML='🌐 <b>المزامنة السحابية:</b> '+escHtml(msg)+' <small class="muted">'+escHtml(stamp)+'</small><br><small class="muted">تتم المزامنة أثناء فتح اللوحة؛ افتحها دورياً. ليصل سجل طالب، اطلب منه فتح المنصة مرة واحدة بعد التحديث.</small>';
}
function cloudPullResults(manual){
  if(cloudPulling)return Promise.resolve(0);
  cloudPulling=true;
  cloudStatusLine('جارٍ سحب نتائج الطلاب من أجهزتهم...');
  const since=localStorage.getItem('omar_cloud_since')||'all';
  return fetch(cloudUrl('/json?poll=1&since='+encodeURIComponent(since)),{headers:{Accept:'application/json'}})
    .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text();})
    .then(function(txt){
      let addedResults=0,addedStudents=0;
      String(txt||'').split('\n').filter(Boolean).forEach(function(line){
        let m;try{m=JSON.parse(line);}catch(e){return;}
        if(!m||m.event!=='message'||!m.message)return;
        let p;try{p=JSON.parse(m.message);}catch(e){return;}
        if(!p||p.t!=='omar-results')return;
        const res=mergeCloudPayload(p);addedResults+=res.results;addedStudents+=res.students;
      });
      localStorage.setItem('omar_cloud_since',String(Math.floor(Date.now()/1000)-120));
      localStorage.setItem('omar_cloud_last',String(Date.now()));
      cloudPulling=false;
      if(addedResults||addedStudents){renderStats();renderDashboard();}
      cloudStatusLine((addedResults||addedStudents)?('تم استيراد '+addedResults+' نتيجة'+(addedStudents?(' و'+addedStudents+' طالب'):'')+'.'):'لا توجد نتائج جديدة.');
      return addedResults;
    })
    .catch(function(){cloudPulling=false;cloudStatusLine('تعذر الاتصال بخدمة المزامنة. تحقق من الإنترنت ثم أعد المحاولة.');return 0;});
}
function startCloudPolling(){
  if(cloudPollTimer)return;
  cloudPollTimer=setInterval(function(){
    const sec=document.getElementById('sec-dashboard'),body=document.getElementById('dashBody');
    if(sec&&sec.classList.contains('show')&&body&&body.style.display!=='none')cloudPullResults(false);
  },15000);
}
function stopCloudPolling(){if(cloudPollTimer){clearInterval(cloudPollTimer);cloudPollTimer=null;}}

migrateResultDates();
renderUser();renderStats();renderMyResults();
cloudPushSoon(false);
window.addEventListener('storage',function(e){
 if(e.key!==LS_RESULTS&&e.key!==LS_USERS)return;
 renderStats();
 const body=document.getElementById('dashBody');
 if(body&&body.style.display!=='none')renderDashboard();
});

// ===== مكتبة فيديو يوتيوب =====
const LS_VIDEOS='omar_videos';
function getVideos(){try{return JSON.parse(localStorage.getItem(LS_VIDEOS))||[]}catch{return[]}}
function saveVideos(v){localStorage.setItem(LS_VIDEOS,JSON.stringify(v))}
function ytId(url){
 if(!url)return null;
 const m=url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
 if(m)return m[1];
 const m2=url.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
 return m2?m2[1]:null;
}
let vidFilter='all';
function filterVideos(cat,btn){
 vidFilter=cat;
 const tabs=btn.parentElement.querySelectorAll('.tab');tabs.forEach(t=>t.classList.remove('active'));btn.classList.add('active');
 renderVideos();
}
function addVideo(){
 const title=document.getElementById('vidTitle').value.trim();
 const url=document.getElementById('vidUrl').value.trim();
 const cat=document.getElementById('vidCat').value;
 if(!title||!url){alert('أدخل عنوان المقطع ورابط يوتيوب');return;}
 const id=ytId(url);
 if(!id){alert('الرابط غير صالح — الصق رابط يوتيوب صحيح (watch / youtu.be / shorts)');return;}
 const vids=getVideos();vids.unshift({title,url,id,cat,date:new Date().toLocaleDateString('ar-SA')});
 saveVideos(vids);
 document.getElementById('vidTitle').value='';document.getElementById('vidUrl').value='';
 renderVideos();alert('تمت إضافة المقطع بنجاح ✅');
}
function delVideo(i){
 if(!confirm('حذف هذا المقطع؟'))return;
 const vids=getVideos();vids.splice(i,1);saveVideos(vids);renderVideos();
}
function renderVideos(){
 const grid=document.getElementById('videoGrid');if(!grid)return;
 const vids=getVideos();
 const list=vids.filter(v=>vidFilter==='all'||v.cat===vidFilter);
 grid.innerHTML=list.length?list.map((v)=>{
  const idx=vids.indexOf(v);
  return '<div class="card vid"><span class="vcat">'+v.cat+'</span><h3 style="margin:4px 0">'+v.title+'</h3><iframe src="https://www.youtube.com/embed/'+v.id+'" title="'+v.title+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe><div class="row"><a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="'+v.url+'">فتح في يوتيوب</a><button class="btn danger" onclick="delVideo('+idx+')">حذف</button></div></div>';
 }).join(''):'<div class="card"><p class="muted">لا توجد مقاطع مضافة بعد في هذا التصنيف — أضف أول مقطع من الأعلى، أو استخدم روابط البحث الجاهزة.</p></div>';
}
renderVideos();

// ===== دليل الدورات =====
const LS_COURSES='omar_courses';
let courseFilter='all';
function getCourses(){try{return JSON.parse(localStorage.getItem(LS_COURSES))||[]}catch{return[]}}
function saveCourses(c){localStorage.setItem(LS_COURSES,JSON.stringify(c))}
function filterCourses(t,btn){courseFilter=t;btn.parentElement.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');renderCourses();}
function addCourse(){
 const name=document.getElementById('cName').value.trim();
 const type=document.getElementById('cType').value;
 const url=document.getElementById('cUrl').value.trim();
 const note=document.getElementById('cNote').value.trim();
 if(!name||!url){alert('أدخل اسم الدورة ورابط الاشتراك');return;}
 if(!/^https?:\/\//i.test(url)){alert('الرابط يجب أن يبدأ بـ http');return;}
 const c=getCourses();c.unshift({name,type,url,note,date:new Date().toLocaleDateString('ar-SA')});saveCourses(c);
 document.getElementById('cName').value='';document.getElementById('cUrl').value='';document.getElementById('cNote').value='';
 renderCourses();alert('تمت إضافة الدورة ✅');
}
function delCourse(i){if(!confirm('حذف هذه الدورة؟'))return;const c=getCourses();c.splice(i,1);saveCourses(c);renderCourses();}
function renderCourses(){
 const g=document.getElementById('courseGrid');if(!g)return;
 const all=getCourses();
 const list=all.filter(c=>courseFilter==='all'||c.type.includes(courseFilter));
 g.innerHTML=list.length?list.map((c)=>{
  const idx=all.indexOf(c);
  return '<div class="card"><span class="vcat">'+c.type+'</span><h3 style="margin:6px 0">'+c.name+'</h3>'+(c.note?'<p class="muted">'+c.note+'</p>':'')+'<div class="row"><a class="btn primary" style="text-decoration:none" target="_blank" rel="noopener" href="'+c.url+'">🔗 اشترك الآن</a><button class="btn danger" onclick="delCourse('+idx+')">حذف</button></div></div>';
 }).join(''):'<div class="card"><p class="muted">لا توجد دورات مضافة بعد — أضف أول دورة معتمدة من الأعلى.</p></div>';
}
renderCourses();

// ===== تطبيق مستقبلهم =====
function saveStoreLinks(){
 const a=document.getElementById('setAndroid').value.trim();
 const i=document.getElementById('setIos').value.trim();
 if(a)localStorage.setItem('omar_android',a);
 if(i)localStorage.setItem('omar_ios',i);
 applyStoreLinks();alert('تم حفظ روابط التحميل ✅');
}
function applyStoreLinks(){
 const a=localStorage.getItem('omar_android'),i=localStorage.getItem('omar_ios');
 if(a)document.getElementById('dlAndroid').href=a;
 if(i)document.getElementById('dlIos').href=i;
}
function uploadMustaqbal(){
 const st=document.getElementById('mStudent').value.trim();
 const sc=document.getElementById('mSchool').value.trim();
 const ex=document.getElementById('mExam').value;
 const score=parseInt(document.getElementById('mScore').value,10);
 if(!st||!sc||isNaN(score)||score<0||score>100){alert('أكمل البيانات والدرجة من 0 إلى 100');return;}
 const res=getResults();const now=new Date();
 res.push({student:st,school:sc,role:'طالب',exam:ex+' (عبر مستقبلهم)',examId:'external',score,correct:'—',total:'—',date:now.toLocaleString('ar-SA'),dateISO:localDayKey(now),ts:now.getTime(),source:'تطبيق مستقبلهم'});
 saveResults(res);renderStats();renderMustaqbalList();
 document.getElementById('mustaqbalMsg').innerHTML='<div class="notice">✅ تم رفع تقدم <b>'+st+'</b> ('+score+'%) — يظهر الآن في لوحة ولي الأمر وصاحب المبادرة.</div>';
}
function renderMustaqbalList(){
 const el=document.getElementById('mustaqbalList');if(!el)return;
 const ext=getResults().filter(r=>r.source==='تطبيق مستقبلهم').slice().reverse().slice(0,10);
 el.innerHTML=ext.length?('<table><tr><th>الطالب</th><th>المدرسة</th><th>الاختبار</th><th>الدرجة</th><th>التاريخ</th></tr>'+ext.map(r=>'<tr><td>'+r.student+'</td><td>'+r.school+'</td><td>'+r.exam+'</td><td><b>'+r.score+'%</b></td><td>'+r.date+'</td></tr>').join('')+'</table>'):'<p class="muted">لا يوجد تقدم مرفوع بعد عبر التطبيق.</p>';
}
applyStoreLinks();renderMustaqbalList();
