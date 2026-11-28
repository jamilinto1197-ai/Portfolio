(() => {
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu-toggle');
  menu?.addEventListener('click', () => {
    const opened = nav?.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(Boolean(opened)));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dot')];
  if (!stage || slides.length === 0) return;

  let active = 0;
  const render = () => {
    slides.forEach((slide, index) => {
      const offset = (index - active + slides.length) % slides.length;
      slide.classList.remove('slide-left', 'slide-center', 'slide-right', 'hidden');
      slide.classList.add(
        offset === 0 ? 'slide-center' :
        offset === 1 ? 'slide-right' :
        offset === slides.length - 1 ? 'slide-left' : 'hidden'
      );
      slide.setAttribute('aria-hidden', String(offset !== 0));
      if (offset !== 0) slide.setAttribute('tabindex', '-1');
      else slide.removeAttribute('tabindex');
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === active);
      dot.setAttribute('aria-pressed', String(index === active));
    });
  };
  const go = index => {
    active = (index + slides.length) % slides.length;
    render();
  };
  document.getElementById('next')?.addEventListener('click', () => go(active + 1));
  document.getElementById('prev')?.addEventListener('click', () => go(active - 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => go(index)));
  slides.forEach((slide, index) => slide.addEventListener('click', event => {
    if (index !== active) {
      event.preventDefault();
      go(index);
    }
  }));

  let touchStartX = 0;
  stage.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, {passive:true});
  stage.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) go(active + (delta < 0 ? 1 : -1));
  }, {passive:true});
  render();
})();