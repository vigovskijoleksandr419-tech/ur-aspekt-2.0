// Карта Google загружается только по нажатию: быстрее и без запросов к Google заранее.
document.querySelectorAll<HTMLElement>('[data-map]').forEach((map) => {
  map.querySelector('button')?.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = map.dataset.src!;
    frame.title = map.dataset.title!;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    map.replaceChildren(frame);
    frame.focus();
  });
});
