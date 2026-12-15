import { createMediaFrame } from './renderers.js';

const CASE_FIELDS = [
  { key: 'overview', label: 'Context & Overview' },
  { key: 'problem', label: 'Problem Statement' },
  { key: 'targetUsers', label: 'Target Users' },
  { key: 'role', label: 'My Role' },
  { key: 'constraints', label: 'Constraints', isList: true },
  { key: 'keyDecisions', label: 'Key Decisions', isList: true },
  { key: 'tradeOffs', label: 'Trade-Offs', isList: true },
  { key: 'designApproach', label: 'Design Approach' },
  { key: 'technicalImplementation', label: 'Technical Implementation' },
  { key: 'challenges', label: 'Challenges' },
  { key: 'learnings', label: 'Learnings' },
  { key: 'outcome', label: 'Verified Outcomes' }
];

function getFocusableElements(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('hidden'));
}

export function initCaseStudyDialog() {
  const backdrop = document.querySelector('[data-case-dialog]');
  const panel = document.querySelector('[data-case-panel]');
  const titleEl = document.querySelector('[data-case-title]');
  const metaEl = document.querySelector('[data-case-meta]');
  const bodyEl = document.querySelector('[data-case-body]');
  const closeBtn = document.querySelector('[data-case-close]');

  let lastTrigger = null;

  function closeDialog() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function openDialog(project, triggerEl) {
    if (!backdrop || !panel || !bodyEl) return;
    lastTrigger = triggerEl || document.activeElement;

    if (titleEl) titleEl.textContent = project.title;
    if (metaEl) {
      const parts = [project.domain, project.status].filter(Boolean);
      metaEl.textContent = parts.join(' — ');
    }

    bodyEl.innerHTML = '';

    // Cover Plate
    if (project.cover) {
      bodyEl.appendChild(createMediaFrame(project.cover, { variant: 'wide', slug: project.slug }));
    }

    // Structured Narrative Fields (omit null/empty cleanly)
    const narrative = project.caseStudy || {};
    CASE_FIELDS.forEach(({ key, label, isList }) => {
      const value = narrative[key];
      if (!value || (Array.isArray(value) && value.length === 0)) return;

      const section = document.createElement('section');
      section.className = 'case-section';

      const heading = document.createElement('h3');
      heading.className = 'case-section__heading';
      heading.textContent = label;
      section.appendChild(heading);

      if (isList && Array.isArray(value)) {
        const ul = document.createElement('ul');
        ul.className = 'case-section__list';
        value.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        section.appendChild(ul);
      } else {
        const p = document.createElement('p');
        p.textContent = value;
        section.appendChild(p);
      }

      bodyEl.appendChild(section);
    });

    // Gallery Plates
    if (Array.isArray(project.gallery) && project.gallery.length) {
      const gallerySection = document.createElement('section');
      gallerySection.className = 'case-section';

      const heading = document.createElement('h3');
      heading.className = 'case-section__heading';
      heading.textContent = 'Visual Artifacts';
      gallerySection.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'case-gallery';
      project.gallery.forEach((plate) => {
        grid.appendChild(createMediaFrame(plate, { variant: 'gallery', slug: project.slug }));
      });
      gallerySection.appendChild(grid);
      bodyEl.appendChild(gallerySection);
    }

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    bodyEl.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDialog);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeDialog();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!backdrop || backdrop.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
      return;
    }

    if (event.key === 'Tab' && panel) {
      const focusable = getFocusableElements(panel);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  return { openDialog, closeDialog };
}
