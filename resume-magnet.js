/* Adapted from the supplied React Bits Magnet component for vanilla JS. */
(() => {
  const wrapper = document.getElementById('resume-magnet');
  if (!wrapper) return;
  const inner = wrapper.querySelector('.resume-magnet-inner');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const padding = 100, strength = 2, maxOffset = 22, tilt = 7;
  const rest = {x:0,y:0,rx:0,ry:0,s:1};
  const current = {...rest}, velocity = {x:0,y:0,rx:0,ry:0,s:0};
  let pointer = null, raf = 0, last = 0;
  const clamp = (v,a,b) => Math.min(b,Math.max(a,v));
  function target() {
    if (!pointer || reduced.matches || !fine.matches || wrapper.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return {...rest};
    const r = wrapper.getBoundingClientRect();
    const dx = pointer.x-r.left-r.width/2, dy = pointer.y-r.top-r.height/2;
    const outside = Math.hypot(Math.max(0,Math.abs(dx)-r.width/2), Math.max(0,Math.abs(dy)-r.height/2));
    if (outside >= padding) return {...rest};
    const t = clamp((outside-padding/2)/(padding/2),0,1), pull=1-t*t*(3-2*t);
    let x=dx/strength*pull,y=dy/strength*pull;
    const length=Math.hypot(x,y); if(length>maxOffset){x*=maxOffset/length;y*=maxOffset/length;}
    return {x,y,rx:-clamp(dy/Math.max(r.height/2,1),-1,1)*tilt*pull,ry:clamp(dx/Math.max(r.width/2,1),-1,1)*tilt*pull,s:1+.035*pull,engaged:true};
  }
  function frame(now){
    raf=0;
    const goal=target(); wrapper.toggleAttribute('data-magnet-active',!!goal.engaged);
    const dt=last?Math.min((now-last)/1000,1/30):1/60; last=now;
    const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps;
    for(let i=0;i<steps;i++) for(const k of Object.keys(rest)){
      velocity[k]+=(170*(goal[k]-current[k])-16*velocity[k])*h;
      current[k]+=velocity[k]*h;
    }
    const settled=Object.keys(rest).every(k=>Math.abs(goal[k]-current[k])<(k==='s'?.001:.05)&&Math.abs(velocity[k])<(k==='s'?.001:.05));
    if(settled) for(const k of Object.keys(rest)){current[k]=goal[k];velocity[k]=0;}
    inner.style.transform=`translate3d(${current.x}px,${current.y}px,0) perspective(800px) rotateX(${current.rx}deg) rotateY(${current.ry}deg) scale(${current.s})`;
    if(!settled) raf=requestAnimationFrame(frame); else last=0;
  }
  function wake(){if(!raf)raf=requestAnimationFrame(frame);}
  function leave(){pointer=null;wake();}
  window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'){leave();return;}pointer={x:e.clientX,y:e.clientY};wake();},{passive:true});
  window.addEventListener('scroll',wake,{passive:true});
  window.addEventListener('blur',leave);
  document.documentElement.addEventListener('pointerleave',leave);
  wrapper.addEventListener('focusin',wake);wrapper.addEventListener('focusout',wake);
  reduced.addEventListener('change',wake);fine.addEventListener('change',wake);
})();
