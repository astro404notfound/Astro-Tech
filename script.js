const revealItems = document.querySelectorAll('.reveal');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const searchForm = document.querySelector('.site-search');
const searchInput = document.querySelector('.site-search input');
const searchResults = document.querySelector('.search-results');

const searchablePages = [
  ['Home', 'Astro Tech & Design, technology, design, Leribe, Lesotho', 'index.html#top', 'We make the future'],
  ['Catalogue', 'services products web development IT support graphic design mobile repair', 'catalogue.html', 'Services & products'],
  ['Web Development', 'websites landing page business website online store booking platform prices', 'web-development.html', 'A website for'],
  ['Mobile Repair', 'FRP Samsung Huawei Hisense itel iPhone charging screen LCD case protector prices', 'mobile-repair.html', 'Repair price guide'],
  ['Graphic Design', 'logo flyer poster invitation business profile brochure billboard sign board apparel', 'graphic-design.html', 'Design services'],
  ['IT Support', 'computer setup software network Wi-Fi malware data backups security business technology', 'it-support.html', 'Support we offer'],
  ['Privacy', 'privacy notice information data', 'privacy.html', 'Privacy notice'],
  ['Terms', 'terms use quotes projects', 'terms.html', 'Terms of use'],
  ['Free AI Bio Tutor', 'biology AI study partner', 'https://astro-biotutor.onrender.com', '']
];

if (searchForm && searchInput && searchResults) {
  const renderSearchResults = () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) { searchResults.innerHTML = ''; searchResults.classList.remove('is-visible'); return; }
    const matches = searchablePages.filter((page) => `${page[0]} ${page[1]}`.toLowerCase().includes(query)).slice(0, 6);
    searchResults.innerHTML = matches.length ? matches.map((page) => {
      const destination = page[3] && !page[2].startsWith('http') ? `${page[2]}?focus=${encodeURIComponent(page[3])}` : page[2];
      return `<a href="${destination}" role="option"><strong>${page[0]}</strong><small>${page[1].split(' ').slice(0, 6).join(' ')}...</small></a>`;
    }).join('') : '<span class="search-empty">No matching page found</span>';
    searchResults.classList.add('is-visible');
  };
  searchInput.addEventListener('input', renderSearchResults);
  searchForm.addEventListener('submit', (event) => { event.preventDefault(); renderSearchResults(); });
  document.addEventListener('click', (event) => { if (!event.target.closest('.search-shell')) searchResults.classList.remove('is-visible'); });
}

const focusQuery = new URLSearchParams(window.location.search).get('focus');
if (focusQuery) {
  const normalizedFocus = focusQuery.toLowerCase();
  const candidates = document.querySelectorAll('h1, h2, h3, .eyebrow, .catalogue-toolbar');
  const match = [...candidates].find((element) => element.textContent.toLowerCase().includes(normalizedFocus));
  if (match) {
    const target = match.closest('article, section') || match;
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.add('search-highlight');
      window.setTimeout(() => target.classList.remove('search-highlight'), 4200);
    }, 120);
  }
}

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
