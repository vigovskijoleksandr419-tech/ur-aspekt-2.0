// Переключатель «Справи | Відгуки». Без JS видны оба набора друг под другом.
const root = document.querySelector<HTMLElement>('[data-stories]');

if (root) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-tab-button]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];

  const select = (id: string) => {
    root.dataset.tab = id;
    for (const tab of tabs) {
      const active = tab.dataset.tabButton === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    for (const panel of panels) panel.toggleAttribute('data-inactive', panel.dataset.panel !== id);
    // Меню подсвечивает пункт открытого набора.
    dispatchEvent(new Event('storieschange'));
  };
  const fromHash = (hash: string) => {
    const id = hash.slice(1);
    if (id === 'cases' || id === 'reviews') select(id);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.tabButton!));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      select(next.dataset.tabButton!);
    });
  });
  // Клик по меню с тем же якорем не меняет hash, поэтому слушаем и сами ссылки.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (link) fromHash(link.hash);
  });
  addEventListener('hashchange', () => fromHash(location.hash));

  root.classList.add('is-tabbed');
  select(location.hash === '#reviews' ? 'reviews' : 'cases');
}
