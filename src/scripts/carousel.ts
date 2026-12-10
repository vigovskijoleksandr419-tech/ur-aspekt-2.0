// Стрелки, точки, счётчик и клавиатура поверх CSS scroll-snap. Автопрокрутки нет.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...root.querySelectorAll<HTMLElement>('[data-dot]')];
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-next]');
  const current = root.querySelector<HTMLElement>('[data-current]');
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  let index = 0;
  let settle = 0;

  const offset = (i: number) => slides[i].offsetLeft - slides[0].offsetLeft;
  const render = () => {
    dots.forEach((dot, i) => (i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')));
    if (current) current.textContent = String(index + 1);
    // aria-disabled, а не disabled: фокус не пропадает на краях.
    prev?.setAttribute('aria-disabled', String(index === 0));
    next?.setAttribute('aria-disabled', String(index === slides.length - 1));
  };
  // Объявляется только то, что переключил сам человек.
  const show = (i: number) => {
    if (i === index) return;
    index = i;
    render();
    live.textContent = `${live.dataset.label} ${index + 1} ${live.dataset.of} ${slides.length}`;
  };
  const go = (i: number) => {
    const target = Math.max(0, Math.min(slides.length - 1, i));
    show(target);
    track.scrollTo({ left: offset(target), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  };

  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  // Свайп и прокрутка: номер берём, когда лента остановилась.
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(settle);
      settle = window.setTimeout(() => {
        const nearest = slides.reduce((best, _, i) => (Math.abs(offset(i) - track.scrollLeft) < Math.abs(offset(best) - track.scrollLeft) ? i : best), 0);
        show(nearest);
      }, 120);
    },
    { passive: true },
  );
  addEventListener('resize', () => track.scrollTo({ left: offset(index), behavior: 'instant' }));
  render();
});
