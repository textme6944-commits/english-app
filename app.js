const L=window.LESSONS||[];
const T=[
['I am a student','من دانش‌آموز هستم'],
['How are you today','امروز حالت چطور است'],
['This is my mother','این مادر من است'],
['I like green apples','من سیب سبز دوست دارم'],
['She drinks tea every morning','او هر صبح چای می‌نوشد'],
['We study English on Monday','ما دوشنبه انگلیسی می‌خوانیم'],
['I wake up at six','من ساعت شش بیدار می‌شوم'],
['My brother has a red car','برادرم یک ماشین قرمز دارد']
];
const P={
abc:'M4 19 9 5l5 14M6 14h6M16 9h3a2 2 0 0 1 0 5h-3zM16 14h3.5a2.5 2.5 0 0 1 0 5H16z',
chat:'M21 12a8 8 0 0 1-12 7l-5 1 1.5-4A8 8 0 1 1 21 12z',
hash:'M9 4 7 20M17 4l-2 16M4 9h17M3 15h17',
people:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M18 14a7 7 0 0 1 4 7',
drop:'M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z',
calendar:'M4 6h16v15H4zM4 11h16M8 3v5M16 3v5',
cup:'M5 8h12v7a6 6 0 0 1-12 0zM17 10h2a3 3 0 0 1 0 6h-2M8 2v3M12 2v3',
clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l4 2',
run:'M13 2 4 14h7l-1 8 9-12h-7z',
home:'M3 11 12 3l9 8M5 10v10h14V10',
puzzle:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7',
cards:'M4 7h12v14H4zM8 3h12v14',
chart:'M5 20v-8M12 20V4M19 20v-5',
sound:'M4 9v6h4l5 4V5L8 9zM17 8a6 6 0 0 1 0 8',
back:'M9 5l7 7-7 7'
};
const ic=n=>`<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
let S={done:{},box:{},day:'',streak:0};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('pp')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('pp',JSON.stringify(S))}catch(e){}};
const dayKey=back=>{const d=new Date();d.setDate(d.getDate()-back);return d.toDateString()};
const streak=()=>S.day===dayKey(0)||S.day===dayKey(1)?S.streak:0;
function active(){if(S.day!==dayKey(0)){S.streak=streak()+1;S.day=dayKey(0)}save()}
const app=document.getElementById('app'),nav=document.getElementById('nav');
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const $=s=>app.querySelector(s);
function say(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.length===3&&t[1]===' '?t[0]:t.replace('…',''));u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}
function show(html,tab){
 app.innerHTML=html;scrollTo(0,0);
 app.style.animation='none';void app.offsetWidth;app.style.animation='';
 nav.innerHTML=[['home','خانه'],['puzzle','جمله'],['cards','مرور'],['chart','پیشرفت']].map(([i,t])=>`<button class="${tab===i?'on':''}">${ic(i)}${t}</button>`).join('');
 [home,()=>build(0),review,stats].forEach((f,i)=>nav.children[i].onclick=f);
}
const count=()=>L.filter((l,i)=>S.done[i]).length;
const ring=()=>{const p=Math.round(count()/(L.length||1)*100);return `<div class="ring" style="--p:${p}"><b>${p}٪</b></div>`};
const head=t=>`<button class="play" id="back" aria-label="بازگشت">${ic('back')}</button><h2>${t}</h2>`;
function home(){
 show(`<div class="top"><h1>پله‌پله انگلیسی</h1><span class="glass fire">🔥 ${streak()}</span></div><p class="m">هر روز یک قدم جلوتر</p>
 <div class="glass hero"><div><h2>مسیر A1</h2><p class="m">${count()} از ${L.length} درس تمام شده</p></div>${ring()}</div>
 <div class="grid">${L.map((l,i)=>`<button class="glass card c${i%4}" data-i="${i}"><span class="ic">${ic(l.i)}</span><b>${l.t}</b><span class="m">${S.done[i]?'تمام شد ✓':l.w.length+' مورد'}</span></button>`).join('')}</div>`,'home');
 app.querySelectorAll('.card').forEach(b=>b.onclick=()=>lesson(+b.dataset.i));
}
function lesson(i){
 const l=L[i];
 l.w.forEach(([en])=>S.box[en]??=0);save();
 show(`${head(l.t)}<p class="glass card">${l.g}</p>
 ${l.w.map(([en,fa])=>`<div class="glass row"><div><div class="en">${en}</div><div class="m">${fa}</div></div><button class="play" data-say="${en}" aria-label="پخش">${ic('sound')}</button></div>`).join('')}
 <button class="btn" id="start">شروع آزمون</button>`,'home');
 $('#back').onclick=home;
 app.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>say(b.dataset.say));
 $('#start').onclick=()=>quiz(i,mix(l.w).slice(0,6),0,0);
}
function quiz(i,qs,n,score){
 if(n===qs.length){
  const pass=score>=qs.length-1;if(pass){S.done[i]=1;active()}
  show(`<div class="glass big"><h2>${pass?'آفرین! 🎉':'تقریباً رسیدید'}</h2><b>${score} از ${qs.length}</b><p class="m">${pass?'این درس را گذراندید.':'حداکثر یک غلط مجاز است.'}</p></div><button class="btn" id="next">${pass?'ادامه':'دوباره'}</button>`,'home');
  $('#next').onclick=pass?home:()=>lesson(i);return;
 }
 const [en,fa]=qs[n];
 const opts=mix([fa,...mix(L[i].w.filter(w=>w[1]!==fa)).slice(0,3).map(w=>w[1])]);
 show(`${head('سؤال '+(n+1)+' از '+qs.length)}<div class="bar"><i style="width:${n/qs.length*100}%"></i></div>
 <div class="glass big en">${en}</div>${opts.map(o=>`<button class="glass opt">${o}</button>`).join('')}<div id="more"></div>`,'home');
 $('#back').onclick=()=>lesson(i);
 const btns=[...app.querySelectorAll('.opt')];let done=false;
 btns.forEach((b,k)=>b.onclick=()=>{
  if(done)return;done=true;const right=opts[k]===fa;
  b.classList.add(right?'ok':'no');btns[opts.indexOf(fa)].classList.add('ok');
  $('#more').innerHTML='<button class="btn">سؤال بعد</button>';
  $('#more button').onclick=()=>quiz(i,qs,n+1,score+(right?1:0));
 });
}
function build(n){
 const [en,fa]=T[n%T.length],words=en.split(' '),bank=mix(words.map((w,i)=>i)),picked=[];
 show(`<h2>جمله‌سازی</h2><p class="m">کلمه‌ها را به ترتیب لمس کنید.</p><div class="glass big">${fa}</div>
 <div class="glass words slot" id="slot"></div><div class="words" id="bank"></div><div id="more"></div>`,'puzzle');
 let solved=false;
 function draw(){
  $('#slot').innerHTML=picked.map(i=>`<button class="chip">${words[i]}</button>`).join('');
  $('#bank').innerHTML=bank.map(i=>`<button class="chip" ${picked.includes(i)?'disabled':''}>${words[i]}</button>`).join('');
  [...$('#slot').children].forEach((b,k)=>b.onclick=()=>{if(solved)return;picked.splice(k,1);draw()});
  [...$('#bank').children].forEach((b,k)=>b.onclick=()=>{picked.push(bank[k]);draw()});
  const full=picked.length===words.length,right=full&&picked.map(i=>words[i]).join(' ')===en;
  $('#slot').classList.toggle('ok',right);$('#slot').classList.toggle('no',full&&!right);
  $('#more').innerHTML=right?'<button class="btn">جمله‌ی بعد</button>':full?'<p class="m">ترتیب درست نیست. روی کلمه لمس کنید تا برگردد.</p>':'';
  if(right){solved=true;active();say(en);$('#more button').onclick=()=>build(n+1)}
 }
 draw();
}
function review(){
 const all=L.flatMap(l=>l.w).filter(w=>w[0] in S.box);
 if(!all.length){show('<h2>مرور لغت‌ها</h2><div class="glass big"><p class="m">اول یک درس را باز کنید.</p></div>','cards');return}
 const low=Math.min(...all.map(w=>S.box[w[0]]));
 const [en,fa]=mix(all.filter(w=>S.box[w[0]]===low))[0];
 show(`<h2>مرور لغت‌ها</h2><p class="m">معنی را حدس بزنید و کارت را لمس کنید.</p>
 <button class="flip"><div class="in"><div class="glass face en">${en}</div><div class="glass face back">${fa}</div></div></button><div id="more"></div>`,'cards');
 $('.flip').onclick=()=>{
  if($('.turn'))return;$('.flip').classList.add('turn');say(en);
  $('#more').innerHTML='<button class="btn">بلد بودم</button><button class="glass opt">بلد نبودم</button>';
  const [yes,no]=$('#more').children;
  yes.onclick=()=>{S.box[en]++;active();review()};
  no.onclick=()=>{S.box[en]=0;active();review()};
 };
}
function stats(){
 const seen=Object.keys(S.box).length,good=Object.values(S.box).filter(v=>v>0).length;
 show(`<h2>پیشرفت شما</h2><div class="glass hero"><div><b>🔥 ${streak()} روز پیاپی</b><p class="m">${count()} درس تمام شده</p></div>${ring()}</div>
 <div class="grid"><div class="glass card c2"><span class="ic">${ic('cards')}</span><h2>${seen}</h2><span class="m">مورد دیده شده</span></div>
 <div class="glass card c3"><span class="ic">${ic('chart')}</span><h2>${good}</h2><span class="m">مورد یادگرفته</span></div></div>`,'chart');
}
home();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
