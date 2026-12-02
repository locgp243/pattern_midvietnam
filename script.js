const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const header = document.querySelector('.site-header');
const languageButton = document.querySelector('.language-button');
const languageMenu = document.querySelector('#language-menu');

const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Mở menu');
}));

languageButton.addEventListener('click', () => {
  const isOpen = languageButton.getAttribute('aria-expanded') !== 'true';
  languageButton.setAttribute('aria-expanded', String(isOpen));
  languageMenu.hidden = !isOpen;
});

document.addEventListener('click', event => {
  if (!languageButton.contains(event.target) && !languageMenu.contains(event.target)) {
    languageButton.setAttribute('aria-expanded', 'false');
    languageMenu.hidden = true;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    languageButton.setAttribute('aria-expanded', 'false');
    languageMenu.hidden = true;
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Mở menu');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const solutionTabs = [...document.querySelectorAll('[role="tab"][aria-controls^="panel-"]')];

if (solutionTabs.length) {
  const activateSolutionTab = (selectedTab, moveFocus = false) => {
    solutionTabs.forEach(tab => {
      const isSelected = tab === selectedTab;
      const panel = document.querySelector(`#${tab.getAttribute('aria-controls')}`);
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      panel.hidden = !isSelected;
      panel.classList.toggle('active', isSelected);
    });

    if (moveFocus) selectedTab.focus();
  };

  solutionTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateSolutionTab(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % solutionTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + solutionTabs.length) % solutionTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = solutionTabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      activateSolutionTab(solutionTabs[nextIndex], true);
    });
  });
}

const productFilterButtons = [...document.querySelectorAll('[data-filter]')];
const productCards = [...document.querySelectorAll('.catalog-card[data-category]')];
const productCount = document.querySelector('.product-count strong');

if (productFilterButtons.length && productCards.length && productCount) {
  const filterProducts = selectedFilter => {
    let visibleCount = 0;

    productFilterButtons.forEach(button => {
      const isActive = button.dataset.filter === selectedFilter;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    productCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      const isVisible = selectedFilter === 'all' || categories.includes(selectedFilter);
      card.hidden = !isVisible;
      card.classList.toggle('is-filtered-in', isVisible);
      if (isVisible) visibleCount += 1;
    });

    productCount.textContent = String(visibleCount);
  };

  productFilterButtons.forEach(button => {
    button.addEventListener('click', () => filterProducts(button.dataset.filter));
  });
}

const quoteForm = document.querySelector('.quote-form');

if (quoteForm) {
  const formStatus = quoteForm.querySelector('.form-status');
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    quoteForm.classList.add('was-validated');

    if (!quoteForm.checkValidity()) {
      formStatus.textContent = 'Vui lòng điền đầy đủ các trường bắt buộc.';
      const firstInvalidField = quoteForm.querySelector(':invalid');
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    formStatus.textContent = 'Yêu cầu đã hợp lệ. Bản demo chưa kết nối hệ thống tiếp nhận báo giá.';
  });
}

const regionFilterButtons = [...document.querySelectorAll('[data-region-filter]')];
const locationCards = [...document.querySelectorAll('.location-list [data-region]')];
const mapCount = document.querySelector('.map-count');
const mapRegion = document.querySelector('.map-region');

if (regionFilterButtons.length && locationCards.length && mapCount && mapRegion) {
  const regionLabels = {
    all: 'Tất cả khu vực',
    north: 'Miền Bắc',
    highlands: 'Tây Nguyên',
    east: 'TP.HCM – Miền Đông',
    west: 'Miền Tây'
  };

  const filterLocations = selectedRegion => {
    let visibleCount = 0;
    regionFilterButtons.forEach(button => {
      const isActive = button.dataset.regionFilter === selectedRegion;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    locationCards.forEach(card => {
      const isVisible = selectedRegion === 'all' || card.dataset.region === selectedRegion;
      card.hidden = !isVisible;
      card.classList.toggle('is-filtered-in', isVisible);
      if (isVisible) visibleCount += 1;
    });

    mapCount.textContent = String(visibleCount);
    mapRegion.textContent = regionLabels[selectedRegion];
  };

  regionFilterButtons.forEach(button => {
    button.addEventListener('click', () => filterLocations(button.dataset.regionFilter));
  });
}

const newsFilterButtons = [...document.querySelectorAll('[data-news-filter]')];
const newsCards = [...document.querySelectorAll('.article-card[data-news-category]')];
const newsSearchInput = document.querySelector('.news-search input');
const newsPagination = document.querySelector('.news-pagination');
const newsResultStatus = document.querySelector('.news-result-status');
const newsEmpty = document.querySelector('.news-empty');

if (newsFilterButtons.length && newsCards.length && newsSearchInput && newsPagination) {
  const pageSize = 6;
  let activeCategory = 'all';
  let currentPage = 1;

  const normalizeSearchText = value => value.toLocaleLowerCase('vi').trim();

  const renderNews = () => {
    const searchTerm = normalizeSearchText(newsSearchInput.value);
    const matches = newsCards.filter(card => {
      const categoryMatch = activeCategory === 'all' || card.dataset.newsCategory === activeCategory;
      const searchableText = normalizeSearchText(`${card.dataset.search} ${card.textContent}`);
      return categoryMatch && searchableText.includes(searchTerm);
    });
    const pageCount = Math.ceil(matches.length / pageSize);
    currentPage = Math.min(currentPage, Math.max(pageCount, 1));
    const pageStart = (currentPage - 1) * pageSize;
    const visibleCards = new Set(matches.slice(pageStart, pageStart + pageSize));

    newsCards.forEach(card => { card.hidden = !visibleCards.has(card); });
    newsEmpty.hidden = matches.length !== 0;
    newsResultStatus.textContent = matches.length ? `${matches.length} bài viết phù hợp` : 'Không có bài viết phù hợp';

    newsPagination.replaceChildren();
    for (let page = 1; page <= pageCount; page += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(page);
      button.classList.toggle('active', page === currentPage);
      button.setAttribute('aria-label', `Trang ${page}`);
      if (page === currentPage) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => {
        currentPage = page;
        renderNews();
      });
      newsPagination.append(button);
    }
  };

  newsFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.newsFilter;
      currentPage = 1;
      newsFilterButtons.forEach(item => {
        const isActive = item === button;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      renderNews();
    });
  });

  newsSearchInput.addEventListener('input', () => {
    currentPage = 1;
    renderNews();
  });

  renderNews();
}
