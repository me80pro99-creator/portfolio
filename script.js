const sc=document.getElementById('screen');
function tilt(){sc.style.setProperty('--r',Math.max(0,22-scrollY/18)+'deg')}
addEventListener('scroll',tilt,{passive:true});tilt();
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.up').forEach(el=>o.observe(el));
}

(()=>{const r=document.documentElement,b=document.querySelector('.theme');
const dark=()=>r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const label=()=>b.textContent=dark()?'Light':'Dark';
try{const s=localStorage.getItem('theme');if(s)r.dataset.theme=s}catch(e){}
b.onclick=()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}label()};
label();})();

{const $=s=>document.querySelector(s);
const form=$('#form');
if(form)form.onsubmit=async e=>{e.preventDefault();const s=$('#status');
if(form.action.includes('YOUR_FORM_ID')){s.textContent='This form is not connected yet. Please contact me through Fiverr.';return}
s.textContent='Sending…';
try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
if(!r.ok)throw 0;form.reset();s.textContent='Message sent. I will reply by email.'}
catch(err){s.textContent='Your message was not sent. Please try again or contact me on Fiverr.'}};
}

{const n=document.querySelector('nav'),b=n.querySelector('.burger');
const close=()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')};
addEventListener('click',e=>{if(!n.contains(e.target))close()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});}

addEventListener('touchstart',()=>{},{passive:true});
