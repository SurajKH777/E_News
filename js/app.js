/**
 * E-News | Modern Newspaper App
 * app.js — Main Application Logic
 */

'use strict';

// ─── State ────────────────────────────────────────────
const state = {
  articles: [],
  featured: null,
  breaking: [],
  activeCategory: 'All',
  searchQuery: '',
  isDark: false,
  searchOpen: false,
  mobileNavOpen: false,
};

// ─── DOM Refs ─────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const $$ = (sel, ctx = document) => ctx.querySelector(sel);
const $$$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ─── Utility: Debounce ────────────────────────────────
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ─── Utility: Get initials ────────────────────────────
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

// ─── Utility: Format date ────────────────────────────
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── Utility: Generate article body ──────────────────
function generateBody(article) {
  return `
    <p>${article.description}</p>
    <p>This is an in-depth analysis of the developments surrounding this story. 
    Our correspondent on the ground has confirmed multiple sources about the impact 
    this event is having on communities and policymakers across the region.</p>
    <p>Experts who spoke to E-News said the implications could be far-ranging. 
    "This is a watershed moment," said one senior analyst, who asked not to be named. 
    "The ramifications will be felt for years to come."</p>
    <p>The situation continues to evolve rapidly. E-News will provide updates as 
    more information becomes available. Stay tuned to our live coverage for the 
    latest developments.</p>
  `;
}

// ─── Load Data ────────────────────────────────────────
async function loadData() {
  try {
    showSkeletons();
    // Use embedded data (works with file:// and GitHub Pages)
    const data = getEmbeddedData();
    state.articles = data.articles;
    state.featured = data.featured;
    state.breaking = data.breaking;
    initApp();
  } catch (err) {
    console.error('Data load error:', err);
    showError();
  }
}

function getEmbeddedData() {
  // Embedded data — no external fetch needed
  return {
    "breaking": [
      "Breaking: Supreme Court issues landmark ruling on data privacy laws",
      "Breaking: ISRO successfully launches new satellite into orbit",
      "Breaking: India GDP growth revised upward to 7.2% for FY2026",
      "Breaking: Global AI summit begins in Geneva with 50 nations participating",
      "Breaking: Mumbai records highest temperature in 40 years"
    ],
    "featured": {
      "id": 1,
      "title": "India's Digital Revolution: How Technology Is Reshaping 1.4 Billion Lives",
      "description": "From UPI transactions crossing ₹20 trillion monthly to AI-driven healthcare reaching remote villages, India's digital transformation is being hailed as one of the most ambitious and inclusive tech revolutions the world has ever witnessed.",
      "category": "Tech",
      "author": "Priya Sharma",
      "date": "2026-03-27",
      "readTime": "8 min read",
      "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
      "tags": ["Digital India", "Technology", "Economy"]
    },
    "articles": [
      { "id": 2, "title": "ChatGPT-5 Unveiled: OpenAI Claims 'Human-Level Reasoning' Achieved", "description": "OpenAI's latest model demonstrates unprecedented capabilities in mathematics, coding, and scientific reasoning, sparking fresh debate about the timeline to artificial general intelligence.", "category": "Tech", "author": "Rahul Mehta", "date": "2026-03-27", "readTime": "5 min read", "image": "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80", "tags": ["AI", "OpenAI", "Technology"] },
      { "id": 3, "title": "India Clinches Historic T20 Series Win Against Australia 4-1", "description": "Rohit Sharma's men put on a masterclass in the final T20I, chasing down 210 with 8 balls to spare, as Suryakumar Yadav smashed a breathtaking 94* off 42 balls.", "category": "Sports", "author": "Anil Kapoor", "date": "2026-03-27", "readTime": "4 min read", "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80", "tags": ["Cricket", "India", "T20"] },
      { "id": 4, "title": "Parliament Passes Landmark Climate Action Bill with ₹5 Lakh Crore Fund", "description": "The Climate Resilience and Green Transition Act 2026 sets binding targets for net-zero emissions by 2045, establishes a sovereign green fund, and mandates renewable energy at 70% of the grid by 2030.", "category": "India", "author": "Meera Nair", "date": "2026-03-27", "readTime": "6 min read", "image": "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80", "tags": ["Climate", "Parliament", "Policy"] },
      { "id": 5, "title": "Ukraine Peace Talks: US, EU, Russia Agree to 30-Day Ceasefire", "description": "In a dramatic diplomatic breakthrough, major world powers agreed to a temporary cessation of hostilities in Ukraine, with UN-monitored safe corridors to be established within 72 hours.", "category": "World", "author": "James O'Brien", "date": "2026-03-26", "readTime": "7 min read", "image": "https://images.unsplash.com/photo-1580130732478-4e339fb06393?w=800&q=80", "tags": ["Ukraine", "Diplomacy", "Peace"] },
      { "id": 6, "title": "Quantum Computing Milestone: IBM's 10,000-Qubit Processor Goes Live", "description": "IBM's Condor II processor marks a tenfold leap in qubit count, enabling simulations that were previously impossible, potentially revolutionizing drug discovery, materials science, and cryptography.", "category": "Tech", "author": "Dr. Sanjay Gupta", "date": "2026-03-26", "readTime": "6 min read", "image": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80", "tags": ["Quantum", "IBM", "Computing"] },
      { "id": 7, "title": "IPL 2026: Mumbai Indians Set New Record with 287 in 20 Overs", "description": "In the most explosive batting display in IPL history, Mumbai Indians posted an astronomical 287/3 against Rajasthan Royals, with Tilak Varma's 112* rewriting the record books.", "category": "Sports", "author": "Vivek Raj", "date": "2026-03-26", "readTime": "3 min read", "image": "https://images.unsplash.com/photo-1540747913346-19212a729a58?w=800&q=80", "tags": ["IPL", "Cricket", "Mumbai Indians"] },
      { "id": 8, "title": "Historic Verdict: Delhi High Court Orders Cleanup of Yamuna in 6 Months", "description": "In an unprecedented ruling with daily penalty clauses, the Delhi High Court has ordered state and central agencies to present an actionable Yamuna revival plan with measurable weekly targets.", "category": "India", "author": "Aditi Singh", "date": "2026-03-26", "readTime": "5 min read", "image": "https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=800&q=80", "tags": ["Delhi", "Environment", "Court"] },
      { "id": 9, "title": "China's Economy Stalls: GDP Growth Hits 15-Year Low of 3.1%", "description": "A combination of property sector collapse, youth unemployment crisis, and weakening global demand has pushed China's growth rate to its lowest since the 2008 financial crisis, rattling global markets.", "category": "World", "author": "Li Wei", "date": "2026-03-25", "readTime": "6 min read", "image": "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&q=80", "tags": ["China", "Economy", "Global Markets"] },
      { "id": 10, "title": "Apple Vision Pro 2 Launches at ₹2.5 Lakh: Here's What's New", "description": "Apple's second-generation spatial computing headset arrives with a dramatically lighter design, Neural Engine 5, and a new 'Collaborative Spaces' feature designed for enterprise workflows.", "category": "Tech", "author": "Neha Kapoor", "date": "2026-03-25", "readTime": "5 min read", "image": "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&q=80", "tags": ["Apple", "AR/VR", "Gadgets"] },
      { "id": 11, "title": "Neeraj Chopra Breaks World Record at Diamond League with 92.41m Throw", "description": "India's golden boy of athletics has done it again — a stunning 92.41m javelin throw in Doha not only won him the Diamond League opener but also set a new world record.", "category": "Sports", "author": "Suresh Menon", "date": "2026-03-25", "readTime": "4 min read", "image": "https://images.unsplash.com/photo-1562630638-b0346a0ae083?w=800&q=80", "tags": ["Athletics", "Neeraj Chopra", "World Record"] },
      { "id": 12, "title": "India Space Station: PM Announces ₹1.2 Lakh Crore Investment Plan", "description": "In a major policy announcement, the Prime Minister unveiled 'Bharatiya Antariksh Station', a fully Indian space station to be operational by 2034, with private sector partnership at its core.", "category": "India", "author": "Ravi Shankar", "date": "2026-03-24", "readTime": "7 min read", "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", "tags": ["ISRO", "Space", "India"] },
      { "id": 13, "title": "Gaza Reconstruction: $120B International Fund Announced at UN Summit", "description": "World leaders gathered at an emergency UN session have pledged unprecedented financial support for Gaza's reconstruction, with rigorous international oversight mechanisms built into the framework.", "category": "World", "author": "Sarah Mitchell", "date": "2026-03-24", "readTime": "6 min read", "image": "https://images.unsplash.com/photo-1592860519165-2f2e6c49a3c8?w=800&q=80", "tags": ["Gaza", "UN", "International"] },
      { "id": 14, "title": "Tesla's Optimus Robot Begins Mass Production: 100,000 Units Planned for 2026", "description": "Tesla's humanoid robot, Optimus Gen-3, has entered mass production at the Gigafactory Texas, with Elon Musk confirming initial batches will be deployed in Tesla's own factories before a commercial launch.", "category": "Tech", "author": "David Chen", "date": "2026-03-24", "readTime": "5 min read", "image": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80", "tags": ["Tesla", "Robotics", "AI"] },
      { "id": 15, "title": "Virat Kohli Announces Test Retirement After 200th Cap in England Series", "description": "In an emotional press conference, cricket legend Virat Kohli announced he will play his 200th and final Test match against England at Lord's in July.", "category": "Sports", "author": "Harsha Bhogle", "date": "2026-03-23", "readTime": "5 min read", "image": "https://images.unsplash.com/photo-1541534401786-2077eed87a74?w=800&q=80", "tags": ["Cricket", "Virat Kohli", "Test Cricket"] }
    ]
  };
}

// ─── Init ─────────────────────────────────────────────
function initApp() {
  renderTicker();
  renderFeatured();
  renderArticles();
  renderTrending();
  renderTags();
  setupTheme();
  setupSearch();
  setupFilters();
  setupScrollTop();
  setupModal();
  setupMobileNav();
  setupNewsletter();
  updateDateDisplay();
}

// ─── Ticker ───────────────────────────────────────────
function renderTicker() {
  const track = $('ticker-track');
  if (!track) return;
  // Duplicate for seamless loop
  const items = [...state.breaking, ...state.breaking];
  track.innerHTML = items.map(t =>
    `<span class="ticker-item">${t}</span>`
  ).join('');
}

// ─── Featured Hero ────────────────────────────────────
function renderFeatured() {
  const f = state.featured;
  if (!f) return;
  const section = $('featured-section');
  if (!section) return;
  section.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">Top Story</h2>
      <div class="section-line"></div>
      <span class="section-link">See all →</span>
    </div>
    <article class="featured-hero" id="featured-hero" data-id="${f.id}" role="button" tabindex="0" aria-label="Read: ${f.title}">
      <img class="featured-hero-image" src="${f.image}" alt="${f.title}" loading="eager" onerror="this.src='https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80'">
      <div class="featured-overlay"></div>
      <div class="featured-content">
        <div class="featured-tag">${f.category}</div>
        <h1 class="featured-title">${f.title}</h1>
        <p class="featured-desc">${f.description}</p>
        <div class="featured-meta">
          <span>✍ ${f.author}</span>
          <span>📅 ${formatDate(f.date)}</span>
          <span>⏱ ${f.readTime}</span>
        </div>
      </div>
    </article>
  `;

  section.querySelector('.featured-hero').addEventListener('click', () => openModal(f));
  section.querySelector('.featured-hero').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') openModal(f);
  });
}

// ─── Articles Grid ────────────────────────────────────
function getFilteredArticles() {
  let articles = [...state.articles];
  if (state.activeCategory !== 'All') {
    articles = articles.filter(a => a.category === state.activeCategory);
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    articles = articles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      (a.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }
  return articles;
}

function renderArticles() {
  const grid = $('news-grid');
  const countEl = $('articles-count');
  if (!grid) return;

  const articles = getFilteredArticles();

  if (countEl) {
    countEl.textContent = `${articles.length} article${articles.length !== 1 ? 's' : ''}`;
  }

  if (articles.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="icon">📰</div>
        <h3>No articles found</h3>
        <p>Try a different category or search term.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = articles.map(a => createCard(a)).join('');

  // Bind click events
  grid.querySelectorAll('.news-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    const article = state.articles.find(a => a.id === id);
    card.addEventListener('click', () => openModal(article));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openModal(article);
    });
  });

  // Animate in
  grid.querySelectorAll('.news-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

function createCard(a) {
  return `
    <article class="news-card" data-id="${a.id}" role="button" tabindex="0" aria-label="Read: ${a.title}">
      <div class="card-image-wrapper">
        <img class="card-image" src="${a.image}" alt="${a.title}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'">
        <span class="card-category" data-cat="${a.category}">${a.category}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${a.title}</h3>
        <p class="card-desc">${a.description.slice(0, 120)}…</p>
        <div class="card-footer">
          <div class="card-author">
            <div class="card-avatar">${getInitials(a.author)}</div>
            <div class="card-author-info">
              <span>${a.author}</span>
              <span>${formatDate(a.date)}</span>
            </div>
          </div>
          <span class="card-read-time">⏱ ${a.readTime}</span>
        </div>
      </div>
    </article>
  `;
}

// ─── Trending Sidebar ─────────────────────────────────
function renderTrending() {
  const list = $('trending-list');
  if (!list) return;
  const top5 = state.articles.slice(0, 5);
  list.innerHTML = top5.map((a, i) => `
    <div class="trending-item" data-id="${a.id}">
      <span class="trending-num">${String(i + 1).padStart(2, '0')}</span>
      <div class="trending-content">
        <p class="trending-title">${a.title}</p>
        <span class="trending-meta">${a.category} • ${a.readTime}</span>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.trending-item').forEach(item => {
    const id = parseInt(item.dataset.id);
    const article = state.articles.find(a => a.id === id);
    item.addEventListener('click', () => openModal(article));
  });
}

// ─── Tags Cloud ───────────────────────────────────────
function renderTags() {
  const cloud = $('tags-cloud');
  if (!cloud) return;
  const allTags = [...new Set(state.articles.flatMap(a => a.tags || []))];
  cloud.innerHTML = allTags.map(tag => `
    <span class="tag-chip" data-tag="${tag}">${tag}</span>
  `).join('');

  cloud.querySelectorAll('.tag-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.searchQuery = chip.dataset.tag;
      state.activeCategory = 'All';
      updateFilterUI();
      renderArticles();
      const searchInputEl = $('search-input');
      if (searchInputEl) searchInputEl.value = chip.dataset.tag;
      showToast(`🔍 Showing results for "${chip.dataset.tag}"`);
    });
  });
}

// ─── Filters ──────────────────────────────────────────
function setupFilters() {
  const filterBtns = $$$('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      state.searchQuery = '';
      const searchInputEl = $('search-input');
      if (searchInputEl) searchInputEl.value = '';
      updateFilterUI();
      renderArticles();
    });
  });

  // Nav links also filter
  $$$('.nav-link[data-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.cat;
      state.activeCategory = cat;
      state.searchQuery = '';
      updateNavUI(link);
      updateFilterUI();
      renderArticles();
      // scroll to articles
      const section = $('news-section');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Mobile nav links
  $$$('.mobile-nav-link[data-cat]').forEach(link => {
    link.addEventListener('click', () => {
      state.activeCategory = link.dataset.cat;
      state.searchQuery = '';
      updateFilterUI();
      renderArticles();
      closeMobileNav();
      const section = $('news-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function updateFilterUI() {
  $$$('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === state.activeCategory);
  });
}

function updateNavUI(activeLink) {
  $$$('.nav-link[data-cat]').forEach(l => l.classList.remove('active'));
  if (activeLink) activeLink.classList.add('active');
}

// ─── Search ───────────────────────────────────────────
function setupSearch() {
  const toggle = $('search-toggle');
  const box = $('search-box');
  const input = $('search-input');

  if (!toggle || !box || !input) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    state.searchOpen = !state.searchOpen;
    box.classList.toggle('open', state.searchOpen);
    if (state.searchOpen) input.focus();
  });

  document.addEventListener('click', (e) => {
    if (!box.contains(e.target) && e.target !== toggle) {
      state.searchOpen = false;
      box.classList.remove('open');
    }
  });

  input.addEventListener('input', debounce((e) => {
    const q = e.target.value.trim();
    state.searchQuery = q;
    if (q.length > 0) {
      renderSearchResults(q);
    } else {
      $('search-results').innerHTML = '';
      // Live filter on main grid
      state.searchQuery = '';
      renderArticles();
    }
  }, 250));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && state.searchQuery) {
      state.activeCategory = 'All';
      updateFilterUI();
      renderArticles();
      state.searchOpen = false;
      box.classList.remove('open');
      const section = $('news-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'Escape') {
      state.searchOpen = false;
      box.classList.remove('open');
    }
  });
}

function renderSearchResults(q) {
  const results = $('search-results');
  if (!results) return;
  const matches = state.articles.filter(a =>
    a.title.toLowerCase().includes(q.toLowerCase()) ||
    a.category.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 5);

  if (matches.length === 0) {
    results.innerHTML = `<div class="search-empty">No results for "<strong>${q}</strong>"</div>`;
    return;
  }

  results.innerHTML = matches.map(a => `
    <div class="search-result-item" data-id="${a.id}">
      <div class="result-title">${a.title}</div>
      <div class="result-cat">${a.category} · ${a.readTime}</div>
    </div>
  `).join('');

  results.querySelectorAll('.search-result-item').forEach(item => {
    const id = parseInt(item.dataset.id);
    const article = state.articles.find(a => a.id === id);
    item.addEventListener('click', () => {
      openModal(article);
      state.searchOpen = false;
      $('search-box').classList.remove('open');
    });
  });
}

// ─── Dark Mode ────────────────────────────────────────
function setupTheme() {
  const toggle = $('dark-toggle');
  const saved = localStorage.getItem('enews-theme');
  if (saved === 'dark') {
    state.isDark = true;
    document.documentElement.setAttribute('data-theme', 'dark');
    updateDarkToggleIcon();
  }

  if (!toggle) return;
  toggle.addEventListener('click', () => {
    state.isDark = !state.isDark;
    document.documentElement.setAttribute('data-theme', state.isDark ? 'dark' : 'light');
    localStorage.setItem('enews-theme', state.isDark ? 'dark' : 'light');
    updateDarkToggleIcon();
    showToast(state.isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled');
  });
}

function updateDarkToggleIcon() {
  const toggle = $('dark-toggle');
  if (!toggle) return;
  toggle.innerHTML = state.isDark
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// ─── Article Modal ────────────────────────────────────
function openModal(article) {
  if (!article) return;
  const overlay = $('modal-overlay');
  if (!overlay) return;

  overlay.querySelector('.modal-img').src = article.image;
  overlay.querySelector('.modal-img').alt = article.title;
  overlay.querySelector('.modal-category').textContent = article.category;
  overlay.querySelector('.modal-category').dataset.cat = article.category;
  overlay.querySelector('.modal-title').textContent = article.title;
  overlay.querySelector('.modal-meta').innerHTML = `
    <span>✍ ${article.author}</span>
    <span>📅 ${formatDate(article.date)}</span>
    <span>⏱ ${article.readTime}</span>
    ${(article.tags || []).map(t => `<span class="tag-chip" style="font-size:11px;padding:3px 8px;">${t}</span>`).join('')}
  `;
  overlay.querySelector('.modal-content').innerHTML = generateBody(article);

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = $('modal-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function setupModal() {
  const overlay = $('modal-overlay');
  if (!overlay) return;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  const closeBtn = overlay.querySelector('.modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// ─── Scroll to Top ────────────────────────────────────
function setupScrollTop() {
  const btn = $('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Mobile Nav ───────────────────────────────────────
function setupMobileNav() {
  const hamburger = $('hamburger');
  const mobileNav = $('mobile-nav');
  const backdrop = mobileNav ? mobileNav.querySelector('.mobile-nav-backdrop') : null;
  const closeBtn = $('mobile-nav-close');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    state.mobileNavOpen = true;
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeMobileNavLocal = () => {
    state.mobileNavOpen = false;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (backdrop) backdrop.addEventListener('click', closeMobileNavLocal);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileNavLocal);

  window.closeMobileNav = closeMobileNavLocal;
}

function closeMobileNav() {
  if (window.closeMobileNav) window.closeMobileNav();
}

// ─── Newsletter ───────────────────────────────────────
function setupNewsletter() {
  const btn = $('newsletter-btn');
  const input = $('newsletter-input');

  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const email = input.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('⚠️ Please enter a valid email address', 'error');
      return;
    }
    input.value = '';
    showToast('✅ You\'re subscribed! Welcome to E-News.');
  });
}

// ─── Toast ────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = $('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  if (type === 'error') toast.style.borderLeftColor = '#e74c3c';
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  });
}

// ─── Loading Skeletons ────────────────────────────────
function showSkeletons() {
  const grid = $('news-grid');
  if (!grid) return;
  grid.innerHTML = Array(6).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text short"></div>
    </div>
  `).join('');
}

function showError() {
  const grid = $('news-grid');
  if (grid) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column:1/-1">
        <div class="icon">⚠️</div>
        <h3>Failed to load articles</h3>
        <p>Please check your connection and try again.</p>
      </div>`;
  }
}

// ─── Date Display ─────────────────────────────────────
function updateDateDisplay() {
  const dateEl = $('current-date');
  if (!dateEl) return;
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ─── Boot ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', loadData);
