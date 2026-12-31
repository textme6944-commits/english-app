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
// END
