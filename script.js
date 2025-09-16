// Theme management with persistence
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const THEME_KEY = 'preferred-theme';

  function getSystemPreference() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
    }
  }

  const saved = localStorage.getItem(THEME_KEY);
  const initialTheme = saved || getSystemPreference();
  applyTheme(initialTheme);

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    });
  }
})();

// Reveal animations on load and scroll using IntersectionObserver
(function () {
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if (revealNodes.length === 0) return;

  function revealNow(node) {
    node.classList.add('is-visible');
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          revealNow(entry.target);
          obs.unobserve(entry.target);
        }
      }
    }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 });

    revealNodes.forEach(node => observer.observe(node));
  } else {
    // Fallback: reveal all immediately
    revealNodes.forEach(revealNow);
  }
})();


