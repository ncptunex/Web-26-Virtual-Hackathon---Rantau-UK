// Count-up for the real figures, once, on first view. The final value is already in the HTML.
const els = [...document.querySelectorAll<HTMLElement>('[data-count]')].filter((el) => el.dataset.count);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = new Intl.NumberFormat('en-GB');

function run(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const t0 = performance.now();
  const dur = 1500;
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    el.textContent = fmt.format(Math.round(target * eased)) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          run(e.target as HTMLElement);
        }
      }
    },
    { threshold: 0.6 },
  );
  // Lock the final width so counting never shifts the layout. The real value
  // (already server-rendered) stays on screen until the element is actually
  // in view, so a reader never sees a stray "0" if the observer is slow,
  // never fires (element taller than viewport, page not scrolled), or JS
  // fails after this point.
  // Read every width first, then write every style: interleaving the two
  // (as a single read-write-read-write loop) forces a synchronous layout
  // recalculation on each iteration.
  const widths = els.map((el) => el.getBoundingClientRect().width);
  els.forEach((el, i) => {
    el.style.display = 'inline-block';
    el.style.minWidth = `${widths[i]}px`;
    io.observe(el);
  });
}
