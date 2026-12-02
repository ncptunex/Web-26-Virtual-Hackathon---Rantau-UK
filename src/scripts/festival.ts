// Festival: lights, day tabs and the in-memory "My Festival Day". Nothing is stored or sent.
const lights = document.querySelector<SVGElement>('[data-lights]');
if (lights) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          lights.classList.add('is-on');
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(lights);
  } else lights.classList.add('is-on');
}

const root = document.querySelector<HTMLElement>('[data-programme]');
if (root) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  const select = (i: number, focus = false) => {
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach((p, n) => (p.hidden = n !== i));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      let n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n >= 0) {
        e.preventDefault();
        select(n, true);
      }
    });
  });
  select(0);

  // My Festival Day
  const list = root.querySelector<HTMLElement>('[data-mine-list]')!;
  const empty = root.querySelector<HTMLElement>('[data-mine-empty]')!;
  const clear = root.querySelector<HTMLButtonElement>('[data-mine-clear]')!;
  list.setAttribute('aria-live', 'polite');
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')];

  const render = () => {
    list.textContent = '';
    let count = 0;
    for (const p of panels) {
      const chosen = [...p.querySelectorAll<HTMLElement>('[data-item]')].filter(
        (li) => li.querySelector('.add')?.getAttribute('aria-pressed') === 'true',
      );
      if (!chosen.length) continue;
      count += chosen.length;
      const h = document.createElement('h4');
      h.textContent = p.dataset.day ?? '';
      const ol = document.createElement('ol');
      for (const li of chosen) {
        const row = document.createElement('li');
        const time = document.createElement('time');
        time.textContent = li.dataset.time ?? '';
        const span = document.createElement('span');
        span.textContent = li.dataset.title ?? '';
        row.append(time, span);
        ol.append(row);
      }
      list.append(h, ol);
    }
    empty.hidden = count > 0;
    clear.hidden = count === 0;
  };
  for (const li of items) {
    const b = li.querySelector<HTMLButtonElement>('.add');
    b?.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      const lbl = b.querySelector('.lbl');
      if (lbl) lbl.textContent = on ? 'Added' : 'Add';
      render();
    });
  }
  clear.addEventListener('click', () => {
    for (const li of items) {
      const b = li.querySelector<HTMLButtonElement>('.add');
      b?.setAttribute('aria-pressed', 'false');
      const lbl = b?.querySelector('.lbl');
      if (lbl) lbl.textContent = 'Add';
    }
    render();
  });
  render();
}
