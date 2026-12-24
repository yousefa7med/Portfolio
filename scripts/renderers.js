function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createArrowIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}

export function renderNavigation(navigation, { prefixHref = '' } = {}) {
  const desktopList = document.querySelector('[data-nav-list]');
  const mobileList = document.querySelector('[data-mobile-nav-list]');
  const brandName = document.querySelector('[data-brand-name]');

  if (brandName && navigation?.brand?.name) {
    brandName.textContent = navigation.brand.name;
  }

  const items = navigation?.items || [];

  function populate(container, linkClass) {
    if (!container) return;
    container.innerHTML = '';
    items.forEach((item) => {
      const li = document.createElement('li');
      const a = el('a', linkClass, item.label);
      const href = item.href.startsWith('#') ? `${prefixHref}${item.href}` : item.href;
      a.href = href;
      li.appendChild(a);
      container.appendChild(li);
    });
  }

  populate(desktopList, 'site-nav__link');
  populate(mobileList, 'mobile-drawer__link');
}

export function renderHero(profile) {
  const mount = document.querySelector('[data-hero-mount]');
  if (!mount || !profile) return;
  mount.innerHTML = '';

  const grid = el('div', 'hero-grid');

  // Left Column: Editorial Headline + CTAs
  const content = el('div', 'hero__content');
  content.appendChild(el('p', 'hero__role', profile.role));

  const h1 = el('h1', 'hero__title');
  h1.id = 'hero-heading';
  const words = (profile.headline || 'From Problems to Digital Solutions.').split(' ');
  words.forEach((word, index) => {
    const line = el('span', 'hero__title-line');
    const span = el('span', 'hero__title-word', index < words.length - 1 ? `${word} ` : word);
    line.appendChild(span);
    h1.appendChild(line);
  });
  content.appendChild(h1);

  content.appendChild(el('p', 'hero__description', profile.supportingStatement));

  const actions = el('div', 'hero__actions');
  const exploreBtn = el('a', 'btn btn--primary', 'Explore Projects');
  exploreBtn.href = '#projects';
  exploreBtn.appendChild(createArrowIcon());
  actions.appendChild(exploreBtn);

  if (profile.resume?.status === 'ready' && profile.resume?.href) {
    const resumeBtn = el('a', 'btn btn--secondary', profile.resume.label || 'Download Resume');
    resumeBtn.href = profile.resume.href;
    resumeBtn.setAttribute('download', '');
    actions.appendChild(resumeBtn);
  }
  content.appendChild(actions);

  const scrollLink = el('a', 'hero__scroll');
  scrollLink.href = '#about';
  const scrollLine = el('span', 'hero__scroll-line');
  scrollLine.setAttribute('aria-hidden', 'true');
  scrollLine.appendChild(el('span', 'hero__scroll-dot'));
  scrollLink.appendChild(scrollLine);
  scrollLink.appendChild(el('span', '', 'Scroll to explore'));
  content.appendChild(scrollLink);

  // Right Column: Layered Portrait + Floating Chips
  const portraitStage = el('div', 'hero__portrait-stage');
  const spotlight = el('div', 'hero__spotlight');
  spotlight.setAttribute('aria-hidden', 'true');
  portraitStage.appendChild(spotlight);

  const frame = el('div', 'hero__portrait-frame');
  if (profile.portrait?.status === 'ready' && profile.portrait?.src) {
    const img = document.createElement('img');
    img.src = profile.portrait.src;
    img.alt = profile.portrait.alt || profile.name;
    img.width = profile.portrait.width || 1200;
    img.height = profile.portrait.height || 1600;
    img.decoding = 'async';
    img.fetchPriority = 'high';
    img.addEventListener('error', () => {
      frame.innerHTML = '';
      frame.appendChild(el('div', 'blueprint-fallback', 'Portrait asset unavailable'));
    });
    frame.appendChild(img);
  } else {
    frame.appendChild(el('div', 'blueprint-fallback', 'Portrait pending'));
  }
  portraitStage.appendChild(frame);

  if (Array.isArray(profile.floatingChips) && profile.floatingChips.length) {
    const ring = el('div', 'hero__chip-ring');
    profile.floatingChips.forEach((chipText, idx) => {
      const chipClass = idx === 1 ? 'chip chip--cyan hero__floating-chip' : 'chip hero__floating-chip';
      ring.appendChild(el('span', chipClass, chipText));
    });
    portraitStage.appendChild(ring);
  }

  grid.appendChild(content);
  grid.appendChild(portraitStage);
  mount.appendChild(grid);
}

export function renderAbout(profile) {
  const mount = document.querySelector('[data-about-mount]');
  const about = profile?.about;
  if (!mount || !about) return;
  mount.innerHTML = '';

  const grid = el('div', 'about-grid');

  const intro = el('div', 'about__intro');
  const heading = el('h2', 'about__title', about.title);
  heading.id = 'about-heading';
  intro.appendChild(heading);
  intro.appendChild(el('p', 'about__lead', about.lead));

  const pillars = el('div', 'about__pillars');
  (about.pillars || []).forEach((pillar) => {
    const row = el('article', 'about-pillar');
    row.appendChild(el('span', 'about-pillar__label', pillar.label));
    const body = el('div');
    body.appendChild(el('h3', 'about-pillar__title', pillar.title));
    body.appendChild(el('p', 'about-pillar__detail', pillar.detail));
    row.appendChild(body);
    pillars.appendChild(row);
  });

  grid.appendChild(intro);
  grid.appendChild(pillars);
  mount.appendChild(grid);
}

export function renderCapabilities(skills) {
  const mount = document.querySelector('[data-capabilities-mount]');
  if (!mount || !skills) return;
  mount.innerHTML = '';

  const header = el('div', 'section-header');
  const title = el('h2', 'section-header__title', skills.title || 'Capabilities');
  title.id = 'capabilities-heading';
  header.appendChild(title);
  header.appendChild(el('p', 'section-header__lead', skills.lead));
  mount.appendChild(header);

  const grid = el('div', 'bento-grid');
  (skills.bento || []).forEach((item, index) => {
    const spanClass = item.span === 'wide'
      ? 'bento-card--wide'
      : item.span === 'tall'
        ? 'bento-card--tall'
        : 'bento-card--standard';

    const card = el('article', `bento-card ${spanClass}`);

    const top = el('div', 'bento-card__top');
    top.appendChild(el('span', 'bento-card__tag', item.tag));
    top.appendChild(el('span', 'bento-card__index', String(index + 1).padStart(2, '0')));
    card.appendChild(top);

    const body = el('div');
    body.appendChild(el('h3', 'bento-card__title', item.title));
    body.appendChild(el('p', 'bento-card__desc', item.description));
    card.appendChild(body);

    if (Array.isArray(item.details) && item.details.length) {
      const tags = el('ul', 'tag-list');
      item.details.forEach((detail) => {
        const li = document.createElement('li');
        li.appendChild(el('span', 'chip', detail));
        tags.appendChild(li);
      });
      card.appendChild(tags);
    }

    grid.appendChild(card);
  });

  mount.appendChild(grid);
}

function attachPhoneTilt(rig, phone) {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !rig || !phone) return;

  rig.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = rig.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * 14).toFixed(2);
    const rotateX = (-y * 12).toFixed(2);
    phone.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  rig.addEventListener('pointerleave', () => {
    phone.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

export function renderProjects(projectsData) {
  const mount = document.querySelector('[data-projects-mount]');
  if (!mount || !projectsData) return;
  mount.innerHTML = '';

  const header = el('div', 'section-header');
  const title = el('h2', 'section-header__title', projectsData.title || 'Selected Projects');
  title.id = 'projects-heading';
  header.appendChild(title);
  header.appendChild(el('p', 'section-header__lead', projectsData.lead));
  mount.appendChild(header);

  const list = el('div', 'projects-list');

  (projectsData.projects || []).forEach((project) => {
    const stage = el('article', 'project-stage');
    if (project.ambientColor) {
      stage.style.setProperty('--project-ambient', project.ambientColor);
    }

    // Left Column: Narrative + Problem -> Decision -> Craft
    const info = el('div', 'project-stage__info');

    const meta = el('div', 'project-stage__meta');
    meta.appendChild(el('span', 'chip chip--lime', project.status));
    meta.appendChild(el('span', 'project-stage__domain', project.domain));
    info.appendChild(meta);

    info.appendChild(el('h3', 'project-stage__title', project.title));
    info.appendChild(el('p', 'project-stage__tagline', project.tagline));

    // Interactive Problem -> Decision -> Craft Tabs
    if (project.story) {
      const tabsWrap = el('div', 'story-tabs');
      const tabList = el('div', 'story-tabs__list');
      tabList.setAttribute('role', 'tablist');
      tabList.setAttribute('aria-label', `${project.title} narrative`);

      const panel = el('p', 'story-tab__panel', project.story.problem);
      panel.setAttribute('role', 'tabpanel');

      const keys = [
        { key: 'problem', label: 'Problem' },
        { key: 'decision', label: 'Decision' },
        { key: 'craft', label: 'Craft' }
      ];

      keys.forEach(({ key, label }, idx) => {
        const btn = el('button', 'story-tab', label);
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.addEventListener('click', () => {
          tabList.querySelectorAll('.story-tab').forEach((t) => t.setAttribute('aria-selected', 'false'));
          btn.setAttribute('aria-selected', 'true');
          panel.textContent = project.story[key] || '';
        });
        tabList.appendChild(btn);
      });

      tabsWrap.appendChild(tabList);
      tabsWrap.appendChild(panel);
      info.appendChild(tabsWrap);
    }

    if (Array.isArray(project.stack) && project.stack.length) {
      const stackList = el('ul', 'tag-list');
      project.stack.forEach((tech) => {
        const li = document.createElement('li');
        li.appendChild(el('span', 'chip', tech));
        stackList.appendChild(li);
      });
      info.appendChild(stackList);
    }

    const footer = el('div', 'project-stage__footer');
    const caseLink = el('a', 'btn btn--primary', 'Read Case Study');
    caseLink.href = `project.html?slug=${encodeURIComponent(project.slug)}`;
    caseLink.appendChild(createArrowIcon());
    footer.appendChild(caseLink);

    (project.links || []).forEach((link) => {
      if (link.url && link.status === 'ready') {
        const ext = el('a', 'btn btn--ghost', link.label);
        ext.href = link.url;
        ext.target = '_blank';
        ext.rel = 'noopener noreferrer';
        footer.appendChild(ext);
      } else {
        footer.appendChild(el('span', 'pending-note', `${link.label}: Pending URL`));
      }
    });

    info.appendChild(footer);

    // Right Column: 3D Smartphone Mockup + Carousel OR Cover Stage
    const visual = el('div', 'project-stage__visual');
    const shots = Array.isArray(project.screenshots) ? project.screenshots : [];

    if (shots.length > 0) {
      let activeIndex = 0;
      let isTransitioning = false;
      const rig = el('div', 'phone-rig');

      const img = document.createElement('img');
      img.src = shots[0].src;
      img.alt = shots[0].alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      rig.appendChild(img);
      attachPhoneTilt(rig, img);
      visual.appendChild(rig);

      const controls = el('div', 'carousel-controls');
      const prevBtn = el('button', 'btn--icon', '←');
      prevBtn.type = 'button';
      prevBtn.setAttribute('aria-label', `Previous ${project.title} screenshot`);

      const nextBtn = el('button', 'btn--icon', '→');
      nextBtn.type = 'button';
      nextBtn.setAttribute('aria-label', `Next ${project.title} screenshot`);

      const pills = el('div', 'carousel-pills');

      function updateShot(newIndex) {
        const wrapped = (newIndex + shots.length) % shots.length;
        if (isTransitioning || wrapped === activeIndex) return;
        activeIndex = wrapped;

        pills.querySelectorAll('.carousel-pill').forEach((p, idx) => {
          p.setAttribute('aria-current', idx === activeIndex ? 'true' : 'false');
        });

        const next = shots[activeIndex];
        const prefersReduced =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const finish = () => {
          isTransitioning = false;
          img.style.opacity = '';
          img.style.transition = '';
        };

        const fadeIn = () => {
          img.style.opacity = '1';
          img.addEventListener(
            'transitionend',
            () => {
              finish();
            },
            { once: true }
          );
        };

        const swap = () => {
          img.src = next.src;
          img.alt = next.alt;
          if (img.complete && img.naturalWidth) {
            fadeIn();
          } else {
            const onReady = () => {
              img.removeEventListener('load', onReady);
              img.removeEventListener('error', onReady);
              fadeIn();
            };
            img.addEventListener('load', onReady, { once: true });
            img.addEventListener('error', onReady, { once: true });
          }
        };

        if (prefersReduced) {
          swap();
          return;
        }

        isTransitioning = true;
        img.style.transition = 'opacity 240ms cubic-bezier(0.16, 1, 0.3, 1)';
        img.style.opacity = '0';
        img.addEventListener('transitionend', swap, { once: true });
      }

      shots.forEach((shot, idx) => {
        const pill = el('button', 'carousel-pill', shot.label);
        pill.type = 'button';
        pill.setAttribute('aria-current', idx === 0 ? 'true' : 'false');
        pill.addEventListener('click', () => updateShot(idx));
        pills.appendChild(pill);
      });

      prevBtn.addEventListener('click', () => updateShot(activeIndex - 1));
      nextBtn.addEventListener('click', () => updateShot(activeIndex + 1));

      controls.appendChild(prevBtn);
      controls.appendChild(pills);
      controls.appendChild(nextBtn);
      visual.appendChild(controls);
    } else {
      const coverStage = el('div', 'cover-stage');
      const frame = el('div', 'cover-stage__frame');
      if (project.cover?.status === 'ready' && project.cover?.src) {
        const img = document.createElement('img');
        img.src = project.cover.src;
        img.alt = project.cover.alt || project.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        frame.appendChild(img);
      } else {
        frame.appendChild(el('div', 'blueprint-fallback', `${project.title} visual pending`));
      }
      coverStage.appendChild(frame);

      if (project.missingScreenshotsNote) {
        coverStage.appendChild(el('p', 'pending-note', project.missingScreenshotsNote));
      }
      visual.appendChild(coverStage);
    }

    stage.appendChild(info);
    stage.appendChild(visual);
    list.appendChild(stage);
  });

  mount.appendChild(list);
}

export function renderEngineering(skills) {
  const mount = document.querySelector('[data-engineering-mount]');
  const nodes = skills?.engineeringNodes;
  if (!mount || !Array.isArray(nodes) || !nodes.length) return;
  mount.innerHTML = '';

  const header = el('div', 'section-header');
  const title = el('h2', 'section-header__title', 'Engineering Approach');
  title.id = 'engineering-heading';
  header.appendChild(title);
  header.appendChild(
    el(
      'p',
      'section-header__lead',
      'Inspect how I structure Flutter codebases—from presentation state to repository contracts and offline-first local persistence.'
    )
  );
  mount.appendChild(header);

  const lab = el('div', 'architecture-lab');
  const diagram = el('div', 'architecture-diagram');
  const nodesGrid = el('div', 'architecture-nodes');

  const inspector = el('aside', 'architecture-inspector');
  inspector.setAttribute('aria-live', 'polite');

  const inspLabel = el('span', 'architecture-inspector__label');
  const inspTitle = el('h3', 'architecture-inspector__title');
  const inspSummary = el('p', 'architecture-inspector__summary');
  const inspTags = el('ul', 'tag-list');

  const inspTop = el('div');
  inspTop.appendChild(inspLabel);
  inspTop.appendChild(inspTitle);
  inspTop.appendChild(inspSummary);
  inspector.appendChild(inspTop);
  inspector.appendChild(inspTags);

  function selectNode(node, activeBtn) {
    nodesGrid.querySelectorAll('.arch-node').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    activeBtn.setAttribute('aria-pressed', 'true');
    inspLabel.textContent = node.subtitle;
    inspTitle.textContent = node.label;
    inspSummary.textContent = node.summary;
    inspTags.innerHTML = '';
    (node.concepts || []).forEach((concept) => {
      const li = document.createElement('li');
      li.appendChild(el('span', 'chip chip--cyan', concept));
      inspTags.appendChild(li);
    });
  }

  nodes.forEach((node, index) => {
    const btn = el('button', 'arch-node');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
    btn.appendChild(el('span', 'arch-node__subtitle', node.subtitle));
    btn.appendChild(el('span', 'arch-node__title', node.label));
    btn.addEventListener('click', () => selectNode(node, btn));
    nodesGrid.appendChild(btn);
    if (index === 0) selectNode(node, btn);
  });

  diagram.appendChild(nodesGrid);
  lab.appendChild(diagram);
  lab.appendChild(inspector);
  mount.appendChild(lab);
}

export function renderExperience(experience, education, certifications) {
  const mount = document.querySelector('[data-experience-mount]');
  if (!mount || !experience) return;
  mount.innerHTML = '';

  const header = el('div', 'section-header');
  const title = el('h2', 'section-header__title', experience.title || 'Experience & Education');
  title.id = 'experience-heading';
  header.appendChild(title);
  header.appendChild(el('p', 'section-header__lead', experience.lead));
  mount.appendChild(header);

  const timeline = el('div', 'timeline');
  (experience.entries || []).forEach((entry) => {
    const item = el('article', 'timeline-item');
    const rowHeader = el('div', 'timeline-item__header');
    rowHeader.appendChild(el('h3', 'timeline-item__org', entry.organization));
    rowHeader.appendChild(el('span', 'timeline-item__period', entry.period));
    item.appendChild(rowHeader);

    item.appendChild(el('p', 'timeline-item__role', `${entry.role} · ${entry.category}`));
    item.appendChild(el('p', 'timeline-item__summary', entry.summary));

    if (Array.isArray(entry.highlights) && entry.highlights.length) {
      const ul = el('ul', 'timeline-item__highlights');
      entry.highlights.forEach((h) => ul.appendChild(el('li', '', h)));
      item.appendChild(ul);
    }

    timeline.appendChild(item);
  });
  mount.appendChild(timeline);

  // Education & Certifications cards
  const credGrid = el('div', 'credentials-grid');
  if (education?.entries?.length) {
    education.entries.forEach((edu) => {
      const card = el('article', 'credential-card');
      card.appendChild(el('span', 'bento-card__tag', 'Education'));
      card.appendChild(el('h3', 'bento-card__title', edu.institution));
      card.appendChild(el('p', 'bento-card__desc', `${edu.field} — ${edu.faculty} (${edu.location})`));
      credGrid.appendChild(card);
    });
  }

  if (certifications?.entries?.length) {
    const card = el('article', 'credential-card');
    card.appendChild(el('span', 'bento-card__tag', 'Certifications & Training'));
    card.appendChild(el('h3', 'bento-card__title', certifications.title || 'Programs'));

    const list = el('ul', 'certification-list');
    certifications.entries.forEach((cert) => {
      const item = el('article', 'certification-item');

      const header = el('div', 'certification-item__header');
      header.appendChild(el('h4', 'certification-item__title', cert.program));
      header.appendChild(el('p', 'certification-item__issuer', cert.issuer));
      item.appendChild(header);

      if (cert.credentialName?.label) {
        const nameRow = el('div', 'certification-item__row');
        nameRow.appendChild(el('span', 'certification-item__label', 'Certificate'));
        nameRow.appendChild(el('span', 'certification-item__value', cert.credentialName.label));
        item.appendChild(nameRow);
      }

      if (cert.date?.label) {
        const dateRow = el('div', 'certification-item__row');
        dateRow.appendChild(el('span', 'certification-item__label', 'Date'));
        dateRow.appendChild(el('span', 'certification-item__value', cert.date.label));
        item.appendChild(dateRow);
      }

      if (cert.verificationUrl?.url && cert.verificationUrl.status === 'ready') {
        const link = el('a', 'certification-item__link', 'View credential');
        link.href = cert.verificationUrl.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        item.appendChild(link);
      } else if (cert.verificationUrl?.url === null || cert.verificationUrl?.status === 'pending') {
        const noteRow = el('div', 'certification-item__row');
        noteRow.appendChild(el('span', 'certification-item__label', 'Verify'));
        noteRow.appendChild(el('span', 'pending-note', 'Verification URL pending'));
        item.appendChild(noteRow);
      }

      list.appendChild(item);
    });
    card.appendChild(list);
    credGrid.appendChild(card);
  }

  if (credGrid.children.length) {
    mount.appendChild(credGrid);
  }
}

export function renderContact(contact, social, navigation) {
  const mount = document.querySelector('[data-contact-mount]');
  const footerMount = document.querySelector('[data-footer-mount]');
  if (!mount || !contact) return;
  mount.innerHTML = '';

  const grid = el('div', 'contact-grid');

  const left = el('div');
  const title = el('h2', 'contact__title', contact.title || "Let's Build Something Useful.");
  title.id = 'contact-heading';
  left.appendChild(title);
  left.appendChild(el('p', 'contact__lead', contact.lead));

  const channels = el('div', 'contact-channels');

  // Email
  const emailRow = el('div', 'contact-channel');
  emailRow.appendChild(el('span', 'contact-channel__label', 'Email'));
  if (contact.email?.status === 'ready' && contact.email?.address) {
    const a = el('a', 'btn btn--ghost', contact.email.address);
    a.href = `mailto:${contact.email.address}`;
    emailRow.appendChild(a);
  } else {
    emailRow.appendChild(el('span', 'pending-note', contact.email?.display || 'Email pending'));
  }
  channels.appendChild(emailRow);

  // Social links (GitHub, LinkedIn, etc.)
  (social?.links || []).forEach((link) => {
    const row = el('div', 'contact-channel');
    row.appendChild(el('span', 'contact-channel__label', link.platform));
    if (link.status === 'ready' && link.url) {
      const a = el('a', 'btn btn--ghost', link.handle || 'Open Profile');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      row.appendChild(a);
    } else {
      row.appendChild(el('span', 'pending-note', link.handle || 'Pending URL'));
    }
    channels.appendChild(row);
  });

  left.appendChild(channels);

  if (contact.cv?.status === 'ready' && contact.cv?.href) {
    const cvBtn = el('a', 'btn btn--secondary', contact.cv.label || 'Download Resume');
    cvBtn.href = contact.cv.href;
    cvBtn.setAttribute('download', '');
    left.appendChild(cvBtn);
  }

  // Right: Validated Contact Form (No fake submission)
  const form = el('form', 'contact-form');
  form.noValidate = true;

  const nameField = el('div', 'form-field');
  const nameLabel = el('label', 'form-field__label', 'Name');
  nameLabel.htmlFor = 'contact-name';
  const nameInput = el('input', 'form-field__input');
  nameInput.id = 'contact-name';
  nameInput.name = 'name';
  nameInput.type = 'text';
  nameInput.required = true;
  nameInput.placeholder = 'Your name';
  nameField.appendChild(nameLabel);
  nameField.appendChild(nameInput);

  const emailField = el('div', 'form-field');
  const emailLabel = el('label', 'form-field__label', 'Email');
  emailLabel.htmlFor = 'contact-email';
  const emailInput = el('input', 'form-field__input');
  emailInput.id = 'contact-email';
  emailInput.name = 'email';
  emailInput.type = 'email';
  emailInput.required = true;
  emailInput.placeholder = 'you@example.com';
  emailField.appendChild(emailLabel);
  emailField.appendChild(emailInput);

  const msgField = el('div', 'form-field');
  const msgLabel = el('label', 'form-field__label', 'Message');
  msgLabel.htmlFor = 'contact-message';
  const msgInput = el('textarea', 'form-field__textarea');
  msgInput.id = 'contact-message';
  msgInput.name = 'message';
  msgInput.required = true;
  msgInput.placeholder = 'Tell me about the problem or product you are working on...';
  msgField.appendChild(msgLabel);
  msgField.appendChild(msgInput);

  const submitBtn = el('button', 'btn btn--primary', 'Send Message');
  submitBtn.type = 'submit';

  const feedback = el('p', 'form-feedback');
  feedback.setAttribute('role', 'status');
  feedback.hidden = true;

  form.appendChild(nameField);
  form.appendChild(emailField);
  form.appendChild(msgField);
  form.appendChild(submitBtn);
  form.appendChild(feedback);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const msgVal = msgInput.value.trim();

    if (!nameVal || !emailVal || !msgVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      feedback.textContent = 'Please enter your name, a valid email address, and a message.';
      feedback.hidden = false;
      return;
    }

    if (contact.form?.endpoint && contact.form.access_key) {
      try {
        const body = { name: nameVal, email: emailVal, message: msgVal };
        if (contact.form.access_key) body.access_key = contact.form.access_key;
        const res = await fetch(contact.form.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        if (!res.ok) throw new Error('Submission failed');
        feedback.textContent = 'Message sent successfully.';
        form.reset();
      } catch {
        feedback.textContent = 'Unable to reach the configured form endpoint. Please try again later.';
      }
      feedback.hidden = false;
      return;
    }

    if (contact.email?.status === 'ready' && contact.email?.address) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
      const body = encodeURIComponent(`${msgVal}\n\nFrom: ${nameVal} (${emailVal})`);
      window.location.href = `mailto:${contact.email.address}?subject=${subject}&body=${body}`;
      feedback.textContent = `Opening your email client to send to ${contact.email.address}.`;
      feedback.hidden = false;
      return;
    }

    feedback.textContent =
      contact.form?.note ||
      'Validation passed, but no backend form endpoint or email address is configured in data/contact.json yet.';
    feedback.hidden = false;
  });

  grid.appendChild(left);
  grid.appendChild(form);
  mount.appendChild(grid);

  // Footer navigation
  if (footerMount && navigation?.items?.length) {
    const existingNav = footerMount.querySelector('.site-footer__nav');
    if (existingNav) existingNav.remove();
    const nav = el('nav', 'site-footer__nav');
    nav.setAttribute('aria-label', 'Footer navigation');
    navigation.items.forEach((item) => {
      const a = el('a', 'site-footer__link', item.label);
      a.href = item.href;
      nav.appendChild(a);
    });
    footerMount.appendChild(nav);
  }
}
