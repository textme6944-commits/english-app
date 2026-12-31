const css=document.createElement('style');
css.textContent=`
.owl{display:flex;gap:12px;align-items:center;padding:14px;margin:16px 0}
.owl .face-owl{font-size:3.4rem;flex:none;animation:bob 2s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(-8px) rotate(6deg)}}
.owl input{width:100%;font:inherit;color:inherit;background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:8px 14px;margin-top:8px}
.owl .btn{margin-top:10px;padding:8px}
`;
document.head.appendChild(css);

function owl(){
 const box=document.createElement('div');
 box.className='glass owl';
 box.innerHTML='<div class="face-owl">🦉</div><div style="flex:1"><b class="talk"></b><div class="extra"></div></div>';
 return box;
}

function askName(box){
 box.querySelector('.talk').textContent='سلام! من جغد دانا هستم. اسم تو چیست؟';
 const extra=box.querySelector('.extra');
 extra.innerHTML='<input maxlength="20" placeholder="اسمت را بنویس"><button class="btn">بزن بریم</button>';
 extra.querySelector('button').onclick=()=>{
  const name=extra.querySelector('input').value.trim();
  if(!name)return;
  S.name=name;save();home();
 };
}

function greet(box){
 const next=L.findIndex((l,i)=>!S.done[i]);
 const talk=box.querySelector('.talk');
 const extra=box.querySelector('.extra');
 talk.textContent=next<0?`${S.name} جان، همه‌ی درس‌ها را تمام کردی! 🏆`:`${S.name} جان، آماده‌ای؟ درس بعدی: ${L[next].t}`;
 if(next>=0){
  extra.innerHTML='<button class="btn">شروع درس</button>';
  extra.querySelector('button').onclick=()=>lesson(next);
 }
 box.querySelector('.face-owl').onclick=()=>askName(box);
}

const homeNoOwl=home;
home=function(){
 homeNoOwl();
 const box=owl();
 app.querySelector('.hero').before(box);
 if(S.name)greet(box);else askName(box);
};

const showNoOwl=show;
show=function(html,tab){
 showNoOwl(html,tab);
 const win=html.includes('آفرین'),near=html.includes('تقریباً');
 if(!win&&!near)return;
 const box=owl(),name=S.name?S.name+' جان':'دوست من';
 box.querySelector('.talk').textContent=win?`عالی بود ${name}! به تو افتخار می‌کنم 🌟`:`اشکالی ندارد ${name}، یک بار دیگر امتحان کنیم 💪`;
 app.prepend(box);
};

home();
