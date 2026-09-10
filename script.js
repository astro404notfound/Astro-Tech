const revealItems = document.querySelectorAll('.reveal');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');

const savedTheme = localStorage.getItem('astro-color-theme');
if (savedTheme === 'aurora') document.documentElement.dataset.theme = 'aurora';

if (themeToggle) {
  const updateThemeButton = () => {
    const isAurora = document.documentElement.dataset.theme === 'aurora';
    themeToggle.setAttribute('aria-label', isAurora ? 'Switch to Astro colors' : 'Switch to Aurora colors');
    themeToggle.title = isAurora ? 'Switch to Astro colors' : 'Switch to Aurora colors';
    themeToggle.querySelector('span').textContent = isAurora ? '✦' : '◒';
  };

  updateThemeButton();
  themeToggle.addEventListener('click', () => {
    const isAurora = document.documentElement.dataset.theme === 'aurora';
    document.documentElement.dataset.theme = isAurora ? 'astro' : 'aurora';
    localStorage.setItem('astro-color-theme', isAurora ? 'astro' : 'aurora');
    updateThemeButton();
  });
}

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? 'Close' : 'Menu';
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = 'Menu';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = 'Menu';
  });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
