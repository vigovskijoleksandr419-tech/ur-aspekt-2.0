// Фильтр услуг по категориям. Без JS видны все 20 карточек.
const group = document.querySelector<HTMLElement>('[data-filter]');
const status = document.querySelector<HTMLElement>('[data-filter-status]');
const cards = document.querySelectorAll<HTMLElement>('.service[data-category]');

group?.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('button[data-category]');
  if (!button) return;
  const category = button.dataset.category;

  group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  let shown = 0;
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) shown += 1;
  });
  if (status) status.textContent = `${status.dataset.label}: ${shown}`;
});
