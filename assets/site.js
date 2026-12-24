// Theme toggle + cursor spotlight. The initial theme is set by the inline script in each page's <head>.
const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const sync = () => toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
sync();

toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  sync();
});

// Spotlight only for mice/trackpads; one style update per frame.
if (matchMedia('(pointer: fine)').matches) {
  let x = 0, y = 0, queued = false;
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      root.style.setProperty('--x', x + 'px');
      root.style.setProperty('--y', y + 'px');
      queued = false;
    });
  }, { passive: true });
}
