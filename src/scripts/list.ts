// Фильтр карточек по категориям (услуги, страница дел). Без JS фильтр скрыт и видны все карточки.
document.querySelectorAll<HTMLElement>('[data-list]').forEach((root) => {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  const filter = root.querySelector<HTMLElement>('[data-filter]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');

  filter?.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-category]');
    if (!button) return;
    const category = button.dataset.category;
    filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    let shown = 0;
    for (const card of cards) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) shown += 1;
    }
    if (empty) empty.hidden = shown > 0;
    if (status) status.textContent = `${status.dataset.label}: ${shown}`;
  });
});
