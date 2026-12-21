{
  const root = document.documentElement;

  // mobile menu
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // light / dark theme
  const themeBtn = document.getElementById('theme-toggle');
  const isDark = () => {
    const t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const label = () => {
    if (themeBtn) themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
  };
  if (themeBtn) {
    if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', isDark() ? 'dark' : 'light');
    label();
    themeBtn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('tawi-theme', next); } catch (e) {}
      label();
    });
  }

  // year
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // project filter
  const buttons = document.querySelectorAll('[data-filter]');
  buttons.forEach((b) => {
    b.addEventListener('click', () => {
      const f = b.getAttribute('data-filter');
      buttons.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      document.querySelectorAll('#project-grid .proj').forEach((p) => {
        p.style.display = (f === 'All' || p.getAttribute('data-cat') === f) ? '' : 'none';
      });
    });
  });

  // count-up figures: 0 to the value in 4 seconds, once, when they come into view
  const counters = document.querySelectorAll('[data-count]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    const DURATION = 4000;
    const show = (el, n) => {
      el.textContent = (el.dataset.prefix || '') + n + (el.dataset.suffix || '');
    };
    const run = (el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / DURATION, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        show(el, Math.round(target * eased));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    counters.forEach((el) => show(el, 0));
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(e.target); countObserver.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => countObserver.observe(el));
  }
}
{
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}
