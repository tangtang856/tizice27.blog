(() => {
  /* 1. 移动端导航抽屉 */
  const toggle = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (toggle && drawer) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
      if (open) drawer.removeAttribute('hidden');
      else drawer.setAttribute('hidden', '');
    };
    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 2. 首页与榜单表格交互式快捷筛选 */
  const filterGroups = document.querySelectorAll('[data-brand-filter-group]');
  filterGroups.forEach((group) => {
    const buttons = group.querySelectorAll('.filter-btn');
    const targetSelector = group.getAttribute('data-brand-filter-group');
    const rows = document.querySelectorAll(`${targetSelector} tbody tr`);
    if (!buttons.length || !rows.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const mode = btn.getAttribute('data-filter') || 'all';
        rows.forEach((row) => {
          const tags = (row.getAttribute('data-tags') || '').split(/\s+/);
          if (mode === 'all' || tags.includes(mode)) {
            row.classList.remove('is-hidden');
          } else {
            row.classList.add('is-hidden');
          }
        });
      });
    });
  });

  /* 3. 站内本地离线/线上通用检索 */
  const searchInput = document.getElementById('page-search-input');
  const searchForm = document.getElementById('page-search-form');
  const statusEl = document.getElementById('search-status');
  const resultsEl = document.getElementById('search-results');

  if (!searchInput || !searchForm || !statusEl || !resultsEl) return;

  const indexData = Array.isArray(window.TIZICE_SEARCH_INDEX)
    ? window.TIZICE_SEARCH_INDEX
    : [];

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const renderResults = (rawQuery) => {
    const q = (rawQuery || '').trim();
    if (!q) {
      statusEl.textContent = `全站共索引 ${indexData.length} 篇条目与品牌记录，请输入关键词进行筛选（默认展示前 12 条）。`;
      resultsEl.innerHTML = indexData
        .slice(0, 12)
        .map(
          (item) => `
            <article class="card">
              <div class="card-body">
                <div class="card-meta">
                  <span class="badge">${escapeHtml(item.section)}</span>
                  <span>${escapeHtml(item.category)}</span>
                </div>
                <h2 class="card-title"><a href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a></h2>
                <p class="card-excerpt">${escapeHtml(item.description)}</p>
                <div class="card-footer">
                  <span>更新于 ${escapeHtml(item.updatedDate)}</span>
                  <a href="${escapeHtml(item.url)}">阅读 &rarr;</a>
                </div>
              </div>
            </article>
          `
        )
        .join('');
      return;
    }

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matched = indexData.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.tldr,
        item.section,
        item.category,
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    statusEl.textContent = `关键词「${q}」共匹配到 ${matched.length} 条结果（展示前 ${Math.min(matched.length, 40)} 条）。`;
    if (matched.length === 0) {
      resultsEl.innerHTML =
        '<p style="grid-column: 1 / -1; color: var(--text-secondary);">未找到完全匹配的条目，建议缩短关键词或通过右侧主题标签浏览。</p>';
      return;
    }

    resultsEl.innerHTML = matched
      .slice(0, 40)
      .map(
        (item) => `
          <article class="card">
            <div class="card-body">
              <div class="card-meta">
                <span class="badge">${escapeHtml(item.section)}</span>
                <span>${escapeHtml(item.category)}</span>
              </div>
              <h2 class="card-title"><a href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a></h2>
              <p class="card-excerpt">${escapeHtml(item.description)}</p>
              <div class="card-footer">
                <span>更新于 ${escapeHtml(item.updatedDate)}</span>
                <a href="${escapeHtml(item.url)}">阅读 &rarr;</a>
              </div>
            </div>
          </article>
        `
      )
      .join('');
  };

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  searchInput.value = initialQuery;
  renderResults(initialQuery);

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nextQ = searchInput.value.trim();
    const nextUrl = nextQ ? `search.html?q=${encodeURIComponent(nextQ)}` : 'search.html';
    if (window.location.protocol !== 'file:') {
      window.history.replaceState({}, '', nextUrl);
    }
    renderResults(nextQ);
  });
})();

(() => {
  /* 4. 轻量返回顶部悬浮按钮 */
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', '返回页面顶部');
  btn.textContent = '↑ 顶部';
  document.body.appendChild(btn);

  const onScroll = () => {
    if (window.scrollY > 420) btn.classList.add('is-visible');
    else btn.classList.remove('is-visible');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

(() => {
  /* 5. 页眉「联络我们」弹窗与一键复制功能 */
  const contactRoot = document.getElementById('header-contact');
  const toggleBtn = document.getElementById('header-contact-toggle');
  const panel = document.getElementById('header-contact-panel');

  if (contactRoot && toggleBtn && panel) {
    const setContactOpen = (open) => {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    };

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setContactOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('click', (e) => {
      if (!contactRoot.contains(e.target) && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setContactOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setContactOpen(false);
        toggleBtn.focus();
      }
    });
  }

  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.contact-copy-btn');
    if (!copyBtn) return;
    const text = copyBtn.getAttribute('data-copy-text') || '';
    if (!text) return;

    const markCopied = () => {
      if (!copyBtn.dataset.origLabel) copyBtn.dataset.origLabel = copyBtn.textContent;
      copyBtn.textContent = '已复制 ✓';
      copyBtn.classList.add('is-copied');
      window.setTimeout(() => {
        copyBtn.textContent = copyBtn.dataset.origLabel;
        copyBtn.classList.remove('is-copied');
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          markCopied();
        } catch {}
        document.body.removeChild(ta);
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        markCopied();
      } catch {}
      document.body.removeChild(ta);
    }
  });
})();
