document.addEventListener('DOMContentLoaded', async () => {
  const CFG = window.WALK_CONFIG || {};
  let lang = localStorage.getItem('walk_lang') || 'uk';
  let theme = localStorage.getItem('walk_theme') || 'light';

  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-theme', theme);

  const SOCIAL_ICONS = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M21 4L3 11l6.5 2.5L19 7l-7 8.5V20l3.5-3.5L20 19z"></path></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v10a4 4 0 1 1-4-4"></path><path d="M14 4c1 2.4 3 3.8 5 4"></path></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="3"></rect><polygon points="10,9.5 15.5,12 10,14.5" fill="currentColor" stroke="none"></polygon></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 11v6M8 8v.01M12 17v-4a2 2 0 0 1 4 0v4"></path></svg>`,
    default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"></path></svg>`
  };

  function getSocialIcon(social) {
    const rawKey = String(social?.icon || social?.name || social?.label || social?.url || '').toLowerCase();
    if (SOCIAL_ICONS[rawKey]) return SOCIAL_ICONS[rawKey];
    const matchedKey = Object.keys(SOCIAL_ICONS).find((k) => k !== 'default' && rawKey.includes(k));
    return SOCIAL_ICONS[matchedKey || 'default'];
  }

  function escapeAttr(val) {
    return String(val ?? '').replace(/"/g, '&quot;');
  }

  // Завантаження JSON (або порожні заглушки, якщо ще не запущено сервер)
  async function loadJSON(path, fallback) {
    try {
      const res = await fetch(path);
      return res.ok ? await res.json() : fallback;
    } catch {
      return fallback;
    }
  }

  const [bannerData, walkflowData, articlesData, teamData] = await Promise.all([
    loadJSON('/data/banner.json', { items: [] }),
    loadJSON('/data/walkflow.json', { items: [] }),
    loadJSON('/data/articles.json', { items: [] }),
    loadJSON('/data/team.json', { items: [] })
  ]);

  const allArticles = articlesData.items || [];

  // Рендер спільної Шапки, Бокового меню та Футера
  function renderShell() {
    const t = (CFG.i18n && (CFG.i18n[lang] || CFG.i18n.uk)) || {};
    const header = document.getElementById('site-header');
    if (header) {
      header.innerHTML = `
        <a href="/index.html" class="logo-block">
          <img src="/assets/logo-walk.svg" alt="WALK" class="logo-img">
          <span class="logo-tagline">${t.tagline || ''}</span>
        </a>
        <button class="menu-toggle-btn" id="menu-open-btn">${t.menuBtn || 'MENU'}</button>
      `;
    }

    const menuWrap = document.getElementById('site-menu');
    if (menuWrap) {
      const sectionLinks = (CFG.sections || []).map(s =>
        `<a href="/section.html?cat=${encodeURIComponent(s.id)}">${s[lang] || s.uk || s.id}</a>`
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
              <input type="text" class="menu-search-input" id="site-search-input" placeholder="${escapeAttr(t.searchPlaceholder || 'Search...')}">
            </div>
            <div class="search-results-box" id="search-results-box"></div>
            <nav class="menu-sections-list">${sectionLinks}</nav>
          </div>
          <div>
            <div class="menu-secondary-links">
              <a href="/contacts.html#office" class="big-link">${t.navContacts || ''}</a>
              <a href="/contacts.html#ads" class="big-link">${t.navAds || ''}</a>
              <a href="/contacts.html#proposals" class="big-link">${t.navProposals || ''}</a>
              <a href="/contacts.html#team" class="big-link">${t.navTeam || ''}</a>
            </div>
            <div class="menu-bottom-row">
              <button class="lang-switch-btn" id="lang-toggle-btn">${lang === 'uk' ? 'УК' : 'EN'}</button>
              <div class="menu-legal-links">
                <a href="/legal.html#terms">${t.navSafety || ''}</a>
                <a href="/legal.html#privacy">${t.navPrivacy || ''}</a>
                <a href="/legal.html#terms">${t.navTerms || ''}</a>
              </div>
            </div>
          </div>
        </aside>
      `;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
      const socials = CFG.links?.socials || [];
      const socialsHtml = socials.map(s => {
        const label = s.label || s.name || 'Social';
        return `<a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(label)}" title="${escapeAttr(label)}" class="footer-social-link">${getSocialIcon(s)}</a>`;
      }).join('');
      footer.innerHTML = `
        <div class="footer-copy">${t.footerCopy || ''}</div>
        <div class="footer-socials">${socialsHtml}</div>
        <div class="footer-mid-row">
          <img src="/assets/stamp-logo.svg" alt="Walknoir Stamp" class="footer-logo-stamp">
          <div class="footer-links-col">
            <a href="/contacts.html#office" class="big-link">${t.navContacts || ''}</a>
            <a href="/contacts.html#ads" class="big-link">${t.navAds || ''}</a>
            <a href="/contacts.html#team" class="big-link">${t.navTeam || ''}</a>
            <a href="/contacts.html#proposals" class="big-link">${t.navProposals || ''}</a>
          </div>
        </div>
        <div class="footer-legal-row">
          <a href="/legal.html#terms">${t.navTerms || ''}</a>
          <a href="/legal.html#privacy">${t.navPrivacy || ''}</a>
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
      if (!q) {
        resultsBox?.classList.remove('active');
        return;
      }
      const found = allArticles.filter(a =>
        (a.title || '').toLowerCase().includes(q) ||
        (a.body || '').toLowerCase().includes(q) ||
        (a.tags || []).some(tag => String(tag).toLowerCase().includes(q))
      );
      const t = (CFG.i18n && (CFG.i18n[lang] || CFG.i18n.uk)) || {};
      if (resultsBox) {
        resultsBox.innerHTML = found.length
          ? found.map(a => `<a href="/article.html?id=${encodeURIComponent(a.id)}">${a.title}</a>`).join('')
          : `<div style="font-size:12px;opacity:.7;padding:4px">${t.noSearchResults || ''}</div>`;
        resultsBox.classList.add('active');
      }
    });
  }

  // Анімація Fade / Cross Dissolve (кожні 10 секунд)
  function initFader(containerId, items, captionId = null) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const maxMedia = CFG.limits?.bannerMedia ?? 3;
    const limited = (items || []).slice(0, maxMedia);
    if (!limited.length) return;

    el.querySelectorAll('.banner-slide').forEach(node => node.remove());

    const slidesHtml = limited.map((item, idx) => {
      const media = item.type === 'video'
        ? `<video src="${escapeAttr(item.media)}" autoplay muted loop playsinline></video>`
        : `<img src="${escapeAttr(item.media)}" alt="">`;
      return `<div class="banner-slide ${idx === 0 ? 'active' : ''}">${media}</div>`;
    }).join('');
    el.insertAdjacentHTML('afterbegin', slidesHtml);

    const descLimit = CFG.limits?.bannerDescWords ?? 15;
    const capEl = captionId ? document.getElementById(captionId) : null;
    if (capEl) {
      capEl.textContent = (limited[0].caption || '').split(' ').slice(0, descLimit).join(' ');
    }

    if (el.dataset.faderTimer) {
      clearInterval(Number(el.dataset.faderTimer));
    }

    if (limited.length > 1) {
      let current = 0;
      const slideEls = el.querySelectorAll('.banner-slide');
      const intervalMs = CFG.limits?.bannerFadeInterval ?? 10000;
      const timerId = setInterval(() => {
        slideEls[current]?.classList.remove('active');
        current = (current + 1) % slideEls.length;
        slideEls[current]?.classList.add('active');
        if (capEl) {
          capEl.textContent = (limited[current].caption || '').split(' ').slice(0, descLimit).join(' ');
        }
      }, intervalMs);
      el.dataset.faderTimer = String(timerId);
    }
  }

  // Рендер конкретної сторінки
  function renderPage() {
    const t = (CFG.i18n && (CFG.i18n[lang] || CFG.i18n.uk)) || {};
    const page = document.body.dataset.page;

    // 1. ГОЛОВНА
    if (page === 'home') {
      const bar = document.getElementById('home-sections-bar');
      const sections = CFG.sections || [];
      if (bar) {
        bar.innerHTML = sections.map((s, i) =>
          `<a href="/section.html?cat=${encodeURIComponent(s.id)}">${s[lang] || s.uk || s.id}</a>${i < sections.length - 1 ? '<span class="dot-sep">•</span>' : ''}`
        ).join('');
      }
      initFader('hero-banner', bannerData.items, 'hero-banner-caption');

      const weeklyHeading = document.getElementById('weekly-heading');
      if (weeklyHeading) weeklyHeading.textContent = t.weeklyTitle || '';

      const weeklyTrack = document.getElementById('weekly-carousel');
      if (weeklyTrack) {
        const weeklyLimit = CFG.limits?.weeklyFeatured ?? 5;
        const featured = allArticles.filter(a => a.featuredWeekly).slice(0, weeklyLimit);
        weeklyTrack.innerHTML = featured.map(a => `
          <a href="/article.html?id=${encodeURIComponent(a.id)}" class="carousel-card">
            <div class="carousel-thumb">${a.preview ? `<img src="${escapeAttr(a.preview)}" alt="">` : ''}</div>
            <div class="carousel-title">${a.title}</div>
          </a>
        `).join('');
      }
      renderWalkflow(t);
    }

    // 2. СТОРІНКА РОЗДІЛУ
    if (page === 'section') {
      const params = new URLSearchParams(window.location.search);
      const sections = CFG.sections || [];
      const catId = params.get('cat') || (sections[0] && sections[0].id) || '';
      const catObj = sections.find(s => s.id === catId) || sections[0] || { id: catId, uk: catId, en: catId };
      const titleEl = document.getElementById('section-page-title');
      if (titleEl) titleEl.textContent = catObj[lang] || catObj.uk || catId;

      const listEl = document.getElementById('section-articles-list');
      if (listEl) {
        const filtered = allArticles.filter(a => a.category === catId);
        listEl.innerHTML = filtered.length
          ? filtered.map(a => `
              <a href="/article.html?id=${encodeURIComponent(a.id)}" class="article-card-link">
                <div class="article-card-author">${a.author || ''}</div>
                <div class="article-card-media">${a.preview ? `<img src="${escapeAttr(a.preview)}" alt="">` : ''}</div>
                <h2 class="article-card-title">${a.title}</h2>
              </a>
            `).join('')
          : `<p style="opacity:.7">${t.emptySection || ''}</p>`;
      }

      renderWalkflow(t);
    }

    // 3. СТОРІНКА СТАТТІ (адаптивне розбиття тексту + чергування медіа)
    if (page === 'article') {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      const article = allArticles.find(a => String(a.id) === String(id)) || allArticles[0];
      if (!article) return;

      const sections = CFG.sections || [];
      const catObj = sections.find(s => s.id === article.category) || sections[0] || { id: '', uk: '', en: '' };
      const catLink = document.getElementById('article-cat-link');
      if (catLink) {
        catLink.textContent = catObj[lang] || catObj.uk || '';
        catLink.href = `/section.html?cat=${encodeURIComponent(catObj.id)}`;
      }
      const tagsEl = document.getElementById('article-tags');
      if (tagsEl) {
        tagsEl.textContent = (article.tags || []).slice(0, CFG.limits?.maxTags ?? 6).join(' • ');
      }
      const titleEl = document.getElementById('article-title');
      if (titleEl) titleEl.textContent = article.title || '';

      const previewEl = document.getElementById('article-preview');
      if (previewEl) {
        previewEl.innerHTML = article.preview ? `<img src="${escapeAttr(article.preview)}" alt="">` : '';
      }

      // Джерело (>15 символів -> скоротити до 10 + ...)
      const srcEl = document.getElementById('article-source');
      const srcText = article.source || '';
      const shortLimit = CFG.limits?.sourceShortLimit ?? 15;
      const truncateTo = CFG.limits?.sourceTruncateTo ?? 10;
      if (srcEl) {
        if (srcText.length > shortLimit) {
          const shortSrc = srcText.slice(0, truncateTo);
          srcEl.innerHTML = `${t.sourceLabel || ''}: <span class="source-toggle" id="expand-source">${shortSrc}...</span>`;
          const expandBtn = document.getElementById('expand-source');
          if (expandBtn) {
            expandBtn.onclick = () => {
              srcEl.textContent = `${t.sourceLabel || ''}: ${srcText}`;
              srcEl.style.marginBottom = '28px';
            };
          }
        } else {
          srcEl.textContent = srcText ? `${t.sourceLabel || ''}: ${srcText}` : '';
        }
      }

      // Розбиття тіла статті: 70 слів на мобільному, 110 на десктопі
      const isDesktop = window.innerWidth >= 1024;
      const chunkSize = isDesktop
        ? (CFG.limits?.articleChunkWordsDesktop ?? 110)
        : (CFG.limits?.articleChunkWords ?? 70);

      const words = (article.body || '').trim().split(/\s+/).filter(Boolean);
      const chunks = [];
      for (let i = 0; i < words.length; i += chunkSize) {
        chunks.push(words.slice(i, i + chunkSize).join(' '));
      }

      // Сортування додаткових медіафайлів за пріоритетом
      const extraMedia = [...(article.extraMedia || [])].sort((a, b) => (a.priority || 99) - (b.priority || 99));
      const bodyContainer = document.getElementById('article-body-content');
      if (bodyContainer) {
        let html = '';
        chunks.forEach((chunk, idx) => {
          html += `<div class="article-body-chunk">${chunk}</div>`;
          if (extraMedia[idx]) {
            const m = extraMedia[idx];
            html += `<div class="article-media-box">${m.type === 'video' ? `<video src="${escapeAttr(m.media)}" controls></video>` : `<img src="${escapeAttr(m.media)}" alt="">`}</div>`;
          }
        });
        bodyContainer.innerHTML = html;
      }

      const authorEl = document.getElementById('article-author');
      if (authorEl) authorEl.textContent = article.author || '';
      const dateEl = document.getElementById('article-date');
      if (dateEl) dateEl.textContent = article.date || '';

      renderWalkflow(t);

      // ТАКОЖ на WALK (до 5 релевантних статей)
      const relatedHeading = document.getElementById('related-heading');
      if (relatedHeading) relatedHeading.textContent = t.relatedTitle || '';
      const relatedCarousel = document.getElementById('related-carousel');
      if (relatedCarousel) {
        const relatedLimit = CFG.limits?.relatedArticles ?? 5;
        const related = allArticles
          .filter(a => a.category === article.category && String(a.id) !== String(article.id))
          .slice(0, relatedLimit);
        relatedCarousel.innerHTML = related.map(a => `
          <a href="/article.html?id=${encodeURIComponent(a.id)}" class="carousel-card">
            <div class="carousel-thumb">${a.preview ? `<img src="${escapeAttr(a.preview)}" alt="">` : ''}</div>
            <div class="carousel-title">${a.title}</div>
          </a>
        `).join('');
      }
    }

    // 4. КОНТАКТИ ТА РЕДАКЦІЯ
    if (page === 'contacts') {
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val || '';
      };
      setText('contacts-page-title', t.contactsPageTitle);
      setText('office-title', t.officeTitle);
      setText('office-phone', CFG.contacts?.phone);
      setText('office-email', CFG.contacts?.mainEmail);
      setText('proposal-title', t.proposalTitle);
      const propInput = document.getElementById('proposal-input');
      if (propInput) propInput.placeholder = t.proposalPlaceholder || '';
      setText('proposal-send-btn', t.sendBtn);
      setText('help-modal-btn', t.helpBtn);
      setText('help-modal-text', t.helpModalText);
      setText('ads-title', t.adsTitle);
      setText('ads-desc', t.adsDesc);
      setText('team-title', t.teamTitle);
      setText('team-footer-note', t.teamFooterNote);

      // Слоти команди з Decap CMS
      const teamStack = document.getElementById('team-slots-stack');
      if (teamStack) {
        const teamItems = [...(teamData.items || [])].sort((a, b) => (a.order || 99) - (b.order || 99));
        teamStack.innerHTML = teamItems.length
          ? teamItems.map(item => `<div class="team-slot-card">${item.media ? `<img src="${escapeAttr(item.media)}" alt="">` : ''}</div>`).join('')
          : `<div class="team-slot-card"></div>`;
      }

      // Конструктор листа mailto:
      const sendBtn = document.getElementById('proposal-send-btn');
      if (sendBtn) {
        sendBtn.onclick = () => {
          const body = encodeURIComponent((document.getElementById('proposal-input')?.value || '').trim());
          const subject = encodeURIComponent(CFG.contacts?.proposalSubject || '');
          const mail = CFG.contacts?.mainEmail || '';
          window.location.href = `mailto:${mail}?subject=${subject}&body=${body}`;
        };
      }

      // Модалка «Довідка»
      const modal = document.getElementById('help-modal');
      if (modal) {
        const ope
