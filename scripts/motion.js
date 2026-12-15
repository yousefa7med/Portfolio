export function initMotion() {
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!revealNodes.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => {
      node.setAttribute('data-reveal', 'visible');
    });
    return;
  }

  document.documentElement.classList.add('js-motion-ready');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealNodes.forEach((node, index) => {
    node.style.setProperty('--stagger-index', String(index % 4));
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      node.setAttribute('data-reveal', 'visible');
    } else {
      node.setAttribute('data-reveal', 'pending');
      observer.observe(node);
    }
  });
}
