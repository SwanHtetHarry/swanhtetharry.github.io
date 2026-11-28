// Vanilla JavaScript adaptation of the supplied React Bits AccordionGallery.
(() => {
  const gallery = document.querySelector('.accordion-gallery');
  if (!gallery) return;
  const panels = [...gallery.querySelectorAll('.ag-panel')];
  const hover = matchMedia('(hover:hover) and (pointer:fine)');
  let active = 0;
  function activate(index) {
    active = index;
    panels.forEach((panel, i) => {
      const selected = i === index;
      panel.classList.toggle('ag-panel--active', selected);
      panel.setAttribute('aria-pressed', String(selected));
      panel.style.setProperty('--ag-tilt', `${selected ? 0 : i < index ? 6 : -6}deg`);
      panel.style.setProperty('--ag-drift', `${Math.max(-18,Math.min(18,(index-i)*9))}px`);
      document.getElementById(panel.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  panels.forEach((panel,i) => {
    panel.addEventListener('pointerenter', e => { if (hover.matches && e.pointerType === 'mouse') activate(i); });
    panel.addEventListener('click', () => activate(i));
    panel.addEventListener('focus', () => activate(i));
    panel.addEventListener('keydown', e => {
      const dir = ['ArrowRight','ArrowDown'].includes(e.key) ? 1 : ['ArrowLeft','ArrowUp'].includes(e.key) ? -1 : 0;
      if (!dir && !['Home','End'].includes(e.key)) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? panels.length-1 : (active+dir+panels.length)%panels.length;
      activate(next); panels[next].focus();
    });
  });
  activate(0);
})();
