(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const CART_KEY = "atelier_inquiry_cart_v2";
  const LANG_KEY = "atelier_lang_v1";

  let lang = loadLang();
  let activeCategoryId = "all";
  let searchQuery = "";
  let cart = loadCart();
  let activeModalId = null;
  let toastTimer = null;

  // 画廊极简风格矢量插画（低饱和自然光影 + 建筑几何构图，无外链依赖）
  const ART = {
    hero: `
      <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ebe5d8"/>
            <stop offset="100%" stop-color="#d8d0c0"/>
          </linearGradient>
          <linearGradient id="hSun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7efe1" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#d9c6a9" stop-opacity="0.25"/>
          </linearGradient>
          <linearGradient id="hGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#264b38"/>
            <stop offset="100%" stop-color="#142b1f"/>
          </linearGradient>
        </defs>
        <rect width="500" height="400" fill="url(#hBg)"/>
        <path d="M90 400 V155 A125 125 0 0 1 340 155 V400 Z" fill="#f6f2e8" opacity="0.72"/>
        <circle cx="290" cy="148" r="82" fill="url(#hSun)"/>
        <rect x="148" y="182" width="128" height="218" fill="url(#hGreen)"/>
        <path d="M276 226 A74 74 0 0 1 350 300 V400 H276 Z" fill="#9a7448" opacity="0.88"/>
        <line x1="60" y1="322" x2="440" y2="322" stroke="#141413" stroke-width="1" opacity="0.22"/>
        <circle cx="212" cy="126" r="18" fill="none" stroke="#141413" stroke-width="1.2" opacity="0.35"/>
        <line x1="212" y1="88" x2="212" y2="164" stroke="#141413" stroke-width="0.9" opacity="0.22"/>
        <rect x="330" y="96" width="84" height="1" fill="#141413" opacity="0.25"/>
      </svg>`,
    vessel: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#efeae0"/>
            <stop offset="100%" stop-color="#ddd5c7"/>
          </linearGradient>
          <linearGradient id="vBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#2c2b28"/>
            <stop offset="45%" stop-color="#141413"/>
            <stop offset="100%" stop-color="#3a3731"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#vBg)"/>
        <circle cx="285" cy="96" r="56" fill="#fffaf0" opacity="0.65"/>
        <path d="M168 62 H232 L224 102 C250 118 262 152 252 192 C246 212 228 224 200 224 C172 224 154 212 148 192 C138 152 150 118 176 102 Z" fill="url(#vBody)"/>
        <ellipse cx="200" cy="62" rx="32" ry="7" fill="#3a3731"/>
        <ellipse cx="200" cy="226" rx="74" ry="8" fill="#141413" opacity="0.1"/>
        <line x1="78" y1="224" x2="322" y2="224" stroke="#141413" stroke-width="0.9" opacity="0.22"/>
      </svg>`,
    monolith: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e8ece9"/>
            <stop offset="100%" stop-color="#d4ddd7"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#mBg)"/>
        <rect x="96" y="74" width="112" height="146" rx="2" fill="#193829"/>
        <rect x="208" y="106" width="96" height="114" rx="2" fill="#9a7448" opacity="0.9"/>
        <rect x="128" y="104" width="48" height="72" fill="none" stroke="#f6f4ef" stroke-width="1" opacity="0.45"/>
        <circle cx="256" cy="144" r="18" fill="#f6f4ef" opacity="0.28"/>
        <line x1="68" y1="220" x2="332" y2="220" stroke="#141413" stroke-width="0.9" opacity="0.2"/>
      </svg>`,
    canvas: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f3efe6"/>
            <stop offset="100%" stop-color="#e2d9c8"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#cBg)"/>
        <rect x="78" y="46" width="184" height="176" fill="#fffdf9" stroke="#cfc6b6" stroke-width="1.2"/>
        <rect x="102" y="70" width="66" height="92" fill="#193829"/>
        <circle cx="135" cy="100" r="16" fill="#d9c6a9"/>
        <rect x="184" y="76" width="54" height="4" fill="#141413"/>
        <rect x="184" y="92" width="42" height="3" fill="#7d7971" opacity="0.6"/>
        <rect x="184" y="106" width="48" height="3" fill="#7d7971" opacity="0.4"/>
        <rect x="184" y="138" width="54" height="24" fill="#9a7448" opacity="0.88"/>
        <rect x="218" y="130" width="106" height="102" fill="#141413"/>
        <line x1="238" y1="158" x2="304" y2="158" stroke="#f6f4ef" stroke-width="1.2" opacity="0.65"/>
        <line x1="238" y1="176" x2="284" y2="176" stroke="#d6b68b" stroke-width="1.2" opacity="0.8"/>
        <circle cx="294" cy="204" r="10" fill="none" stroke="#f6f4ef" stroke-width="1.1" opacity="0.5"/>
      </svg>`,
    compass: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="coBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ebe7df"/>
            <stop offset="100%" stop-color="#d8d2c6"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#coBg)"/>
        <circle cx="200" cy="138" r="78" fill="none" stroke="#141413" stroke-width="1.1" opacity="0.5"/>
        <circle cx="200" cy="138" r="56" fill="none" stroke="#9a7448" stroke-width="1" stroke-dasharray="4 5"/>
        <line x1="200" y1="42" x2="200" y2="234" stroke="#141413" stroke-width="0.9" opacity="0.28"/>
        <line x1="104" y1="138" x2="296" y2="138" stroke="#141413" stroke-width="0.9" opacity="0.28"/>
        <polygon points="200,82 214,138 200,194 186,138" fill="#193829"/>
        <polygon points="200,82 214,138 200,138" fill="#9a7448"/>
        <circle cx="200" cy="138" r="5" fill="#fffdf9"/>
      </svg>`,
    arch: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2ebe0"/>
            <stop offset="100%" stop-color="#dfd3be"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#aBg)"/>
        <path d="M98 228 V138 A102 102 0 0 1 302 138 V228 Z" fill="#193829"/>
        <path d="M138 228 V146 A62 62 0 0 1 262 146 V228 Z" fill="#f2ebe0"/>
        <path d="M168 228 V164 A32 32 0 0 1 232 164 V228 Z" fill="#9a7448"/>
        <line x1="68" y1="228" x2="332" y2="228" stroke="#141413" stroke-width="1" opacity="0.25"/>
      </svg>`,
    balance: `
      <svg viewBox="0 0 400 275" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e9ebe7"/>
            <stop offset="100%" stop-color="#d5dad2"/>
          </linearGradient>
        </defs>
        <rect width="400" height="275" fill="url(#bBg)"/>
        <line x1="200" y1="54" x2="200" y2="226" stroke="#141413" stroke-width="1.2" opacity="0.45"/>
        <line x1="94" y1="126" x2="306" y2="98" stroke="#141413" stroke-width="1.5"/>
        <circle cx="116" cy="170" r="30" fill="#193829"/>
        <rect x="256" y="138" width="52" height="52" fill="#9a7448"/>
        <line x1="116" y1="124" x2="116" y2="140" stroke="#141413" stroke-width="1" opacity="0.5"/>
        <line x1="282" y1="101" x2="282" y2="138" stroke="#141413" stroke-width="1" opacity="0.5"/>
        <polygon points="184,226 216,226 200,202" fill="#141413"/>
      </svg>`,
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch {
      // ignore
    }
    return cfg.defaultLang === "en" ? "en" : "zh";
  }

  function saveLang(next) {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(cfg.offerings.map((o) => o.id));
      return parsed.filter((e) => e && validIds.has(e.id) && e.qty > 0);
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }

  function getUi() {
    return cfg.ui[lang];
  }

  function getOffering(id) {
    return cfg.offerings.find((o) => o.id === id);
  }

  function getCategoryLabel(categoryId) {
    const cat = cfg.categories.find((c) => c.id === categoryId);
    return cat ? cat[lang] : "";
  }

  function getPriceNumber(item) {
    return lang === "en" ? item.priceEn : item.priceZh;
  }

  function formatPrice(num) {
    const symbol = getUi().currency;
    return symbol + Number(num || 0).toLocaleString(lang === "en" ? "en-US" : "zh-CN");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch {
      // fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast(getUi().toasts.copyFailed);
    }
    document.body.removeChild(ta);
  }

  function syncLangButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderAll() {
    const t = getUi();
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = t.pageTitle;
    syncLangButtons();

    // 顶部 & 导航
    document.getElementById("announcementText").textContent = t.announcement;
    document.getElementById("announcementLink").textContent = t.announcementCta;
    document.getElementById("brandName").textContent = t.brandName;
    document.getElementById("brandTagline").textContent = t.brandTagline;
    document.getElementById("navCatalog").textContent = t.nav.catalog;
    document.getElementById("navProcess").textContent = t.nav.process;
    document.getElementById("navReviews").textContent = t.nav.reviews;
    document.getElementById("navFaq").textContent = t.nav.faq;
    document.getElementById("navContact").textContent = t.nav.contact;
    document.getElementById("mNavCatalog").textContent = t.nav.catalog;
    document.getElementById("mNavProcess").textContent = t.nav.process;
    document.getElementById("mNavReviews").textContent = t.nav.reviews;
    document.getElementById("mNavFaq").textContent = t.nav.faq;
    document.getElementById("mNavContact").textContent = t.nav.contact;
    document.getElementById("mobileLangLabel").textContent = t.mobileLangLabel;
    document.getElementById("inquiryTriggerLabel").textContent = t.inquiryBtn;

    // Hero
    document.getElementById("heroEyebrow").textContent = t.hero.eyebrow;
    document.getElementById("heroTitle").textContent = t.hero.title;
    document.getElementById("heroSubtitle").textContent = t.hero.subtitle;
    document.getElementById("heroPrimaryCta").textContent = t.hero.primaryCta;
    document.getElementById("heroDownloadLabel").textContent = t.hero.downloadLabel;
    document.getElementById("heroArt").innerHTML = ART.hero;
    document.getElementById("heroCardIndex").textContent = t.hero.cardIndex;
    document.getElementById("heroCardTitle").textContent = t.hero.cardTitle;
    document.getElementById("heroCardSub").textContent = t.hero.cardSub;

    const dl = cfg.catalogDownload[lang];
    for (const id of ["heroDownloadLink", "contactDownloadLink"]) {
      const link = document.getElementById(id);
      if (link && dl) {
        link.setAttribute("href", dl.href);
        link.setAttribute("download", dl.filename);
      }
    }
    document.getElementById("contactDownloadLink").textContent = t.contact.downloadBtn;

    document.getElementById("trustList").innerHTML = t.hero.trustBadges
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("heroMetrics").innerHTML = t.hero.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <strong>${escapeHtml(m.value)}</strong>
          <span>${escapeHtml(m.label)}</span>
        </div>`
      )
      .join("");

    // 区块标题
    document.getElementById("catalogKicker").textContent = t.catalog.kicker;
    document.getElementById("catalogTitle").textContent = t.catalog.title;
    document.getElementById("catalogDesc").textContent = t.catalog.desc;
    document.getElementById("searchInput").placeholder = t.catalog.searchPlaceholder;
    document.getElementById("emptyStateText").textContent = t.catalog.emptyText;
    document.getElementById("resetFilterBtn").textContent = t.catalog.resetBtn;

    document.getElementById("processKicker").textContent = t.process.kicker;
    document.getElementById("processTitle").textContent = t.process.title;
    document.getElementById("processDesc").textContent = t.process.desc;

    document.getElementById("reviewsKicker").textContent = t.reviews.kicker;
    document.getElementById("reviewsTitle").textContent = t.reviews.title;
    document.getElementById("reviewsDesc").textContent = t.reviews.desc;

    document.getElementById("faqKicker").textContent = t.faq.kicker;
    document.getElementById("faqTitle").textContent = t.faq.title;

    document.getElementById("contactKicker").textContent = t.contact.kicker;
    document.getElementById("contactTitle").textContent = t.contact.title;
    document.getElementById("contactDesc").textContent = t.contact.desc;
    document.getElementById("copyWechatBtn").textContent = t.contact.copyWechatBtn;

    const c = cfg.contact;
    const hours = lang === "en" ? c.hoursEn : c.hoursZh;
    const area = lang === "en" ? c.areaEn : c.areaZh;
    document.getElementById("contactDetails").innerHTML = `
      <div class="contact-row">
        <span>${escapeHtml(t.contact.labels.wechat)}</span>
        <strong>${escapeHtml(c.wechat)}</strong>
      </div>
      <div class="contact-row">
        <span>${escapeHtml(t.contact.labels.email)}</span>
        <strong>${escapeHtml(c.email)}</strong>
      </div>
      <div class="contact-row">
        <span>${escapeHtml(t.contact.labels.phone)}</span>
        <strong>${escapeHtml(c.phone)} · ${escapeHtml(hours)}</strong>
      </div>
      <div class="contact-row">
        <span>${escapeHtml(t.contact.labels.area)}</span>
        <strong>${escapeHtml(area)}</strong>
      </div>`;

    // 流程、评价、FAQ
    document.getElementById("processGrid").innerHTML = cfg.process[lang]
      .map(
        (p) => `
        <article class="process-card">
          <span class="step-num">${escapeHtml(p.step)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
        </article>`
      )
      .join("");

    document.getElementById("reviewsGrid").innerHTML = cfg.testimonials[lang]
      .map(
        (r) => `
        <article class="review-card">
          <div class="review-mark" aria-hidden="true">“</div>
          <p class="review-quote">${escapeHtml(r.quote)}</p>
          <div class="review-author">
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.role)}</span>
          </div>
        </article>`
      )
      .join("");

    document.getElementById("faqList").innerHTML = cfg.faqs[lang]
      .map(
        (f, idx) => `
        <div class="faq-item${idx === 0 ? " is-open" : ""}">
          <button
            type="button"
            class="faq-question"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            aria-controls="faq-ans-${idx}"
          >
            <span>${escapeHtml(f.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" id="faq-ans-${idx}"${idx === 0 ? "" : " hidden"}>
            ${escapeHtml(f.a)}
          </div>
        </div>`
      )
      .join("");

    // 抽屉静态文案
    document.getElementById("drawerTitle").textContent = t.drawer.title;
    document.getElementById("drawerSubtitle").textContent = t.drawer.subtitle;
    document.getElementById("drawerTotalLabel").textContent = t.drawer.totalLabel;
    document.getElementById("drawerHint").textContent = t.drawer.hint;
    document.getElementById("copyInquiryBtn").textContent = t.drawer.copyBtn;
    document.getElementById("clearInquiryBtn").textContent = t.drawer.clearBtn;

    // 页脚
    document.getElementById("footerCopy").textContent = t.footerCopy;
    document.getElementById("footerNote").textContent = t.footerNote;

    renderFilterTabs();
    renderCatalog();
    updateInquiryBadge();
    renderDrawer();

    if (activeModalId && !document.getElementById("detailModal").hidden) {
      openDetailModal(activeModalId);
    }
  }

  function renderFilterTabs() {
    document.getElementById("filterTabs").innerHTML = cfg.categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat.id === activeCategoryId ? "true" : "false"}"
          class="filter-tab${cat.id === activeCategoryId ? " is-active" : ""}"
          data-category-id="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat[lang])}
        </button>`
      )
      .join("");
  }

  function renderCatalog() {
    const t = getUi();
    const grid = document.getElementById("catalogGrid");
    const emptyState = document.getElementById("emptyState");
    const q = searchQuery.trim().toLowerCase();

    const list = cfg.offerings.filter((item) => {
      if (activeCategoryId !== "all" && item.categoryId !== activeCategoryId) return false;
      if (!q) return true;
      const loc = item[lang];
      const hay = [
        loc.name,
        loc.summary,
        loc.description,
        getCategoryLabel(item.categoryId),
        ...(loc.highlights || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = list
      .map((item) => {
        const loc = item[lang];
        const badgeClass =
          item.badgeTone === "bronze"
            ? " badge-bronze"
            : item.badgeTone === "forest"
              ? " badge-forest"
              : "";
        return `
          <article class="product-card">
            <div class="product-cover">
              ${ART[item.illustration] || ART.canvas}
              ${
                loc.badge
                  ? `<span class="card-badge${badgeClass}">${escapeHtml(loc.badge)}</span>`
                  : ""
              }
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span class="product-category">${escapeHtml(getCategoryLabel(item.categoryId))}</span>
                <span>${escapeHtml(loc.delivery)}</span>
              </div>
              <h3>${escapeHtml(loc.name)}</h3>
              <p class="product-summary">${escapeHtml(loc.summary)}</p>
              <div class="product-footer">
                <div class="price-box">
                  <strong>${formatPrice(getPriceNumber(item))}</strong>
                  <span>/ ${escapeHtml(loc.unit)}</span>
                </div>
                <div class="card-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-action="detail" data-id="${escapeHtml(item.id)}">
                    ${escapeHtml(t.catalog.detailBtn)}
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${escapeHtml(item.id)}">
                    ${escapeHtml(t.catalog.addBtn)}
                  </button>
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function updateInquiryBadge() {
    const count = cart.reduce((sum, entry) => sum + entry.qty, 0);
    document.getElementById("inquiryCount").textContent = String(count);
  }

  function addToCart(id) {
    const item = getOffering(id);
    if (!item) return;
    const existing = cart.find((e) => e.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    saveCart();
    updateInquiryBadge();
    renderDrawer();
    showToast(getUi().toasts.added(item[lang].name));
  }

  function changeQty(id, delta) {
    const idx = cart.findIndex((e) => e.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    updateInquiryBadge();
    renderDrawer();
  }

  function removeFromCart(id) {
    cart = cart.filter((e) => e.id !== id);
    saveCart();
    updateInquiryBadge();
    renderDrawer();
  }

  function renderDrawer() {
    const t = getUi();
    const container = document.getElementById("drawerContent");
    const totalEl = document.getElementById("drawerTotalPrice");
    let total = 0;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <p><strong>${escapeHtml(t.drawer.emptyTitle)}</strong></p>
          <p>${escapeHtml(t.drawer.emptyDesc)}</p>
        </div>`;
      totalEl.textContent = formatPrice(0);
      return;
    }

    container.innerHTML = cart
      .map((entry) => {
        const item = getOffering(entry.id);
        if (!item) return "";
        const loc = item[lang];
        const subtotal = getPriceNumber(item) * entry.qty;
        total += subtotal;
        return `
          <div class="cart-item">
            <div class="cart-item-top">
              <div>
                <span class="cart-item-cat">${escapeHtml(getCategoryLabel(item.categoryId))}</span>
                <strong>${escapeHtml(loc.name)}</strong>
              </div>
              <button type="button" class="btn-remove" data-action="remove" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(t.drawer.removeBtn)}
              </button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" aria-label="Decrease" data-action="dec" data-id="${escapeHtml(item.id)}">−</button>
                <span>${entry.qty}</span>
                <button type="button" aria-label="Increase" data-action="inc" data-id="${escapeHtml(item.id)}">+</button>
              </div>
              <span class="cart-subtotal">${formatPrice(subtotal)}</span>
            </div>
          </div>`;
      })
      .join("");

    totalEl.textContent = formatPrice(total);
  }

  function openDetailModal(id) {
    const item = getOffering(id);
    if (!item) return;
    activeModalId = id;
    const loc = item[lang];
    const t = getUi();
    const modal = document.getElementById("detailModal");
    const body = document.getElementById("modalBody");

    body.innerHTML = `
      <div class="modal-cover">${ART[item.illustration] || ART.canvas}</div>
      <div class="modal-content">
        <span class="product-category">${escapeHtml(getCategoryLabel(item.categoryId))}</span>
        <h3 id="modalTitle">${escapeHtml(loc.name)}</h3>
        <p class="modal-desc">${escapeHtml(loc.description)}</p>
        <ul class="modal-highlights">
          ${(loc.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="modal-meta-row">
          <span>${escapeHtml(t.modal.priceLabel)}: <strong>${formatPrice(getPriceNumber(item))} / ${escapeHtml(loc.unit)}</strong></span>
          <span>${escapeHtml(t.modal.deliveryLabel)}: <strong>${escapeHtml(loc.delivery)}</strong></span>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-action="modal-copy-wechat">
            ${escapeHtml(t.modal.wechatBtn)}
          </button>
          <button type="button" class="btn btn-primary" data-action="modal-add" data-id="${escapeHtml(item.id)}">
            ${escapeHtml(t.modal.addBtn)}
          </button>
        </div>
      </div>`;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    activeModalId = null;
    document.getElementById("detailModal").hidden = true;
    if (document.getElementById("inquiryDrawer").hidden) {
      document.body.style.overflow = "";
    }
  }

  function openDrawer() {
    renderDrawer();
    document.getElementById("inquiryDrawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    document.getElementById("inquiryDrawer").hidden = true;
    if (document.getElementById("detailModal").hidden) {
      document.body.style.overflow = "";
    }
  }

  function setLanguage(nextLang) {
    if (nextLang !== "zh" && nextLang !== "en") return;
    if (nextLang === lang) return;
    lang = nextLang;
    saveLang(lang);
    renderAll();
  }

  function bindEvents() {
    // 语言切换（桌面 + 移动端）
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    // 分类切换
    document.getElementById("filterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      activeCategoryId = btn.dataset.categoryId;
      renderFilterTabs();
      renderCatalog();
    });

    // 搜索
    document.getElementById("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });

    // 重置筛选
    document.getElementById("resetFilterBtn").addEventListener("click", () => {
      activeCategoryId = "all";
      searchQuery = "";
      document.getElementById("searchInput").value = "";
      renderFilterTabs();
      renderCatalog();
    });

    // 卡片按钮
    document.getElementById("catalogGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      if (btn.dataset.action === "detail") openDetailModal(btn.dataset.id);
      if (btn.dataset.action === "add") addToCart(btn.dataset.id);
    });

    // 详情弹窗
    const modal = document.getElementById("detailModal");
    document.getElementById("closeModalBtn").addEventListener("click", closeDetailModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDetailModal();
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      if (btn.dataset.action === "modal-add") {
        addToCart(btn.dataset.id);
        closeDetailModal();
        openDrawer();
      } else if (btn.dataset.action === "modal-copy-wechat") {
        copyText(cfg.contact.wechat, getUi().toasts.copiedWechat(cfg.contact.wechat));
      }
    });

    // 抽屉
    const drawer = document.getElementById("inquiryDrawer");
    document.getElementById("openInquiryBtn").addEventListener("click", openDrawer);
    document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) closeDrawer();
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      if (btn.dataset.action === "inc") changeQty(btn.dataset.id, 1);
      if (btn.dataset.action === "dec") changeQty(btn.dataset.id, -1);
      if (btn.dataset.action === "remove") removeFromCart(btn.dataset.id);
    });

    document.getElementById("copyInquiryBtn").addEventListener("click", () => {
      const t = getUi();
      if (cart.length === 0) {
        showToast(t.toasts.empty);
        return;
      }
      let total = 0;
      const lines = [t.drawer.msgHeader];
      cart.forEach((entry, i) => {
        const item = getOffering(entry.id);
        if (!item) return;
        const loc = item[lang];
        const sub = getPriceNumber(item) * entry.qty;
        total += sub;
        lines.push(`${i + 1}. ${loc.name} × ${entry.qty} ${loc.unit} (${formatPrice(sub)})`);
      });
      lines.push(`${t.drawer.msgTotal}${formatPrice(total)}`);
      lines.push(t.drawer.msgFooter);
      copyText(lines.join("\n"), t.toasts.copiedInquiry);
    });

    document.getElementById("clearInquiryBtn").addEventListener("click", () => {
      if (cart.length === 0) return;
      cart = [];
      saveCart();
      updateInquiryBadge();
      renderDrawer();
      showToast(getUi().toasts.cleared);
    });

    // 复制微信号
    document.getElementById("copyWechatBtn").addEventListener("click", () => {
      copyText(cfg.contact.wechat, getUi().toasts.copiedWechat(cfg.contact.wechat));
    });

    // FAQ
    document.getElementById("faqList").addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-question");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const willOpen = answer.hidden;
      answer.hidden = !willOpen;
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    // 移动端菜单
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      mobileBtn.setAttribute("aria-expanded", String(willOpen));
    });
    mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    // ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDetailModal();
        closeDrawer();
      }
    });
  }

  renderAll();
  bindEvents();
})();
