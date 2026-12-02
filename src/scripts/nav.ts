// Header theme, scroll-spy and the mobile menu.
const head = document.querySelector<HTMLElement>('.site-head');
const marker = document.querySelector<HTMLElement>('.marker');
const nav = document.querySelector<HTMLElement>('#site-nav');
const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-spy]')];
const themed = [...document.querySelectorAll<HTMLElement>('[data-theme]')].filter((el) => el !== head);
const spyTargets = links
  .map((a) => ({ a, el: document.getElementById(a.dataset.spy!) }))
  .filter((x): x is { a: HTMLAnchorElement; el: HTMLElement } => !!x.el);

let queued = false;
function update() {
  queued = false;
  if (!head) return;
  const line = 94 + 2;
  let theme = 'light';
  for (const el of themed) {
    if (el.getBoundingClientRect().top <= line) theme = el.dataset.theme ?? theme;
  }
  const atTop = window.scrollY < 24;
  head.dataset.theme = atTop && !nav?.hasAttribute('data-open') ? 'clear' : theme;
  if (nav?.hasAttribute('data-open')) head.dataset.theme = 'dark';
  if (marker) {
    if (theme === 'dark') marker.setAttribute('data-dark', '');
    else marker.removeAttribute('data-dark');
  }

  const probe = window.innerHeight * 0.4;
  let current: HTMLAnchorElement | null = null;
  for (const { a, el } of spyTargets) {
    const r = el.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) current = a;
  }
  for (const a of links) {
    if (a === current) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
}
function queue() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}
window.addEventListener('scroll', queue, { passive: true });
window.addEventListener('resize', queue, { passive: true });
update();

// mobile menu
function setOpen(open: boolean) {
  if (!nav || !btn) return;
  if (open) nav.setAttribute('data-open', '');
  else nav.removeAttribute('data-open');
  btn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  update();
}
btn?.addEventListener('click', () => setOpen(!nav?.hasAttribute('data-open')));
nav?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setOpen(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.hasAttribute('data-open')) {
    setOpen(false);
    btn?.focus();
  }
});
window.matchMedia('(min-width: 1100px)').addEventListener('change', (m) => {
  if (m.matches) setOpen(false);
});
