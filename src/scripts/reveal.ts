// Плавное появление блоков (только V2). Без JS и при reduced motion всё видно сразу.
const targets = document.querySelectorAll('.section__head, .member, .services .service, .case, .step');

if (targets.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  targets.forEach((el) => {
    // То, что уже на экране или выше (переход по якорю), не прячем.
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('will-reveal');
    observer.observe(el);
  });
}
