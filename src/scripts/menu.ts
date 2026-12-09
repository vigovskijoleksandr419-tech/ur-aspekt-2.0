const header = document.querySelector<HTMLElement>('[data-header]');
const burger = header?.querySelector<HTMLButtonElement>('[data-burger]');

if (header && burger) {
  const setOpen = (open: boolean) => {
    header.toggleAttribute('data-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };

  burger.addEventListener('click', () => setOpen(!header.hasAttribute('data-open')));

  header.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.hasAttribute('data-open')) {
      setOpen(false);
      burger.focus();
    }
  });
}
