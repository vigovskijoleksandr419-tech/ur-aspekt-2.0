// Списки карточек: фильтр по категориям и порционный показ (услуги, дела, отзывы).
// Без JS фильтр скрыт, а карточки видны так, как их отдала сборка.
document.querySelectorAll<HTMLElement>('[data-list]').forEach((root) => {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  const filter = root.querySelector<HTMLElement>('[data-filter]');
  const status = root.querySelector<HTMLElement>('[data-status]');
  const more = root.querySelector<HTMLButtonElement>('[data-more]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const step = Number(root.dataset.limit) || Infinity;
  let limit = step;
  let category = 'all';

  const render = () => {
    let matched = 0;
    for (const card of cards) {
      const fits = category === 'all' || card.dataset.category === category;
      if (fits) matched += 1;
      card.hidden = !fits || matched > limit;
    }
    if (empty) empty.hidden = matched > 0;
    if (more) more.hidden = matched <= limit;
    return Math.min(matched, limit);
  };
  const announce = (shown: number) => {
    if (status) status.textContent = `${status.dataset.label}: ${shown}`;
  };

  filter?.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-category]');
    if (!button) return;
    category = button.dataset.category!;
    limit = step;
    filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    announce(render());
  });

  more?.addEventListener('click', () => {
    const first = limit;
    limit += step;
    announce(render());
    // Фокус переходит к первой новой карточке: кнопка могла исчезнуть.
    const next = cards.filter((card) => !card.hidden)[first];
    next?.setAttribute('tabindex', '-1');
    next?.focus();
  });

  render();
});
