const select = selector => document.querySelector(selector);
const dialog = select('#consult');
const burger = select('.t1362 .t-menu-burger');
const sidebar = select('.t-menu-popover__burgermenu');
const backdrop = select('.t-menu-popover__overlay');

function toggleMenu(open) {
  burger?.setAttribute('aria-expanded', String(open));
  for (const item of [sidebar, backdrop]) {
    item?.classList.toggle('t-menu-popover__burgermenu_opened', open);
    if (item) item.inert = !open;
  }
  document.body.classList.toggle('menu-open', open);
}

if (burger) {
  toggleMenu(false);
  burger.onclick = () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true');
  sidebar.onclick = event => {
    if (event.target.closest('a,button')) toggleMenu(false);
  };
  backdrop?.addEventListener('click', () => toggleMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleMenu(false);
  });
  window.addEventListener('resize', () => { if (innerWidth >= 980) toggleMenu(false); });
}
if (dialog) {
  document.querySelectorAll('a[href="#consult"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      toggleMenu(false);
      dialog.showModal();
    });
  });
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.querySelector('form').onsubmit = event => event.preventDefault();
  dialog.onchange = event => {
    if (event.target.name !== 'channel') return;
    const field = dialog.querySelector('[aria-label="Контакт"]');
    field.type = event.target.value === 'Телефон' ? 'tel' : 'text';
    field.placeholder = field.type === 'tel' ? '+7 999 123-45-67' : '@username или телефон';
    field.value = '';
  };
}
const notice = select('.t886');
if (notice) {
  try { notice.hidden = localStorage.getItem('leksma-cookies') === 'accepted'; } catch {}
  select('.t886__btn').onclick = () => {
    notice.hidden = true;
    try { localStorage.setItem('leksma-cookies', 'accepted'); } catch {}
  };
}

// A card stops at the viewport edge until the last card catches up.
const cards = [...document.querySelectorAll('[data-animate-fix]')];
if (cards.length) {
  let scheduled = false;
  function stack() {
    scheduled = false;
    const end = cards.at(-1);
    const bounds = end.parentElement.getBoundingClientRect();
    for (const card of cards) {
      const travel = Math.min(end.offsetTop - card.offsetTop, -bounds.top - card.offsetTop);
      card.style.translate = '0 ' + Math.max(0, travel) + 'px';
    }
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(stack);
    scheduled = true;
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  stack();
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  const appear = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.animate([{opacity:0},{opacity:1}], {duration:650,fill:'backwards',delay:1000*Number(entry.target.dataset.animateDelay || 0)});
      appear.unobserve(entry.target);
    }
  });
  document.querySelectorAll('[data-animate-style]').forEach(item => appear.observe(item));
}
if (select('spline-viewer') && document.createElement('canvas').getContext('webgl2')) {
  import('./assets/viewer.js').catch(() => console.warn('3D недоступно'));
}
