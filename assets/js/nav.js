// Accessible mobile nav toggle. No dependencies.
(() => {
  const setOpen = (header, toggle, open) => {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  const instances = [];
  document.querySelectorAll('header.nav').forEach((header) => {
    const toggle = header.querySelector('.nav-toggle');
    const menu = header.querySelector('nav');
    if (!toggle || !menu) return;
    instances.push({ header, toggle });
    toggle.addEventListener('click', () => setOpen(header, toggle, !header.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(header, toggle, false)));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    instances.forEach(({ header, toggle }) => setOpen(header, toggle, false));
  });
})();
