const PICS=[['apple','🍎'],['bread','🍞'],['milk','🥛'],['egg','🥚'],['water','💧'],['rice','🍚'],['chicken','🍗'],['tea','🍵'],
['cat','🐱'],['dog','🐶'],['fish','🐟'],['bird','🐦'],['car','🚗'],['ball','⚽'],['book','📖'],['house','🏠'],
['sun','☀️'],['moon','🌙'],['mother','👩'],['father','👨'],['red','🔴'],['blue','🔵'],['green','🟢'],['yellow','🟡']];

function listen(){
 round(mix(PICS).slice(0,10),0,0);
}

function round(list,n,score){
 if(n===list.length){
  active();
  const stars=score>=9?3:score>=6?2:1;
  show(`<div class="glass big"><h2>آفرین! 🎉</h2><div>${'⭐'.repeat(stars)}</div><p class="m">${score} از ${list.length} را بار اول درست زدی.</p></div>
  <button class="btn" id="again">دوباره بازی کن</button><button class="glass opt" id="end">برگشت به خانه</button>`,'home');
  $('#again').onclick=listen;
  $('#end').onclick=()=>home();
  return;
 }
 const [word,pic]=list[n];
 const opts=mix([[word,pic],...mix(PICS.filter(p=>p[0]!==word)).slice(0,3)]);
 show(`${head('گوش کن و پیدا کن 👂')}<div class="bar"><i style="width:${n/list.length*100}%"></i></div>
 <button class="btn" id="hear">🔊 دوباره بشنو</button>
 <div class="grid" style="margin-top:16px">${opts.map(o=>`<button class="glass big pick" style="margin:0;font-size:3.5rem">${o[1]}</button>`).join('')}</div>
 <div id="more"></div>`,'home');
 $('#back').onclick=()=>home();
 $('#hear').onclick=()=>say(word);
 say(word);
 let done=false,first=true;
 app.querySelectorAll('.pick').forEach((b,k)=>b.onclick=()=>{
  if(done)return;
  if(opts[k][0]!==word){first=false;b.classList.add('no');say(word);return}
  done=true;b.classList.add('ok');say(word);
  $('#more').innerHTML=`<div class="glass big en">${word} ${pic}</div><button class="btn">بعدی</button>`;
  $('#more button').onclick=()=>round(list,n+1,score+(first?1:0));
  $('#more button').scrollIntoView({behavior:'smooth'});
 });
}

const oldHome=home;
home=function(){
 oldHome();
 const b=document.createElement('button');
 b.className='btn';
 b.textContent='🎧 بازی شنیداری';
 b.style.margin='0 0 16px';
 b.onclick=listen;
 app.querySelector('.hero').after(b);
};
home();
