export function initNavigation() {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  function closeDrawer() {
    if (!menuToggle || !drawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    drawer.hidden = true;
    document.body.style.overflow = '';
  }

  function openDrawer() {
    if (!menuToggle || !drawer) return;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    drawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        menuToggle.focus();
      }
    });
  }

  // Brand link: return to the top of the page.
  // The #top target is the sticky header, which is always visually in view,
  // so native fragment navigation is a no-op; scroll explicitly instead.
  // The #top URL is preserved and keyboard activation (Enter) fires click.
  const brandLink = document.querySelector('.brand-mark');
  if (brandLink) {
    brandLink.addEventListener('click', (event) => {
      event.preventDefault();
      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      try {
        history.pushState(null, '', '#top');
      } catch {
        // Ignore history restrictions
      }
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  // Active section tracking
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === activeId) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}
