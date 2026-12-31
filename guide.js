const css=document.createElement('style');
css.textContent=`
nav{align-items:center}
nav button{padding:6px 8px}
nav .owl-tab{width:58px;height:58px;margin-top:-26px;border-radius:50%;justify-content:center;flex:none;padding:0;background:linear-gradient(135deg,#c4b5fd,#6366f1);border:4px solid var(--bg,#0d0b24);box-shadow:0 6px 18px -4px #8b5cf6aa}
nav .owl-tab.on{background:linear-gradient(135deg,#f5d0fe,#8b5cf6);box-shadow:0 0 24px #a78bfa}
.owlsvg{stroke:none;width:52px;height:52px}
nav .owlsvg{width:39px;height:39px}
.owl{display:flex;gap:12px;align-items:center;padding:14px;margin:16px 0}
.owl .owlsvg{flex:none}
.owl-big{text-align:center;padding:24px 18px}
.owl-big .owlsvg{width:150px;height:150px;animation:bob 2s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(-10px) rotate(5deg)}}
.owl-big input{width:100%;font:inherit;color:inherit;text-align:center;background:var(--glass);border:1px solid var(--line);border-radius:14px;padding:10px;margin-top:12px}
`;
document.head.appendChild(css);

const OWL='<svg class="owlsvg" viewBox="0 0 64 64"><path fill="#8b5a2b" d="M10 6l12 8c6-3 14-3 20 0l12-8-2 18c3 5 4 10 4 15 0 14-11 22-24 22S8 53 8 39c0-5 1-10 4-15z"/><ellipse fill="#f5deb3" cx="32" cy="45" rx="14" ry="14"/><circle fill="#fff" cx="22" cy="28" r="10"/><circle fill="#fff" cx="42" cy="28" r="10"/><circle fill="#1e1b4b" cx="23" cy="29" r="5"/><circle fill="#1e1b4b" cx="41" cy="29" r="5"/><circle fill="#fff" cx="25" cy="27" r="1.8"/><circle fill="#fff" cx="43" cy="27" r="1.8"/><path fill="#f97316" d="M28 35h8l-4 8zM20 60l4-5 4 5zM36 60l4-5 4 5z"/></svg>';

function owlPage(){
 show(`<div class="glass owl-big">${OWL}<h2 id="talk"></h2><div id="area"></div></div>`,'owl');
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
 $('#area').innerHTML=`${next<0?'':'<button class="btn" id="go">📚 شروع درس</button>'}<button class="btn" id="game">🎧 بازی شنیداری</button>`;
 if(next>=0)$('#go').onclick=()=>lesson(next);
 $('#game').onclick=()=>listen();
}

const homeWithGame=home;
home=function(){
 homeWithGame();
 app.querySelectorAll('.btn').forEach(b=>{
  if(b.textContent.includes('بازی شنیداری'))b.remove();
 });
};

const showNoOwl=show;
show=function(html,tab){
 showNoOwl(html,tab);
 const b=document.createElement('button');
 b.className='owl-tab'+(tab==='owl'?' on':'');
 b.setAttribute('aria-label','جغد دانا');
 b.innerHTML=OWL;
 b.onclick=owlPage;
 nav.insertBefore(b,nav.children[2]);
 const win=html.includes('آفرین'),near=html.includes('تقریباً');
 if(!win&&!near)return;
 const box=document.createElement('div');
 box.className='glass owl';
 box.innerHTML=OWL+'<b></b>';
 const name=S.name?S.name+' جان':'دوست من';
 box.querySelector('b').textContent=win?`عالی بود ${name}! 🌟`:`اشکالی ندارد ${name}، دوباره امتحان کنیم 💪`;
 app.prepend(box);
};

home();
