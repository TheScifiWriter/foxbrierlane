(function(){
{
  const root=document.documentElement;root.classList.add('js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mb=document.getElementById('mb');
  const tog=o=>{document.body.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
  mb.addEventListener('click',()=>tog(!document.body.classList.contains('open')));
  document.querySelectorAll('.menu a').forEach((a,i)=>{a.style.transitionDelay=(i*0.035)+'s';a.addEventListener('click',()=>tog(false))});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});

  const em=document.querySelector('.embers');
  if(em&&!reduce){for(let i=0;i<34;i++){const s=document.createElement('span');s.style.cssText=`left:${Math.random()*100}%;--s:${2+Math.random()*4}px;--d:${7+Math.random()*10}s;--l:-${Math.random()*16}s;--x:${(Math.random()-.5)*180}px`;em.appendChild(s)}}

  const heroEl=document.querySelector('.hero'),hero=heroEl||document.createElement('div');
  let tx=50,ty=46,cx=50,cy=46,t0=performance.now(),touched=false;
  hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;touched=true;const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*100;ty=(e.clientY-r.top)/r.height*100});
  const spot=t=>{if(!touched){const k=(t-t0)/1000;tx=50+Math.sin(k*.45)*22;ty=44+Math.cos(k*.6)*10}cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;hero.style.setProperty('--mx',cx+'%');hero.style.setProperty('--my',cy+'%');if(!reduce&&heroEl)requestAnimationFrame(spot)};
  if(heroEl)requestAnimationFrame(spot);

  const say=document.getElementById('say');
  if(say)say.innerHTML=say.textContent.replace(/\[([^\]]+)\]|(\S+)/g,(m,hl,w)=>hl?hl.split(' ').map(x=>`<span class="w hl">${x}</span>`).join(' '):`<span class="w">${w}</span>`);
  const words=say?[...say.querySelectorAll('.w')]:[];

  const prog=document.querySelector('.prog');
  const onScroll=()=>{
    const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    prog.style.setProperty('--p',(h>0?y/h*100:0)+'%');
    document.body.classList.toggle('scrolled',document.body.classList.contains('sub')||y>innerHeight*.6);
    if(!say)return;const r=say.getBoundingClientRect();
    const f=reduce?1:Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
    const n=Math.round(f*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));
  };
  addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();

  const flights=[...document.querySelectorAll('.flight')].map(fl=>{const fp=fl.querySelector('.path path');return{fl,fp,bird:fl.querySelector('.bird'),L:fp.getTotalLength()}});
  const fly=()=>flights.forEach(({fl,fp,bird,L})=>{const r=fl.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;let t=reduce?.55:(innerHeight-r.top)/(innerHeight+r.height);t=Math.min(1,Math.max(0,t));
    const at=t*L,p=fp.getPointAtLength(at),q=fp.getPointAtLength(Math.min(L,at+1.5));
    const W=fl.clientWidth,H=fl.clientHeight,ang=Math.atan2((q.y-p.y)*H,(q.x-p.x)*W)*180/Math.PI;
    bird.style.setProperty('--bx',p.x/100*W+'px');bird.style.setProperty('--by',p.y/100*H+'px');bird.style.setProperty('--br',Math.max(-28,Math.min(28,ang))+'deg');fl.style.setProperty('--fx',p.x+'%')});
  addEventListener('scroll',()=>requestAnimationFrame(fly),{passive:true});addEventListener('resize',fly);fly();
  const fmt=(v,sep)=>sep?v.toLocaleString('en-US'):String(v);
  const count=el=>{const to=+el.dataset.to,sep=el.dataset.sep,d=1600,s=performance.now();const step=t=>{const p=Math.min(1,(t-s)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(to*e),sep);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};

  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(!reduce)e.target.querySelectorAll('.count').forEach(count);io.unobserve(e.target)}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
})();

(function(){
  var els=[].slice.call(document.querySelectorAll('.scene,.bleed'));if(!els.length)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce)return;
  els.forEach(function(el){var n=el.classList.contains('scene')?16:12;for(var i=0;i<n;i++){var e=document.createElement('i');e.className='emb';var st=e.style;st.setProperty('--x',(Math.random()*100)+'%');st.setProperty('--z',(1.5+Math.random()*3)+'px');st.setProperty('--d',(5+Math.random()*6)+'s');st.setProperty('--dl',(-Math.random()*10)+'s');st.setProperty('--dx',((Math.random()-.5)*120)+'px');st.setProperty('--h',(el.offsetHeight*.9)+'px');el.appendChild(e)}});
  var tick=false;function upd(){tick=false;var vh=innerHeight;els.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;var p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));var img=el.querySelector('img');if(!img)return;
    if(el.classList.contains('scene')){var a=Math.min(1,p*1.9);img.style.setProperty('--y',(14*(1-a))+'%');img.style.setProperty('--s',(.86+.18*Math.min(1,p*1.25)).toFixed(4))}
    else{img.style.setProperty('--s',(1.22-.16*p).toFixed(4));img.style.setProperty('--y',((p-.5)*-40).toFixed(1)+'px')}})}
  function q(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q);upd();
})();
