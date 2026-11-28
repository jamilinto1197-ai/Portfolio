(() => {
const nav=document.querySelector('.nav'), menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const opened=nav?.classList.toggle('open');menu.setAttribute('aria-expanded',String(Boolean(opened)));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
nav?.querySelectorAll('a').forEach(a=>{if((a.getAttribute('href')||'').toLowerCase()===current){a.classList.add('active');a.setAttribute('aria-current','page');}});
const labels={'about.html':'ABOUT','projects.html':'PROJECTS','experience.html':'EXPERIENCE','contact.html':'CONTACT'};
const hero=document.querySelector('.inner-hero');
if(hero&&labels[current]){const loc=document.createElement('div');loc.className='page-location';loc.setAttribute('aria-label','Current page');loc.innerHTML='<span>PAGE</span><b> / '+labels[current]+'</b>';hero.prepend(loc);}
})();