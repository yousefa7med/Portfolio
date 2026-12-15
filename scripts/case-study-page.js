
import { loadPortfolioData } from './data-loader.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { renderNavigation } from './renderers.js';

const CASE_FIELDS = [
  { key: 'overview', label: 'Context & Overview', full: true },
  { key: 'problem', label: 'Problem Statement' },
  { key: 'targetUsers', label: 'Target Users' },
  { key: 'role', label: 'My Role' },
  { key: 'designApproach', label: 'Design Approach' },
  { key: 'constraints', label: 'Constraints', isList: true },
  { key: 'keyDecisions', label: 'Key Decisions', isList: true },
  { key: 'tradeOffs', label: 'Trade-Offs', isList: true },
  { key: 'technicalImplementation', label: 'Technical Implementation', full: true },
  { key: 'challenges', label: 'Challenges' },
  { key: 'learnings', label: 'Learnings' },
  { key: 'outcome', label: 'Verified Outcomes', full: true }
];

function el(tag, className, text) {
  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== undefined && text !== null) {
    node.textContent = text;
  }

  return node;
}

// Render individual content blocks
function renderContentBlock(block) {
  if (!block || typeof block !== 'object') return null;

  switch (block.type) {
    case 'paragraph':
      return el('p', '', block.content);

    case 'heading':
      return el('h3', 'case-block__subheading', block.content);

    case 'highlight':
      return el('blockquote', 'case-block__highlight', block.content);

    case 'list': {
      const list = el(
        block.ordered ? 'ol' : 'ul',
        'case-block__list'
      );

      if (Array.isArray(block.items)) {
        block.items.forEach((item) => {
          if (typeof item === 'string') {
            list.appendChild(el('li', '', item));
          }
        });
      }

      return list;
    }

    default:
      return null;
  }
}

// Render case study content (new and legacy formats)
function renderCaseContent(value, isList = false) {
  // New format: Content Blocks
  if (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        !Array.isArray(item)
    )
  ) {
    const content = el('div', 'case-block__content');

    value.forEach((block) => {
      const node = renderContentBlock(block);

      if (node) content.appendChild(node);
    });

    return content;
  }

  // Legacy format: Array of strings
  if (Array.isArray(value) && isList) {
    const ul = el('ul', 'case-block__list');

    value.forEach((item) => {
      if (typeof item === 'string') {
        ul.appendChild(el('li', '', item));
      }
    });

    return ul;
  }

  // Legacy format: String
  if (typeof value === 'string') {
    return el('p', '', value);
  }

  return null;
}

async function initCaseStudyPage() {
  const { data } = await loadPortfolioData();

  initTheme(data.navigation?.themeToggle);

  renderNavigation(data.navigation, {
    prefixHref: 'index.html'
  });

  initNavigation();

  const mount = document.querySelector('[data-case-page-mount]');
  const footerMount = document.querySelector('[data-footer-mount]');

  if (!mount) return;

  const projects = data.projects?.projects || [];

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || projects[0]?.slug;

  const currentIndex = projects.findIndex(
    (project) => project.slug === slug
  );

  const project = currentIndex >= 0
    ? projects[currentIndex]
    : null;

  mount.innerHTML = '';

  // Project Not Found
  if (!project) {
    const empty = el('section', 'case-hero');

    const back = el(
      'a',
      'case-back',
      '← Back to Projects'
    );

    back.href = 'index.html#projects';

    empty.appendChild(back);

    empty.appendChild(
      el('h1', 'case-hero__title', 'Project Not Found')
    );

    empty.appendChild(
      el(
        'p',
        'case-hero__tagline',
        'The requested case study could not be found.'
      )
    );

    mount.appendChild(empty);

    return;
  }

  document.title = `${project.title} — Case Study | Youssef Ahmed`;

  // Hero Section
  const hero = el('section', 'case-hero');

  const back = el(
    'a',
    'case-back',
    '← Back to Selected Projects'
  );

  back.href = 'index.html#projects';

  hero.appendChild(back);

  const meta = el('div', 'project-stage__meta');

  if (project.status) {
    meta.appendChild(
      el('span', 'chip chip--lime', project.status)
    );
  }

  if (project.domain) {
    meta.appendChild(
      el('span', 'project-stage__domain', project.domain)
    );
  }

  hero.appendChild(meta);

  hero.appendChild(
    el('h1', 'case-hero__title', project.title)
  );

  hero.appendChild(
    el('p', 'case-hero__tagline', project.tagline)
  );

  // Tech Stack
  if (Array.isArray(project.stack) && project.stack.length) {
    const stack = el('ul', 'tag-list');

    project.stack.forEach((tech) => {
      const li = document.createElement('li');

      li.appendChild(el('span', 'chip', tech));

      stack.appendChild(li);
    });

    hero.appendChild(stack);
  }

  mount.appendChild(hero);

  // Cover Image
  if (project.cover?.status === 'ready' && project.cover?.src) {
    const coverPlate = el('div', 'media-plate');

    coverPlate.style.aspectRatio = '16 / 9';

    const img = document.createElement('img');

    img.src = project.cover.src;
    img.alt = project.cover.alt || project.title;

    coverPlate.appendChild(img);

    mount.appendChild(coverPlate);
  }

  // Case Study Narrative
  const narrative = project.caseStudy || {};

  const grid = el('div', 'case-narrative-grid');

  CASE_FIELDS.forEach(({ key, label, isList, full }) => {
    const value = narrative[key];

    if (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return;
    }

    const block = el(
      'article',
      full
        ? 'case-block case-block--full'
        : 'case-block'
    );

    block.appendChild(
      el('h2', 'case-block__heading', label)
    );

    const content = renderCaseContent(value, isList);

    if (!content) return;

    block.appendChild(content);

    grid.appendChild(block);
  });

  mount.appendChild(grid);

  // Screenshots Gallery
  const shots = Array.isArray(project.screenshots)
    ? project.screenshots
    : [];

  if (shots.length > 0) {
    const gallerySection = el('section', 'section');

    gallerySection.appendChild(
      el('h2', 'section-header__title', 'Application Screens')
    );

    const shotsGrid = el('div', 'case-screenshots-grid');

    shots.forEach((shot) => {
      const card = el('figure', 'case-screenshot-card');

      const img = document.createElement('img');

      img.src = shot.src;
      img.alt = shot.alt || shot.label || project.title;
      img.loading = 'lazy';
      img.decoding = 'async';

      card.appendChild(img);

      card.appendChild(
        el(
          'figcaption',
          'case-screenshot-card__label',
          shot.label
        )
      );

      shotsGrid.appendChild(card);
    });

    gallerySection.appendChild(shotsGrid);

    mount.appendChild(gallerySection);
  } else if (project.missingScreenshotsNote) {
    const noteSection = el('section', 'section');

    noteSection.appendChild(
      el('p', 'pending-note', project.missingScreenshotsNote)
    );

    mount.appendChild(noteSection);
  }

  // Previous / Next Project Navigation
  const pager = el('nav', 'case-pager');

  pager.setAttribute('aria-label', 'Project navigation');

  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];

  const nextProject =
    projects[(currentIndex + 1) % projects.length];

  if (prevProject && projects.length > 1) {
    const prevLink = el(
      'a',
      'btn btn--secondary',
      `← ${prevProject.title}`
    );

    prevLink.href =
      `project.html?slug=${encodeURIComponent(prevProject.slug)}`;

    pager.appendChild(prevLink);
  }

  if (nextProject && projects.length > 1) {
    const nextLink = el(
      'a',
      'btn btn--primary',
      `${nextProject.title} →`
    );

    nextLink.href =
      `project.html?slug=${encodeURIComponent(nextProject.slug)}`;

    pager.appendChild(nextLink);
  }

  if (projects.length > 1) {
    mount.appendChild(pager);
  }

  // Footer Navigation
  if (footerMount && data.navigation?.items?.length) {
    const nav = el('nav', 'site-footer__nav');

    nav.setAttribute('aria-label', 'Footer navigation');

    data.navigation.items.forEach((item) => {
      const a = el(
        'a',
        'site-footer__link',
        item.label
      );

      a.href = item.href.startsWith('#')
        ? `index.html${item.href}`
        : item.href;

      nav.appendChild(a);
    });

    footerMount.appendChild(nav);
  }
}

initCaseStudyPage().catch((err) => {
  console.error('Case study page failed to initialize:', err);
});
