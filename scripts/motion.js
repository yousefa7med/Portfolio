export function initMotion() {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || typeof window.gsap === 'undefined') {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero kinetic typography & portrait entrance
  const heroWords = document.querySelectorAll('.hero__title-word');
  const heroTargets = document.querySelectorAll(
    '.hero__role, .hero__description, .hero__actions, .hero__scroll'
  );
  const portraitStage = document.querySelector('.hero__portrait-stage');

  if (heroWords.length) {
    gsap.from(heroWords, {
      yPercent: 105,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }

  if (heroTargets.length) {
    gsap.from(heroTargets, {
      y: 18,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      delay: 0.15,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }

  if (portraitStage) {
    gsap.from(portraitStage, {
      y: 22,
      opacity: 0,
      duration: 0.85,
      delay: 0.2,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }

  if (!ScrollTrigger) return;

  // Bento cards staggered reveal
  const bentoCards = document.querySelectorAll('.bento-card');
  if (bentoCards.length) {
    gsap.from(bentoCards, {
      y: 24,
      opacity: 0,
      duration: 0.65,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#capabilities',
        start: 'top 80%',
        once: true
      }
    });
  }

  // Project stages reveal
  document.querySelectorAll('.project-stage').forEach((stage) => {
    gsap.from(stage, {
      y: 28,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: stage,
        start: 'top 84%',
        once: true
      }
    });
  });

  // Timeline items reveal
  const timelineItems = document.querySelectorAll('.timeline-item');
  if (timelineItems.length) {
    gsap.from(timelineItems, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 82%',
        once: true
      }
    });
  }
}
