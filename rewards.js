const stars=()=>(S.stars||0)+count()*3+Object.values(S.box).filter(v=>v>0).length;

const BADGES=[
['🌱','جوانه','۵ ستاره',5],
['🐣','جوجه‌ی زرنگ','۱۵ ستاره',15],
['🦊','روباه باهوش','۳۰ ستاره',30],
['🦁','شیر دانا','۶۰ ستاره',60],
['🚀','فضانورد','۱۰۰ ستاره',100],
['👑','قهرمان انگلیسی','۱۵۰ ستاره',150]
];

function confetti(){
 for(let i=0;i<40;i++){
  const c=document.createElement('span');
  c.textContent=['🎉','⭐','🎈','✨'][i%4];
  c.style.cssText=`position:fixed;top:-40px;left:${Math.random()*100}vw;font-size:${16+Math.random()*16}px;pointer-events:none;z-index:9`;
  document.body.appendChild(c);
  if(c.animate)c.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(110vh) rotate(${Math.random()*720}deg)`}],{duration:1800+Math.random()*1500,fill:'forwards'});
  setTimeout(()=>c.remove(),3400);
 }
}

const oldShow=show;
show=function(html,tab){
 oldShow(html,tab);
 if(html.includes('آفرین'))confetti();
};

const oldRound=round;
round=function(list,n,score){
 if(n===list.length)S.stars=(S.stars||0)+(score>=9?3:score>=6?2:1);
 oldRound(list,n,score);
};

const homeBefore=home;
home=function(){
 homeBefore();
 app.querySelector('.fire').textContent=`⭐ ${stars()}  🔥 ${streak()}`;
};

const oldStats=stats;
stats=function(){
 oldStats();
 const s=stars();
 app.insertAdjacentHTML('beforeend',`<h2>مدال‌های من (⭐ ${s})</h2><div class="grid">${BADGES.map(([e,name,need,min])=>`<div class="glass card" style="text-align:center;opacity:${s>=min?1:.35}"><div style="font-size:3rem">${s>=min?e:'🔒'}</div><b>${name}</b><span class="m">${need}</span></div>`).join('')}</div>`);
};

home();
