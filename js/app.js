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
      const socialsHtml = CFG.links.socials.map(s =>
        `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`
      ).join('');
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
