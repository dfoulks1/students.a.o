// Adds .js so reveal styles only apply when this script runs.
document.documentElement.classList.add('js');
const els=document.querySelectorAll('[data-reveal],[data-stagger]');
els.forEach(e=>[...e.children].forEach((c,i)=>c.style.setProperty('--i',i)));
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
  els.forEach(e=>io.observe(e));
}else els.forEach(e=>e.classList.add('in'));
const nav=document.querySelector('.nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>8),{passive:true});

// Theme toggle: explicit choice overrides the OS setting; stored per viewer.
document.querySelector('.theme').addEventListener('click',()=>{
  const r=document.documentElement;
  const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}
});

// Logo rows: drift on their own, and the viewer can scroll or drag them sideways.
// The track holds two identical copies, so wrapping by one copy's width is seamless.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&document.querySelector('.marquees')){
  const rows=[...document.querySelectorAll('.marquee')].map(el=>{
    const logos=el.querySelectorAll('.logo'),n=logos.length/2;
    const r={el,dir:el.classList.contains('rev')?-1:1,x:0,hover:false,touched:0,period:()=>logos[n].offsetLeft-logos[0].offsetLeft};
    const wrap=()=>{const P=r.period();let x=el.scrollLeft;if(x>=P)x-=P;else if(x<=0)x+=P;if(x!==el.scrollLeft)el.scrollLeft=x;r.x=x};
    r.wrap=wrap;
    if(r.dir<0)el.scrollLeft=r.period();
    el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')r.hover=true});
    el.addEventListener('pointerleave',()=>r.hover=false);
    // while hovered (drift paused) the wheel scrolls the row sideways, vertical or horizontal alike
    el.addEventListener('wheel',e=>{
      if(!r.hover||e.ctrlKey)return;
      const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
      e.preventDefault();el.scrollLeft+=d*(e.deltaMode===1?32:1);
    },{passive:false});
    // not 'scroll': the drift itself fires it, which would keep it paused forever
    ['touchstart','touchmove'].forEach(t=>el.addEventListener(t,()=>r.touched=performance.now(),{passive:true}));
    el.addEventListener('scroll',wrap,{passive:true});
    // mouse drag; touch already scrolls natively
    let down=null,moved=false;
    el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down={x:e.clientX,s:el.scrollLeft,id:e.pointerId};moved=false});
    el.addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down.x;
      if(!moved&&Math.abs(d)>5){moved=true;el.classList.add('drag');el.setPointerCapture(down.id)}
      if(moved)el.scrollLeft=down.s-d});
    const up=()=>{down=null;el.classList.remove('drag');r.touched=performance.now()};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
    el.addEventListener('dragstart',e=>e.preventDefault());
    return r;
  });
  let last=performance.now(),vis=true;
  new IntersectionObserver(es=>vis=es.some(e=>e.isIntersecting)).observe(document.querySelector('.marquees'));
  (function tick(t){
    const dt=Math.min(t-last,64)/1000;last=t;
    if(vis)rows.forEach(r=>{
      if(r.hover||t-r.touched<2000||r.el.matches(':focus-within,.drag'))return;
      const P=r.period(),speed=P/(r.dir<0?70:60); // same pace as the old CSS animation
      if(Math.abs(r.el.scrollLeft-r.x)>1.5)r.x=r.el.scrollLeft; // user moved it
      r.x+=r.dir*speed*dt; // scrollLeft may round, so accumulate in a float
      if(r.x>=P)r.x-=P;else if(r.x<=0)r.x+=P;
      r.el.scrollLeft=r.x;
    });
    requestAnimationFrame(tick);
  })(last);
}

