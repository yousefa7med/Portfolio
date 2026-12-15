function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createSectionHeader(title, lead, headingId) {
  const header = el('header', 'section-header');
  header.setAttribute('data-reveal', '');
  const h2 = el('h2', 'section-header__title', title);
  if (headingId) h2.id = headingId;
  header.appendChild(h2);

  if (lead) {
    header.appendChild(el('p', 'section-header__lead', lead));
  }
  return header;
}

function createProjectSchematic(slug) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 240 140');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  if (slug === 'inventra') {
    svg.innerHTML = `
      <rect x="20" y="20" width="76" height="100" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <line x1="34" y1="42" x2="82" y2="42" stroke="currentColor" stroke-width="1.5"/>
      <line x1="34" y1="60" x2="74" y2="60" stroke="currentColor" stroke-width="1.5"/>
      <line x1="34" y1="78" x2="66" y2="78" stroke="#E85D3F" stroke-width="2"/>
      <rect x="128" y="34" width="92" height="72" rx="4" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="174" cy="70" r="18" stroke="#E85D3F" stroke-width="2"/>
      <path d="M96 70H128" stroke="currentColor" stroke-width="1.5"/>
    `;
  } else if (slug === 'kira') {
    svg.innerHTML = `
      <rect x="24" y="24" width="192" height="92" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <path d="M44 92L78 62L114 76L154 42L196 54" stroke="#E85D3F" stroke-width="2.2"/>
      <circle cx="78" cy="62" r="4" fill="currentColor"/>
      <circle cx="154" cy="42" r="4" fill="#E85D3F"/>
      <line x1="44" y1="100" x2="196" y2="100" stroke="currentColor" stroke-width="1" stroke-opacity="0.4"/>
    `;
  } else if (slug === 'go-metro') {
    svg.innerHTML = `
      <line x1="28" y1="44" x2="212" y2="44" stroke="currentColor" stroke-width="2"/>
      <line x1="28" y1="96" x2="212" y2="96" stroke="currentColor" stroke-width="2"/>
      <line x1="88" y1="22" x2="152" y2="118" stroke="#E85D3F" stroke-width="2.2"/>
      <circle cx="64" cy="44" r="6" fill="currentColor"/>
      <circle cx="102" cy="44" r="7" fill="#E85D3F"/>
      <circle cx="138" cy="96" r="7" fill="#E85D3F"/>
      <circle cx="182" cy="96" r="6" fill="currentColor"/>
    `;
  } else if (slug === 'boslah') {
    svg.innerHTML = `
      <circle cx="120" cy="70" r="46" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="120" cy="70" r="24" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
      <polygon points="120,34 132,70 120,106 108,70" stroke="#E85D3F" stroke-width="1.8" fill="none"/>
      <circle cx="120" cy="70" r="4" fill="#E85D3F"/>
    `;
  } else {
    svg.innerHTML = `
      <rect x="48" y="18" width="144" height="104" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="120" cy="58" r="22" stroke="#E85D3F" stroke-width="1.8"/>
      <path d="M84 108C84 88 156 88 156 108" stroke="currentColor" stroke-width="1.5"/>
    `;
  }

  return svg;
}

export function createMediaFrame(media, { variant = 'wide', slug = 'portrait', eager = false } = {}) {
  const frame = el('figure', `media-frame media-frame--${variant}`);

  function renderPlaceholder() {
    frame.innerHTML = '';
    const placeholder = el('div', 'media-placeholder');
    const meta = el('div', 'media-placeholder__meta');
    meta.appendChild(el('span', '', media?.width && media?.height ? `${media.width} × ${media.height}` : 'Asset Slot'));
    meta.appendChild(el('span', 'status-badge status-badge--pending', 'Asset Pending'));

    const graphic = el('div', 'media-placeholder__graphic');
    graphic.appendChild(createProjectSchematic(slug));

    const caption = el(
      'figcaption',
      'media-placeholder__caption',
      media?.caption || media?.placeholderNote || media?.alt || 'Visual asset pending upload'
    );

    placeholder.append(meta, graphic, caption);
    frame.appendChild(placeholder);
  }

  if (media?.status === 'ready' && media?.src) {
    const img = el('img', 'media-frame__img');
    img.src = media.src;
    img.alt = media.alt || '';
    if (media.width) img.width = media.width;
    if (media.height) img.height = media.height;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', renderPlaceholder, { once: true });
    frame.appendChild(img);
  } else {
    renderPlaceholder();
  }

  return frame;
}

export function renderNavigation(navData) {
  if (!navData) return;
  const brandName = document.querySelector('[data-brand-name]');
  if (brandName && navData.brand?.name) {
    brandName.textContent = navData.brand.name;
  }

  const desktopList = document.querySelector('[data-nav-list]');
  const mobileList = document.querySelector('[data-mobile-nav-list]');
  const items = Array.isArray(navData.items) ? navData.items : [];

  if (desktopList) {
    desktopList.innerHTML = '';
    items.forEach((item) => {
      const li = el('li');
      const a = el('a', 'site-nav__link', item.label);
      a.href = item.href;
      li.appendChild(a);
      desktopList.appendChild(li);
    });
  }

  if (mobileList) {
    mobileList.innerHTML = '';
    items.forEach((item) => {
      const li = el('li');
      const a = el('a', 'mobile-drawer__link', item.label);
      a.href = item.href;
      li.appendChild(a);
      mobileList.appendChild(li);
    });
  }
}

export function renderHero(profile) {
  const mount = document.querySelector('[data-hero-mount]');
  if (!mount) return;
  mount.innerHTML = '';

  if (!profile) {
    mount.appendChild(el('p', 'error-state', 'Profile data could not be loaded.'));
    return;
  }

  const grid = el('div', 'hero-grid');
  const copyCol = el('div', 'hero__copy');
  copyCol.setAttribute('data-reveal', '');

  const h1 = el('h1', 'hero__headline', profile.headline);
  h1.id = 'hero-heading';
  copyCol.appendChild(h1);

  if (profile.supportingStatement) {
    copyCol.appendChild(el('p', 'hero__statement', profile.supportingStatement));
  }

  const actions = el('div', 'hero__actions');
  const workBtn = el('a', 'btn btn--primary', 'Explore Selected Work');
  workBtn.href = '#projects';
  const contactBtn = el('a', 'btn btn--secondary', 'Get in Touch');
  contactBtn.href = '#contact';
  actions.append(workBtn, contactBtn);
  copyCol.appendChild(actions);

  const metaBar = el('dl', 'hero__meta-bar');
  const roleItem = el('div', 'hero__meta-item');
  roleItem.append(el('dt', 'hero__meta-label', 'Positioning'), el('dd', 'hero__meta-value', profile.role));
  metaBar.appendChild(roleItem);

  if (Array.isArray(profile.editorialNotes)) {
    profile.editorialNotes.forEach((note) => {
      const item = el('div', 'hero__meta-item');
      item.append(el('dt', 'hero__meta-label', note.label), el('dd', 'hero__meta-value', note.value));
      metaBar.appendChild(item);
    });
  }
  copyCol.appendChild(metaBar);

  const visualCol = el('div', 'hero__visual');
  visualCol.setAttribute('data-reveal', '');
  visualCol.appendChild(createMediaFrame(profile.portrait, { variant: 'portrait', slug: 'portrait', eager: true }));

  if (profile.availability?.label) {
    const avail = el('p', 'mono', profile.availability.label);
    avail.style.fontSize = 'var(--text-xs)';
    avail.style.color = 'var(--text-secondary)';
    visualCol.appendChild(avail);
  }

  grid.append(copyCol, visualCol);
  mount.appendChild(grid);
}

export function renderPhilosophy(philosophy) {
  const mount = document.querySelector('[data-philosophy-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!philosophy) return;

  const layout = el('div', 'philosophy-layout');
  const intro = el('div');
  intro.setAttribute('data-reveal', '');
  const h2 = el('h2', 'section-header__title', philosophy.title);
  h2.id = 'philosophy-heading';
  intro.appendChild(h2);
  if (philosophy.lead) {
    const lead = el('p', 'section-header__lead', philosophy.lead);
    lead.style.marginTop = 'var(--space-4)';
    intro.appendChild(lead);
  }

  const list = el('ol', 'philosophy-list');
  (philosophy.principles || []).forEach((principle) => {
    const li = el('li', 'philosophy-item');
    li.setAttribute('data-reveal', '');
    li.appendChild(el('h3', 'philosophy-item__title', principle.title));
    li.appendChild(el('p', 'philosophy-item__summary', principle.summary));
    if (principle.practice) {
      li.appendChild(el('p', 'philosophy-item__practice', `In practice: ${principle.practice}`));
    }
    list.appendChild(li);
  });

  layout.append(intro, list);
  mount.appendChild(layout);
}

export function renderProjects(projectsData, onOpenCaseStudy) {
  const mount = document.querySelector('[data-projects-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!projectsData) return;

  mount.appendChild(createSectionHeader(projectsData.title, projectsData.lead, 'projects-heading'));

  const stack = el('div', 'projects-stack');
  (projectsData.projects || []).forEach((project) => {
    const compositionClass = project.composition ? `project-feature--${project.composition}` : '';
    const accentClass = project.accent ? `project-feature--${project.accent}` : '';
    const article = el('article', `project-feature ${compositionClass} ${accentClass}`.trim());
    article.setAttribute('data-reveal', '');

    const content = el('div', 'project-feature__content');

    const top = el('div', 'project-feature__top');
    top.appendChild(el('span', 'project-feature__domain', project.domain || 'Product'));
    if (project.status) {
      const badgeClass = project.status === 'Ongoing' ? 'status-badge status-badge--accent' : 'status-badge';
      top.appendChild(el('span', badgeClass, project.status));
    }
    content.appendChild(top);

    content.appendChild(el('h3', 'project-feature__title', project.title));
    content.appendChild(el('p', 'project-feature__tagline', project.tagline));

    if (Array.isArray(project.stack) && project.stack.length) {
      const tags = el('ul', 'tag-list');
      project.stack.forEach((tech) => tags.appendChild(el('li', 'tag', tech)));
      content.appendChild(tags);
    }

    const actions = el('div', 'project-feature__actions');
    const caseBtn = el('button', 'btn btn--primary', 'Read Case Study');
    caseBtn.type = 'button';
    caseBtn.addEventListener('click', () => onOpenCaseStudy(project, caseBtn));
    actions.appendChild(caseBtn);

    (project.links || []).forEach((link) => {
      if (link.status === 'ready' && link.url) {
        const a = el('a', 'btn btn--secondary', link.label);
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        actions.appendChild(a);
      } else {
        const pending = el('span', 'status-badge status-badge--pending', `${link.label}: Pending`);
        actions.appendChild(pending);
      }
    });

    content.appendChild(actions);

    const media = el('div', 'project-feature__media');
    media.appendChild(createMediaFrame(project.cover, { variant: 'wide', slug: project.slug }));

    article.append(content, media);
    stack.appendChild(article);
  });

  mount.appendChild(stack);
}

export function renderCapabilities(skillsData) {
  const mount = document.querySelector('[data-capabilities-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!skillsData) return;

  mount.appendChild(createSectionHeader(skillsData.title, skillsData.lead, 'capabilities-heading'));

  const grid = el('div', 'capabilities-grid');
  (skillsData.groups || []).forEach((group) => {
    const col = el('article', 'capability-col');
    col.setAttribute('data-reveal', '');
    col.appendChild(el('h3', 'capability-col__title', group.title));
    if (group.description) {
      col.appendChild(el('p', 'capability-col__desc', group.description));
    }
    const list = el('ul', 'capability-col__list');
    (group.items || []).forEach((item) => list.appendChild(el('li', 'capability-col__item', item)));
    col.appendChild(list);
    grid.appendChild(col);
  });

  mount.appendChild(grid);
}

export function renderExperience(experienceData) {
  const mount = document.querySelector('[data-experience-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!experienceData) return;

  mount.appendChild(createSectionHeader(experienceData.title, experienceData.lead, 'experience-heading'));

  const list = el('div', 'experience-list');
  (experienceData.entries || []).forEach((entry) => {
    const row = el('article', 'experience-row');
    row.setAttribute('data-reveal', '');

    const meta = el('div', 'experience-row__meta');
    meta.appendChild(el('h3', 'experience-row__org', entry.organization));

    const badges = el('div', 'experience-row__badges');
    if (entry.isVolunteer) {
      badges.appendChild(el('span', 'status-badge status-badge--accent', 'Volunteer Experience'));
    } else if (entry.type) {
      badges.appendChild(el('span', 'status-badge', entry.type));
    }
    if (entry.period?.label) {
      const periodClass = entry.period.status === 'pending' ? 'status-badge status-badge--pending' : 'status-badge';
      badges.appendChild(el('span', periodClass, entry.period.label));
    }
    meta.appendChild(badges);

    const body = el('div', 'experience-row__body');
    body.appendChild(el('h4', 'experience-row__role', entry.role));
    if (entry.summary) {
      body.appendChild(el('p', '', entry.summary));
    }
    if (Array.isArray(entry.highlights) && entry.highlights.length) {
      const ul = el('ul', 'experience-row__highlights');
      entry.highlights.forEach((h) => ul.appendChild(el('li', '', h)));
      body.appendChild(ul);
    }

    row.append(meta, body);
    list.appendChild(row);
  });

  mount.appendChild(list);
}

export function renderEducationAndCertifications(educationData, certData) {
  const mount = document.querySelector('[data-education-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!educationData && !certData) return;

  mount.appendChild(
    createSectionHeader('Education & Certifications', 'Academic foundation and structured engineering programs.', 'education-heading')
  );

  const grid = el('div', 'credentials-grid');

  if (educationData) {
    const eduBlock = el('div', 'credential-block');
    eduBlock.setAttribute('data-reveal', '');
    eduBlock.appendChild(el('h3', 'credential-block__heading', educationData.title || 'Education'));

    (educationData.entries || []).forEach((entry) => {
      const item = el('article', 'credential-item');
      item.appendChild(el('h4', 'credential-item__title', entry.institution));
      if (entry.focus) item.appendChild(el('p', 'credential-item__sub', entry.focus));

      const meta = el('div', 'experience-row__badges');
      if (entry.degree?.label) {
        meta.appendChild(
          el('span', entry.degree.status === 'pending' ? 'status-badge status-badge--pending' : 'status-badge', entry.degree.label)
        );
      }
      if (entry.period?.label) {
        meta.appendChild(
          el('span', entry.period.status === 'pending' ? 'status-badge status-badge--pending' : 'status-badge', entry.period.label)
        );
      }
      if (entry.location) meta.appendChild(el('span', 'status-badge', entry.location));
      item.appendChild(meta);
      eduBlock.appendChild(item);
    });

    grid.appendChild(eduBlock);
  }

  if (certData) {
    const certBlock = el('div', 'credential-block');
    certBlock.setAttribute('data-reveal', '');
    certBlock.appendChild(el('h3', 'credential-block__heading', certData.title || 'Certifications'));

    (certData.entries || []).forEach((entry) => {
      const item = el('article', 'credential-item');
      item.appendChild(el('h4', 'credential-item__title', entry.issuer));
      if (entry.program) item.appendChild(el('p', 'credential-item__sub', entry.program));

      const meta = el('div', 'experience-row__badges');
      if (entry.credentialName?.label) {
        meta.appendChild(
          el(
            'span',
            entry.credentialName.status === 'pending' ? 'status-badge status-badge--pending' : 'status-badge',
            entry.credentialName.label
          )
        );
      }
      if (entry.date?.label) {
        meta.appendChild(
          el('span', entry.date.status === 'pending' ? 'status-badge status-badge--pending' : 'status-badge', entry.date.label)
        );
      }
      item.appendChild(meta);
      certBlock.appendChild(item);
    });

    grid.appendChild(certBlock);
  }

  mount.appendChild(grid);
}

export function renderContact(contactData, socialData) {
  const mount = document.querySelector('[data-contact-mount]');
  if (!mount) return;
  mount.innerHTML = '';
  if (!contactData) return;

  const panel = el('div', 'contact-panel');
  panel.setAttribute('data-reveal', '');

  const intro = el('div', 'hero__copy');
  const h2 = el('h2', 'contact-panel__title', contactData.title);
  h2.id = 'contact-heading';
  intro.appendChild(h2);
  if (contactData.lead) intro.appendChild(el('p', 'contact-panel__lead', contactData.lead));
  if (contactData.note) {
    const note = el('p', 'mono', contactData.note);
    note.style.fontSize = 'var(--text-xs)';
    note.style.color = 'var(--text-secondary)';
    intro.appendChild(note);
  }

  const details = el('div', 'contact-panel__details');

  const emailWrap = el('div', 'contact-detail');
  emailWrap.appendChild(el('span', 'contact-detail__label', 'Direct Email'));
  if (contactData.email?.status === 'ready' && contactData.email?.address) {
    const mailLink = el('a', 'btn btn--primary', contactData.email.address);
    mailLink.href = `mailto:${contactData.email.address}`;
    emailWrap.appendChild(mailLink);
  } else {
    emailWrap.appendChild(el('span', 'status-badge status-badge--pending', contactData.email?.display || 'Email pending'));
  }
  details.appendChild(emailWrap);

  const cvWrap = el('div', 'contact-detail');
  cvWrap.appendChild(el('span', 'contact-detail__label', 'Curriculum Vitae'));
  if (contactData.cv?.status === 'ready' && contactData.cv?.href) {
    const cvLink = el('a', 'btn btn--secondary', contactData.cv.label || 'Download CV');
    cvLink.href = contactData.cv.href;
    cvLink.setAttribute('download', '');
    cvWrap.appendChild(cvLink);
  } else {
    cvWrap.appendChild(el('span', 'status-badge status-badge--pending', contactData.cv?.note || 'CV pending upload'));
  }
  details.appendChild(cvWrap);

  if (socialData?.links?.length) {
    const socialWrap = el('div', 'contact-detail');
    socialWrap.appendChild(el('span', 'contact-detail__label', socialData.title || 'Profiles'));
    const list = el('div', 'social-list');
    socialData.links.forEach((link) => {
      if (link.status === 'ready' && link.url) {
        const a = el('a', 'btn btn--secondary', link.platform);
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        list.appendChild(a);
      } else {
        list.appendChild(el('span', 'status-badge status-badge--pending', `${link.platform}: Pending`));
      }
    });
    socialWrap.appendChild(list);
    details.appendChild(socialWrap);
  }

  panel.append(intro, details);
  mount.appendChild(panel);
}
