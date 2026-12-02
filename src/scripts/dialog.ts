// Mock actions. Opens a native <dialog>; nothing is sent, stored, reserved or bought.
const dialog = document.querySelector<HTMLDialogElement>('#mock-dialog');
if (dialog) {
  const title = dialog.querySelector<HTMLElement>('#mock-title')!;
  const detail = dialog.querySelector<HTMLElement>('#mock-detail')!;
  const ask = dialog.querySelector<HTMLElement>('[data-state="ask"]')!;
  const done = dialog.querySelector<HTMLElement>('[data-state="done"]')!;
  const confirm = dialog.querySelector<HTMLButtonElement>('#mock-confirm')!;
  let opener: HTMLElement | null = null;

  const reset = () => {
    ask.hidden = false;
    done.hidden = true;
  };
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-mock]');
    if (!t) return;
    e.preventDefault();
    opener = t;
    title.textContent = `${t.dataset.mock} (demo)`;
    detail.textContent = t.dataset.detail ?? '';
    reset();
    dialog.showModal();
  });
  confirm.addEventListener('click', () => {
    ask.hidden = true;
    done.hidden = false;
    done.querySelector<HTMLButtonElement>('button')?.focus();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    reset();
    // Return focus to whatever opened the dialog, so a keyboard user lands
    // back where they were instead of at the top of the page.
    opener?.focus();
    opener = null;
  });

  // Belt-and-braces focus trap. Native <dialog> focus containment has gaps in some
  // browsers when a later focusable element is `hidden` (e.g. the "done" state's
  // button while "ask" is showing): Tab can walk off the end of the visible controls
  // and out of the dialog instead of wrapping. Keep focus inside while open.
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]')].filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    );
    if (!focusable.length) return;
    const first = focusable[0]!;
    const last = focusable[focusable.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
