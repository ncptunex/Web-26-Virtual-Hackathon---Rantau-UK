// One passive scroll listener writes two CSS variables; everything else is CSS.
//   --p   page progress 0..1  (the small wau that rides the string)
//   --hp  hero progress 0..1  (the big kite swinging on its string)
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
let queued = false;

// The hero's height only changes on resize/content reflow, never on scroll.
// Reading offsetHeight on every scroll frame forces a layout recalculation
// right after nav.ts's own frame writes style/attributes; cache it instead.
const hero = document.querySelector<HTMLElement>('.hero');
let heroH = hero ? hero.offsetHeight : window.innerHeight;

function update() {
  queued = false;
  const y = window.scrollY;
  const max = Math.max(1, root.scrollHeight - window.innerHeight);
  root.style.setProperty('--p', clamp01(y / max).toFixed(4));
  root.style.setProperty('--hp', clamp01(y / heroH).toFixed(4));
}
function onScroll() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}
function onResize() {
  heroH = hero ? hero.offsetHeight : window.innerHeight;
  onScroll();
}
function start() {
  if (reduce.matches) {
    root.style.removeProperty('--p');
    root.style.removeProperty('--hp');
    return;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  update();
}
reduce.addEventListener('change', () => location.reload());
start();
