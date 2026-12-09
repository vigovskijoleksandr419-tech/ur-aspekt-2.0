const widget = document.querySelector<HTMLDetailsElement>('[data-widget]');
const toTop = document.querySelector<HTMLElement>('[data-to-top]');

if (widget) {
  document.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (!widget.contains(target) || target.closest('a')) widget.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && widget.open) {
      widget.open = false;
      widget.querySelector('summary')?.focus();
    }
  });
}

if (toTop) {
  // «Наверх» появляется только после прокрутки.
  const update = () => toTop.toggleAttribute('data-hidden', scrollY < 600);
  addEventListener('scroll', update, { passive: true });
  update();
}
