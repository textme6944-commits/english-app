S.set=Object.assign({sound:true,rate:.85,accent:'en-US',theme:0,light:false,big:false,anim:true,q:6},S.set);

const THEMES=[['#7c3aed','#06b6d4','#ec4899'],['#2563eb','#06b6d4','#6366f1'],['#059669','#84cc16','#14b8a6'],['#ea580c','#f43f5e','#f59e0b']];

const st=document.createElement('style');
st.textContent=`
body{--bg:#0d0b24}
body.light{color-scheme:light;--bg:#eef0ff;--ink:#1e1b4b;--mute:#57538a;--glass:rgba(255,255,255,.65);--line:rgba(99,102,241,.22);background:#eef0ff}
body.light .ring b{background:#fff}
body.light .btn,body.light nav button.on{color:#fff}
body.calm *{animation:none!important;transition:none!important}
.gear{width:52px;height:52px;border-radius:50%;display:grid;place-items:center}
.gear svg{width:28px;height:28px}
.set{padding:16px;margin-top:14px}
.choices{display:flex;gap:8px;margin-top:10px}
.choices button{flex:1;padding:8px;border-radius:14px;border:1px solid var(--line);background:var(--glass)}
.choices button.on{color:#fff;border-color:transparent;background:linear-gradient(120deg,#8b5cf6,#ec4899)}
`;
document.head.appendChild(st);

function applySettings(){
 const c=S.set;
 document.body.classList.toggle('light',c.light);
 document.body.classList.toggle('calm',!c.anim);
 app.style.zoom=c.big?1.15:1;
 document.querySelectorAll('.blob').forEach((b,i)=>b.style.background=THEMES[c.theme][i]);
}

say=function(t){
 if(!S.set.sound||!window.speechSynthesis)return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(t.length===3&&t[1]===' '?t[0]:t.replace('…',''));
 u.lang=S.set.accent;u.rate=S.set.rate;
 speechSynthesis.speak(u);
};

const quizBase=quiz;
quiz=function(i,qs,n,score){
 if(n===0)qs=mix(L[i].w).slice(0,S.set.q);
 quizBase(i,qs,n,score);
};

const confettiBase=confetti;
confetti=function(){if(S.set.anim)confettiBase()};

const OPTIONS=[
['sound','🔊 صدا',[[true,'روشن'],[false,'خاموش']]],
['rate','🐢 سرعت تلفظ',[[.6,'آهسته'],[.85,'معمولی'],[1.1,'تند']]],
['accent','🌍 لهجه',[['en-US','آمریکایی'],['en-GB','بریتانیایی']]],
['q','❓ تعداد سؤال آزمون',[[4,'۴'],[6,'۶'],[8,'۸']]],
['light','🌗 حالت نمایش',[[false,'شب'],[true,'روز']]],
['theme','🎨 رنگ برنامه',[[0,'بنفش'],[1,'آبی'],[2,'سبز'],[3,'نارنجی']]],
['big','🔠 اندازه‌ی نوشته',[[false,'معمولی'],[true,'بزرگ']]],
['anim','✨ حرکت و جشن',[[true,'روشن'],[false,'خاموش']]]
];

function settings(){
 const y=scrollY;
 show(`${head('⚙️ تنظیمات')}
 <div class="glass set"><b>👤 اسم کودک</b><input id="nm" maxlength="20" style="width:100%;font:inherit;color:inherit;background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:8px 14px;margin-top:8px"></div>
 ${OPTIONS.map(([k,t,list])=>`<div class="glass set"><b>${t}</b><div class="choices">${list.map(([v,n],j)=>`<button data-k="${k}" data-j="${j}" class="${S.set[k]===v?'on':''}">${n}</button>`).join('')}</div></div>`).join('')}
 <button class="btn" id="test">🔈 امتحان صدا</button>
 <button class="glass opt no" id="reset" style="text-align:center">🗑️ پاک کردن پیشرفت</button>
 <p class="m" style="text-align:center;margin-top:14px">اطلاعات فقط روی همین گوشی ذخیره می‌شود.</p>`,'chart');
 $('#nm').value=S.name||'';
 $('#nm').onchange=e=>{S.name=e.target.value.trim();save()};
 $('#back').onclick=()=>stats();
 $('#test').onclick=()=>say('Hello, my friend');
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k,o=OPTIONS.find(x=>x[0]===k);
  S.set[k]=o[2][+b.dataset.j][0];save();applySettings();
  const pos=scrollY;settings();scrollTo(0,pos);
 });
 let sure=false;
 $('#reset').onclick=()=>{
  if(!sure){sure=true;$('#reset').textContent='مطمئنی؟ دوباره بزن';return}
  S.done={};S.box={};S.stars=0;S.streak=0;S.day='';save();stats();
 };
}

const statsBase=stats;
stats=function(){
 statsBase();
 const title=app.querySelector('h2'),row=document.createElement('div'),g=document.createElement('button');
 row.className='top';
 g.className='glass gear';
 g.setAttribute('aria-label','تنظیمات');
 g.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>';
 g.onclick=settings;
 title.before(row);
 row.append(title,g);
};

applySettings();
home();
