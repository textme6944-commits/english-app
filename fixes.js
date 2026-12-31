const z=L[0].w.find(w=>w[0]==='Z z');
if(z)z[1]='زِد';

const fcss=document.createElement('style');
fcss.textContent=`
#app.mini .big>div:not(.en){font-size:min(4.5rem,11vh)!important;line-height:1.3}
#app.mini .big,#app.mini .story{clear:both}
#app.mini .big p{margin:0}
#app.mini .story{padding:8px;margin-top:8px!important;gap:2px}
#app.mini .story span{font-size:2.4rem!important}
#app.mini .pad{clear:both;width:min(100%,40vh);margin:8px auto 0}
#app.mini #msg h2{font-size:1rem;margin:0;line-height:1.6}
#app.mini .acts{margin:8px 0 0!important}
#app.mini .acts .opt{margin:0;padding:6px}
#app.mini p.m.center{font-size:.72rem;line-height:1.6;margin-top:6px}
`;
document.head.appendChild(fcss);

const showNoMini=show;
show=function(html,tab){
 showNoMini(html,tab);
 const mini=['class="pad"','font-size:7rem','font-size:6rem','class="acts"><button class="glass opt','card c0 story'].some(k=>html.includes(k));
 app.classList.toggle('mini',mini);
 if(mini)app.classList.add('fit');
};

let audio=null;
function beep(right){
 const A=window.AudioContext||window.webkitAudioContext;
 if(!S.set.sound||!A)return;
 audio=audio||new A();
 audio.resume();
 const notes=right?[660,880,1175]:[220,165];
 notes.forEach((f,i)=>{
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.12;
  o.type=right?'sine':'triangle';
  o.frequency.value=f;
  g.gain.setValueAtTime(.25,t);
  g.gain.exponentialRampToValueAtTime(.001,t+.18);
  o.connect(g);
  g.connect(audio.destination);
  o.start(t);
  o.stop(t+.2);
 });
}

app.addEventListener('click',e=>{
 const b=e.target.closest('.opt');
 if(!b)return;
 const right=b.classList.contains('ok'),wrong=b.classList.contains('no');
 const word=app.querySelector('.big.en');
 if((!right&&!wrong)||!word)return;
 beep(right);
 const text=word.textContent;
 setTimeout(()=>say(text),450);
});

speak=function(item){
 const [word,pic]=item;
 show(`${head('🎤 بگو!')}<div class="glass big"><div style="font-size:6rem">${pic}</div><div class="en">${word}</div></div>
 <button class="glass opt center" id="hear">🔊 اول بشنو</button>
 <button class="btn" id="mic">🎤 حالا تو بگو</button>
 <p id="msg" class="center"></p>
 <button class="glass opt center" id="nxt">کلمه‌ی بعد</button>`,'home');
 $('#back').onclick=()=>home();
 $('#hear').onclick=()=>say(word);
 $('#nxt').onclick=()=>speak(mix(PICS.filter(p=>p[0]!==word))[0]);
 const mic=$('#mic'),msg=$('#msg');
 let won=false;
 mic.onclick=async()=>{
  if(!navigator.mediaDevices||!window.MediaRecorder){msg.textContent='این مرورگر ضبط صدا ندارد. با Chrome امتحان کن.';return}
  mic.disabled=true;
  mic.textContent='⏳ اجازه‌ی میکروفون…';
  msg.textContent='';
  if(window.speechSynthesis)speechSynthesis.cancel();
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   if(!mic.isConnected){stream.getTracks().forEach(t=>t.stop());return}
   const rec=new MediaRecorder(stream),parts=[];
   rec.ondataavailable=e=>parts.push(e.data);
   rec.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop());
    if(!mic.isConnected)return;
    const url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));
    const mine=new Audio(url);
    mic.disabled=false;
    mic.textContent='🎤 دوباره بگو';
    msg.innerHTML='صدای تو 👇<br><button class="play" id="me">▶️</button> <button class="play" id="good">👍</button>';
    $('#me').onclick=()=>mine.play();
    $('#good').onclick=()=>{
     if(!won){won=true;reward();confetti();beep(true)}
     msg.textContent='آفرین! ⭐';
    };
    mine.play().catch(()=>{});
   };
   rec.start();
   mic.textContent='🔴 حالا بگو…';
   setTimeout(()=>rec.stop(),3000);
  }catch(e){
   mic.disabled=false;
   mic.textContent='🎤 حالا تو بگو';
   msg.textContent='میکروفون باز نشد. اجازه‌ی آن را در تنظیمات مرورگر روشن کن.';
  }
 };
};
// END
