/* 404: Swatch not found, a colour memory game.
   Runs inside any element with class "game" that holds #card, #hint, #best, #chips, #cnt and #bnote:
   on the homepage (#play) and on 404.html. */
{
const root=document.querySelector('.game'), card=document.getElementById('card');
if(root&&card){
const ROUNDS=3, MEMO=5;
const hintEl=document.getElementById('hint'), bestEl=document.getElementById('best');
const I={arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
again:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>'};

/* ---------- colour maths ---------- */
const hsv2rgb=(h,s,v)=>{s/=100;v/=100;const f=n=>{const k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))))};return[f(5),f(3),f(1)]};
const css=c=>{const[r,g,b]=hsv2rgb(c.h,c.s,c.b);return`rgb(${r},${g},${b})`};
const lin=u=>{u/=255;return u<=.04045?u/12.92:((u+.055)/1.055)**2.4};
const lum=c=>{const[r,g,b]=hsv2rgb(c.h,c.s,c.b).map(lin);return .2126*r+.7152*g+.0722*b};
const ink=c=>lum(c)>.36?'#111':'#fff';
function lab(c){
  const[r,g,b]=hsv2rgb(c.h,c.s,c.b).map(lin);
  let x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;
  const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
  x=f(x);y=f(y);z=f(z);
  return[116*y-16,500*(x-y),200*(y-z)];
}
function de2000([L1,a1,b1],[L2,a2,b2]){
  const rad=Math.PI/180,deg=180/Math.PI;
  const Cm=(Math.hypot(a1,b1)+Math.hypot(a2,b2))/2;
  const G=.5*(1-Math.sqrt(Cm**7/(Cm**7+25**7)));
  const a1p=a1*(1+G),a2p=a2*(1+G);
  const C1=Math.hypot(a1p,b1),C2=Math.hypot(a2p,b2);
  const hh=(b,a)=>{if(!a&&!b)return 0;const x=Math.atan2(b,a)*deg;return x<0?x+360:x};
  const h1=hh(b1,a1p),h2=hh(b2,a2p);
  const dL=L2-L1,dC=C2-C1;
  let dh=0;if(C1*C2){dh=h2-h1;if(dh>180)dh-=360;else if(dh<-180)dh+=360}
  const dH=2*Math.sqrt(C1*C2)*Math.sin(dh*rad/2);
  const Lm=(L1+L2)/2,Cp=(C1+C2)/2;
  let hm=h1+h2;if(C1*C2){if(Math.abs(h1-h2)>180)hm=hm<360?(hm+360)/2:(hm-360)/2;else hm/=2}
  const T=1-.17*Math.cos((hm-30)*rad)+.24*Math.cos(2*hm*rad)+.32*Math.cos((3*hm+6)*rad)-.2*Math.cos((4*hm-63)*rad);
  const dT=30*Math.exp(-(((hm-275)/25)**2));
  const RC=2*Math.sqrt(Cp**7/(Cp**7+25**7));
  const SL=1+.015*(Lm-50)**2/Math.sqrt(20+(Lm-50)**2),SC=1+.045*Cp,SH=1+.015*Cp*T;
  const RT=-Math.sin(2*dT*rad)*RC;
  return Math.sqrt((dL/SL)**2+(dC/SC)**2+(dH/SH)**2+RT*(dC/SC)*(dH/SH));
}
const score=(a,b)=>{const d=de2000(lab(a),lab(b));return Math.max(0,10*Math.exp(-((d/26)**1.6)))};

/* ---------- copy ---------- */
const LINES=[[9.6,'You might actually be a spectrometer.'],[9,'Near-perfect. Slightly annoying, honestly.'],[8,'Very close. Your eyes are doing fine.'],[6.5,'Same neighbourhood, different street.'],[4.5,'You remembered the vibe, not the colour.'],[2.5,'A bold reinterpretation.'],[0,'Were we looking at the same colour?']];
const line=s=>LINES.find(([t])=>s>=t)[1];
const hueName=h=>['red','orange','yellow','lime','green','teal','cyan','blue','violet','purple','magenta','pink'][Math.round(h/30)%12];
function nudge(p,t){
  let dh=((p.h-t.h+540)%360)-180;
  const lowSat=Math.min(p.s,t.s)<12||Math.min(p.b,t.b)<15;
  const opts=[
    {w:lowSat?0:Math.abs(dh)/1.2*Math.min(t.s,100)/100,m:`Hue drifted ${Math.round(Math.abs(dh))}° toward ${hueName(p.h)}`},
    {w:Math.abs(p.s-t.s),m:p.s>t.s?`Too saturated by ${p.s-t.s}`:`Too washed out by ${t.s-p.s}`},
    {w:Math.abs(p.b-t.b),m:p.b>t.b?`Too bright by ${p.b-t.b}`:`Too dark by ${t.b-p.b}`}];
  const top=opts.sort((a,b)=>b.w-a.w)[0];
  return top.w<4?'Practically identical.':top.m+'.';
}

/* ---------- state ---------- */
let S={};
const rnd=(a,b)=>Math.round(a+Math.random()*(b-a));
/* every game deals three of the four kinds (vivid, deep, pastel, muted), in random order */
const FAM={vivid:()=>({s:rnd(78,100),b:rnd(80,100)}),deep:()=>({s:rnd(65,100),b:rnd(32,60)}),pastel:()=>({s:rnd(22,45),b:rnd(88,100)}),muted:()=>({s:rnd(25,55),b:rnd(45,75)})};
const deal=()=>{const a=['vivid','deep','pastel','muted'];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,ROUNDS)};
const target=()=>{
  let h,tries=0;const prev=S.res.map(r=>r.t.h);
  do{h=rnd(0,359)}while(tries++<20&&prev.some(p=>Math.abs(((h-p+540)%360)-180)<35));
  return{h,...FAM[(S.fam||deal())[S.r%ROUNDS]]()};
};
const getBest=()=>{try{return+localStorage.getItem('swatch3-best')||0}catch(e){return 0}};
const setBest=v=>{try{localStorage.setItem('swatch3-best',String(v))}catch(e){}};
const bestOf=()=>Math.max(getBest(),...games.map(g=>+g.score||0),0);
const showBest=()=>{const b=bestOf();bestEl.textContent=b?`Best ${b.toFixed(2)} / ${ROUNDS*10}`:''};

/* ---------- personal board ---------- */
let games=[],db=null,uid=null,latest=null;
const chipsEl=document.getElementById('chips'),cntEl=document.getElementById('cnt'),noteEl=document.getElementById('bnote');
const num=(v,lo,hi)=>Math.max(lo,Math.min(hi,Math.round(+v||0)));
const clean=c=>({h:num(c&&c.h,0,359),s:num(c&&c.s,0,100),b:num(c&&c.b,0,100)});
const loadLocal=()=>{try{return JSON.parse(localStorage.getItem('swatch3-games')||'[]')}catch(e){return[]}};
const saveLocal=l=>{try{localStorage.setItem('swatch3-games',JSON.stringify(l))}catch(e){}};
function renderBoard(){
  const list=[...games].sort((a,b)=>(+b.score||0)-(+a.score||0)).slice(0,12);
  cntEl.textContent=games.length?`${games.length} game${games.length>1?'s':''}`:'';
  if(!list.length){chipsEl.innerHTML='<div class="empty">Finish a game to print your first swatch.</div>';showBest();return}
  chipsEl.innerHTML=list.map((g,i)=>{
    const rs=(Array.isArray(g.rounds)?g.rounds:[]).slice(0,ROUNDS).map(r=>({t:clean(r.t),s:+r.s||0}));
    const top=rs.length?rs.reduce((a,r)=>r.s>a.s?r:a).t:{h:0,s:0,b:60};
    const d=new Date(+g.at||0);
    const when=d.toLocaleDateString(undefined,{day:'numeric',month:'short'})+', '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'});
    const tag=g.id===latest?'New':i===0?'Best':'';
    return `<div class="chip${g.id===latest?' new':''}"><div class="c" style="background:${css(top)};color:${ink(top)}"><span class="rk">#${i+1}</span>${tag?`<span class="tag">${tag}</span>`:''}<div class="dots">${rs.map(r=>`<i style="background:${css(r.t)}"></i>`).join('')}</div></div>
    <div class="l"><b>Swatch not found</b><strong>${(+g.score||0).toFixed(2)}</strong><span>${hsb(top)}</span><span>${when}</span></div></div>`;
  }).join('');
  showBest();
}
function record(g){
  latest=g.id;games=[...games.filter(x=>x.id!==g.id),g];renderBoard();
  if(db&&uid){db.doc('data/users/'+uid+'/'+g.id).set(g).catch(()=>{saveLocal([...loadLocal(),g]);noteEl.textContent='Saved in this browser only.'})}
  else saveLocal([...loadLocal(),g]);
}
function connect(){games=loadLocal();renderBoard();noteEl.textContent='Saved in this browser.'}
const hsb=c=>`H${c.h} S${c.s} B${c.b}`;
let timer=0;
function paint(c){card.style.backgroundColor=css(c);card.style.setProperty('--k',ink(c))}
function set(html,cls=''){cancelAnimationFrame(timer);clearTimeout(timer);card.className=cls;card.innerHTML=html;card.onclick=null}

/* ---------- screens ---------- */
function intro(){
  const c={h:rnd(0,359),s:rnd(45,80),b:rnd(85,98)};paint(c);
  set(`<div class="tl">Colour memory</div>
  <div class="hero"><p class="ttl"><span>404:</span> Swatch not found</p><p>A colour shows for five seconds. Rebuild it from memory with hue, saturation and brightness. Three rounds, ten points each.</p></div>
  <button class="fab" id="go" aria-label="Start game">${I.arrow}</button>`);
  hintEl.textContent='Press Enter or tap the arrow to start';
  document.getElementById('go').onclick=start;
}
function start(){S={r:0,res:[],fam:deal()};next()}
function next(){
  S.t=target();S.r++;
  paint({h:0,s:0,b:0});
  const seq=['3','2','1','go'];let i=0;
  const tick=()=>{
    if(i===seq.length)return memo();
    set(`<div class="tl">${S.r} / ${ROUNDS}</div><div class="tr"><div class="big">${seq[i]}</div></div>`);
    i++;timer=setTimeout(tick,i===seq.length?450:550);
  };
  hintEl.textContent='Get ready';
  S.r===1?tick():memo();
}
function memo(){
  paint(S.t);
  set(`<div class="tl">${S.r} / ${ROUNDS}</div><div class="tr"><div class="big"><span id="si">${MEMO}</span><span class="dec" id="sd">.00</span></div><div class="sub">Seconds to remember</div></div><div class="bl">Tap to skip</div>`);
  hintEl.textContent='Memorise this colour';
  const t0=performance.now(),si=document.getElementById('si'),sd=document.getElementById('sd');
  const loop=now=>{
    const left=Math.max(0,MEMO-(now-t0)/1000);
    const [a,b]=left.toFixed(2).split('.');si.textContent=a;sd.textContent='.'+b;
    if(left<=0)return pick();
    timer=requestAnimationFrame(loop);
  };
  timer=requestAnimationFrame(loop);
  card.onclick=e=>{if(!e||!e.target.closest('button'))pick()};
}
const AX=[{k:'h',n:'Hue',max:360},{k:'s',n:'Saturation',max:100},{k:'b',n:'Brightness',max:100}];
function pick(){
  S.p={h:rnd(0,359),s:rnd(10,100),b:rnd(20,100)};
  set(`<div class="sls">${AX.map((a,i)=>`<div class="sl" id="st${i}" role="slider" tabindex="0" aria-label="${a.n}" aria-valuemin="0" aria-valuemax="${a.k==='h'?359:100}"><div class="knob"></div></div>`).join('')}</div>
  <div class="tl">${S.r} / ${ROUNDS}</div><div class="bl" id="lab">Hue</div>
  <button class="fab" id="ok" aria-label="Lock in colour">${I.check}</button>`,'pick');
  hintEl.textContent='Drag the strips · arrow keys work too · Enter to lock in';
  const strips=AX.map((a,i)=>document.getElementById('st'+i)),lab=document.getElementById('lab');
  const draw=()=>{
    const p=S.p;paint(p);
    strips[0].style.background='linear-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)';
    strips[1].style.background=`linear-gradient(${css({...p,s:100})},${css({...p,s:0})})`;
    strips[2].style.background=`linear-gradient(${css({...p,b:100})},#000)`;
    AX.forEach((a,i)=>{
      const v=p[a.k],frac=a.k==='h'?v/360:1-v/100;
      strips[i].firstChild.style.top=(frac*100)+'%';
      strips[i].setAttribute('aria-valuenow',v);
      strips[i].setAttribute('aria-valuetext',a.n+' '+v);
    });
  };
  const setFrom=(i,y)=>{
    const r=strips[i].getBoundingClientRect(),f=Math.min(1,Math.max(0,(y-r.top)/r.height)),a=AX[i];
    S.p[a.k]=a.k==='h'?Math.round(f*359):Math.round((1-f)*100);draw();
  };
  strips.forEach((el,i)=>{
    el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('on');lab.textContent=AX[i].n;setFrom(i,e.clientY);el.focus({preventScroll:true})};
    el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))setFrom(i,e.clientY)};
    el.onpointerup=el.onpointercancel=()=>el.classList.remove('on');
    el.onfocus=()=>lab.textContent=AX[i].n;
    el.onkeydown=e=>{
      const a=AX[i],st=e.shiftKey?10:1;let v=S.p[a.k];
      if(e.key==='ArrowUp')v+=a.k==='h'?-st:st;else if(e.key==='ArrowDown')v+=a.k==='h'?st:-st;
      else if(e.key==='ArrowLeft'&&i>0){strips[i-1].focus();return e.preventDefault()}
      else if(e.key==='ArrowRight'&&i<2){strips[i+1].focus();return e.preventDefault()}
      else return;
      e.preventDefault();
      S.p[a.k]=a.k==='h'?(v+360)%360:Math.max(0,Math.min(100,v));draw();
    };
  });
  document.getElementById('ok').onclick=lock;
  draw();strips[0].focus({preventScroll:true});
}
function lock(){
  const p=S.p,t=S.t,s=score(p,t);
  S.res.push({p,t,s});
  card.style.backgroundColor='transparent';
  set(`<div class="half a" style="background:${css(p)};color:${ink(p)}"><div class="cap"><span>Your selection</span><b>${hsb(p)}</b></div></div>
  <div class="half b" style="background:${css(t)};color:${ink(t)}"><div class="cap"><span>Original</span><b>${hsb(t)}</b></div></div>
  <div class="tl" style="color:${ink(p)}">${S.r} / ${ROUNDS}</div>
  <div class="tr" style="color:${ink(p)}"><div class="big" id="sc">0.00</div><div class="say">${line(s)}</div><div class="hint2">${nudge(p,t)}</div></div>
  <button class="fab" id="nx" aria-label="${S.r<ROUNDS?'Next round':'See results'}">${I.arrow}</button>`);
  hintEl.textContent=S.r<ROUNDS?'Top: yours · bottom: the original':'Last one — see how you did';
  const el=document.getElementById('sc'),t0=performance.now();
  const up=now=>{const k=Math.min(1,(now-t0)/700),e=1-(1-k)**3;el.textContent=(s*e).toFixed(2);if(k<1)timer=requestAnimationFrame(up)};
  timer=requestAnimationFrame(up);
  const nx=document.getElementById('nx');nx.onclick=S.r<ROUNDS?next:done;nx.focus({preventScroll:true});
}
function done(){
  const tot=S.res.reduce((a,r)=>a+r.s,0),best=bestOf(),rec=tot>best;
  if(rec)setBest(tot);
  record({id:String(Date.now()),score:+tot.toFixed(2),at:Date.now(),rounds:S.res.map(r=>({t:r.t,p:r.p,s:+r.s.toFixed(2)}))});
  const top=S.res.reduce((a,r)=>r.s>a.s?r:a);paint(top.t);
  const [a,b]=tot.toFixed(2).split('.');
  const rank=[...games].sort((x,y)=>y.score-x.score).findIndex(g=>g.id===latest)+1;
  set(`<div class="tl">Rank ${rank} / ${games.length}</div>
  <div class="tr"><div class="big">${a}<span class="dec">.${b}</span><small>/${ROUNDS*10}</small></div><div class="say">${rec&&best?'New personal best.':line(tot/ROUNDS)}</div></div>
  <div class="rows"><div class="legend"><span>Yours</span><span>Original</span></div>${S.res.map(r=>`<div class="row"><i style="background:${css(r.p)}"></i><i style="background:${css(r.t)}"></i><span>${r.s.toFixed(2)}</span></div>`).join('')}</div>
  <button class="txt" id="cp">Copy score</button>
  <button class="fab" id="ag" aria-label="Play again">${I.again}</button>`,'fin');
  hintEl.textContent='Press Enter to play again';
  document.getElementById('ag').onclick=start;
  document.getElementById('ag').focus({preventScroll:true});
  const cp=document.getElementById('cp');
  cp.onclick=async()=>{
    const txt=`404: Swatch not found — ${tot.toFixed(2)}/${ROUNDS*10}\n${S.res.map(r=>r.s.toFixed(2)).join(' · ')}`;
    try{await navigator.clipboard.writeText(txt);cp.textContent='Copied'}catch(e){cp.textContent='Copy blocked here'}
    setTimeout(()=>cp.textContent='Copy score',1600);
  };
}

/* Enter and Space drive the game only while it has focus, or while nothing has focus
   and the card is on screen, so they never take over the rest of the page. */
let onScreen=false;
new IntersectionObserver(([e])=>{onScreen=e.intersectionRatio>.6},{threshold:[0,.6,1]}).observe(card);
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const a=document.activeElement;
  if(a&&a.tagName==='BUTTON')return;
  const inGame=a&&root.contains(a), idle=!a||a===document.body;
  if(!inGame&&!(idle&&onScreen))return;
  const b=card.querySelector('#go,#ok,#nx,#ag');
  if(b){e.preventDefault();b.click()}else if(card.onclick){e.preventDefault();card.onclick()}
});

connect();intro();
}
}
