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
