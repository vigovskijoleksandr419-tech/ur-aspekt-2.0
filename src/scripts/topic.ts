// Ссылка с data-topic заранее выбирает тему в форме заявки.
document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('a[data-topic]');
  const select = document.querySelector<HTMLSelectElement>('form select[name="topic"]');
  if (link && select) select.value = link.dataset.topic!;
});
