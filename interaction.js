const phone=document.getElementById('phone'),bal=document.getElementById('balance'),say=document.getElementById('say'),key=document.getElementById('key');
let held=null;
function set(source){
  if(!!source===!!held)return;
  held=source; const on=!!source;
  phone.classList.toggle('peek',on);
  bal.setAttribute('aria-hidden',!on);
  say.textContent=on?'Balance '+(phone.classList.contains('day8')?'Rp40.000':'Rp35.000')+', equals 1 cup of coffee':'Balance hidden';
  if(on&&navigator.vibrate)try{navigator.vibrate(10)}catch(e){}
}
document.querySelectorAll('.hit').forEach(h=>h.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  e.preventDefault(); set(e.pointerId);
}));
const up=e=>{if(held===e.pointerId)set(null)};
addEventListener('pointerup',up); addEventListener('pointercancel',up);
addEventListener('blur',()=>set(null));
document.addEventListener('visibilitychange',()=>set(null));
phone.addEventListener('contextmenu',e=>e.preventDefault());
key.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();set('key')}});
key.addEventListener('keyup',e=>{if(held==='key'&&(e.key===' '||e.key==='Enter'))set(null)});
key.addEventListener('blur',()=>set(null));

// Day 8: coins drop, bar extends, circle turns into a check. Plays on load; tap Day 8 to replay.
const day8=document.getElementById('day8'),bar=document.getElementById('bar');
let timer,raf;
const rnd=(a,b)=>a+Math.random()*(b-a);
function scatter(){
  const fresh=[...document.querySelectorAll('.new')];
  const order=fresh.map((_,i)=>i).sort(()=>Math.random()-.5);
  fresh.forEach((c,i)=>{
    const wait=order[i]*.13+rnd(0,.05);
    const v={'--wait':wait+'s','--tx':rnd(-7,7)+'%','--ty':rnd(-3,3)+'%','--tilt':rnd(-6,6)+'deg','--sx':rnd(-45,45)+'%','--spin':rnd(-50,50)+'deg'};
    for(const k in v)c.style.setProperty(k,v[k]);
  });
}
function play(){
  clearTimeout(timer); cancelAnimationFrame(raf); set(null);
  phone.classList.remove('day8'); bar.setAttribute('width',148);
  void phone.offsetWidth; // restart the animations on replay
  scatter(); phone.classList.add('day8');
  day8.setAttribute('aria-label','Replay the Day 8 animation');
  say.textContent='Day 8 complete';
  timer=setTimeout(()=>{
    let t0;
    const step=t=>{t0??=t; const p=Math.min(1,(t-t0)/550); bar.setAttribute('width',148+64*(1-Math.pow(1-p,3))); if(p<1)raf=requestAnimationFrame(step)};
    raf=requestAnimationFrame(step);
  },1100);
}
day8.addEventListener('click',play);
// play on its own, once the prototype is actually on screen (matters when embedded further down a page)
const seen=new IntersectionObserver(es=>{
  if(es.some(e=>e.intersectionRatio>=.6)){seen.disconnect(); timer=setTimeout(play,600)}
},{threshold:.6});
seen.observe(phone);
