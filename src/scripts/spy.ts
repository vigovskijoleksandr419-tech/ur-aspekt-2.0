// Подсветка пункта меню той секции, которая сейчас на экране (только на главной).
const links = [...document.querySelectorAll<HTMLAnchorElement>('.header__nav a[href^="#"]')];
const items = links.flatMap((link) => {
  const section = document.getElementById(link.hash.slice(1));
  return section ? [{ link, section }] : [];
});

if (items.length) {
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.35;
    const atBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = atBottom ? items.at(-1) : items.findLast(({ section }) => section.getBoundingClientRect().top <= line);
    // «Справи» и «Відгуки» — один блок: подсвечивается пункт открытого набора.
    const tab = document.querySelector<HTMLElement>('[data-stories]')?.dataset.tab;
    if (current && (current.section.id === 'cases' || current.section.id === 'reviews')) {
      current = items.find(({ section }) => section.id === tab) ?? current;
    }
    for (const item of items) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('storieschange', schedule);
  update();
}
