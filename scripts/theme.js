const STORAGE_KEY = 'ya-portfolio-theme';

function applyTheme(theme, toggleBtn, labelEl, labels) {
  const resolved = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', resolved);

  var logo = document.querySelector('[data-logo]');
  if (logo) {
    logo.src = 'assets/logo/logo-' + resolved + '.svg';
  }

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
  }

  if (labelEl) {
    const lightText = labels?.lightLabel || 'Light';
    const darkText = labels?.darkLabel || 'Dark';
    labelEl.textContent = resolved === 'dark' ? darkText : lightText;
  }
}

export function initTheme(labels = {}) {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  const labelEl = document.querySelector('[data-theme-label]');

  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current, toggleBtn, labelEl, labels);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme');
      const next = active === 'dark' ? 'light' : 'dark';
      applyTheme(next, toggleBtn, labelEl, labels);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    });
  }
}
