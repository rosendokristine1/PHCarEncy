/* ============================================================
   PHILIPPINE CAR ENCYCLOPEDIA — App.js
   Complete Vanilla JS SPA
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────────
   ROUTER
──────────────────────────────────────────────── */
const pages = [
  'home','brands','brand-detail','models','model-detail',
  'compare','technologies','tech-detail','guides','guide-detail',
  'faq','news','search'
];

let currentPage = 'home';
let currentBrandId = null;
let currentModelId = null;
let currentTechId   = null;
let currentGuideId  = null;

function showPage(pageId, params) {
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active');
  });

  const target = document.getElementById('page-' + pageId);
  if (!target) return;
  target.classList.add('active');
  currentPage = pageId;

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update nav active states
  document.querySelectorAll('.nav-link[data-page]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });

  // Close mobile menu
  closeMobileMenu();

  // Page-specific setup
  if (pageId === 'home')          renderHome();
  if (pageId === 'brands')        renderBrandsPage();
  if (pageId === 'brand-detail')  renderBrandDetail(params);
  if (pageId === 'models')        renderModelsPage();
  if (pageId === 'model-detail')  renderModelDetail(params);
  if (pageId === 'compare')       renderComparePage();
  if (pageId === 'technologies')  renderTechPage();
  if (pageId === 'tech-detail')   renderTechDetail(params);
  if (pageId === 'guides')        renderGuidesPage();
  if (pageId === 'guide-detail')  renderGuideDetail(params);
  if (pageId === 'faq')           renderFAQPage();
  if (pageId === 'news')          renderNewsPage();
  if (pageId === 'search')        renderSearchPage(params);
}

/* ──────────────────────────────────────────────
   NAV / MOBILE MENU
──────────────────────────────────────────────── */
function initNav() {
  // Hamburger toggle
  const ham = document.getElementById('navHamburger');
  const mob = document.getElementById('navMobile');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mob.classList.toggle('open');
  });

  // Nav link clicks (desktop + mobile)
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', () => {
      const pg = el.dataset.page;
      if (pg) showPage(pg);
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 300);
  });

  // Back to top
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function closeMobileMenu() {
  document.getElementById('navHamburger').classList.remove('open');
  document.getElementById('navMobile').classList.remove('open');
}

/* ──────────────────────────────────────────────
   TOAST NOTIFICATION
──────────────────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ──────────────────────────────────────────────
   INTERSECTION OBSERVER — reveal animations
──────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

function observeReveal(container) {
  container.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ──────────────────────────────────────────────
   HELPERS
──────────────────────────────────────────────── */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function ucwords(str) {
  return str.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function fuelBadge(fuelType) {
  if (!fuelType) return '';
  const map = { gasoline: 'badge-dim', diesel: 'badge-gold', hybrid: 'badge-green' };
  const cls = map[fuelType] || 'badge-dim';
  return `<span class="badge ${cls}">${capitalize(fuelType)}</span>`;
}

function categoryBadge(cat) {
  if (!cat) return '';
  return `<span class="badge badge-dim">${ucwords(cat)}</span>`;
}

function renderProsConsBox(pros, cons) {
  let html = '<div class="pros-cons">';
  if (pros && pros.length) {
    html += `<div class="pros-cons-box">
      <div class="pros-cons-title green">✔ Pros</div>
      ${pros.map(p => `<div class="pros-cons-item"><span class="pros-cons-dot green"></span><span>${p}</span></div>`).join('')}
    </div>`;
  }
  if (cons && cons.length) {
    html += `<div class="pros-cons-box">
      <div class="pros-cons-title red">✖ Cons</div>
      ${cons.map(c => `<div class="pros-cons-item"><span class="pros-cons-dot red"></span><span>${c}</span></div>`).join('')}
    </div>`;
  }
  html += '</div>';
  return html;
}

function renderSpecRow(label, value) {
  if (!value && value !== 0) return '';
  return `<tr><td>${label}</td><td>${value}</td></tr>`;
}

function buildModelCard(m, delay) {
  return `
    <div class="model-card reveal stagger-${(delay % 8) + 1}" onclick="showPage('model-detail','${m.id}')">
      <div class="model-card-img">
        <span class="emoji-car">${m.icon}</span>
        <div class="model-card-brand-badge">${m.brandName}</div>
        <div class="model-card-fav" onclick="toggleFav(event,'${m.id}')" title="Save for comparison">♡</div>
      </div>
      <div class="model-card-body">
        <div class="model-card-name">${m.name}</div>
        <div class="model-card-type">${m.type}</div>
        <div class="model-card-specs">
          <div class="model-card-spec">
            <div class="model-card-spec-label">Engine</div>
            <div class="model-card-spec-val">${m.engine ? m.engine.split('/')[0].trim() : '—'}</div>
          </div>
          <div class="model-card-spec">
            <div class="model-card-spec-label">Seats</div>
            <div class="model-card-spec-val">${m.seats || '—'}</div>
          </div>
          <div class="model-card-spec">
            <div class="model-card-spec-label">Fuel</div>
            <div class="model-card-spec-val">${m.fuel ? m.fuel.split('|')[0].trim() : '—'}</div>
          </div>
          <div class="model-card-spec">
            <div class="model-card-spec-label">Clearance</div>
            <div class="model-card-spec-val">${m.groundClearance || '—'}</div>
          </div>
        </div>
        <div class="model-card-price">${m.price}</div>
        <div class="model-card-price-sub">Starting from ₱${Number(m.priceMin).toLocaleString()}</div>
      </div>
    </div>`;
}

/* ──────────────────────────────────────────────
   FAVOURITES (quick compare basket)
──────────────────────────────────────────────── */
let favs = [];

function toggleFav(e, modelId) {
  e.stopPropagation();
  const btn = e.currentTarget;
  if (favs.includes(modelId)) {
    favs = favs.filter(f => f !== modelId);
    btn.classList.remove('faved');
    btn.textContent = '♡';
    showToast('Removed from compare list.');
  } else {
    if (favs.length >= 3) {
      showToast('You can compare up to 3 cars. Remove one first.');
      return;
    }
    favs.push(modelId);
    btn.classList.add('faved');
    btn.textContent = '♥';
    showToast('Added! Go to Compare to view side-by-side.');
  }
}

/* ──────────────────────────────────────────────
   HOME PAGE
──────────────────────────────────────────────── */
function renderHome() {
  const D = window.DATA;

  // Stats
  const statsEl = document.getElementById('heroStats');
  if (statsEl) {
    const totalModels = D.models.length;
    const totalBrands = D.brands.length;
    const totalTech   = D.technologies.length;
    const totalGuides = D.guides.length;
    statsEl.innerHTML = `
      <div class="hero-stat"><div class="hero-stat-num">${totalBrands}<span>+</span></div><div class="hero-stat-label">Brands</div></div>
      <div class="hero-stat"><div class="hero-stat-num">${totalModels}<span>+</span></div><div class="hero-stat-label">Models</div></div>
      <div class="hero-stat"><div class="hero-stat-num">${totalTech}<span>+</span></div><div class="hero-stat-label">Technologies</div></div>
      <div class="hero-stat"><div class="hero-stat-num">${totalGuides}<span>+</span></div><div class="hero-stat-label">Guides</div></div>
    `;
  }

  // Brands grid (first 8)
  const brandsEl = document.getElementById('homeBrandsGrid');
  if (brandsEl) {
    brandsEl.innerHTML = D.brands.slice(0, 8).map((b, i) => `
      <div class="brand-card reveal stagger-${(i % 8) + 1}" onclick="showPage('brand-detail','${b.id}')">
        <div class="brand-card-icon">${b.icon}</div>
        <div class="brand-card-name">${b.name}</div>
        <div class="brand-card-origin">${b.country} · Est. ${b.founded}</div>
        <div class="brand-card-models">${b.models.length} models</div>
      </div>
    `).join('');
    observeReveal(brandsEl);
  }

  // Featured models
  const featuredEl = document.getElementById('homeFeaturedGrid');
  if (featuredEl) {
    const featured = D.models.filter(m => m.featured);
    featuredEl.innerHTML = featured.map((m, i) => buildModelCard(m, i)).join('');
    observeReveal(featuredEl);
  }

  // Tech grid (first 3)
  const techEl = document.getElementById('homeTechGrid');
  if (techEl) {
    techEl.innerHTML = D.technologies.slice(0, 3).map((t, i) => `
      <div class="tech-card reveal stagger-${i + 1}" onclick="showPage('tech-detail','${t.id}')">
        <div class="tech-card-icon">${t.icon}</div>
        <div class="tech-card-brand">${t.brandName} · ${t.category}</div>
        <div class="tech-card-name">${t.name}</div>
        <div class="tech-card-desc">${t.shortDesc}</div>
      </div>
    `).join('');
    observeReveal(techEl);
  }

  // Guides grid (first 3)
  const guidesEl = document.getElementById('homeGuidesGrid');
  if (guidesEl) {
    guidesEl.innerHTML = D.guides.slice(0, 3).map((g, i) => `
      <div class="guide-card reveal stagger-${i + 1}" onclick="showPage('guide-detail','${g.id}')">
        <span class="guide-card-icon">${g.icon}</span>
        <div class="guide-card-title">${g.title}</div>
        <div class="guide-card-desc">${g.desc}</div>
        <div class="guide-card-cta">Read Guide →</div>
      </div>
    `).join('');
    observeReveal(guidesEl);
  }

  // News grid (first 3)
  const newsEl = document.getElementById('homeNewsGrid');
  if (newsEl) {
    newsEl.innerHTML = D.news.slice(0, 3).map((n, i) => `
      <div class="news-card reveal stagger-${i + 1}">
        <div class="news-card-img">${n.icon}</div>
        <div class="news-card-body">
          <div class="news-card-tag">${n.tag}</div>
          <div class="news-card-title">${n.title}</div>
          <div class="news-card-date">${n.date}</div>
        </div>
      </div>
    `).join('');
    observeReveal(newsEl);
  }

  // Hero search
  const heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('input', onHeroSearchInput);
    heroSearch.addEventListener('keydown', e => { if (e.key === 'Enter') doHeroSearch(); });
  }
}

/* ──────────────────────────────────────────────
   GLOBAL SEARCH
──────────────────────────────────────────────── */
function buildSearchIndex() {
  const D = window.DATA;
  const results = [];
  D.brands.forEach(b => results.push({ type: 'Brand', icon: b.icon, name: b.name, meta: b.country + ' · ' + b.models.length + ' models', action: () => showPage('brand-detail', b.id) }));
  D.models.forEach(m => results.push({ type: 'Model', icon: m.icon, name: m.brandName + ' ' + m.name, meta: m.type + ' · ' + m.price, action: () => showPage('model-detail', m.id) }));
  D.technologies.forEach(t => results.push({ type: 'Technology', icon: t.icon, name: t.name, meta: t.brandName + ' · ' + t.category, action: () => showPage('tech-detail', t.id) }));
  D.guides.forEach(g => results.push({ type: 'Guide', icon: g.icon, name: g.title, meta: g.desc.substring(0, 60) + '…', action: () => showPage('guide-detail', g.id) }));
  D.news.forEach(n => results.push({ type: 'News', icon: n.icon, name: n.title, meta: n.date + ' · ' + n.tag, action: null }));
  return results;
}

let searchIndex = null;

function getSearchIndex() {
  if (!searchIndex) searchIndex = buildSearchIndex();
  return searchIndex;
}

function searchAll(query) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return getSearchIndex().filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.meta.toLowerCase().includes(q) ||
    item.type.toLowerCase().includes(q)
  ).slice(0, 12);
}

function onHeroSearchInput() {
  const q = document.getElementById('heroSearch').value;
  const dropdown = document.getElementById('heroDropdown');
  const results = searchAll(q);
  if (!results.length || q.length < 2) {
    dropdown.classList.remove('visible');
    return;
  }
  dropdown.innerHTML = results.map(r => `
    <div class="search-result-item" onclick="handleSearchResult(this)" data-name="${r.name}" data-type="${r.type}">
      <span class="search-result-icon">${r.icon}</span>
      <div>
        <div class="search-result-name">${r.name}</div>
        <div class="search-result-meta">${r.type} · ${r.meta}</div>
      </div>
    </div>
  `).join('');
  dropdown.classList.add('visible');
}

function handleSearchResult(el) {
  const name = el.dataset.name;
  const item = getSearchIndex().find(i => i.name === name);
  if (item && item.action) {
    document.getElementById('heroDropdown').classList.remove('visible');
    document.getElementById('heroSearch').value = '';
    item.action();
  }
}

function doHeroSearch() {
  const q = document.getElementById('heroSearch').value.trim();
  if (!q) return;
  document.getElementById('heroDropdown').classList.remove('visible');
  showPage('search', q);
}

function doSearchPage() {
  const q = document.getElementById('searchPageInput').value.trim();
  if (!q) return;
  renderSearchPage(q);
}

function renderSearchPage(query) {
  if (query) document.getElementById('searchPageInput').value = query;

  const titleEl = document.getElementById('searchResultsTitle');
  const contentEl = document.getElementById('searchResultsContent');

  if (!query || query.length < 2) {
    titleEl.textContent = 'Search';
    contentEl.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><div class="empty-state-title">Enter a search term</div><div class="empty-state-sub">Search brands, models, technologies, guides, and news.</div></div>';
    return;
  }

  const results = searchAll(query);
  titleEl.innerHTML = `Search: <em>${query}</em>`;

  if (!results.length) {
    contentEl.innerHTML = '<div class="empty-state"><div class="empty-state-icon">😕</div><div class="empty-state-title">No Results Found</div><div class="empty-state-sub">Try a different keyword — brand name, model, or technology.</div></div>';
    return;
  }

  // Group by type
  const groups = {};
  results.forEach(r => {
    if (!groups[r.type]) groups[r.type] = [];
    groups[r.type].push(r);
  });

  let html = '';
  Object.keys(groups).forEach(type => {
    html += `<div style="margin-bottom:36px;">
      <div class="section-label" style="margin-bottom:16px;">${type}s</div>
      <div class="grid-auto">`;
    groups[type].forEach(r => {
      html += `
        <div class="card" style="padding:20px; cursor:${r.action ? 'pointer' : 'default'};" onclick="${r.action ? `(${r.action.toString()})()` : ''}">
          <div style="font-size:2rem; margin-bottom:10px;">${r.icon}</div>
          <div style="font-family:var(--font-ui); font-weight:800; font-size:0.95rem; margin-bottom:6px;">${r.name}</div>
          <div style="font-size:0.8rem; color:var(--text-2);">${r.meta}</div>
          <div style="font-size:0.7rem; color:var(--red); margin-top:8px; font-family:var(--font-ui); font-weight:700; letter-spacing:0.1em; text-transform:uppercase;">${r.type}</div>
        </div>`;
    });
    html += '</div></div>';
  });

  contentEl.innerHTML = html;

  // Re-attach click handlers (avoiding eval)
  const D = window.DATA;
  const items = results;
  contentEl.querySelectorAll('[onclick]').forEach((el, i) => {
    el.removeAttribute('onclick');
    const item = items[i];
    if (item && item.action) el.addEventListener('click', item.action);
  });
}

/* ──────────────────────────────────────────────
   BRANDS PAGE
──────────────────────────────────────────────── */
let brandCountryFilter = 'all';

function renderBrandsPage() {
  const D = window.DATA;
  const countries = [...new Set(D.brands.map(b => b.country))];

  // Country filter pills
  const filterEl = document.getElementById('brandCountryFilter');
  filterEl.innerHTML = `<button class="pill ${brandCountryFilter === 'all' ? 'active' : ''}" onclick="setBrandCountry('all')">All</button>` +
    countries.map(c => `<button class="pill ${brandCountryFilter === c ? 'active' : ''}" onclick="setBrandCountry('${c}')">${c}</button>`).join('');

  filterBrands();
}

function setBrandCountry(country) {
  brandCountryFilter = country;
  renderBrandsPage();
}

function filterBrands() {
  const D = window.DATA;
  const filtered = brandCountryFilter === 'all' ? D.brands : D.brands.filter(b => b.country === brandCountryFilter);
  const grid = document.getElementById('brandsGrid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🏷️</div><div class="empty-state-title">No Brands Found</div></div>';
    return;
  }
  grid.innerHTML = filtered.map((b, i) => `
    <div class="brand-card reveal stagger-${(i % 8) + 1}" onclick="showPage('brand-detail','${b.id}')">
      <div class="brand-card-icon">${b.icon}</div>
      <div class="brand-card-name">${b.name}</div>
      <div class="brand-card-origin">${b.country} · Est. ${b.founded}</div>
      <div class="brand-card-models">${b.models.length} models available</div>
      <div style="margin-top:12px;">
        <span class="badge badge-dim">${b.country}</span>
      </div>
    </div>
  `).join('');
  observeReveal(grid);
}

/* ──────────────────────────────────────────────
   BRAND DETAIL PAGE
──────────────────────────────────────────────── */
function renderBrandDetail(brandId) {
  const D = window.DATA;
  const brand = D.brands.find(b => b.id === brandId);
  if (!brand) {
    document.getElementById('brandDetailContent').innerHTML = '<div class="section container"><div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-title">Brand Not Found</div></div></div>';
    return;
  }

  // Get models for this brand
  const brandModels = D.models.filter(m => m.brand === brand.id);

  let html = `
    <!-- Detail Hero -->
    <div class="detail-hero">
      <div class="container">
        <button class="back-btn" onclick="showPage('brands')">All Brands</button>
        <div class="detail-hero-grid">
          <div class="detail-hero-visual">${brand.icon}</div>
          <div>
            <div class="detail-hero-eyebrow">
              <span class="badge badge-dim">${brand.country}</span>
              <span class="badge badge-dim">Est. ${brand.founded}</span>
              ${brand.origin ? `<span class="badge badge-red">${brand.origin}</span>` : ''}
            </div>
            <h1 class="detail-hero-title">${brand.name}</h1>
            ${brand.slogan ? `<p style="font-family:var(--font-ui);font-style:italic;color:var(--text-2);margin-bottom:14px;">"${brand.slogan}"</p>` : ''}
            <p class="detail-hero-desc">${brand.desc || ''}</p>
            <div class="detail-hero-actions">
              <button class="btn btn-primary" onclick="showBrandModels('${brand.id}')">View ${brand.name} Models (${brandModels.length})</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="section">
      <div class="container">
        <div class="tab-bar">
          <button class="tab-btn active" onclick="switchTab(this,'bd-overview')">Overview</button>
          <button class="tab-btn" onclick="switchTab(this,'bd-specs')">Quick Facts</button>
          <button class="tab-btn" onclick="switchTab(this,'bd-proscons')">Pros & Cons</button>
          <button class="tab-btn" onclick="switchTab(this,'bd-models')">Models (${brandModels.length})</button>
        </div>

        <!-- Overview tab -->
        <div class="tab-panel active" id="bd-overview">
          ${brand.reputation ? `<div class="info-box"><strong>Reputation:</strong> ${brand.reputation}</div>` : ''}
          ${brand.history ? `<h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-2);margin-bottom:12px;margin-top:24px;">History</h3><p style="font-size:0.9rem;color:var(--text-2);line-height:1.75;">${brand.history}</p>` : ''}
          ${brand.reliability ? `<h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-2);margin-bottom:12px;margin-top:24px;">Reliability</h3><p style="font-size:0.9rem;color:var(--text-2);line-height:1.75;">${brand.reliability}</p>` : ''}
        </div>

        <!-- Specs tab -->
        <div class="tab-panel" id="bd-specs">
          <table class="spec-table">
            <tbody>
              ${renderSpecRow('Brand', brand.name)}
              ${renderSpecRow('Country', brand.country)}
              ${renderSpecRow('Founded', brand.founded)}
              ${renderSpecRow('Origin', brand.origin)}
              ${renderSpecRow('Slogan', brand.slogan)}
              ${renderSpecRow('Price Range', brand.priceRange)}
              ${renderSpecRow('Fuel Efficiency', brand.fuelEfficiency)}
              ${renderSpecRow('Models Available', brandModels.length + ' in PH market')}
            </tbody>
          </table>
        </div>

        <!-- Pros/Cons tab -->
        <div class="tab-panel" id="bd-proscons">
          ${renderProsConsBox(brand.pros, brand.cons)}
        </div>

        <!-- Models tab -->
        <div class="tab-panel" id="bd-models">
          <div class="grid-auto">
            ${brandModels.map((m, i) => buildModelCard(m, i)).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('brandDetailContent').innerHTML = html;
  observeReveal(document.getElementById('brandDetailContent'));
}

function showBrandModels(brandId) {
  showPage('models');
  setTimeout(() => {
    // Set brand filter
    setModelBrandFilter(brandId);
  }, 100);
}

/* ──────────────────────────────────────────────
   MODELS PAGE
──────────────────────────────────────────────── */
let modelFilters = { category: 'all', fuel: 'all', brand: 'all', search: '', sort: 'name' };

function renderModelsPage() {
  const D = window.DATA;

  // Build category pills
  const cats = ['all', ...new Set(D.models.map(m => m.category))];
  document.getElementById('categoryFilter').innerHTML =
    cats.map(c => `<button class="pill ${modelFilters.category === c ? 'active' : ''}" onclick="setModelCategory('${c}')">${c === 'all' ? 'All Types' : ucwords(c)}</button>`).join('');

  // Build fuel type pills
  const fuels = ['all', ...new Set(D.models.map(m => m.fuelType))];
  document.getElementById('fuelFilter').innerHTML =
    fuels.map(f => `<button class="pill ${modelFilters.fuel === f ? 'active' : ''}" onclick="setModelFuel('${f}')">${f === 'all' ? 'All Fuels' : capitalize(f)}</button>`).join('');

  // Brand pills
  const brands = ['all', ...new Set(D.models.map(m => m.brand))];
  document.getElementById('modelBrandFilter').innerHTML =
    brands.map(b => {
      const brandObj = D.brands.find(br => br.id === b);
      const label = b === 'all' ? 'All Brands' : (brandObj ? brandObj.name : ucwords(b));
      return `<button class="pill ${modelFilters.brand === b ? 'active' : ''}" onclick="setModelBrandFilter('${b}')">${label}</button>`;
    }).join('');

  // Sync search input
  const searchInput = document.getElementById('modelsSearch');
  if (searchInput && modelFilters.search) searchInput.value = modelFilters.search;

  filterModels();
}

function setModelCategory(cat) {
  modelFilters.category = cat;
  renderModelsPage();
}

function setModelFuel(fuel) {
  modelFilters.fuel = fuel;
  renderModelsPage();
}

function setModelBrandFilter(brand) {
  modelFilters.brand = brand;
  renderModelsPage();
}

function filterModels() {
  const D = window.DATA;
  const searchVal = (document.getElementById('modelsSearch') ? document.getElementById('modelsSearch').value.toLowerCase() : '');
  const sortVal = (document.getElementById('modelsSort') ? document.getElementById('modelsSort').value : 'name');

  modelFilters.search = searchVal;
  modelFilters.sort = sortVal;

  let filtered = D.models.filter(m => {
    const catOk   = modelFilters.category === 'all' || m.category === modelFilters.category;
    const fuelOk  = modelFilters.fuel === 'all' || m.fuelType === modelFilters.fuel;
    const brandOk = modelFilters.brand === 'all' || m.brand === modelFilters.brand;
    const searchOk = !searchVal || (m.name.toLowerCase().includes(searchVal) || m.brandName.toLowerCase().includes(searchVal) || (m.type && m.type.toLowerCase().includes(searchVal)));
    return catOk && fuelOk && brandOk && searchOk;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (sortVal === 'price-asc')  return (a.priceMin || 0) - (b.priceMin || 0);
    if (sortVal === 'price-desc') return (b.priceMin || 0) - (a.priceMin || 0);
    if (sortVal === 'brand')      return a.brandName.localeCompare(b.brandName);
    return a.name.localeCompare(b.name);
  });

  const grid = document.getElementById('modelsGrid');
  const countEl = document.getElementById('modelsCount');
  if (countEl) countEl.textContent = `Showing ${filtered.length} of ${D.models.length} models.`;

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🚗</div><div class="empty-state-title">No Models Found</div><div class="empty-state-sub">Try adjusting your filters or search term.</div></div>';
    return;
  }

  grid.innerHTML = filtered.map((m, i) => buildModelCard(m, i)).join('');
  observeReveal(grid);
}

/* ──────────────────────────────────────────────
   MODEL DETAIL PAGE
──────────────────────────────────────────────── */
function renderModelDetail(modelId) {
  const D = window.DATA;
  const model = D.models.find(m => m.id === modelId);
  if (!model) {
    document.getElementById('modelDetailContent').innerHTML = '<div class="section container"><div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-title">Model Not Found</div></div></div>';
    return;
  }

  const brand = D.brands.find(b => b.id === model.brand);

  // Related models (same brand)
  const related = D.models.filter(m => m.brand === model.brand && m.id !== model.id).slice(0, 3);

  let html = `
    <!-- Detail Hero -->
    <div class="detail-hero">
      <div class="container">
        <button class="back-btn" onclick="showPage('models')">All Models</button>
        <div class="detail-hero-grid">
          <div class="detail-hero-visual">${model.icon}</div>
          <div>
            <div class="detail-hero-eyebrow">
              ${fuelBadge(model.fuelType)}
              ${categoryBadge(model.category)}
              ${model.featured ? '<span class="badge badge-gold">⭐ Featured</span>' : ''}
              ${brand ? `<button class="badge badge-red" onclick="showPage('brand-detail','${brand.id}')" style="cursor:pointer;">${brand.name}</button>` : ''}
            </div>
            <h1 class="detail-hero-title">${model.brandName} ${model.name}</h1>
            <div class="detail-hero-price">
              <div class="price-tag">${model.price}</div>
              <div class="price-sub">Starting at ₱${Number(model.priceMin).toLocaleString()}</div>
            </div>
            <p class="detail-hero-desc">${model.desc || ''}</p>
            <div class="detail-hero-actions">
              <button class="btn btn-primary" onclick="addToCompare('${model.id}')">⚖️ Add to Compare</button>
              ${brand ? `<button class="btn btn-ghost" onclick="showPage('brand-detail','${brand.id}')">View ${brand.name}</button>` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Body Tabs -->
    <div class="section">
      <div class="container">
        <div class="tab-bar">
          <button class="tab-btn active" onclick="switchTab(this,'md-overview')">Overview</button>
          <button class="tab-btn" onclick="switchTab(this,'md-specs')">Specs</button>
          <button class="tab-btn" onclick="switchTab(this,'md-safety')">Safety</button>
          <button class="tab-btn" onclick="switchTab(this,'md-proscons')">Pros & Cons</button>
          ${model.bestFor ? `<button class="tab-btn" onclick="switchTab(this,'md-bestfor')">Best For</button>` : ''}
        </div>

        <!-- Overview -->
        <div class="tab-panel active" id="md-overview">
          ${model.useCase ? `<div class="info-box"><strong>Best Use Case:</strong> ${model.useCase}</div>` : ''}
          <div class="grid-2" style="margin-bottom:28px;">
            <div>
              <h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-2);margin-bottom:14px;">Key Numbers</h3>
              <table class="spec-table">
                <tbody>
                  ${renderSpecRow('Engine', model.engine)}
                  ${renderSpecRow('Power', model.hp)}
                  ${renderSpecRow('Torque', model.torque)}
                  ${renderSpecRow('Fuel Economy', model.fuel)}
                  ${renderSpecRow('Seating', model.seats ? model.seats + ' seats' : undefined)}
                  ${renderSpecRow('Ground Clearance', model.groundClearance)}
                </tbody>
              </table>
            </div>
            <div>
              <h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-2);margin-bottom:14px;">Description</h3>
              <p style="font-size:0.9rem;color:var(--text-2);line-height:1.75;">${model.desc || ''}</p>
            </div>
          </div>
        </div>

        <!-- Specs tab -->
        <div class="tab-panel" id="md-specs">
          <table class="spec-table">
            <tbody>
              ${renderSpecRow('Brand', model.brandName)}
              ${renderSpecRow('Model', model.name)}
              ${renderSpecRow('Type', model.type)}
              ${renderSpecRow('Category', model.category ? ucwords(model.category) : undefined)}
              ${renderSpecRow('Price Range', model.price)}
              ${renderSpecRow('Engine', model.engine)}
              ${renderSpecRow('Displacement', model.displacement)}
              ${renderSpecRow('Power Output', model.hp)}
              ${renderSpecRow('Torque', model.torque)}
              ${renderSpecRow('Transmission', model.transmission)}
              ${renderSpecRow('Fuel Economy', model.fuel)}
              ${renderSpecRow('Fuel Type', model.fuelType ? capitalize(model.fuelType) : undefined)}
              ${renderSpecRow('Seating Capacity', model.seats ? model.seats + ' seats' : undefined)}
              ${renderSpecRow('Ground Clearance', model.groundClearance)}
              ${renderSpecRow('Dimensions (L×W×H)', model.dimensions)}
            </tbody>
          </table>
        </div>

        <!-- Safety tab -->
        <div class="tab-panel" id="md-safety">
          ${model.safety && model.safety.length ? `
            <h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-2);margin-bottom:18px;">Safety Features</h3>
            <div class="grid-2">
              ${model.safety.map(s => `
                <div style="display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--border);">
                  <span style="color:var(--green);margin-top:2px;">✔</span>
                  <span style="font-size:0.88rem;color:var(--text-2);">${s}</span>
                </div>
              `).join('')}
            </div>
          ` : '<div class="empty-state"><div class="empty-state-icon">🛡️</div><div class="empty-state-title">Safety info not available</div></div>'}
        </div>

        <!-- Pros / Cons tab -->
        <div class="tab-panel" id="md-proscons">
          ${renderProsConsBox(model.pros, model.cons)}
        </div>

        <!-- Best For tab -->
        ${model.bestFor ? `
        <div class="tab-panel" id="md-bestfor">
          <h3 style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-2);margin-bottom:18px;">This Car Is Best For</h3>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            ${model.bestFor.map(bf => `<span class="badge badge-red" style="padding:8px 16px;font-size:0.78rem;">✓ ${bf}</span>`).join('')}
          </div>
        </div>
        ` : ''}

      </div>
    </div>

    <!-- Related Models -->
    ${related.length ? `
    <div class="section section-sm" style="background:var(--black-2);border-top:1px solid var(--border);">
      <div class="container">
        <div class="section-label">Same Brand</div>
        <h2 class="section-title" style="font-size:2rem;">More from <em>${model.brandName}</em></h2>
        <div class="grid-3">
          ${related.map((m, i) => buildModelCard(m, i)).join('')}
        </div>
      </div>
    </div>` : ''}
  `;

  document.getElementById('modelDetailContent').innerHTML = html;
  observeReveal(document.getElementById('modelDetailContent'));
}

function addToCompare(modelId) {
  if (favs.includes(modelId)) {
    showToast('Already in compare list. Go to Compare page.');
    return;
  }
  if (favs.length >= 3) {
    showToast('Compare list is full (max 3). Remove one first.');
    return;
  }
  favs.push(modelId);
  showToast('Added to compare! Click Compare in the nav to compare.');
}

/* ──────────────────────────────────────────────
   COMPARE PAGE
──────────────────────────────────────────────── */
function renderComparePage() {
  const D = window.DATA;
  const selectors = document.getElementById('compareSelectors');

  let html = '';
  for (let i = 0; i < 3; i++) {
    const selectedId = favs[i] || '';
    const selectedModel = selectedId ? D.models.find(m => m.id === selectedId) : null;

    html += `
      <div class="compare-slot ${selectedModel ? 'filled' : ''}" id="compareSlot${i}">
        <div class="compare-slot-icon">${selectedModel ? selectedModel.icon : '+'}</div>
        <div class="compare-slot-label">${selectedModel ? selectedModel.brandName + ' ' + selectedModel.name : 'Car ' + (i + 1)}</div>
        <select onchange="setCompareSlot(${i}, this.value)" style="margin-top:8px; width:100%; background:var(--surface-2); border:1px solid var(--border); color:var(--text); font-family:var(--font-body); font-size:0.82rem; padding:9px 12px; border-radius:var(--r); outline:none; cursor:pointer;">
          <option value="">— Select a car —</option>
          ${D.models.map(m => `<option value="${m.id}" ${m.id === selectedId ? 'selected' : ''}>${m.brandName} ${m.name} (${m.type})</option>`).join('')}
        </select>
        ${selectedModel ? `<button class="btn btn-ghost btn-sm" style="margin-top:6px;" onclick="removeCompareSlot(${i})">Remove</button>` : ''}
      </div>
    `;
  }
  selectors.innerHTML = html;

  // Auto-build table if 2+ selected
  if (favs.filter(Boolean).length >= 2) {
    buildComparisonTable();
  } else {
    document.getElementById('compareResult').innerHTML = '';
  }
}

function setCompareSlot(index, modelId) {
  favs[index] = modelId || null;
  favs = favs.filter(Boolean);
  renderComparePage();
}

function removeCompareSlot(index) {
  favs.splice(index, 1);
  renderComparePage();
}

function clearComparison() {
  favs = [];
  renderComparePage();
  document.getElementById('compareResult').innerHTML = '';
}

function buildComparisonTable() {
  const D = window.DATA;
  const selected = favs.filter(Boolean).map(id => D.models.find(m => m.id === id)).filter(Boolean);

  if (selected.length < 2) {
    document.getElementById('compareResult').innerHTML = '<div class="info-box"><strong>Select at least 2 cars</strong> to compare them side-by-side.</div>';
    return;
  }

  const specs = [
    { label: 'Brand',             key: m => m.brandName },
    { label: 'Model',             key: m => m.name },
    { label: 'Type',              key: m => m.type },
    { label: 'Fuel Type',         key: m => capitalize(m.fuelType || '') },
    { label: 'Price Range',       key: m => m.price },
    { label: 'Starting Price',    key: m => '₱' + Number(m.priceMin).toLocaleString(), numKey: m => m.priceMin },
    { label: 'Engine',            key: m => m.engine },
    { label: 'Displacement',      key: m => m.displacement },
    { label: 'Power',             key: m => m.hp },
    { label: 'Torque',            key: m => m.torque },
    { label: 'Transmission',      key: m => m.transmission },
    { label: 'Fuel Economy',      key: m => m.fuel },
    { label: 'Seating',           key: m => m.seats ? m.seats + ' seats' : '—', numKey: m => m.seats },
    { label: 'Ground Clearance',  key: m => m.groundClearance, numKey: m => parseInt(m.groundClearance) },
    { label: 'Dimensions (LxWxH)',key: m => m.dimensions },
    { label: 'Airbags / Safety',  key: m => m.safety ? m.safety[0] : '—' },
  ];

  let html = `
    <div style="overflow-x:auto;">
      <table class="compare-result-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${selected.map(m => `<th>${m.brandName} ${m.name}</th>`).join('')}
          </tr>
          <tr>
            <th></th>
            ${selected.map(m => `<th style="font-size:2rem;padding:10px;">${m.icon}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${specs.map(spec => {
            const values = selected.map(m => spec.key(m) || '—');
            let winnerIdx = -1;
            if (spec.numKey) {
              const nums = selected.map(m => spec.numKey(m) || 0);
              const specLabel = spec.label.toLowerCase();
              // Higher is better for: seats, clearance, power
              // Lower is better for: price
              const higherBetter = !specLabel.includes('price');
              const best = higherBetter ? Math.max(...nums) : Math.min(...nums);
              if (nums.filter(n => n === best).length === 1) winnerIdx = nums.indexOf(best);
            }
            return `
              <tr>
                <td>${spec.label}</td>
                ${values.map((v, i) => {
                  let cls = '';
                  if (winnerIdx !== -1) cls = i === winnerIdx ? 'compare-winner' : 'compare-loser';
                  return `<td class="${cls}">${v}</td>`;
                }).join('')}
              </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <!-- Safety comparison -->
    <div style="margin-top:40px;">
      <div class="section-label" style="margin-bottom:20px;">Safety Features Comparison</div>
      <div style="display:grid; grid-template-columns:${selected.map(() => '1fr').join(' ')}; gap:18px;">
        ${selected.map(m => `
          <div class="card" style="padding:20px;">
            <div style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:14px;color:var(--red);">${m.brandName} ${m.name}</div>
            ${(m.safety || []).map(s => `<div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:8px;font-size:0.82rem;color:var(--text-2);"><span style="color:var(--green);">✔</span>${s}</div>`).join('')}
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Pros/Cons comparison -->
    <div style="margin-top:40px;">
      <div class="section-label" style="margin-bottom:20px;">Pros & Cons</div>
      <div style="display:grid; grid-template-columns:${selected.map(() => '1fr').join(' ')}; gap:18px;">
        ${selected.map(m => `
          <div>
            <div style="font-family:var(--font-ui);font-weight:800;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:12px;color:var(--red);">${m.brandName} ${m.name}</div>
            ${renderProsConsBox(m.pros, m.cons)}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('compareResult').innerHTML = html;
}

/* ──────────────────────────────────────────────
   TECHNOLOGIES PAGE
──────────────────────────────────────────────── */
let techCategoryFilter = 'all';

function renderTechPage() {
  const D = window.DATA;
  const cats = ['all', ...new Set(D.technologies.map(t => t.category))];

  document.getElementById('techCategoryFilter').innerHTML =
    cats.map(c => `<button class="pill ${techCategoryFilter === c ? 'active' : ''}" onclick="setTechCategory('${c}')">${c === 'all' ? 'All Categories' : c}</button>`).join('');

  filterTech();
}

function setTechCategory(cat) {
  techCategoryFilter = cat;
  renderTechPage();
}

function filterTech() {
  const D = window.DATA;
  const filtered = techCategoryFilter === 'all' ? D.technologies : D.technologies.filter(t => t.category === techCategoryFilter);
  const grid = document.getElementById('techGrid');

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">⚡</div><div class="empty-state-title">No Technologies Found</div></div>';
    return;
  }

  grid.innerHTML = filtered.map((t, i) => `
    <div class="tech-card reveal stagger-${(i % 8) + 1}" onclick="showPage('tech-detail','${t.id}')">
      <div class="tech-card-icon">${t.icon}</div>
      <div class="tech-card-brand">${t.brandName} · ${t.category}</div>
      <div class="tech-card-name">${t.name}</div>
      <div class="tech-card-desc">${t.shortDesc}</div>
    </div>
  `).join('');
  observeReveal(grid);
}

/* ──────────────────────────────────────────────
   TECHNOLOGY DETAIL
──────────────────────────────────────────────── */
function renderTechDetail(techId) {
  const D = window.DATA;
  const tech = D.technologies.find(t => t.id === techId);
  if (!tech) {
    document.getElementById('techDetailContent').innerHTML = '<div class="section container"><div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-title">Technology Not Found</div></div></div>';
    return;
  }

  let html = `
    <div class="detail-hero">
      <div class="container">
        <button class="back-btn" onclick="showPage('technologies')">All Technologies</button>
        <div class="tech-detail-grid">
          <div class="tech-visual">${tech.icon}</div>
          <div>
            <div class="detail-hero-eyebrow">
              <span class="badge badge-red">${tech.category}</span>
              <span class="badge badge-dim">${tech.brandName}</span>
            </div>
            <h1 class="detail-hero-title">${tech.name}</h1>
            <p class="detail-hero-desc">${tech.desc}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div class="grid-2">
          <!-- How it works -->
          <div>
            <div class="section-label" style="margin-bottom:14px;">How It Works</div>
            <div class="card" style="padding:24px;">
              <p style="font-size:0.9rem;color:var(--text-2);line-height:1.8;">${tech.howItWorks}</p>
            </div>
          </div>

          <!-- Benefits -->
          <div>
            <div class="section-label" style="margin-bottom:14px;">Key Benefits</div>
            <div class="card" style="padding:24px;">
              ${(tech.benefits || []).map(b => `
                <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px;">
                  <span style="color:var(--green);flex-shrink:0;">✔</span>
                  <span style="font-size:0.88rem;color:var(--text-2);">${b}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Models using this tech -->
        ${tech.models ? `
        <div style="margin-top:36px;">
          <div class="section-label" style="margin-bottom:14px;">Available On</div>
          <div class="info-box">
            <strong>Models:</strong> ${Array.isArray(tech.models) ? tech.models.join(', ') : tech.models}
          </div>
        </div>` : ''}

        <!-- Related models from this brand -->
        <div style="margin-top:40px;">
          <div class="section-label" style="margin-bottom:16px;">Explore ${tech.brandName} Models</div>
          <div class="grid-3">
            ${D.models.filter(m => m.brand === tech.brand).slice(0, 3).map((m, i) => buildModelCard(m, i)).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('techDetailContent').innerHTML = html;
  observeReveal(document.getElementById('techDetailContent'));
}

/* ──────────────────────────────────────────────
   GUIDES PAGE
──────────────────────────────────────────────── */
function renderGuidesPage() {
  const D = window.DATA;
  const grid = document.getElementById('guidesGrid');

  grid.innerHTML = D.guides.map((g, i) => `
    <div class="guide-card reveal stagger-${(i % 8) + 1}" onclick="showPage('guide-detail','${g.id}')">
      <span class="guide-card-icon">${g.icon}</span>
      <div class="guide-card-title">${g.title}</div>
      <div class="guide-card-desc">${g.desc}</div>
      <div class="guide-card-cta">Read Guide →</div>
    </div>
  `).join('');

  observeReveal(grid);
}

/* ──────────────────────────────────────────────
   GUIDE DETAIL
──────────────────────────────────────────────── */
function renderGuideDetail(guideId) {
  const D = window.DATA;
  const guide = D.guides.find(g => g.id === guideId);
  if (!guide) {
    document.getElementById('guideDetailContent').innerHTML = '<div class="section container"><div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-title">Guide Not Found</div></div></div>';
    return;
  }

  // Other guides for sidebar
  const otherGuides = D.guides.filter(g => g.id !== guide.id);

  let html = `
    <div class="detail-hero">
      <div class="container">
        <button class="back-btn" onclick="showPage('guides')">All Guides</button>
        <div style="font-size:4rem; margin-bottom:20px;">${guide.icon}</div>
        <h1 class="detail-hero-title" style="max-width:800px;">${guide.title}</h1>
        <p class="detail-hero-desc">${guide.desc}</p>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div style="display:grid; grid-template-columns:2fr 1fr; gap:48px; align-items:start;">

          <!-- Content -->
          <div>
            <div class="card" style="padding:36px;">
              <div class="guide-content" style="font-size:0.92rem; color:var(--text-2); line-height:1.8;">
                ${guide.content}
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div style="position:sticky; top:calc(var(--nav-height) + 20px);">
            <div class="section-label" style="margin-bottom:14px;">Other Guides</div>
            ${otherGuides.map(g => `
              <div class="guide-card" style="margin-bottom:14px;" onclick="showPage('guide-detail','${g.id}')">
                <span class="guide-card-icon" style="font-size:1.5rem;margin-bottom:8px;">${g.icon}</span>
                <div class="guide-card-title" style="font-size:0.82rem;">${g.title}</div>
              </div>
            `).join('')}
          </div>

        </div>
      </div>
    </div>
  `;

  document.getElementById('guideDetailContent').innerHTML = html;

  // Style injected HTML guide content
  const guideContent = document.querySelector('.guide-content');
  if (guideContent) {
    guideContent.querySelectorAll('h3').forEach(h => {
      h.style.cssText = 'font-family:var(--font-ui);font-weight:800;font-size:0.85rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text);margin:24px 0 10px;';
    });
    guideContent.querySelectorAll('p').forEach(p => {
      p.style.marginBottom = '14px';
    });
    guideContent.querySelectorAll('.guide-list li').forEach(li => {
      li.style.cssText = 'padding:6px 0; border-bottom:1px solid var(--border); font-size:0.88rem;';
    });
    guideContent.querySelectorAll('ul').forEach(ul => {
      ul.style.marginBottom = '14px';
    });
    guideContent.querySelectorAll('strong').forEach(s => {
      s.style.color = 'var(--text)';
    });
  }

  observeReveal(document.getElementById('guideDetailContent'));
}

/* ──────────────────────────────────────────────
   FAQ PAGE
──────────────────────────────────────────────── */
function renderFAQPage() {
  const D = window.DATA;
  const accordion = document.getElementById('faqAccordion');

  accordion.innerHTML = D.faqs.map((faq, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}">
      <button class="faq-q" onclick="toggleFAQ(this)">
        <span>${faq.q}</span>
        <span class="faq-chevron">▾</span>
      </button>
      <div class="faq-a" ${i === 0 ? 'style="display:block;"' : ''}>
        ${faq.a}
      </div>
    </div>
  `).join('');
}

function toggleFAQ(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-a').style.display = 'none';
  });

  // Toggle clicked
  if (!isOpen) {
    item.classList.add('open');
    item.querySelector('.faq-a').style.display = 'block';
  }
}

/* ──────────────────────────────────────────────
   NEWS PAGE
──────────────────────────────────────────────── */
function renderNewsPage() {
  const D = window.DATA;
  const grid = document.getElementById('newsGrid');

  grid.innerHTML = D.news.map((n, i) => `
    <div class="news-card reveal stagger-${(i % 6) + 1}">
      <div class="news-card-img">${n.icon}</div>
      <div class="news-card-body">
        <div class="news-card-tag">${n.tag}</div>
        <div class="news-card-title">${n.title}</div>
        <div style="font-size:0.86rem; color:var(--text-2); margin-bottom:10px; line-height:1.65;">${n.preview}</div>
        <div class="news-card-date">📅 ${n.date}</div>
      </div>
    </div>
  `).join('');

  observeReveal(grid);
}

/* ──────────────────────────────────────────────
   TABS
──────────────────────────────────────────────── */
function switchTab(btn, panelId) {
  // Deactivate all tabs and panels in scope
  const tabBar = btn.closest('.tab-bar');
  tabBar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  // Hide all sibling tab panels
  const container = tabBar.nextElementSibling.closest ? tabBar.parentElement : tabBar.parentNode;
  container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

  btn.classList.add('active');
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');
}

/* ──────────────────────────────────────────────
   PARTS ANATOMY PAGE (integrated into Tech as bonus)
  Not a standalone page, but referenced via tech page
──────────────────────────────────────────────── */

/* ──────────────────────────────────────────────
   KEYBOARD SHORTCUTS
──────────────────────────────────────────────── */
document.addEventListener('keydown', e => {
  // Close dropdowns on Escape
  if (e.key === 'Escape') {
    document.getElementById('heroDropdown').classList.remove('visible');
    closeMobileMenu();
  }
});

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  const searchWrap = document.querySelector('.hero-search-wrap');
  if (searchWrap && !searchWrap.contains(e.target)) {
    const dropdown = document.getElementById('heroDropdown');
    if (dropdown) dropdown.classList.remove('visible');
  }
});

/* ──────────────────────────────────────────────
   INITIALISE
──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Ensure DATA is loaded
  if (typeof window.DATA === 'undefined') {
    console.error('Philippine Car Encyclopedia: data.js must be loaded before app.js');
    return;
  }

  initNav();
  showPage('home');

  // Handle all footer + any button [data-page] clicks
  document.body.addEventListener('click', e => {
    const el = e.target.closest('[data-page]');
    if (el && !el.classList.contains('nav-link') && !el.classList.contains('footer-link') && !el.classList.contains('btn')) return;
    if (el && el.dataset.page) {
      showPage(el.dataset.page);
    }
  });

  // Models search live
  const modelsSearch = document.getElementById('modelsSearch');
  if (modelsSearch) {
    modelsSearch.addEventListener('input', filterModels);
  }

  // Search page input enter
  const searchPageInput = document.getElementById('searchPageInput');
  if (searchPageInput) {
    searchPageInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') doSearchPage();
    });
  }

  console.log('🇵🇭 Philippine Car Encyclopedia — Loaded successfully.');
  console.log(`Data: ${window.DATA.brands.length} brands, ${window.DATA.models.length} models, ${window.DATA.technologies.length} technologies.`);
});
