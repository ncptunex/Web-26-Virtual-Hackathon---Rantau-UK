// UK map: independent layer toggles, and member <-> base-city highlighting.
// A chapter is never linked to a city.
const map = document.querySelector<HTMLElement>('[data-map]');
if (map) {
  const status = map.querySelector<HTMLElement>('[data-map-status]');
  const idle = status?.textContent ?? '';
  const hidden = new Set<string>();
  map.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((b) => {
    b.addEventListener('click', () => {
      const k = b.dataset.toggle!;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      if (on) hidden.delete(k);
      else hidden.add(k);
      map.dataset.hide = [...hidden].join(' ');
    });
  });

  const cities = [...map.querySelectorAll<SVGGElement>('[data-city]')];
  const members = [...document.querySelectorAll<HTMLElement>('.mem[data-base]')];
  let pinned: string | null = null;

  const light = (city: string | null, announce: boolean) => {
    cities.forEach((c) => {
      const on = c.dataset.city === city;
      c.classList.toggle('is-lit', on);
      c.setAttribute('aria-pressed', String(on && pinned === city));
    });
    members.forEach((m) => m.classList.toggle('is-lit', !!city && m.dataset.base === city));
    if (announce && status) {
      if (!city) status.textContent = idle;
      else {
        const names = members.filter((m) => m.dataset.base === city).map((m) => m.querySelector('h3')?.textContent ?? '');
        status.textContent = `${city}: ${names.join(', ')}`;
      }
    }
  };

  const pin = (city: string) => {
    pinned = pinned === city ? null : city;
    light(pinned, true);
  };
  cities.forEach((c) => {
    const name = c.dataset.city!;
    c.addEventListener('click', () => pin(name));
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pin(name);
      }
    });
    c.addEventListener('mouseenter', () => light(name, false));
    c.addEventListener('mouseleave', () => light(pinned, false));
  });
  members.forEach((m) => {
    m.addEventListener('mouseenter', () => light(m.dataset.base ?? null, false));
    m.addEventListener('mouseleave', () => light(pinned, false));
  });
}
