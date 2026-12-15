const STORAGE_KEY = 'ya-portfolio-theme';

function getSystemTheme() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme, toggleBtn, labelEl, labels) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', resolved);

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
  }

  if (labelEl) {
    const lightText = labels?.lightLabel || 'Paper';
    const darkText = labels?.darkLabel || 'Ink';
    labelEl.textContent = resolved === 'dark' ? darkText : lightText;
  }
}

export function initTheme(labels = {}) {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  const labelEl = document.querySelector('[data-theme-label]');

  const current = document.documentElement.getAttribute('data-theme') || getSystemTheme();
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

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (event) => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return;
      } catch {
        // Ignore storage restrictions
      }
      applyTheme(event.matches ? 'dark' : 'light', toggleBtn, labelEl, labels);
    });
  }
}
