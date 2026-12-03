import {
  BRAND_LOGOS,
  HERO_SLIDES,
  SCROLL_BENEFITS,
  ALL_PRODUCTS,
  MEGAMENU_DATA,
  AUTOMOTIVA_SERVICE_CARDS,
  WHATSAPP_URL,
  WHATSAPP_PHONE,
} from './data.js';

/* ==========================================================================
   STATE
   ========================================================================== */
const PAGE_STEP = 3;

const state = {
  isScrolled: false,
  isMenuOpen: false,
  activeLine: 'imobiliaria',
  activeCategory: 'destaques',
  activeSlide: 0,
  activeBenefit: 0,
  visibleCount: {
    imobiliaria: PAGE_STEP,
    automotiva: PAGE_STEP,
  },
  cart: [],
  pdp: {
    productId: null,
    presentationIndex: 0,
    qty: 1,
  },
};

/* ==========================================================================
   DOM REFERENCES
   ========================================================================== */
const siteHeader = document.getElementById('siteHeader');
const productsTrigger = document.getElementById('productsTrigger');
const mobileMenuTrigger = document.getElementById('mobileMenuTrigger');
const megaMenuPanel = document.getElementById('megaMenuPanel');
const megaMenuBackdrop = document.getElementById('megaMenuBackdrop');
const megaMenuCategories = document.getElementById('megaMenuCategories');
const megaMenuCards = document.getElementById('megaMenuCards');
const megaMenuAllLink = document.getElementById('megaMenuAllLink');
const segmentButtons = document.querySelectorAll('.segment-toggle__btn');

const heroVideos = document.querySelectorAll('.hero-video');
const heroHeadline = document.getElementById('heroHeadline');
const heroSubtitle = document.getElementById('heroSubtitle');
const heroPrimaryBtn = document.getElementById('heroPrimaryBtn');
const heroPrev = document.getElementById('heroPrev');
const heroNext = document.getElementById('heroNext');
const heroDots = document.querySelectorAll('.hero-dot');

const logoMarqueeTrack = document.getElementById('logoMarqueeTrack');

const gridImobiliaria = document.getElementById('gridImobiliaria');
const moreImobiliariaWrap = document.getElementById('moreImobiliariaWrap');
const btnMoreImobiliaria = document.getElementById('btnMoreImobiliaria');

const gridAutomotiva = document.getElementById('gridAutomotiva');
const moreAutomotivaWrap = document.getElementById('moreAutomotivaWrap');
const btnMoreAutomotiva = document.getElementById('btnMoreAutomotiva');

const scrollShowcase = document.getElementById('beneficios');
const showcaseVideo = document.getElementById('showcaseVideo');
const showcaseCopy = document.getElementById('showcaseCopy');
const showcaseTitle = document.getElementById('showcaseTitle');
const showcaseDesc = document.getElementById('showcaseDesc');
const showcaseRail = document.getElementById('showcaseRail');
const showcaseProgressFill = document.getElementById('showcaseProgressFill');
const showcaseAddBtn = document.getElementById('showcaseAddBtn');

const pdpBackdrop = document.getElementById('pdpBackdrop');
const pdpModal = document.getElementById('pdpModal');
const pdpClose = document.getElementById('pdpClose');
const pdpContent = document.getElementById('pdpContent');

const cartTrigger = document.getElementById('cartTrigger');
const cartBadge = document.getElementById('cartBadge');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartClose = document.getElementById('cartClose');
const cartItemsEl = document.getElementById('cartItems');
const cartItemCountEl = document.getElementById('cartItemCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartWhatsappBtn = document.getElementById('cartWhatsappBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

/* ==========================================================================
   HELPERS & CURRENCY FORMATTING
   ========================================================================== */
function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).replace(/\u00A0/g, ' ');
}

function buildOrderWhatsAppUrl(items) {
  if (!items || items.length === 0) {
    const fallback =
      'Olá, Império das Tintas! Vim pelo site e gostaria de fazer um orçamento em Manaus.';
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(fallback)}`;
  }

  const lines = items.map(
    (item) =>
      `• ${item.qty}x ${item.name} (${item.volume}) — ${formatBRL(item.unitPrice * item.qty)}`
  );
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const message = [
    'Olá, Império das Tintas! Gostaria de finalizar este pedido pelo site:',
    '',
    ...lines,
    '',
    `Subtotal estimado: ${formatBRL(subtotal)}`,
    '',
    'Podem confirmar a disponibilidade e a entrega/retirada em Manaus?',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function splitPriceParts(value) {
  const fixed = value.toFixed(2).split('.');
  const reais = Number(fixed[0]).toLocaleString('pt-BR');
  return { reais: `R$ ${reais}`, cents: `,${fixed[1]}` };
}

function getProductById(id) {
  return ALL_PRODUCTS.find((item) => item.id === id);
}

function getProductsByLine(line) {
  return ALL_PRODUCTS.filter((item) => item.line === line);
}

function preloadProductImages() {
  ALL_PRODUCTS.forEach((p) => {
    const img = new Image();
    img.src = p.image;
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2200);
}

const BAG_ICON_SVG = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6.5 8.5H17.5L18.8 19.2C18.9 20.1 18.2 21 17.3 21H6.7C5.8 21 5.1 20.1 5.2 19.2L6.5 8.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M9 8.5V6.5C9 4.84 10.34 3.5 12 3.5C13.66 3.5 15 4.84 15 6.5V8.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>
`;

/* ==========================================================================
   1. HEADER GLASS MORPHING
   ========================================================================== */
function syncHeaderGlassState() {
  const shouldBeGlass = state.isScrolled || state.isMenuOpen;
  siteHeader.classList.toggle('is-glass', shouldBeGlass);
  siteHeader.classList.toggle('is-menu-open', state.isMenuOpen);
}

function handleScrollHeader() {
  state.isScrolled = window.scrollY > 24;
  syncHeaderGlassState();
}

window.addEventListener('scroll', handleScrollHeader, { passive: true });
handleScrollHeader();

/* ==========================================================================
   2. MEGA MENU CONTROLS & RENDERING
   ========================================================================== */
function openMegaMenu() {
  state.isMenuOpen = true;
  productsTrigger.classList.add('is-active');
  productsTrigger.setAttribute('aria-expanded', 'true');
  mobileMenuTrigger.setAttribute('aria-expanded', 'true');
  megaMenuPanel.classList.add('is-open');
  megaMenuPanel.setAttribute('aria-hidden', 'false');
  megaMenuBackdrop.classList.add('is-open');
  syncHeaderGlassState();
}

function closeMegaMenu() {
  state.isMenuOpen = false;
  productsTrigger.classList.remove('is-active');
  productsTrigger.setAttribute('aria-expanded', 'false');
  mobileMenuTrigger.setAttribute('aria-expanded', 'false');
  megaMenuPanel.classList.remove('is-open');
  megaMenuPanel.setAttribute('aria-hidden', 'true');
  megaMenuBackdrop.classList.remove('is-open');
  syncHeaderGlassState();
}

function toggleMegaMenu() {
  if (state.isMenuOpen) closeMegaMenu();
  else openMegaMenu();
}

function renderMegaMenuCategories() {
  const lineData = MEGAMENU_DATA[state.activeLine];
  megaMenuCategories.innerHTML = lineData.categories
    .map(
      (cat) => `
      <li>
        <button
          type="button"
          class="megamenu-cat-btn ${cat.id === state.activeCategory ? 'is-active' : ''}"
          data-category="${cat.id}"
        >
          <span>${cat.label}</span>
          <span class="megamenu-cat-dot" aria-hidden="true"></span>
        </button>
      </li>
    `
    )
    .join('');

  megaMenuCategories.querySelectorAll('.megamenu-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category;
      renderMegaMenuCategories();
      renderMegaMenuCards();
    });
  });
}

function renderMegaMenuCards() {
  const lineData = MEGAMENU_DATA[state.activeLine];
  const currentCat =
    lineData.categories.find((c) => c.id === state.activeCategory) ||
    lineData.categories[0];

  const products = currentCat.productIds
    .map((id) => getProductById(id))
    .filter(Boolean);

  const productCardsHTML = products
    .map(
      (prod) => `
      <article class="mm-card" data-open-pdp="${prod.id}">
        <div class="mm-card__stage">
          <img class="mm-card__img" src="${prod.image}" alt="${prod.name}" decoding="async" />
        </div>
        <span class="mm-card__tag">${prod.volume} · ${formatBRL(prod.price)}</span>
        <div class="mm-card__bar">
          <div class="mm-card__meta">
            <span class="mm-card__name">${prod.shortLabel}</span>
            <span class="mm-card__sub">${formatBRL(prod.price)} · ${prod.volume}</span>
          </div>
          <button
            type="button"
            class="mm-card__add"
            data-add-id="${prod.id}"
            aria-label="Adicionar ${prod.name} à sacola"
            title="Adicionar à sacola"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 2.5V11.5M2.5 7H11.5" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  const extraServiceHTML =
    state.activeLine === 'automotiva'
      ? AUTOMOTIVA_SERVICE_CARDS.map(
          (card) => `
        <a
          href="${card.href}"
          target="_blank"
          rel="noopener noreferrer"
          class="mm-card mm-card--service"
        >
          <div class="mm-service__content">
            <span class="mm-service__eyebrow">${card.eyebrow}</span>
            <h3 class="mm-service__title">${card.title}</h3>
            <p class="mm-service__desc">${card.desc}</p>
          </div>
          <div class="mm-card__bar">
            <div class="mm-card__meta">
              <span class="mm-card__name">${card.ctaLabel}</span>
              <span class="mm-card__sub">Atendimento em Manaus</span>
            </div>
            <span class="mm-card__add" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </div>
        </a>
      `
        ).join('')
      : '';

  megaMenuCards.innerHTML = productCardsHTML + extraServiceHTML;

  megaMenuCards.querySelectorAll('.mm-card[data-open-pdp]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.mm-card__add')) return;
      closeMegaMenu();
      openProductModal(card.dataset.openPdp);
    });
  });

  megaMenuCards.querySelectorAll('.mm-card__add[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.addId, null, 1, true);
    });
  });
}

segmentButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLine = btn.dataset.line;
    if (nextLine === state.activeLine) return;

    state.activeLine = nextLine;
    state.activeCategory = MEGAMENU_DATA[nextLine].categories[0].id;

    segmentButtons.forEach((b) => {
      const active = b.dataset.line === nextLine;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    renderMegaMenuCategories();
    renderMegaMenuCards();
  });
});

productsTrigger.addEventListener('click', toggleMegaMenu);
mobileMenuTrigger.addEventListener('click', toggleMegaMenu);
megaMenuBackdrop.addEventListener('click', closeMegaMenu);
megaMenuAllLink.addEventListener('click', closeMegaMenu);

/* ==========================================================================
   3. HERO DUAL-VIDEO CAROUSEL
   ========================================================================== */
function setHeroSlide(index) {
  const normalized = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  if (normalized === state.activeSlide) return;

  state.activeSlide = normalized;
  const slide = HERO_SLIDES[normalized];

  heroVideos.forEach((videoEl) => {
    const isTarget = Number(videoEl.dataset.videoSlide) === normalized;
    videoEl.classList.toggle('is-active', isTarget);
    if (isTarget) {
      videoEl.currentTime = 0;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      setTimeout(() => {
        if (!videoEl.classList.contains('is-active')) {
          videoEl.pause();
        }
      }, 550);
    }
  });

  heroHeadline.classList.add('is-switching');
  heroSubtitle.classList.add('is-switching');

  setTimeout(() => {
    heroHeadline.innerHTML = slide.headline;
    heroSubtitle.textContent = slide.subtitle;
    heroPrimaryBtn.querySelector('span').textContent = slide.cta;
    heroHeadline.classList.remove('is-switching');
    heroSubtitle.classList.remove('is-switching');
  }, 180);

  heroDots.forEach((dot, i) => {
    const active = i === normalized;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

heroPrev.addEventListener('click', () => setHeroSlide(state.activeSlide - 1));
heroNext.addEventListener('click', () => setHeroSlide(state.activeSlide + 1));
heroDots.forEach((dot) => {
  dot.addEventListener('click', () => setHeroSlide(Number(dot.dataset.slide)));
});

/* ==========================================================================
   4. LOGO MARQUEE
   ========================================================================== */
function renderLogoMarquee() {
  const groupHTML = BRAND_LOGOS.map(
    (logo) => `
      <div class="marquee-logo-item" title="${logo.name}">
        <img
          src="${logo.src}"
          alt="${logo.name}"
          class="marquee-logo-img ${logo.sizeClass}"
          decoding="async"
        />
      </div>
    `
  ).join('');

  logoMarqueeTrack.innerHTML = `
    <div class="marquee-group">${groupHTML}</div>
    <div class="marquee-group" aria-hidden="true">${groupHTML}</div>
  `;
}

/* ==========================================================================
   5. PRODUCT SHOWCASE SECTION (Prices on Cards + Auto-Open Cart on Add)
   ========================================================================== */
function createProductCardHTML(prod) {
  const parts = splitPriceParts(prod.price);
  return `
    <article class="shop-card" data-open-pdp="${prod.id}">
      <span class="shop-card__pill">${prod.lineLabel}</span>

      <div class="shop-card__stage">
        <img
          class="shop-card__img"
          src="${prod.image}"
          alt="${prod.name}"
          decoding="async"
        />
      </div>

      <div class="shop-card__footer">
        <div class="shop-card__default">
          <div class="shop-card__text">
            <h3 class="shop-card__title">${prod.name}</h3>
            <p class="shop-card__sub">${prod.subtitle}</p>
          </div>
          <span class="shop-card__price">${parts.reais}<span class="shop-card__price-cents">${parts.cents}</span></span>
        </div>

        <button
          type="button"
          class="shop-card__add-btn"
          data-shop-add="${prod.id}"
          aria-label="Adicionar ${prod.name} à sacola"
        >
          ${BAG_ICON_SVG}
          <span>Adicionar à sacola</span>
        </button>
      </div>
    </article>
  `;
}

function renderLineSection(line, gridEl, moreWrapEl, moreBtnEl) {
  const all = getProductsByLine(line);
  const limit = state.visibleCount[line];
  const visible = all.slice(0, limit);

  let html = visible.map(createProductCardHTML).join('');

  if (line === 'automotiva' && visible.length === 2) {
    html += `
      <a
        href="${WHATSAPP_URL}"
        target="_blank"
        rel="noopener noreferrer"
        class="shop-card shop-card--editorial"
      >
        <span class="shop-card__pill shop-card__pill--dark">Sob medida</span>
        <div class="shop-editorial__body">
          <span class="shop-editorial__eyebrow">MÁQUINA PIGMENTADORA</span>
          <h3 class="shop-editorial__title">Precisa de outra tinta automotiva?</h3>
          <p class="shop-editorial__desc">
            Preparamos bases poliéster Sherwin-Williams, vernizes Wanda e tonalidades originais sob medida em Manaus.
          </p>
        </div>
        <div class="shop-editorial__cta">
          <span>Consultar no WhatsApp</span>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8H13M13 8L8.8 3.8M13 8L8.8 12.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </a>
    `;
  }

  gridEl.innerHTML = html;

  gridEl.querySelectorAll('.shop-card[data-open-pdp]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.shop-card__add-btn')) return;
      openProductModal(card.dataset.openPdp);
    });
  });

  // Clicking "Adicionar à sacola" immediately adds the product AND opens the Cart Drawer
  gridEl.querySelectorAll('.shop-card__add-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.shopAdd, null, 1, true);
    });
  });

  if (all.length <= PAGE_STEP) {
    moreWrapEl.hidden = true;
  } else {
    moreWrapEl.hidden = false;
    const remaining = all.length - visible.length;
    if (remaining > 0) {
      moreBtnEl.innerHTML = `
        <span>Ver mais (${remaining})</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 2.5V11.5M2.5 7H11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      `;
    } else {
      moreBtnEl.innerHTML = `
        <span>Ver menos</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2.5 7H11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      `;
    }
  }
}

btnMoreImobiliaria.addEventListener('click', () => {
  const total = getProductsByLine('imobiliaria').length;
  if (state.visibleCount.imobiliaria < total) {
    state.visibleCount.imobiliaria = Math.min(total, state.visibleCount.imobiliaria + PAGE_STEP);
  } else {
    state.visibleCount.imobiliaria = PAGE_STEP;
    document.getElementById('linha-imobiliaria').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  renderLineSection('imobiliaria', gridImobiliaria, moreImobiliariaWrap, btnMoreImobiliaria);
});

btnMoreAutomotiva.addEventListener('click', () => {
  const total = getProductsByLine('automotiva').length;
  if (state.visibleCount.automotiva < total) {
    state.visibleCount.automotiva = Math.min(total, state.visibleCount.automotiva + PAGE_STEP);
  } else {
    state.visibleCount.automotiva = PAGE_STEP;
  }
  renderLineSection('automotiva', gridAutomotiva, moreAutomotivaWrap, btnMoreAutomotiva);
});

/* ==========================================================================
   6. CINEMATIC SCROLL-SCRUBBED VIDEO BENEFITS ENGINE (Left <-> Right Turns)
   - Smoothly scrubs showcase-video.mp4 (Coral Rende Muito) on mouse scroll
   - Each benefit drives an alternating Left -> Right -> Left -> Right -> Center turn
   - Never exposes the back of the can; keeps framing strictly in the clean front arc
   ========================================================================== */
function initScrollShowcase() {
  if (!scrollShowcase || !showcaseVideo) return;

  // Render right-side minimalist step rail
  showcaseRail.innerHTML = SCROLL_BENEFITS.map(
    (b, idx) => `
      <button
        type="button"
        class="showcase-step ${idx === 0 ? 'is-active' : ''}"
        data-benefit-idx="${idx}"
      >
        <span class="showcase-step__dot" aria-hidden="true"></span>
        <span>${b.stepLabel}</span>
      </button>
    `
  ).join('');

  const stepButtons = showcaseRail.querySelectorAll('.showcase-step');

  // Allow clicking any step on the right rail to smoothly scroll right to that benefit
  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.benefitIdx);
      const rect = scrollShowcase.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, scrollShowcase.offsetHeight - window.innerHeight);
      const targetProgress = (idx + 0.5) / SCROLL_BENEFITS.length;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
    });
  });

  // Add Coral Rende Muito directly from the showcase CTA & open Cart
  showcaseAddBtn.addEventListener('click', () => {
    addToCart('coral-rende-muito', null, 1, true);
  });

  // Normalized front-arc turning waypoints inside the 5s studio video:
  // 0.03 (center) -> 0.30 (turn left) -> 0.80 (turn right) -> 0.28 (turn left) -> 0.82 (turn right) -> 0.96 (center)
  const TURN_KEYFRAMES = [0.03, 0.30, 0.80, 0.28, 0.82, 0.96];

  function computeTargetVideoFraction(progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const segments = TURN_KEYFRAMES.length - 1;
    const scaled = clamped * segments;
    const segIdx = Math.min(segments - 1, Math.floor(scaled));
    const localT = scaled - segIdx;
    // Cosine ease-in-out for organic, weighted studio turntable motion
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * localT);
    const start = TURN_KEYFRAMES[segIdx];
    const end = TURN_KEYFRAMES[segIdx + 1];
    return start + (end - start) * eased;
  }

  let targetFraction = TURN_KEYFRAMES[0];
  let smoothedFraction = TURN_KEYFRAMES[0];
  let videoReady = false;

  const markVideoReady = () => {
    if (showcaseVideo.duration && !Number.isNaN(showcaseVideo.duration)) {
      videoReady = true;
      showcaseVideo.pause();
    }
  };

  showcaseVideo.addEventListener('loadedmetadata', markVideoReady);
  showcaseVideo.addEventListener('loadeddata', markVideoReady);
  if (showcaseVideo.readyState >= 1) markVideoReady();

  function updateBenefitCopy(nextIdx) {
    if (nextIdx === state.activeBenefit) return;
    state.activeBenefit = nextIdx;
    const benefit = SCROLL_BENEFITS[nextIdx];

    stepButtons.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === nextIdx);
    });

    showcaseCopy.classList.add('is-switching');
    setTimeout(() => {
      showcaseTitle.innerHTML = `${benefit.titleLine1}<br />${benefit.titlePlain} <em>${benefit.titleItalic}</em>`;
      showcaseDesc.textContent = benefit.description;
      showcaseCopy.classList.remove('is-switching');
    }, 150);
  }

  function computeScrollProgress() {
    const rect = scrollShowcase.getBoundingClientRect();
    const scrollable = Math.max(1, scrollShowcase.offsetHeight - window.innerHeight);
    const raw = -rect.top / scrollable;
    return Math.max(0, Math.min(1, raw));
  }

  function onShowcaseScroll() {
    const progress = computeScrollProgress();
    targetFraction = computeTargetVideoFraction(progress);

    if (showcaseProgressFill) {
      showcaseProgressFill.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    const benefitIdx = Math.min(
      SCROLL_BENEFITS.length - 1,
      Math.floor(progress * SCROLL_BENEFITS.length)
    );
    updateBenefitCopy(benefitIdx);
  }

  function rafLoop() {
    smoothedFraction += (targetFraction - smoothedFraction) * 0.14;

    if (videoReady && showcaseVideo.readyState >= 2 && showcaseVideo.duration) {
      const targetTime = smoothedFraction * showcaseVideo.duration;
      if (Math.abs(showcaseVideo.currentTime - targetTime) > 0.014) {
        try {
          showcaseVideo.currentTime = targetTime;
        } catch {
          // Ignore transient seek errors while buffering
        }
      }
    }

    requestAnimationFrame(rafLoop);
  }

  window.addEventListener('scroll', onShowcaseScroll, { passive: true });
  onShowcaseScroll();
  requestAnimationFrame(rafLoop);
}

/* ==========================================================================
   7. PRODUCT DETAIL MODAL (Print 11 Architecture + Live Presentation Prices)
   ========================================================================== */
function openProductModal(productId) {
  const prod = getProductById(productId);
  if (!prod) return;

  state.pdp.productId = prod.id;
  state.pdp.presentationIndex = 0;
  state.pdp.qty = 1;

  const initialPres = prod.presentations[0];
  const priceParts = splitPriceParts(initialPres.price);
  const installment = formatBRL(initialPres.price / 3);

  pdpContent.innerHTML = `
    <div class="pdp-visual">
      <span class="shop-card__pill">${prod.lineLabel}</span>
      <img src="${prod.image}" alt="${prod.name}" />
    </div>

    <div class="pdp-details">
      <nav class="pdp-breadcrumb" aria-label="Caminho">
        <span>Início</span> / <span>${prod.lineLabel}</span> / <strong>${prod.name}</strong>
      </nav>

      <p class="pdp-eyebrow">${prod.lineLabel.toUpperCase()} · ${prod.categoryTag}</p>

      <h2 class="pdp-title" id="pdpTitle">
        <span>${prod.titlePrimary}</span>
        <span class="pdp-title--muted">${prod.titleSecondary}</span>
      </h2>

      <div class="pdp-price-row">
        <span class="pdp-price-main" id="pdpPriceMain">${priceParts.reais}<span class="pdp-price-cents">${priceParts.cents}</span></span>
        <span class="pdp-price-installments" id="pdpInstallments">ou 3x de ${installment} sem juros</span>
      </div>

      <p class="pdp-availability">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 7H14V16H3V7ZM14 10H18.5L21 13V16H14V10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="7.5" cy="17.5" r="2" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="17.5" cy="17.5" r="2" stroke="currentColor" stroke-width="1.6"/>
        </svg>
        <span>PRONTA ENTREGA EM MANAUS · MÁQUINA PIGMENTADORA NA HORA</span>
      </p>

      <div class="pdp-section-block">
        <p class="pdp-label">APRESENTAÇÃO <span id="pdpSelectedPres">${initialPres.label}</span></p>
        <div class="pdp-pres-list">
          ${prod.presentations
            .map(
              (pres, i) => `
            <button
              type="button"
              class="pdp-pres-btn ${i === 0 ? 'is-active' : ''}"
              data-pres-idx="${i}"
            >${pres.label}</button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="pdp-actions">
        <div class="pdp-action-row">
          <div class="pdp-qty" aria-label="Quantidade">
            <button type="button" id="pdpQtyMinus" aria-label="Diminuir quantidade">−</button>
            <span id="pdpQtyVal">1</span>
            <button type="button" id="pdpQtyPlus" aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="button" class="pdp-btn pdp-btn--primary" id="pdpAddToBag">
            <span>Adicionar à sacola</span>
          </button>
        </div>

        <a
          id="pdpWhatsappBtn"
          href="${buildOrderWhatsAppUrl([{ name: prod.name, volume: initialPres.label, unitPrice: initialPres.price, qty: 1 }])}"
          target="_blank"
          rel="noopener noreferrer"
          class="pdp-btn pdp-btn--dark"
        >
          <span>Pedir agora no WhatsApp</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <div class="pdp-accordions">
        <details class="pdp-acc" open>
          <summary>Sobre o produto</summary>
          <p>${prod.about}</p>
        </details>
        <details class="pdp-acc" open>
          <summary>Rendimento e secagem</summary>
          <p>${prod.yieldInfo}</p>
        </details>
        <details class="pdp-acc">
          <summary>Como aplicar</summary>
          <p>${prod.howToUse}</p>
        </details>
        <details class="pdp-acc">
          <summary>Retirada e entrega em Manaus</summary>
          <p>Retirada na loja (Rua Formosa, Nº 109 – Parque das Nações, Manaus) ou entrega combinada direto pelo nosso WhatsApp.</p>
        </details>
      </div>
    </div>
  `;

  const pdpWhatsappBtn = document.getElementById('pdpWhatsappBtn');
  const syncPdpWhatsappHref = () => {
    const chosen = prod.presentations[state.pdp.presentationIndex];
    if (pdpWhatsappBtn) {
      pdpWhatsappBtn.href = buildOrderWhatsAppUrl([
        {
          name: prod.name,
          volume: chosen.label,
          unitPrice: chosen.price,
          qty: state.pdp.qty,
        },
      ]);
    }
  };

  // Bind presentation buttons with live price & WhatsApp message update
  pdpContent.querySelectorAll('.pdp-pres-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.presIdx);
      state.pdp.presentationIndex = idx;
      const chosen = prod.presentations[idx];
      const parts = splitPriceParts(chosen.price);

      pdpContent.querySelectorAll('.pdp-pres-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('pdpSelectedPres').textContent = chosen.label;
      document.getElementById('pdpPriceMain').innerHTML = `${parts.reais}<span class="pdp-price-cents">${parts.cents}</span>`;
      document.getElementById('pdpInstallments').textContent = `ou 3x de ${formatBRL(chosen.price / 3)} sem juros`;
      syncPdpWhatsappHref();
    });
  });

  const qtyValEl = document.getElementById('pdpQtyVal');
  document.getElementById('pdpQtyMinus').addEventListener('click', () => {
    state.pdp.qty = Math.max(1, state.pdp.qty - 1);
    qtyValEl.textContent = String(state.pdp.qty);
    syncPdpWhatsappHref();
  });
  document.getElementById('pdpQtyPlus').addEventListener('click', () => {
    state.pdp.qty += 1;
    qtyValEl.textContent = String(state.pdp.qty);
    syncPdpWhatsappHref();
  });

  document.getElementById('pdpAddToBag').addEventListener('click', () => {
    const chosen = prod.presentations[state.pdp.presentationIndex];
    closeProductModal();
    addToCart(prod.id, chosen, state.pdp.qty, true);
  });

  pdpBackdrop.classList.add('is-open');
  pdpModal.classList.add('is-open');
  pdpModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  pdpBackdrop.classList.remove('is-open');
  pdpModal.classList.remove('is-open');
  pdpModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

pdpClose.addEventListener('click', closeProductModal);
pdpBackdrop.addEventListener('click', closeProductModal);

/* ==========================================================================
   8. CART / SACOLA DRAWER (Auto-Opens on Add + Live Subtotal Calculation)
   ========================================================================== */
function openCartDrawer() {
  if (state.isMenuOpen) closeMegaMenu();
  cartDrawer.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartBackdrop.classList.add('is-open');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartBackdrop.classList.remove('is-open');
}

function addToCart(productId, presentationObj = null, qty = 1, autoOpen = true) {
  const product = getProductById(productId);
  if (!product) return;

  const chosen = presentationObj || product.presentations[0];
  const key = `${productId}__${chosen.label}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      image: product.image,
      volume: chosen.label,
      unitPrice: chosen.price,
      qty,
    });
  }

  updateCartUI();
  showToast(`${product.name} (${chosen.label}) adicionado à sacola`);

  if (autoOpen) {
    openCartDrawer();
  }
}

function updateCartItemQty(key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  }
  updateCartUI();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((item) => item.key !== key);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  cartBadge.textContent = String(totalCount);
  cartBadge.dataset.empty = totalCount === 0 ? 'true' : 'false';
  cartBadge.classList.remove('is-bump');
  void cartBadge.offsetWidth;
  if (totalCount > 0) cartBadge.classList.add('is-bump');

  cartItemCountEl.textContent = totalCount === 1 ? '1 item' : `${totalCount} itens`;
  cartSubtotalEl.textContent = formatBRL(subtotal);
  if (cartWhatsappBtn) {
    cartWhatsappBtn.href = buildOrderWhatsAppUrl(state.cart);
  }

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Sua sacola está vazia.</p>
        <span>Passe o mouse sobre qualquer produto e clique em <strong>Adicionar à sacola</strong>.</span>
      </div>
    `;
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-item__title">${item.name}</div>
          <div class="cart-item__meta">${item.volume} · ${formatBRL(item.unitPrice)} un.</div>
          <div class="cart-item__bottom">
            <div class="cart-item__controls">
              <button type="button" class="cart-qty-btn" data-qty-minus="${item.key}" aria-label="Diminuir">−</button>
              <span>${item.qty}</span>
              <button type="button" class="cart-qty-btn" data-qty-plus="${item.key}" aria-label="Aumentar">+</button>
            </div>
            <span class="cart-item__line-total">${formatBRL(item.unitPrice * item.qty)}</span>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-remove-key="${item.key}">
          Remover
        </button>
      </div>
    `
    )
    .join('');

  cartItemsEl.querySelectorAll('[data-qty-minus]').forEach((btn) => {
    btn.addEventListener('click', () => updateCartItemQty(btn.dataset.qtyMinus, -1));
  });
  cartItemsEl.querySelectorAll('[data-qty-plus]').forEach((btn) => {
    btn.addEventListener('click', () => updateCartItemQty(btn.dataset.qtyPlus, 1));
  });
  cartItemsEl.querySelectorAll('[data-remove-key]').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.removeKey));
  });
}

cartTrigger.addEventListener('click', openCartDrawer);
cartClose.addEventListener('click', closeCartDrawer);
cartBackdrop.addEventListener('click', closeCartDrawer);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (pdpModal.classList.contains('is-open')) closeProductModal();
    else if (state.isMenuOpen) closeMegaMenu();
    else if (cartDrawer.classList.contains('is-open')) closeCartDrawer();
  }
});

/* ==========================================================================
   6.5 CTA HERO -> FLOATING FOOTER SCROLL-REVEAL CHOREOGRAPHY
   - Gently fades the left CTA copy back as the white Footer Card rises over the Iquine photo
   ========================================================================== */
function initCtaFooterReveal() {
  const ctaContent = document.getElementById('ctaStageContent');
  const footerOverlay = document.getElementById('ctaFooterOverlay');
  if (!ctaContent || !footerOverlay) return;

  function onScroll() {
    const rect = footerOverlay.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    // Start fading CTA text once the white footer card enters the lower 85% of viewport
    const startY = vh * 0.9;
    const endY = vh * 0.38;
    const raw = (startY - rect.top) / (startY - endY);
    const t = Math.max(0, Math.min(1, raw));

    ctaContent.style.opacity = String(1 - t);
    ctaContent.style.transform = `translateY(${(-t * 28).toFixed(1)}px)`;
    ctaContent.style.pointerEvents = t > 0.7 ? 'none' : 'auto';
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   6.6 MOBILE-ONLY SWIPE CAROUSEL DOTS FOR "SOBRE A IMPÉRIO" PHOTOS
   ========================================================================== */
function initAboutMobileCarousel() {
  const fan = document.getElementById('aboutFan');
  const dotsWrap = document.getElementById('aboutSwipeDots');
  if (!fan || !dotsWrap) return;

  const cards = Array.from(fan.querySelectorAll('.about-photo'));
  const dots = Array.from(dotsWrap.querySelectorAll('.about-swipe-dot'));

  function syncActiveDot() {
    const centerX = fan.scrollLeft + fan.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(cardCenter - centerX);
      if (d < minDist) {
        minDist = d;
        closestIdx = i;
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === closestIdx));
  }

  fan.addEventListener('scroll', syncActiveDot, { passive: true });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.aboutIdx);
      const target = cards[idx];
      if (!target) return;
      fan.scrollTo({
        left: target.offsetLeft - (fan.clientWidth - target.offsetWidth) / 2,
        behavior: 'smooth',
      });
    });
  });
}

/* ==========================================================================
   INITIAL RENDER
   ========================================================================== */
preloadProductImages();
renderMegaMenuCategories();
renderMegaMenuCards();
renderLogoMarquee();
renderLineSection('imobiliaria', gridImobiliaria, moreImobiliariaWrap, btnMoreImobiliaria);
renderLineSection('automotiva', gridAutomotiva, moreAutomotivaWrap, btnMoreAutomotiva);
initScrollShowcase();
initCtaFooterReveal();
initAboutMobileCarousel();
updateCartUI();
