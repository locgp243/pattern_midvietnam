const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const header = document.querySelector('.site-header');
const languageButton = document.querySelector('.language-button');
const languageMenu = document.querySelector('#language-menu');
const updateUrlParam = (name, value) => {
  try {
    const url = new URL(window.location.href);
    if (value == null || value === 'all') url.searchParams.delete(name);
    else url.searchParams.set(name, value);
    history.replaceState(null, '', url);
  } catch (_error) {
    // The interaction still works when the demo is opened from a restrictive file:// context.
  }
};

const sharedRoutes = new Map([
  ['Giới thiệu', 'about.html'],
  ['Giải pháp', 'solutions.html'],
  ['Sản phẩm', 'products.html'],
  ['Gia công & Dịch vụ', 'services.html'],
  ['Mạng lưới', 'network.html'],
  ['Tin tức', 'news.html']
]);
document.querySelectorAll('.footer-column[aria-label="Khám phá"] a').forEach(link => {
  const route = sharedRoutes.get(link.textContent.trim());
  if (route) link.href = route;
});
const memberRoutes = new Map([
  ['MID Factory', 'members.html#factory'],
  ['MID Software', 'members.html#software'],
  ['MID Care', 'members.html#care'],
  ['TDC · MID Mekong', 'members.html#business']
]);
document.querySelectorAll('.footer-column[aria-label="Công ty thành viên"] a').forEach(link => {
  const route = memberRoutes.get(link.textContent.trim());
  if (route) link.href = route;
});
document.querySelectorAll('.quote-button').forEach(link => {
  link.href = location.pathname.endsWith('services.html') ? '#quote' : 'services.html#quote';
  link.textContent = 'Nhận tư vấn & báo giá';
});

const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
  if (isOpen) nav.querySelector('a')?.focus();
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Mở menu');
}));

languageButton?.addEventListener('click', () => {
  const isOpen = languageButton.getAttribute('aria-expanded') !== 'true';
  languageButton.setAttribute('aria-expanded', String(isOpen));
  languageMenu.hidden = !isOpen;
});

document.addEventListener('click', event => {
  if (languageButton && languageMenu && !languageButton.contains(event.target) && !languageMenu.contains(event.target)) {
    languageButton.setAttribute('aria-expanded', 'false');
    languageMenu.hidden = true;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    languageButton?.setAttribute('aria-expanded', 'false');
    if (languageMenu) languageMenu.hidden = true;
    nav?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Mở menu');
    menuButton?.focus();
  }
});

document.querySelectorAll('#year, [data-current-year]').forEach(item => { item.textContent = new Date().getFullYear(); });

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

    updateUrlParam('solution', selectedTab.id.replace('tab-', ''));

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
  const requestedSolution = new URLSearchParams(window.location.search).get('solution');
  const initialSolutionTab = solutionTabs.find(tab => tab.id === `tab-${requestedSolution}`);
  if (initialSolutionTab) activateSolutionTab(initialSolutionTab);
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
    updateUrlParam('category', selectedFilter);
  };

  productFilterButtons.forEach(button => {
    button.addEventListener('click', () => filterProducts(button.dataset.filter));
  });
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  if (requestedCategory && productFilterButtons.some(button => button.dataset.filter === requestedCategory)) filterProducts(requestedCategory);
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
const locationSearch = document.querySelector('[data-location-search]');
const locationStatus = document.querySelector('[data-location-status]');
const locationEmpty = document.querySelector('[data-location-empty]');

if (regionFilterButtons.length && locationCards.length && mapCount && mapRegion) {
  const regionLabels = {
    all: 'Tất cả khu vực',
    north: 'Miền Bắc',
    highlands: 'Tây Nguyên',
    east: 'TP.HCM – Miền Đông',
    west: 'Miền Tây'
  };

  let selectedRegion = 'all';
  const renderLocations = () => {
    let visibleCount = 0;
    regionFilterButtons.forEach(button => {
      const isActive = button.dataset.regionFilter === selectedRegion;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    locationCards.forEach(card => {
      const regionMatch = selectedRegion === 'all' || card.dataset.region === selectedRegion;
      const searchTerm = locationSearch?.value.toLocaleLowerCase('vi').trim() || '';
      const searchMatch = card.textContent.toLocaleLowerCase('vi').includes(searchTerm);
      const isVisible = regionMatch && searchMatch;
      card.hidden = !isVisible;
      card.classList.toggle('is-filtered-in', isVisible);
      if (isVisible) visibleCount += 1;
    });

    mapCount.textContent = String(visibleCount);
    mapRegion.textContent = regionLabels[selectedRegion];
    if (locationStatus) locationStatus.textContent = `${visibleCount} địa điểm phù hợp`;
    if (locationEmpty) locationEmpty.hidden = visibleCount !== 0;
  };

  regionFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
      selectedRegion = button.dataset.regionFilter;
      renderLocations();
    });
  });
  locationSearch?.addEventListener('input', renderLocations);
  renderLocations();
}

const newsFilterButtons = [...document.querySelectorAll('[data-news-filter]')];
const newsCards = [...document.querySelectorAll('.article-card[data-news-category]')];
const newsSearchInput = document.querySelector('.news-search input');
const newsPagination = document.querySelector('.news-pagination');
const newsResultStatus = document.querySelector('.news-result-status');
const newsEmpty = document.querySelector('.news-empty');

if (newsFilterButtons.length && newsSearchInput && newsPagination && newsResultStatus && newsEmpty) {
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
    newsResultStatus.textContent = matches.length ? `${matches.length} bài viết phù hợp` : '0 bài viết';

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

document.querySelectorAll('[data-transport-journey]').forEach(root => {
  const stage = root.querySelector('[data-journey-stage]');
  const truck = root.querySelector('[data-journey-truck]');
  const items = [...root.querySelectorAll('[data-journey-item]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 760px)');
  if (!stage || !truck || !items.length) return;

  let path;
  let progressPath;
  let pathLength = 0;
  let currentProgress = 0;
  let targetProgress = 0;
  let animationFrame = 0;
  let lastFrameTime = 0;
  let visitedProgress = 0;

  const clamp = value => Math.min(1, Math.max(0, value));

  const selectPath = () => {
    const selector = mobileQuery.matches ? '.mid-transport-journey__road--mobile' : '.mid-transport-journey__road--desktop';
    const road = root.querySelector(selector);
    path = road?.querySelector('[data-journey-path]');
    progressPath = road?.querySelector('[data-journey-progress]');
    if (!path || !progressPath) return;
    pathLength = path.getTotalLength();
    progressPath.style.strokeDasharray = `${pathLength}`;
    updateVisuals(currentProgress);
  };

  const pointInStage = progress => {
    const length = pathLength * clamp(progress);
    const point = path.getPointAtLength(length);
    const nearby = path.getPointAtLength(Math.min(pathLength, length + 2));
    const screenPoint = new DOMPoint(point.x, point.y).matrixTransform(path.getScreenCTM());
    const screenNearby = new DOMPoint(nearby.x, nearby.y).matrixTransform(path.getScreenCTM());
    const stageRect = stage.getBoundingClientRect();
    return {
      x: screenPoint.x - stageRect.left,
      y: screenPoint.y - stageRect.top,
      angle: Math.atan2(screenNearby.y - screenPoint.y, screenNearby.x - screenPoint.x) * 180 / Math.PI + 90
    };
  };

  const updateMilestones = progress => {
    visitedProgress = Math.max(visitedProgress, progress);
    let activeItem = items[0];
    items.forEach(item => {
      const itemProgress = Number(item.dataset.progress);
      item.classList.toggle('is-visited', visitedProgress >= itemProgress);
      if (progress >= itemProgress) activeItem = item;
      item.classList.remove('is-active');
    });
    activeItem?.classList.add('is-active');
  };

  const positionMilestones = () => {
    if (!path || !pathLength) return;
    items.forEach(item => {
      const point = pointInStage(Number(item.dataset.progress));
      const marker = item.querySelector('[data-journey-marker]');
      item.style.top = `${point.y}px`;
      if (marker) {
        marker.style.left = `${point.x - item.offsetLeft}px`;
        marker.style.right = 'auto';
        marker.style.transform = 'translate(-50%,-50%)';
      }
      const itemRight = item.offsetLeft + item.offsetWidth;
      const connectorDistance = mobileQuery.matches ? item.offsetLeft - point.x : (item.matches(':nth-child(odd)') ? point.x - itemRight : item.offsetLeft - point.x);
      const connectorWidth = Math.max(20, connectorDistance);
      item.style.setProperty('--journey-connector', `${connectorWidth}px`);
    });
  };

  function updateVisuals(progress) {
    if (!path || !pathLength) return;
    progressPath.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
    updateMilestones(progress);
    if (reducedMotion.matches) return;
    const position = pointInStage(progress);
    truck.style.transform = `translate3d(${position.x - truck.offsetWidth / 2}px,${position.y - truck.offsetHeight / 2}px,0) rotate(${position.angle}deg)`;
  }

  const calculateTarget = () => {
    const rect = stage.getBoundingClientRect();
    targetProgress = clamp((window.innerHeight * 0.72 - rect.top) / Math.max(1, rect.height - window.innerHeight * 0.28));
  };

  const animate = time => {
    const delta = lastFrameTime ? Math.min(64, time - lastFrameTime) : 16;
    lastFrameTime = time;
    const smoothing = 1 - Math.exp(-delta / 90);
    currentProgress += (targetProgress - currentProgress) * smoothing;
    if (Math.abs(targetProgress - currentProgress) < .0005) currentProgress = targetProgress;
    updateVisuals(currentProgress);
    if (currentProgress !== targetProgress) animationFrame = requestAnimationFrame(animate);
    else { animationFrame = 0; lastFrameTime = 0; }
  };

  const schedule = () => {
    calculateTarget();
    if (reducedMotion.matches) {
      currentProgress = targetProgress;
      items.forEach(item => item.classList.add('is-visited'));
      return;
    }
    if (!animationFrame) animationFrame = requestAnimationFrame(animate);
  };

  const recalculate = () => {
    selectPath();
    positionMilestones();
    calculateTarget();
    currentProgress = targetProgress;
    updateVisuals(currentProgress);
  };

  root.classList.add('is-enhanced');
  selectPath();
  recalculate();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', recalculate, { passive: true });
  mobileQuery.addEventListener?.('change', recalculate);
  reducedMotion.addEventListener?.('change', recalculate);
  if ('ResizeObserver' in window) new ResizeObserver(recalculate).observe(stage);
});
