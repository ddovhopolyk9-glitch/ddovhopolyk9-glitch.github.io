document.addEventListener('DOMContentLoaded', async () => {
  const CFG = window.WALK_CONFIG;
  let lang = localStorage.getItem('walk_lang') || 'uk';
  let theme = localStorage.getItem('walk_theme') || 'light';

  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-theme', theme);

  // Завантаження JSON (або порожні заглушки, якщо ще не запущено сервер)
  async function loadJSON(path, fallback) {
    try {
      const res = await fetch(path);
      return res.ok ? await res.json() : fallback;
    } catch { return fallback; }
  }

  const [bannerData, walkflowData, articlesData, teamData] = await Promise.all([
    loadJSON('data/banner.json', { items: [] }),
    loadJSON('data/walkflow.json', { items: [] }),
    loadJSON('data/articles.json', { items: [] }),
    loadJSON('data/team.json', { items: [] })
  ]);

  const allArticles = articlesData.items || [];
  const SOCIAL_ICONS = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.03 2.61-.01 3.91-.02.08 1.53.63 3.03 1.69 4.14 1.13 1.14 2.69 1.76 4.26 1.83v3.91c-1.78-.02-3.52-.61-4.93-1.74-.14-.11-.27-.23-.4-.36-.06-.05-.12-.11-.18-.16v6.2c.02 2.4-.95 4.73-2.67 6.4-1.9 1.88-4.63 2.76-7.24 2.37-2.73-.39-5.11-2.28-6.09-4.88-.95-2.5-.54-5.46 1.09-7.57 1.65-2.13 4.27-3.21 6.94-2.83V11.2c-1.37-.21-2.82.16-3.83 1.12-.99.94-1.47 2.34-1.28 3.7.19 1.34 1.08 2.5 2.3 3.06 1.25.58 2.75.52 3.95-.17 1.2-.69 1.94-1.99 1.93-3.38V.02z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  };

  // Рендер спільної Шапки, Бокового меню та Футера
  function renderShell() {
    const t = CFG.i18n[lang];
    const header = document.getElementById('site-header');
    if (header) {
      header.innerHTML = `
        <a href="index.html" class="logo-block">
          <img src="assets/logo-walk.svg" alt="WALK" class="logo-img">
          <span class="logo-tagline">${t.tagline}</span>
        </a>
        <button class="menu-toggle-btn" id="menu-open-btn">${t.menuBtn}</button>
      `;
    }

    const menuWrap = document.getElementById('site-menu');
    if (menuWrap) {
      const sectionLinks = CFG.sections.map(s =>
        `<a href="section.html?cat=${s.id}">${s[lang]}</a>`
      ).join('');
      menuWrap.innerHTML = `
        <div class="side-menu-overlay" id="menu-overlay"></div>
        <aside class="side-menu-panel">
          <div>
            <div class="menu-top-controls">
              <button class="theme-pill" id="theme-toggle-btn" aria-label="Theme">
                <span class="${theme === 'light' ? 'active-dot' : ''}">☀</span>
                <span class="${theme === 'dark' ? 'active-dot' : ''}">☾</span>
              </button>
              <input type="text" class="menu-search-input" id="site-search-input" placeholder="${t.searchPlaceholder}">
            </div>
            <div class="search-results-box" id="search-results-box"></div>
            <nav class="menu-sections-list">${sectionLinks}</nav>
          </div>
          <div>
            <div class="menu-secondary-links">
              <a href="contacts.html#office" class="big-link">${t.navContacts}</a>
              <a href="contacts.html#ads">${t.navAds}</a>
              <a href="contacts.html#proposals">${t.navProposals}</a>
              <a href="contacts.html#team">${t.navTeam}</a>
            </div>
            <div class="menu-bottom-row">
              <button class="lang-switch-btn" id="lang-toggle-btn">${lang === 'uk' ? 'УК' : 'EN'}</button>
              <div class="menu-legal-links">
                <a href="legal.html#terms">${t.navSafety}</a>
                <a href="legal.html#privacy">${t.navPrivacy}</a>
                <a href="legal.html#terms">${t.navTerms}</a>
              </div>
            </div>
          </div>
        </aside>
      `;
    }
  const footer = document.getElementById('site-footer');
    if (footer) {
      const socialsHtml = CFG.links.socials.map(s => {
        const key = (s.id || s.key || s.name || '').toLowerCase().trim();
        const icon = SOCIAL_ICONS[key];
        return <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name || key}">${icon || s.name}</a>;
      }).join('');
      footer.innerHTML = `
        <div class="footer-copy">${t.footerCopy}</div>
        <div class="footer-socials">${socialsHtml}</div>
        <div class="footer-mid-row">
          <img src="assets/stamp-logo.svg" alt="Walknoir Stamp" class="footer-logo-stamp">
          <div class="footer-links-col">
            <a href="contacts.html#office" class="big-link">${t.navContacts}</a>
            <a href="contacts.html#ads">${t.navAds}</a>
            <a href="contacts.html#team">${t.navTeam}</a>
            <a href="contacts.html#proposals">${t.navProposals}</a>
          </div>
        </div>
        <div class="footer-legal-row">
          <a href="legal.html#terms">${t.navTerms}</a>
          <a href="legal.html#privacy">${t.navPrivacy}</a>
        </div>
      `;
    }

    bindShellEvents();
  }

  function bindShellEvents() {
    document.getElementById('menu-open-btn')?.addEventListener('click', () => {
      document.body.classList.toggle('menu-open');
    });
    document.getElementById('menu-overlay')?.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
    });
    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('walk_theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
      renderShell();
    });
    document.getElementById('lang-toggle-btn')?.addEventListener('click', () => {
      lang = lang === 'uk' ? 'en' : 'uk';
      localStorage.setItem('walk_lang', lang);
      document.documentElement.lang = lang;
      renderShell();
      renderPage();
    });

    // Пошук по сайту за ключовими словами
    const searchInput = document.getElementById('site-search-input');
    const resultsBox = document.getElementById('search-results-box');
    searchInput?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) { resultsBox.classList.remove('active'); return; }
      const found = allArticles.filter(a =>
        (a.title || '').toLowerCase().includes(q) ||
        (a.body || '').toLowerCase().includes(q) ||
        (a.tags || []).some(tag => tag.toLowerCase().includes(q))
      );
      resultsBox.innerHTML = found.length
        ? found.map(a => `<a href="article.html?id=${a.id}">${a.title}</a>`).join('')
        : `<div style="font-size:12px;opacity:.7;padding:4px">${CFG.i18n[lang].noSearchResults}</div>`;
      resultsBox.classList.add('active');
    });
  }

  // Анімація Fade / Cross Dissolve (кожні 10 секунд)
  function initFader(containerId, items, captionId = null) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const limited = (items || []).slice(0, CFG.limits.bannerMedia);
    if (!limited.length) return;

    const slidesHtml = limited.map((item, idx) => {
      const media = item.type === 'video'
        ? `<video src="${item.media}" autoplay muted loop playsinline></video>`
        : `<img src="${item.media}" alt="">`;
      return `<div class="banner-slide ${idx === 0 ? 'active' : ''}">${media}</div>`;
    }).join('');
    el.insertAdjacentHTML('afterbegin', slidesHtml);

    const capEl = captionId ? document.getElementById(captionId) : null;
    if (capEl) capEl.textContent = (limited[0].caption || '').split(' ').slice(0, CFG.limits.bannerDescWords).join(' ');

    if (limited.length > 1) {
      let current = 0;
      const slideEls = el.querySelectorAll('.banner-slide');
      setInterval(() => {
        slideEls[current].classList.remove('active');
        current = (current + 1) % slideEls.length;
        slideEls[current].classList.add('active');
        if (capEl) capEl.textContent = (limited[current].caption || '').split(' ').slice(0, CFG.limits.bannerDescWords).join(' ');
      }, CFG.limits.bannerFadeInterval);
    }
  }

  // Рендер конкретної сторінки
  function renderPage() {
    const t = CFG.i18n[lang];
    const page = document.body.dataset.page;

    // 1. ГОЛОВНА
    if (page === 'home') {
      const bar = document.getElementById('home-sections-bar');
      if (bar) {
        bar.innerHTML = CFG.sections.map((s, i) =>
          `<a href="section.html?cat=${s.id}">${s[lang]}</a>${i < CFG.sections.length - 1 ? '<span class="dot-sep">•</span>' : ''}`
        ).join('');
      }
      initFader('hero-banner', bannerData.items, 'hero-banner-caption');

      const weeklyHeading = document.getElementById('weekly-heading');
      if (weeklyHeading) weeklyHeading.textContent = t.weeklyTitle;

      const weeklyTrack = document.getElementById('weekly-carousel');
      if (weeklyTrack) {
        const featured = allArticles.filter(a => a.featuredWeekly).slice(0, CFG.limits.weeklyFeatured);
        weeklyTrack.innerHTML = featured.map(a => `
          <a href="article.html?id=${a.id}" class="carousel-card">
            <div class="carousel-thumb">${a.preview ? `<img src="${a.preview}" alt="">` : ''}</div>
            <div class="carousel-title">${a.title}</div>
          </a>
        `).join('');
      }
      renderWalkflow(t);
    }

    // 2. СТОРІНКА РОЗДІЛУ
    if (page === 'section') {
      const params = new URLSearchParams(window.location.search);
      const catId = params.get('cat') || CFG.sections[0].id;
      const catObj = CFG.sections.find(s => s.id === catId) || CFG.sections[0];
      document.getElementById('section-page-title').textContent = catObj[lang];

      const listEl = document.getElementById('section-articles-list');
      const filtered = allArticles.filter(a => a.category === catId);
      listEl.innerHTML = filtered.length
        ? filtered.map(a => `
            <a href="article.html?id=${a.id}" class="article-card-link">
              <div class="article-card-author">${a.author || ''}</div>
              <div class="article-card-media">${a.preview ? `<img src="${a.preview}" alt="">` : ''}</div>
              <h2 class="article-card-title">${a.title}</h2>
            </a>
          `).join('')
        : `<p style="opacity:.7">${t.emptySection}</p>`;

      renderWalkflow(t);
    }

    // 3. СТОРІНКА СТАТТІ (авторозбиття тексту по 70 слів + чергування медіа)
    if (page === 'article') {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      const article = allArticles.find(a => a.id === id) || allArticles[0];
      if (!article) return;

      const catObj = CFG.sections.find(s => s.id === article.category) || CFG.sections[0];
      document.getElementById('article-cat-link').textContent = catObj[lang];
      document.getElementById('article-cat-link').href = `section.html?cat=${catObj.id}`;
      document.getElementById('article-tags').textContent = (article.tags || []).slice(0, CFG.limits.maxTags).join(' • ');
      document.getElementById('article-title').textContent = article.title;
      document.getElementById('article-preview').innerHTML = article.preview ? `<img src="${article.preview}" alt="">` : '';

      // Джерело (>15 символів -> скоротити до 10 + ...)
      const srcEl = document.getElementById('article-source');
      const srcText = article.source || '';
      if (srcText.length > CFG.limits.sourceShortLimit) {
        const shortSrc = srcText.slice(0, CFG.limits.sourceTruncateTo);
        srcEl.innerHTML = `${t.sourceLabel}: <span class="source-toggle" id="expand-source">${shortSrc}...</span>`;
        document.getElementById('expand-source').onclick = () => {
          srcEl.textContent = `${t.sourceLabel}: ${srcText}`;
          srcEl.style.marginBottom = '28px';
        };
      } else {
        srcEl.textContent = srcText ? `${t.sourceLabel}: ${srcText}` : '';
      }

      // Розбиття тіла статті на фрагменти по 70 слів
      const words = (article.body || '').trim().split(/\s+/).filter(Boolean);
      const chunkSize = CFG.limits.articleChunkWords;
      const chunks = [];
      for (let i = 0; i < words.length; i += chunkSize) {
        chunks.push(words.slice(i, i + chunkSize).join(' '));
      }

      // Сортування додаткових медіафайлів за пріоритетом
      const extraMedia = (article.extraMedia || []).sort((a, b) => (a.priority || 99) - (b.priority || 99));
      const bodyContainer = document.getElementById('article-body-content');
      let html = '';
      chunks.forEach((chunk, idx) => {
        html += `<div class="article-body-chunk">${chunk}</div>`;
        if (extraMedia[idx]) {
          const m = extraMedia[idx];
          html += `<div class="article-media-box">${m.type === 'video' ? `<video src="${m.media}" controls></video>` : `<img src="${m.media}" alt="">`}</div>`;
        }
      });
      bodyContainer.innerHTML = html;

      document.getElementById('article-author').textContent = article.author || '';
      document.getElementById('article-date').textContent = article.date || '';

      renderWalkflow(t);

      // ТАКОЖ на WALK (до 5 релевантних статей)
      document.getElementById('related-heading').textContent = t.relatedTitle;
      const related = allArticles.filter(a => a.category === article.category && a.id !== article.id).slice(0, CFG.limits.relatedArticles);
      document.getElementById('related-carousel').innerHTML = related.map(a => `
        <a href="article.html?id=${a.id}" class="carousel-card">
          <div class="carousel-thumb">${a.preview ? `<img src="${a.preview}" alt="">` : ''}</div>
          <div class="carousel-title">${a.title}</div>
        </a>
      `).join('');
    }

    // 4. КОНТАКТИ ТА РЕДАКЦІЯ
    if (page === 'contacts') {
      document.getElementById('contacts-page-title').textContent = t.contactsPageTitle;
      document.getElementById('office-title').textContent = t.officeTitle;
      document.getElementById('office-phone').textContent = CFG.contacts.phone;
      document.getElementById('office-email').textContent = CFG.contacts.mainEmail;
      document.getElementById('proposal-title').textContent = t.proposalTitle;
      document.getElementById('proposal-input').placeholder = t.proposalPlaceholder;
      document.getElementById('proposal-send-btn').textContent = t.sendBtn;
      document.getElementById('help-modal-btn').textContent = t.helpBtn;
      document.getElementById('help-modal-text').textContent = t.helpModalText;
      document.getElementById('ads-title').textContent = t.adsTitle;
      document.getElementById('ads-desc').textContent = t.adsDesc;
      document.getElementById('team-title').textContent = t.teamTitle;
      document.getElementById('team-footer-note').textContent = t.teamFooterNote;

      // Слоти команди з Decap CMS
      const teamStack = document.getElementById('team-slots-stack');
      const teamItems = (teamData.items || []).sort((a, b) => (a.order || 99) - (b.order || 99));
      teamStack.innerHTML = teamItems.length
        ? teamItems.map(item => `<div class="team-slot-card">${item.media ? `<img src="${item.media}" alt="">` : ''}</div>`).join('')
        : `<div class="team-slot-card"></div>`;

      // Конструктор листа mailto:
      document.getElementById('proposal-send-btn').onclick = () => {
        const body = encodeURIComponent(document.getElementById('proposal-input').value.trim());
        const subject = encodeURIComponent(CFG.contacts.proposalSubject);
        window.location.href = `mailto:${CFG.contacts.mainEmail}?subject=${subject}&body=${body}`;
      };

      // Модалка «Довідка»
      const modal = document.getElementById('help-modal');
      document.getElementById('help-modal-btn').onclick = () => modal.classList.add('active');
      document.getElementById('help-modal-close').onclick = () => modal.classList.remove('active');
      modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('active'); };

      // Якірне центрування
      if (window.location.hash) {
        setTimeout(() => {
          const target = document.querySelector(window.location.hash);
          target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }

    // 5. БЕЗПЕКА Й УМОВИ
    if (page === 'legal') {
      document.getElementById('legal-page-title').textContent = t.legalPageTitle;
      document.getElementById('terms-heading').textContent = t.navTerms;
      document.getElementById('terms-body').textContent = CFG.legalContent[lang].terms;
      document.getElementById('privacy-heading').textContent = t.navPrivacy;
      document.getElementById('privacy-body').textContent = CFG.legalContent[lang].privacy;
    }
  }

  function renderWalkflow(t) {
    const desc = document.getElementById('walkflow-desc');
    const btn = document.getElementById('walkflow-cta');
    if (desc) desc.textContent = t.walkflowText;
    if (btn) {
      btn.textContent = t.walkflowBtn;
      btn.href = CFG.links.walkflowTelegram;
    }
    initFader('walkflow-banner', walkflowData.items);
  }

  renderShell();
  renderPage();
});
