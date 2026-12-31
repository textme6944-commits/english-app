L.push(
{t:'حیوانات',i:'paw',g:box('حیوان‌ها دوست‌های ما هستند 🐾 برای گفتن «این یک … است» می‌گوییم It is a.'+ex('It is a cat.','این یک گربه است 🐱')),w:[['cat','گربه 🐱'],['dog','سگ 🐶'],['bird','پرنده 🐦'],['fish','ماهی 🐟'],['horse','اسب 🐴'],['cow','گاو 🐮'],['lion','شیر 🦁'],['rabbit','خرگوش 🐰']]},
{t:'بدن من',i:'smile',g:box('به هر جای بدنت دست بزن و اسمش را بگو 🙌'+ex('This is my nose.','این بینی من است 👃')),w:[['head','سر'],['eye','چشم 👁️'],['ear','گوش 👂'],['nose','بینی 👃'],['mouth','دهان 👄'],['hand','دست ✋'],['foot','پا 🦶'],['hair','مو 💇']]},
{t:'مدرسه',i:'school',g:box('در کیفت چه داری؟ 🎒 بگو I have.'+ex('I have a book.','من یک کتاب دارم 📖')),w:[['school','مدرسه 🏫'],['teacher','معلم 🧑‍🏫'],['book','کتاب 📖'],['pen','خودکار 🖊️'],['pencil','مداد ✏️'],['bag','کیف 🎒'],['desk','میز تحریر'],['ruler','خط‌کش 📏']]}
);
P.paw='M12 13c-3 0-6 3-5 6s3 1 5 1 4 2 5-1-2-6-5-6zM5 11h.1M9 6h.1M15 6h.1M19 11h.1';
P.smile='M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14c2 3 6 3 8 0M9 9h.1M15 9h.1';
P.school='M3 10 12 4l9 6M5 10v10h14V10M10 20v-5h4v5';

const xcss=document.createElement('style');
xcss.textContent=`
.acts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}
.act{padding:14px 4px;border-radius:22px;font-weight:900;font-size:.8rem;color:#fff;background:linear-gradient(150deg,var(--a),var(--z));box-shadow:0 10px 22px -10px var(--a)}
.act span{display:block;font-size:2.2rem}
.pad{display:block;width:100%;aspect-ratio:1;background:#fff;border-radius:28px;touch-action:none;margin-top:14px}
.center{text-align:center}
#app.fit{padding-top:calc(10px + env(safe-area-inset-top));padding-bottom:96px}
#app.fit h2{margin:4px 0;font-size:1.15rem;line-height:38px}
#app.fit #back{float:right;width:38px;height:38px;margin:4px 0 0 10px}
#app.fit .bar{clear:both;margin-top:6px}
#app.fit .big{padding:10px;margin:10px 0 0;font-size:1.5rem;border-radius:20px}
#app.fit .opt{padding:7px 16px;margin-top:8px;border-radius:18px}
#app.fit .btn{padding:9px;margin-top:8px}
#app.fit .flip{height:min(240px,32vh);margin-top:8px}
`;
document.head.appendChild(xcss);

const showNoFit=show;
show=function(html,tab){
 app.classList.toggle('fit',html.includes('class="flip"')||(html.includes('class="bar"')&&html.includes('glass opt"')));
 showNoFit(html,tab);
};

const homeNoActs=home;
home=function(){
 homeNoActs();
 const d=document.createElement('div');
 d.className='acts';
 d.innerHTML='<button class="act c0"><span>✏️</span>نقاشی حروف</button><button class="act c1"><span>📖</span>داستان</button><button class="act c2"><span>🎤</span>حرف بزن</button>';
 app.querySelector('.hero').after(d);
 d.children[0].onclick=()=>trace(0,false);
 d.children[1].onclick=stories;
 d.children[2].onclick=()=>speak(mix(PICS)[0]);
};

function reward(){S.stars=(S.stars||0)+1;active()}

function trace(n,small){
 const up=String.fromCharCode(65+n),ch=small?up.toLowerCase():up;
 show(`${head('✏️ حرف را پررنگ کن')}
 <canvas class="pad" width="300" height="300"></canvas>
 <div id="msg" class="center"></div>
 <button class="btn" id="check">✅ ببین چطور شد</button>
 <div class="acts" style="margin-top:12px"><button class="glass opt center" id="clr">🧽 پاک</button><button class="glass opt center" id="case">Aa</button><button class="glass opt center" id="nxt">بعدی ⬅️</button></div>`,'home');
 const c=$('.pad'),g=c.getContext('2d');
 const layer=()=>{
  const x=document.createElement('canvas');x.width=x.height=300;
  const k=x.getContext('2d');
  k.font='bold 230px Arial';k.textAlign='center';k.textBaseline='middle';
  return k;
 };
 const mask=layer(),ink=layer();
 mask.fillText(ch,150,162);
 function reset(){
  g.clearRect(0,0,300,300);ink.clearRect(0,0,300,300);
  g.font=mask.font;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#ddd6fe';g.fillText(ch,150,162);
  $('#msg').textContent='';
 }
 reset();say(up);
 let last=null;
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
 const line=(a,b)=>[g,ink].forEach(k=>{
  k.strokeStyle='#7c3aed';k.lineWidth=28;k.lineCap='round';
  k.beginPath();k.moveTo(...a);k.lineTo(b[0]+.1,b[1]);k.stroke();
 });
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=pos(e);line(last,last)};
 c.onpointermove=e=>{if(!last)return;const p=pos(e);line(last,p);last=p};
 c.onpointerup=c.onpointercancel=()=>last=null;
 $('#back').onclick=()=>home();
 $('#clr').onclick=reset;
 $('#case').onclick=()=>trace(n,!small);
 $('#nxt').onclick=()=>trace((n+1)%26,small);
 let won=false;
 $('#check').onclick=()=>{
  const m=mask.getImageData(0,0,300,300).data,d=ink.getImageData(0,0,300,300).data;
  let all=0,hit=0,drawn=0,out=0;
  for(let i=3;i<m.length;i+=4){
   const a=m[i]>128,b=d[i]>128;
   if(a){all++;if(b)hit++}
   if(b){drawn++;if(!a)out++}
  }
  const good=drawn&&hit/all>.6&&out/drawn<.55;
  if(good&&!won){won=true;reward()}
  $('#msg').innerHTML=good?'<h2>آفرین! ⭐</h2>':'<h2>کمی دیگر داخل خط‌ها رنگ کن 💪</h2>';
 };
}

const STORIES=[
['🐱','گربه‌ی کوچک',[['🐱','I have a cat.','من یک گربه دارم.'],['⚪','My cat is white.','گربه‌ی من سفید است.'],['🥛','It drinks milk.','او شیر می‌نوشد.'],['😴','Now it sleeps.','حالا می‌خوابد.']],'What does the cat drink?',['🥛','🍵','💧']],
['🎒','روز مدرسه',[['🌅','I wake up.','من بیدار می‌شوم.'],['🍞','I eat bread.','من نان می‌خورم.'],['🎒','This is my bag.','این کیف من است.'],['🏫','I go to school.','من به مدرسه می‌روم.']],'Where do I go?',['🏫','🏠','🌙']],
['⚽','توپ قرمز',[['👦','This is Ali.','این علی است.'],['🔴','His ball is red.','توپِ او قرمز است.'],['🏃','He runs and plays.','او می‌دود و بازی می‌کند.'],['😊','He is happy.','او خوشحال است.']],'What color is the ball?',['🔴','🔵','🟢']]
];

function stories(){
 show(`${head('📖 داستان‌ها')}${STORIES.map((s,i)=>`<button class="glass card c${i} story" style="width:100%;margin-top:12px;align-items:center"><span style="font-size:3.5rem">${s[0]}</span><b>${s[1]}</b></button>`).join('')}`,'home');
 $('#back').onclick=()=>home();
 app.querySelectorAll('.story').forEach((b,i)=>b.onclick=()=>page(i,0));
}

function page(i,n){
 const [,title,pages,q,opts]=STORIES[i];
 if(n<pages.length){
  const [pic,en,fa]=pages[n];
  show(`${head(title)}<div class="bar"><i style="width:${(n+1)/pages.length*100}%"></i></div>
  <div class="glass big"><div style="font-size:7rem">${pic}</div><div class="en">${en}</div><p class="m">${fa}</p></div>
  <button class="glass opt center" id="hear">🔊 بشنو</button><button class="btn" id="nxt">صفحه‌ی بعد</button>`,'home');
  $('#hear').onclick=()=>say(en);
  $('#nxt').onclick=()=>page(i,n+1);
  say(en);
 }else{
  const list=mix(opts);
  show(`${head('یک سؤال 🤔')}<div class="glass big en">${q}</div><div class="acts">${list.map(o=>`<button class="glass opt center" style="font-size:2.5rem">${o}</button>`).join('')}</div><div id="msg"></div>`,'home');
  say(q);
  let done=false;
  app.querySelectorAll('.acts .opt').forEach((b,k)=>b.onclick=()=>{
   if(done)return;
   if(list[k]!==opts[0]){b.classList.add('no');return}
   done=true;b.classList.add('ok');reward();
   $('#msg').innerHTML='<div class="glass big"><h2>آفرین! 🎉</h2></div><button class="btn">داستان‌های دیگر</button>';
   $('#msg button').onclick=stories;
  });
 }
 $('#back').onclick=stories;
}

let ear=null;
function speak(item){
 const [word,pic]=item,R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(ear){ear.abort();ear=null}
 show(`${head('🎤 بگو!')}<div class="glass big"><div style="font-size:6rem">${pic}</div><div class="en">${word}</div></div>
 <button class="glass opt center" id="hear">🔊 اول بشنو</button>
 <button class="btn" id="mic">🎤 حالا تو بگو</button><p id="msg" class="center"></p>
 <button class="glass opt center" id="nxt">کلمه‌ی بعد</button>
 <p class="m center">برای تشخیص صدا، مرورگر ممکن است صدا را به سرویس اینترنتی خود بفرستد. از بزرگ‌ترها اجازه بگیر.</p>`,'home');
 $('#back').onclick=()=>home();
 $('#hear').onclick=()=>say(word);
 $('#nxt').onclick=()=>speak(mix(PICS.filter(p=>p[0]!==word))[0]);
 const msg=$('#msg');
 let won=false;
 $('#mic').onclick=()=>{
  if(!R){msg.textContent='این مرورگر تشخیص صدا ندارد. با Chrome امتحان کن.';return}
  if(window.speechSynthesis)speechSynthesis.cancel();
  if(ear)ear.abort();
  ear=new R();ear.lang='en-US';ear.maxAlternatives=5;
  msg.textContent='گوش می‌دهم… 👂';
  ear.onresult=e=>{
   const heard=[...e.results[0]].map(a=>a.transcript.toLowerCase().trim());
   const good=heard.some(h=>h.split(/[^a-z]+/).includes(word));
   if(good&&!won){won=true;reward();confetti()}
   msg.textContent=good?'آفرین! خیلی خوب گفتی ⭐':`شنیدم: ${heard[0]} — دوباره بگو 💪`;
  };
  ear.onerror=e=>{
   const why={'not-allowed':'اجازه‌ی میکروفون را روشن کن.',network:'اینترنت لازم است.'};
   msg.textContent=why[e.error]||'صدایی نشنیدم. دوباره بزن.';
  };
  ear.start();
 };
}
// END
