const css=document.createElement('style');
css.textContent=`
nav button{padding:6px 8px}
nav .owl-tab{width:72px;height:72px;margin-top:-34px;border-radius:50%;justify-content:center;flex:none;padding:0;color:#2a1a00;font-weight:900;font-size:.65rem;line-height:1.3;background:linear-gradient(135deg,#fde047,#f59e0b);border:5px solid #0d0b24;box-shadow:0 0 22px #f59e0baa}
nav .owl-tab span{font-size:1.9rem;line-height:1.1}
nav .owl-tab.on{color:#2a1a00;background:linear-gradient(135deg,#fef08a,#fb923c);box-shadow:0 0 32px #fbbf24}
.owl{display:flex;gap:12px;align-items:center;padding:14px;margin:16px 0}
.owl .face-owl{font-size:3.4rem;flex:none}
.owl-big{text-align:center;padding:24px 18px}
.owl-big .face-owl{font-size:6rem;animation:bob 2s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(-10px) rotate(6deg)}}
.owl-big input{width:100%;font:inherit;color:inherit;text-align:center;background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:10px;margin-top:12px}
`;
document.head.appendChild(css);

const TIPS=[
'هر روز کمی تمرین کن، حتی پنج دقیقه 🌱',
'کلمه‌ها را بلند تکرار کن 🗣️',
'اشتباه کردن بخشی از یاد گرفتن است 💛',
'اسم چیزهای اتاقت را به انگلیسی بگو 🏠'
];

function owlPage(){
 show(`<div class="glass owl-big"><div class="face-owl">🦉</div><h2 id="talk"></h2><p class="m" id="tip"></p><div id="area"></div></div>`,'owl');
 $('#tip').textContent=TIPS[Math.floor(Math.random()*TIPS.length)];
 if(S.name)owlHello();else owlName();
}

function owlName(){
 $('#talk').textContent='سلام! من جغد دانا هستم. اسم تو چیست؟';
 $('#area').innerHTML='<input maxlength="20" placeholder="اسمت را بنویس"><button class="btn">بزن بریم</button>';
 $('#area button').onclick=()=>{
  const name=$('#area input').value.trim();
  if(!name)return;
  S.name=name;save();owlPage();
 };
}

function owlHello(){
 const next=L.findIndex((l,i)=>!S.done[i]);
 $('#talk').textContent=next<0?`${S.name} جان، همه‌ی درس‌ها را تمام کردی! 🏆`:`${S.name} جان، درس بعدی: ${L[next].t}`;
 $('#area').innerHTML=`${next<0?'':'<button class="btn" id="go">📚 شروع درس</button>'}
 <button class="btn" id="game">🎧 بازی شنیداری</button>
 <button class="glass opt" id="rename" style="text-align:center">✏️ عوض کردن اسم</button>`;
 if(next>=0)$('#go').onclick=()=>lesson(next);
 $('#game').onclick=()=>listen();
 $('#rename').onclick=owlName;
}

const showNoOwl=show;
show=function(html,tab){
 showNoOwl(html,tab);
 const b=document.createElement('button');
 b.className='owl-tab'+(tab==='owl'?' on':'');
 b.innerHTML='<span>🦉</span>جغد دانا';
 b.onclick=owlPage;
 nav.insertBefore(b,nav.children[2]);
 const win=html.includes('آفرین'),near=html.includes('تقریباً');
 if(!win&&!near)return;
 const box=document.createElement('div');
 box.className='glass owl';
 box.innerHTML='<div class="face-owl">🦉</div><b></b>';
 const name=S.name?S.name+' جان':'دوست من';
 box.querySelector('b').textContent=win?`عالی بود ${name}! به تو افتخار می‌کنم 🌟`:`اشکالی ندارد ${name}، یک بار دیگر امتحان کنیم 💪`;
 app.prepend(box);
};

home();
