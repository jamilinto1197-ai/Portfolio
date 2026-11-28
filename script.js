(() => {
const nav=document.querySelector('.nav'), menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const opened=nav?.classList.toggle('open');menu.setAttribute('aria-expanded',String(Boolean(opened)));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const labels={'about.html':'ABOUT','projects.html':'PROJECTS','experience.html':'EXPERIENCE','contact.html':'CONTACT'};
nav?.querySelectorAll('a').forEach(a=>{if((a.getAttribute('href')||'').toLowerCase()===current){a.classList.add('active');a.setAttribute('aria-current','page');}});
const hero=document.querySelector('.inner-hero');
if(hero&&labels[current]){const loc=document.createElement('div');loc.className='page-location';loc.setAttribute('aria-label','You are here');loc.innerHTML='<span>YOU ARE HERE</span><b> / '+labels[current]+'</b>';hero.prepend(loc);}
const stage=document.getElementById('stage'),slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('.dot')];
if(!stage||!slides.length)return;let active=0;
const render=()=>{slides.forEach((slide,i)=>{const offset=(i-active+slides.length)%slides.length;slide.classList.remove('slide-left','slide-center','slide-right','hidden');slide.classList.add(offset===0?'slide-center':offset===1?'slide-right':offset===slides.length-1?'slide-left':'hidden');slide.setAttribute('aria-hidden',String(offset!==0));if(offset!==0)slide.setAttribute('tabindex','-1');else slide.removeAttribute('tabindex');});dots.forEach((d,i)=>{d.classList.toggle('active',i===active);d.setAttribute('aria-pressed',String(i===active));});};
const go=i=>{active=(i+slides.length)%slides.length;render();};
document.getElementById('next')?.addEventListener('click',()=>go(active+1));document.getElementById('prev')?.addEventListener('click',()=>go(active-1));dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
slides.forEach((slide,i)=>slide.addEventListener('click',e=>{if(i!==active){e.preventDefault();go(i);}}));
let start=0;stage.addEventListener('touchstart',e=>{start=e.changedTouches[0].clientX;},{passive:true});stage.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>45)go(active+(delta<0?1:-1));},{passive:true});render();
})();