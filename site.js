{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const root=document.documentElement,mark=$('#mark');
// addresses are clean: /nations.html shows as /nations, /index.html as /
const plain=location.pathname.match(/^\/([a-z]+)\.html$/);
if(plain)history.replaceState(null,'',(plain[1]==='index'?'/':'/'+plain[1])+location.search+location.hash);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const xy=s=>s.split(',').map(Number);
const span=(p,a,b)=>{const t=Math.min(1,Math.max(0,(p-a)/(b-a)));return t*t*(3-2*t)};
const aim={n:[0,-1],s:[-.89,.45],t:[.89,.45]}; // the way each letter points
const cover=()=>{const e=document.createElement('div');e.className='sheet';document.body.append(e);return e};
const note={ // remembers a launch while the next page loads
 set(k){try{sessionStorage.setItem('launch',k)}catch{}},
 take(){try{const k=sessionStorage.getItem('launch');sessionStorage.removeItem('launch');return k}catch{}}};
let draw=()=>{},at=scrollY; // at: the scroll position the animations follow, a touch behind the real one

if(mark){
 // the one-page version of this site used #nations and so on
 const old=location.hash.match(/^#(nations|technical|solutions|about)$/);
 if(old)location.replace('/'+old[1]);

 const track=$('.track'),word=$('#build b'),pre=$('#build span'),cue=$('.cue'),say=$('.say'),letters=$$('a',mark);

 // Hover or keyboard focus: the chosen letter opens up, the others make room
 const room={n:[0,-34],s:[-34,24],t:[34,24]};
 const open=k=>{for(const a of letters)for(const e of $$('path',a)){
  const [x,y]=!k?[0,0]:a.dataset.k===k?xy(e.dataset.open):room[a.dataset.k];e.style.transform=`translate(${x}px,${y}px)`}};
 for(const a of letters){
  a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open(a.dataset.k)});a.addEventListener('pointerleave',()=>open());
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible')){if(scrollY>40)scrollTo(0,0);open(a.dataset.k)}});a.addEventListener('blur',()=>open())}

 // Scroll: the pieces fly apart while FUTURE grows into the heading
 const flies=$$('.fly',mark).map((e,i)=>{const b=e.getBBox();return [e,...xy(e.dataset.away),[-8,6,-16,16,-14,18,14,-10,-20][i],b.x+b.width/2,b.y+b.height/2]});let from=null;
 draw=()=>{if(!from)return;const p=Math.max(0,at)/(track.offsetHeight-innerHeight+66);
  const f=span(p,0,.75),fade=1-span(p,.3,.7),w=span(p,.05,.72),gone=p>.15;
  for(const [e,x,y,a,cx,cy] of flies){const z=1+f*.3;e.setAttribute('transform',`translate(${x*f+cx} ${y*f+cy}) rotate(${a*f}) scale(${z}) translate(${-cx} ${-cy})`);e.style.opacity=fade}
  for(const e of $$('.lab',mark))e.style.opacity=1-span(p,0,.15);
  cue.style.opacity=say.style.opacity=1-span(p,0,.15);say.style.visibility=gone?'hidden':'';mark.style.pointerEvents=gone?'none':'';
  word.style.transform=`translate(${from.x*(1-w)}px,${from.y*(1-w)}px) scale(${Math.pow(from.s,1-w)})`;
  pre.style.opacity=span(p,.5,.75);track.style.setProperty('--halo',fade)};
 const setup=()=>{const live=!calm.matches;root.classList.toggle('live',live);
  const m=mark.getScreenCTM();if(!m)return;mark.style.setProperty('--u',1/m.a);
  word.style.transform='none';from=null;
  if(!live){for(const e of [pre,cue,say,...$$('.lab',mark)])e.style.opacity='';say.style.visibility=mark.style.pointerEvents='';track.style.removeProperty('--halo');
   for(const [e] of flies){e.removeAttribute('transform');e.style.opacity=''}return}
  // match the word's letters to the small FUTURE inside the logo
  const a=$('#word0').getBoundingClientRect(),b=word.getBoundingClientRect(),s=a.width/b.width;
  from={s,x:a.left-b.left,y:a.top+a.height/2-(b.top+b.height*s/2)};draw()};
 setup();addEventListener('resize',setup);calm.addEventListener('change',setup);
 // the animation changes the page's height, so land on Contact again once it is ready
 if(location.hash==='#contact')history.replaceState(null,'','/contact');
 const name=()=>{const on=location.pathname==='/contact';document.title=on?'Contact | TNS Future':'TNS Future | We run your project from unclear to finished';
  for(const a of $$('header nav a'))a.getAttribute('href')===location.pathname?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')};
 name();addEventListener('popstate',name);
 const land=()=>{if(location.pathname==='/contact')$('#contact').scrollIntoView()};
 land();document.fonts?.ready.then(()=>{const y=scrollY;setup();if(!y||y===scrollY)land()});

 // Launch: a short pull back, then the letter shoots off along the way it points
 let flying=null;
 const reset=()=>{if(!flying)return;for(const a of flying.all)a.cancel();$$('.ghost',mark).forEach(e=>e.remove());flying.sheet.remove();root.classList.remove('launch');flying=null;open()};
 const launch=async a=>{const k=a.dataset.k,[x,y]=aim[k],all=[],sheet=cover();flying={all,sheet};root.classList.add('launch');
  const run=(e,f,o)=>{const m=e.animate(f,{fill:'forwards',...o});all.push(m);return m.finished.catch(()=>{})};
  for(const b of letters){
   $$('path',b).forEach((e,i)=>b===a?run(e,[{transform:`translate(${-x*44}px,${-y*44}px)`,offset:.28,easing:'cubic-bezier(.6,0,.9,.45)'},{transform:`translate(${x*3400}px,${y*3400}px)`}],{duration:640,delay:i*35,easing:'ease-out'})
    :run(e,[{transform:`translate(${-x*60}px,${-y*60}px)`,opacity:0}],{duration:420,delay:180,easing:'ease-out'}));
   run($('.lab',b),[{opacity:0}],{duration:160})}
  // two faint copies follow the letter
  [[45,.22],[90,.12]].forEach(([late,o])=>$$('.fly',a).forEach((g,i)=>{const c=g.cloneNode(true);c.classList.add('ghost');c.style.opacity=o;a.prepend(c);
   run(c.firstElementChild,[{transform:'none'},{transform:`translate(${x*3400}px,${y*3400}px)`}],{duration:470,delay:185+late+i*35,easing:'cubic-bezier(.6,0,.9,.45)'})}));
  await run(sheet,[{transform:k==='n'?'translateY(101%)':`translateX(${k==='s'?101:-101}%)`},{transform:'none'}],{duration:380,delay:390,fill:'both',easing:'cubic-bezier(.45,0,.15,1)'});
  note.set(k);location.href=a.getAttribute('href');setTimeout(reset,5000)};
 mark.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||calm.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(!flying)launch(a)});
 addEventListener('pageshow',e=>{if(e.persisted){note.take();reset();setup()}});
 addEventListener('pageswap',e=>{if(flying)e.viewTransition?.skipTransition()});

 for(const a of $$('a[href="/contact"]'))a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(location.pathname!=='/contact')history.pushState(null,'','/contact');name();
  $('#contact').scrollIntoView({behavior:calm.matches?'auto':'smooth'});const h=$('#contact h2');h.tabIndex=-1;h.focus({preventScroll:true})});
 // Contact form: sends in the background, and keeps what was typed if it fails
 const form=$('#write'),said=$('#said'),send=$('button',form);form.hidden=false;
 const tell=(...parts)=>{said.replaceChildren(...parts);said.hidden=false;said.focus()};
 form.addEventListener('submit',async e=>{e.preventDefault();if(send.disabled)return;
  const f=Object.fromEntries(new FormData(form));for(const k of ['name','company','email','message'])f[k]=f[k].trim();
  if(!f.access_key){tell('Preview only: the form looks right, but it is not connected yet, so nothing was sent.');return}
  if(!f.company)delete f.company;
  f.subject=`Website message from ${f.name}${f.company?', '+f.company:''}`;f.from_name='TNS Future website';
  send.disabled=true;send.textContent='Sending…';said.hidden=true;
  const stop=new AbortController(),late=setTimeout(()=>stop.abort(),20000);
  try{const r=await fetch(form.action,{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(f),signal:stop.signal});
   const d=await r.json();if(!r.ok||!d.success)throw 0;
   form.reset();form.hidden=true;tell(`Thank you, ${f.name}. Your message has been sent, and we will reply to ${f.email}.`)
  }catch{const a=document.createElement('a');a.textContent='send it from your own email';
   a.href=`mailto:${$('#addr').textContent}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(f.message)}`;
   tell('We could not confirm that your message was sent. Please try again, or ',a,'.')
  }finally{clearTimeout(late);send.disabled=false;send.textContent='Send message'}});
 const b=$('#copy'),addr=$('#addr');b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(addr.textContent);b.textContent='Copied'}catch{getSelection().selectAllChildren(addr);b.textContent='Address selected'}});
}else{
 // the launched letter lands on its page
 const k=note.take();
 if(aim[k]&&!calm.matches){const [x,y]=aim[k],s=cover();
  $('.hero svg')?.animate([{transform:`translate(${-x*70}%,${-y*70}%)`},{transform:'none'}],{duration:800,easing:'cubic-bezier(.16,1,.3,1)'});
  s.animate([{opacity:1},{opacity:0}],{duration:320,easing:'ease-out',fill:'forwards'}).finished.finally(()=>s.remove())}
}

// Sections rise into place, one after another. Only what is still below the screen is hidden first.
if(!calm.matches&&'IntersectionObserver' in window){
 const seen=new IntersectionObserver(list=>{let i=0;for(const {isIntersecting,target:e} of list)if(isIntersecting){
  seen.unobserve(e);e.style.setProperty('--w',i++*.09+'s');e.classList.add('rise');e.classList.remove('wait');
  setTimeout(()=>{e.classList.remove('rise');e.dispatchEvent(new Event('risen'))},1000+i*90)}},{rootMargin:'0px 0px -8%'});
 for(const e of $$('.band h2,.band .lead,.rows>div,.card,.note,details,.next,.two>div>p,.two .row'))
  if(!e.closest('#contact')&&!e.parentElement.closest('.wait')&&e.getBoundingClientRect().top>innerHeight*.95){e.classList.add('wait');seen.observe(e)}
}

// Project cards lean towards the mouse and their drawing plays. On a touch screen it plays when the card is in view.
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
for(const c of $$('.card')){
 c.addEventListener('pointerenter',()=>{if(mouse.matches){c.classList.add('on');if(!calm.matches&&!c.matches('.wait,.rise'))c.classList.add('tilt')}});
 c.addEventListener('pointermove',e=>{if(!mouse.matches)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');
  c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*7+'deg')});
 c.addEventListener('pointerleave',()=>{if(mouse.matches)c.classList.remove('on');c.style.removeProperty('--rx');c.style.removeProperty('--ry')});
}
if(calm.matches)for(const c of $$('.card'))c.classList.add('on');
else if(!mouse.matches&&'IntersectionObserver' in window){const play=new IntersectionObserver(l=>{for(const e of l)e.target.classList.toggle('on',e.isIntersecting)},{threshold:.6});for(const c of $$('.card'))play.observe(c)}

// The end of the page: the scattered pieces find their places
const end=$('.finale'),bits=$$('.bit').map((e,i)=>{const b=e.getBBox();return [e,...xy(e.dataset.away),[-70,50,-95,80,-60,110,65,-85,120][i],b.x+b.width/2,b.y+b.height/2]});
const join=()=>{const r=end.getBoundingClientRect();if(!calm.matches&&(r.top>innerHeight||r.bottom<0))return;
 const p=calm.matches?1:(innerHeight-r.top+at-scrollY)/r.height,f=1-span(p,.25,.98);
 for(const [e,x,y,a,cx,cy] of bits)e.setAttribute('transform',`translate(${x*f*.62} ${y*f*.42}) rotate(${a*f} ${cx} ${cy})`);
 $('.word',end).style.opacity=span(p,.88,1)};

// Mouse wheels move in steps. The animations glide after them, and stop once they have caught up.
let tick=0,last=0;
const glide=now=>{const d=scrollY-at,dt=Math.min(50,now-last||16);last=now;
 at=calm.matches||Math.abs(d)<.5?scrollY:at+d*(1-Math.exp(-dt/80));draw();join();tick=at===scrollY?0:requestAnimationFrame(glide)};
const move=()=>{root.classList.toggle('scrolled',scrollY>24);if(!tick){last=performance.now();tick=requestAnimationFrame(glide)}};
const jump=()=>{at=scrollY;draw();join();move()};
addEventListener('scroll',move,{passive:true});addEventListener('resize',jump);calm.addEventListener('change',jump);jump();
}
