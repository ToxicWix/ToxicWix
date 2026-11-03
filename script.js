(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const copyButton = document.getElementById('copyDomain');
  const copyFeedback = document.getElementById('copyFeedback');
  const year = document.getElementById('year');

  // Restore a saved theme, or use the visitor's operating-system preference.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('tajezat-theme'); } catch (_) {}
  const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.dataset.theme = initialTheme;
  updateThemeButton(initialTheme);

  function updateThemeButton(theme) {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', nextTheme === 'light' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک');
    themeToggle.setAttribute('title', nextTheme === 'light' ? 'حالت روشن' : 'حالت تاریک');
    const themeColor = theme === 'light' ? '#f6f7fb' : '#0b0d12';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', themeColor);
  }

  themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    updateThemeButton(nextTheme);
    try { localStorage.setItem('tajezat-theme', nextTheme); } catch (_) {}
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'باز کردن منو' : 'بستن منو');
    mainNav.classList.toggle('is-open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'باز کردن منو');
    });
  });

  copyButton.addEventListener('click', async () => {
    const domain = 'https://tajezat.ir';
    try {
      await navigator.clipboard.writeText(domain);
      copyFeedback.textContent = 'آدرس کپی شد.';
    } catch (_) {
      copyFeedback.textContent = domain;
    }
    window.setTimeout(() => { copyFeedback.textContent = ''; }, 2600);
  });

  year.textContent = new Date().getFullYear();

  // Reveal sections as they enter the viewport; keep a no-observer fallback.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
