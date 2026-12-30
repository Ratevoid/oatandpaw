// OAT & PAW (오트앤포) V2 Main Storefront Controller (ES Module, zero external dependencies)

import { STORE_CONFIG } from './store-config.js';
import {
  ALL_KR_SIZES,
  BREED_PRESETS,
  PRODUCTS,
  SIZE_TABLE,
  REVIEWS,
  FAQS,
  LEGAL_DOCS,
  getProductFactorySpec,
  isSizeAvailableForProduct,
  getDefaultAvailableSize,
} from './products.js';
import {
  formatKRW,
  validateCoupon,
  calculateTotals,
  recommendKoreanSize,
  validatePCCC,
  formatKrPhone,
  validateKrPhone,
  romanizeKoreanName,
  generateOrderId,
} from './pricing.js';
import { store, isAdminMode } from './state.js';
import { renderAdminDrawer } from './admin-ops.js';

// DOM refs
const els = {
  catalogGrid: document.getElementById('catalog-grid'),
  catalogFilterNote: document.getElementById('catalog-filter-note'),
  breedPresetsRow: document.getElementById('breed-presets-row'),
  sizeGuideTbody: document.getElementById('size-guide-tbody'),
  skuSizeMatrixTbody: document.getElementById('sku-size-matrix-tbody'),
  reviewsGrid: document.getElementById('reviews-grid'),
  faqList: document.getElementById('faq-list'),
  cartCountBadge: document.getElementById('cart-count-badge'),
  drawerCartCount: document.getElementById('drawer-cart-count'),
  headerSizePill: document.getElementById('header-size-pill'),
  headerSizeValue: document.getElementById('header-size-value'),
  // Size calculator
  calcChest: document.getElementById('calc-chest'),
  calcBack: document.getElementById('calc-back'),
  calcFluffy: document.getElementById('calc-fluffy'),
  calcChestVal: document.getElementById('calc-chest-val'),
  calcBackVal: document.getElementById('calc-back-val'),
  calcRecCode: document.getElementById('calc-rec-code'),
  calcRecWeight: document.getElementById('calc-rec-weight'),
  calcRecNote: document.getElementById('calc-rec-note'),
  calcMatchingSkus: document.getElementById('calc-matching-skus'),
  applyRecSizeBtn: document.getElementById('apply-rec-size-btn'),
  // Product modal
  productModal: document.getElementById('product-modal'),
  productModalTitle: document.getElementById('pdp-modal-title'),
  productModalBody: document.getElementById('product-modal-body'),
  closeProductModal: document.getElementById('close-product-modal'),
  // Cart drawer
  cartDrawer: document.getElementById('cart-drawer'),
  openCartBtn: document.getElementById('open-cart-btn'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  shippingMeterText: document.getElementById('shipping-meter-text'),
  shippingProgressFill: document.getElementById('shipping-progress-fill'),
  cartItemsContainer: document.getElementById('cart-items-container'),
  couponInput: document.getElementById('coupon-input'),
  applyCouponBtn: document.getElementById('apply-coupon-btn'),
  quickSpring20Btn: document.getElementById('quick-spring20-btn'),
  announceApplyCoupon: document.getElementById('announce-apply-coupon'),
  couponFeedback: document.getElementById('coupon-feedback'),
  cartTotalsBox: document.getElementById('cart-totals-box'),
  proceedCheckoutBtn: document.getElementById('proceed-checkout-btn'),
  // Checkout modal
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutModalBody: document.getElementById('checkout-modal-body'),
  closeCheckoutModal: document.getElementById('close-checkout-modal'),
  // Legal modal
  legalModal: document.getElementById('legal-modal'),
  legalModalTitle: document.getElementById('legal-modal-title'),
  legalModalBody: document.getElementById('legal-modal-body'),
  closeLegalModal: document.getElementById('close-legal-modal'),
  // Admin ops
  openAdminBtn: document.getElementById('open-admin-btn'),
  opsOrderCount: document.getElementById('ops-order-count'),
  adminDrawer: document.getElementById('admin-drawer'),
  // Toast
  toast: document.getElementById('toast'),
};

let activePresetId = 'bichon';
let currentCalcRec = recommendKoreanSize({ chestCm: 40, backCm: 29, isFluffy: true });
let toastTimer = null;

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 2600);
}

function syncBodyLock() {
  const anyOpen = [els.productModal, els.cartDrawer, els.checkoutModal, els.legalModal, els.adminDrawer].some(
    (el) => el && el.classList.contains('is-open')
  );
  document.body.classList.toggle('modal-open', anyOpen);
}

function openLayer(el) {
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  syncBodyLock();
}

function closeLayer(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  syncBodyLock();
}

// 1. Render Catalog Grid (reflects recommended size match & honest unavailable size notes)
function renderCatalog() {
  const recSize = store.recommendedSize;

  if (els.catalogFilterNote) {
    if (recSize) {
      const availCount = PRODUCTS.filter((p) => isSizeAvailableForProduct(p, recSize)).length;
      els.catalogFilterNote.innerHTML = `내 추천 사이즈 <strong>${recSize}</strong> 착용 가능 <strong>${availCount}/4종</strong> 하이라이트 중 · 상품별 실측 단면(cm)을 확인하세요.`;
    } else {
      els.catalogFilterNote.textContent = '카드를 눌러 실물 디테일과 상품별 실제 평면 실측(cm)을 확인해 보세요.';
    }
  }

  els.catalogGrid.innerHTML = PRODUCTS.map((p) => {
    const offPct = Math.round(((p.compareAt - p.price) / p.compareAt) * 100);
    const secondImg = p.images[1] ? p.images[1] : p.images[0];
    const isSageBadge = p.badge === 'BEST' || p.badge === '70g 초경량' || p.badge === 'WATERPROOF';

    const recSpec = recSize ? getProductFactorySpec(p, recSize) : null;
    const isRecMatch = Boolean(recSpec && recSpec.available);
    const isRecUnavailable = Boolean(recSize && recSpec && !recSpec.available);

    const unavailableBadges = Object.values(p.unavailableReason || {});
    const sizePillsHtml = ALL_KR_SIZES.map((sz) => {
      const avail = isSizeAvailableForProduct(p, sz);
      const isHighlight = recSize === sz && avail;
      return `<span class="mini-size-chip ${avail ? '' : 'is-off'} ${isHighlight ? 'is-rec' : ''}" title="${avail ? `${sz} 착용 가능` : p.unavailableReason?.[sz] || `${sz} 미출시`}">${sz}</span>`;
    }).join('');

    let matchBannerHtml = '';
    if (isRecMatch) {
      matchBannerHtml = `<div class="card-match-pill is-ok">내 추천 ${recSize} 착용 가능 · 가슴 ${recSpec.chestCm}cm</div>`;
    } else if (isRecUnavailable) {
      matchBannerHtml = `<div class="card-match-pill is-off">${recSpec.reason}</div>`;
    }

    return `
      <article class="product-card ${isRecMatch ? 'is-size-match' : ''} ${isRecUnavailable ? 'is-size-unavailable' : ''}" data-product-id="${p.id}" data-sku="${p.sku}">
        <div class="product-media" data-open-product="${p.id}" role="button" tabindex="0" aria-label="${p.name} 상세 보기">
          <img class="img-main" src="${p.images[0].src}" alt="${p.images[0].alt}" />
          <img class="img-hover ${secondImg.fit === 'contain' ? 'is-contain' : ''}" src="${secondImg.src}" alt="${p.name} 실물 디테일" />
          <div class="product-badge-row">
            <span class="badge-tag ${isSageBadge ? 'is-sage' : ''}">${p.badge}</span>
            <span class="badge-off">${p.badge.includes('g') ? `${offPct}% OFF` : `${p.weightG}g · ${offPct}%`}</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">${p.sku} · ${p.badgeSub}</div>
          <h3 class="product-name" data-open-product="${p.id}">${p.name}</h3>
          <p class="product-sub">${p.subtitle}</p>
          ${matchBannerHtml}
          <div class="product-price-row">
            <span class="price-now">${formatKRW(p.price)}</span>
            <span class="price-was">${formatKRW(p.compareAt)}</span>
          </div>
          <div class="product-sizes-row" aria-label="출시 사이즈">
            ${sizePillsHtml}
          </div>
          ${
            unavailableBadges.length
              ? `<div class="product-unavail-note">${unavailableBadges.join(' · ')}</div>`
              : `<div class="product-unavail-note is-full">전 5사이즈 출시 · 최대 58cm (코기 XL)</div>`
          }
          <button type="button" class="product-card-btn" data-open-product="${p.id}">
            실측 cm 보기 · 담기
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// 2. Render Breed Presets, Size Table, Per-SKU Flat-Lay cm Matrix & Calculator
function renderBreedPresets() {
  if (!els.breedPresetsRow) return;
  els.breedPresetsRow.innerHTML = BREED_PRESETS.map(
    (preset) => `
      <button type="button" class="breed-preset-btn ${preset.id === activePresetId ? 'is-active' : ''}" data-preset-id="${preset.id}">
        ${preset.label}
      </button>
    `
  ).join('');

  els.breedPresetsRow.querySelectorAll('[data-preset-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = BREED_PRESETS.find((b) => b.id === btn.dataset.presetId);
      if (!preset) return;
      activePresetId = preset.id;
      els.calcChest.value = String(preset.chestCm);
      els.calcBack.value = String(preset.backCm);
      els.calcFluffy.checked = preset.isFluffy;
      renderBreedPresets();
      updateSizeCalculator();
    });
  });
}

function renderSizeTable(highlightCode) {
  els.sizeGuideTbody.innerHTML = SIZE_TABLE.map(
    (row) => `
      <tr class="${row.code === highlightCode ? 'is-recommended' : ''}">
        <td>
          <span class="size-code-badge">
            ${row.code}
            ${row.badge ? `<span class="sm-star">${row.badge}</span>` : ''}
          </span>
        </td>
        <td>${row.chestMin}–${row.chestMax} cm</td>
        <td>${row.backMin}–${row.backMax} cm</td>
        <td>${row.weightRange}</td>
      </tr>
    `
  ).join('');
}

function renderSkuSizeMatrix(highlightCode) {
  if (!els.skuSizeMatrixTbody) return;

  document.querySelectorAll('.sku-matrix-table thead th[data-col-size]').forEach((th) => {
    th.classList.toggle('is-col-active', th.dataset.colSize === highlightCode);
  });

  els.skuSizeMatrixTbody.innerHTML = PRODUCTS.map((p) => {
    const cells = ALL_KR_SIZES.map((sz) => {
      const spec = getProductFactorySpec(p, sz);
      const isColActive = sz === highlightCode;
      if (!spec || !spec.available) {
        return `<td class="matrix-cell is-unavail ${isColActive ? 'is-col-active' : ''}" title="${spec?.reason || `${sz} 미출시`}">미출시</td>`;
      }
      return `<td class="matrix-cell ${isColActive ? 'is-col-active' : ''}"><strong>${spec.chestCm}</strong><span>/${spec.backCm}</span></td>`;
    }).join('');

    return `
      <tr>
        <td class="matrix-sku-cell">
          <button type="button" class="matrix-sku-link" data-open-product="${p.id}">
            <strong>${p.slot}</strong> ${p.shortName}
            <small>${p.weightLabel}</small>
          </button>
        </td>
        ${cells}
      </tr>
    `;
  }).join('');
}

function renderMatchingSkuPills(recCode) {
  if (!els.calcMatchingSkus) return;
  els.calcMatchingSkus.innerHTML = PRODUCTS.map((p) => {
    const spec = getProductFactorySpec(p, recCode);
    if (spec && spec.available) {
      return `
        <button type="button" class="calc-sku-chip is-avail" data-open-product="${p.id}" data-open-size="${recCode}">
          <span><strong>${p.slot}</strong> ${p.shortName}</span>
          <em>가슴 ${spec.chestCm} · 등 ${spec.backCm}cm →</em>
        </button>
      `;
    }
    return `
      <span class="calc-sku-chip is-disabled" aria-disabled="true">
        <span><strong>${p.slot}</strong> ${p.shortName}</span>
        <em>${spec?.reason || `${recCode} 미출시`}</em>
      </span>
    `;
  }).join('');
}

function updateSizeCalculator() {
  const chestCm = Number(els.calcChest.value);
  const backCm = Number(els.calcBack.value);
  const isFluffy = els.calcFluffy.checked;

  els.calcChestVal.textContent = `${chestCm} cm`;
  els.calcBackVal.textContent = `${backCm} cm`;

  currentCalcRec = recommendKoreanSize({ chestCm, backCm, isFluffy });
  els.calcRecCode.textContent = currentCalcRec.code;
  els.calcRecWeight.textContent = `${currentCalcRec.weightRange} (${currentCalcRec.breeds})`;
  els.calcRecNote.textContent = `${currentCalcRec.note}${isFluffy ? ' · 털 여유 +2cm 반영' : ''}`;

  const availCount = PRODUCTS.filter((p) => isSizeAvailableForProduct(p, currentCalcRec.code)).length;
  els.applyRecSizeBtn.textContent = `추천 사이즈(${currentCalcRec.code}) 적용 · 착용 가능 ${availCount}종 하이라이트`;

  renderSizeTable(currentCalcRec.code);
  renderSkuSizeMatrix(currentCalcRec.code);
  renderMatchingSkuPills(currentCalcRec.code);
}

// 3. Render Reviews & FAQ
function renderReviews() {
  els.reviewsGrid.innerHTML = REVIEWS.map(
    (r) => `
      <article class="review-card">
        <div class="review-top">
          <span class="stars" aria-label="별점 5점">★★★★★</span>
          <span class="review-verified">실구매 인증</span>
        </div>
        <h3 class="review-title">${r.title}</h3>
        <p class="review-body">${r.body}</p>
        <div class="review-foot">
          <strong>${r.author} · ${r.petInfo}</strong>
          <span>${r.productName} · ${r.date}</span>
        </div>
      </article>
    `
  ).join('');
}

function renderFaqs() {
  els.faqList.innerHTML = FAQS.map(
    (item, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary>${item.q}</summary>
        <div class="faq-answer">${item.a}</div>
      </details>
    `
  ).join('');
}

// 4. Product Detail Modal (Per-SKU Real Flat-Lay cm + Honest Disabled Unavailable Sizes)
function openProductModal(productId, preferredSizeOverride = '') {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let activeImgIdx = 0;
  let selectedOption = product.options[0].label;
  const preferredSize = preferredSizeOverride || store.recommendedSize;
  let selectedSize = getDefaultAvailableSize(product, preferredSize);
  let qty = 1;

  const offPct = Math.round(((product.compareAt - product.price) / product.compareAt) * 100);
  els.productModalTitle.textContent = `${product.name} · ${product.sku}`;

  function renderPdp() {
    const activeImg = product.images[activeImgIdx] || product.images[0];
    const sizeInfo = SIZE_TABLE.find((s) => s.code === selectedSize) || SIZE_TABLE[2];
    const factorySpec = getProductFactorySpec(product, selectedSize);
    const unavailableList = Object.entries(product.unavailableReason || {});

    const recUnavailableNotice =
      store.recommendedSize && !isSizeAvailableForProduct(product, store.recommendedSize)
        ? `<div class="pdp-honest-warn">내 추천 사이즈 <strong>${store.recommendedSize}</strong>은(는) 이 상품에서 미출시입니다 (${product.unavailableReason?.[store.recommendedSize] || '미출시'}).</div>`
        : '';

    els.productModalBody.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-img-wrap ${activeImg.fit === 'contain' ? 'is-contain-wrap' : ''}">
            <img src="${activeImg.src}" alt="${activeImg.alt}" id="pdp-main-image" class="${activeImg.fit === 'contain' ? 'is-contain' : ''}" />
            <span class="pdp-img-caption">${activeImg.caption}</span>
          </div>
          <div class="pdp-thumbs">
            ${product.images
              .map(
                (img, idx) => `
              <button type="button" class="pdp-thumb ${idx === activeImgIdx ? 'is-active' : ''}" data-thumb-idx="${idx}" aria-label="${img.caption}">
                <img src="${img.src}" alt="${img.alt}" />
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="pdp-info">
          <div>
            <span class="eyebrow">${product.slot} · ${product.badge} · ${product.weightLabel}</span>
            <h3 class="pdp-title">${product.name}</h3>
            <p class="pdp-sub">${product.subtitle}</p>
          </div>

          <div class="pdp-price-block">
            <span class="pdp-price-now">${formatKRW(product.price)}</span>
            <span class="pdp-price-was">${formatKRW(product.compareAt)}</span>
            <span class="pdp-price-off">${offPct}% OFF</span>
          </div>

          <div class="pdp-trust-badges">
            <span class="pdp-trust-badge">실측 ${product.weightLabel}</span>
            <span class="pdp-trust-badge">상품별 실측 cm 공개</span>
            ${
              product.isBundleCompanion
                ? '<span class="pdp-trust-badge is-bundle">2벌 무료배송 추천 짝꿍</span>'
                : '<span class="pdp-trust-badge">비숑 · 웨스티 맞춤 핏</span>'
            }
          </div>

          <div class="pdp-honest-notice ${product.isBundleCompanion ? 'is-sage' : ''}">
            ${product.honestNotice}
          </div>

          <div>
            <div class="option-label"><span>스타일 / 컬러 옵션</span></div>
            <div class="pill-group">
              ${product.options
                .map(
                  (opt) => `
                <button type="button" class="choice-pill ${opt.label === selectedOption ? 'is-selected' : ''}" data-opt-label="${opt.label}">
                  <span class="swatch-dot" style="background:${opt.swatch}"></span>
                  <span>${opt.label}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div>
            <div class="option-label">
              <span>한국 맞춤 사이즈 선택 (의류 단면 가슴 cm)</span>
              <small>${store.recommendedSize ? `계산기 추천: ${store.recommendedSize}` : '실측 단면 기준 선택'}</small>
            </div>
            ${recUnavailableNotice}
            <div class="pill-group" role="group" aria-label="사이즈 선택">
              ${ALL_KR_SIZES.map((sz) => {
                const spec = getProductFactorySpec(product, sz);
                if (!spec || !spec.available) {
                  const reason = spec?.reason || `${sz} 미출시`;
                  return `
                    <button
                      type="button"
                      class="choice-pill size-pill is-disabled"
                      data-size-code="${sz}"
                      data-unavailable="true"
                      disabled
                      aria-disabled="true"
                      title="${reason}"
                    >
                      <span>${sz}</span>
                      <span class="size-unavail-tag">미출시</span>
                    </button>
                  `;
                }
                const isRec = store.recommendedSize === sz;
                return `
                  <button
                    type="button"
                    class="choice-pill size-pill ${sz === selectedSize ? 'is-selected' : ''}"
                    data-size-code="${sz}"
                  >
                    <span>${sz}</span>
                    <span class="size-cm-sub">${spec.chestCm}cm</span>
                    ${isRec ? '<span class="size-rec-tag">내 추천</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>

            ${
              unavailableList.length
                ? `<div class="pdp-unavail-inline">${unavailableList.map(([, reason]) => `※ ${reason}`).join(' · ')}</div>`
                : ''
            }

            <div class="pdp-selected-fit">
              <strong>선택 ${selectedSize} 의류 실측 단면:</strong>
              가슴둘레 <strong>${factorySpec?.chestCm ?? '-'}cm</strong> · 등길이 <strong>${factorySpec?.backCm ?? '-'}cm</strong>${factorySpec?.neckCm ? ` · 목둘레 ${factorySpec.neckCm}cm` : ''}
              <span class="pdp-fit-body-ref">(권장 아이 가슴 ${sizeInfo.chestMin}–${sizeInfo.chestMax}cm · ${sizeInfo.weightRange})</span>
            </div>
          </div>

          <div class="pdp-qty-cta">
            <div class="qty-stepper" aria-label="수량 선택">
              <button type="button" id="pdp-qty-minus" aria-label="수량 감소">−</button>
              <span id="pdp-qty-val">${qty}</span>
              <button type="button" id="pdp-qty-plus" aria-label="수량 증가">+</button>
            </div>
            <button type="button" class="btn btn-sage" id="pdp-add-to-cart" style="flex:1;" ${factorySpec?.available ? '' : 'disabled'}>
              장바구니 담기 · ${formatKRW(product.price * qty)}
            </button>
          </div>

          <ul class="pdp-highlights">
            ${product.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>

          <div class="pdp-specs">
            <strong>소재 · 실측 무게:</strong> ${product.fabric} · <strong>${product.weightInfo}</strong>
          </div>

          <details class="faq-item" open>
            <summary style="padding:11px 14px; font-size:13px;">${product.slot} 실제 의류 단면 cm 사이즈표 (S ~ XL)</summary>
            <div style="padding:0 12px 12px;">
              <div class="size-table-wrap">
                <table class="size-table">
                  <thead>
                    <tr>
                      <th>KR 사이즈</th>
                      <th>의류 가슴(cm)</th>
                      <th>의류 등길이(cm)</th>
                      <th>권장 체중</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${ALL_KR_SIZES.map((sz) => {
                      const rowMeta = SIZE_TABLE.find((r) => r.code === sz);
                      const spec = getProductFactorySpec(product, sz);
                      if (!spec || !spec.available) {
                        return `
                          <tr class="is-unavail-row">
                            <td><strong>${sz}</strong></td>
                            <td colspan="3">${spec?.reason || `${sz} 미출시`}</td>
                          </tr>`;
                      }
                      return `
                        <tr class="${sz === selectedSize ? 'is-recommended' : ''}">
                          <td><strong>${sz}</strong></td>
                          <td>${spec.chestCm} cm</td>
                          <td>${spec.backCm} cm</td>
                          <td>${rowMeta?.weightRange || spec.weightKg}</td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </details>
        </div>
      </div>
    `;

    // Bind PDP events
    els.productModalBody.querySelectorAll('[data-thumb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeImgIdx = Number(btn.dataset.thumbIdx);
        renderPdp();
      });
    });

    els.productModalBody.querySelectorAll('[data-opt-label]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedOption = btn.dataset.optLabel;
        const optObj = product.options.find((o) => o.label === selectedOption);
        if (optObj && typeof optObj.imageIdx === 'number' && product.images[optObj.imageIdx]) {
          activeImgIdx = optObj.imageIdx;
        }
        renderPdp();
      });
    });

    els.productModalBody.querySelectorAll('[data-size-code]:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSz = btn.dataset.sizeCode;
        if (!isSizeAvailableForProduct(product, nextSz)) return;
        selectedSize = nextSz;
        renderPdp();
      });
    });

    els.productModalBody.querySelector('#pdp-qty-minus')?.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      renderPdp();
    });

    els.productModalBody.querySelector('#pdp-qty-plus')?.addEventListener('click', () => {
      qty = Math.min(10, qty + 1);
      renderPdp();
    });

    els.productModalBody.querySelector('#pdp-add-to-cart')?.addEventListener('click', () => {
      if (!isSizeAvailableForProduct(product, selectedSize)) {
        showToast('선택하신 사이즈는 미출시 상품입니다.');
        return;
      }
      const added = store.addToCart({
        product,
        optionLabel: selectedOption,
        size: selectedSize,
        qty,
      });
      if (!added) {
        showToast('장바구니에 담을 수 없는 사이즈입니다.');
        return;
      }
      closeLayer(els.productModal);
      openLayer(els.cartDrawer);
      showToast(`${product.name} (${selectedSize}) 장바구니에 담았습니다.`);
    });
  }

  renderPdp();
  openLayer(els.productModal);
}

// 5. Render Slide-Over Cart Drawer & Header Badges
function renderCartAndBadges() {
  const totals = calculateTotals(store.cart, store.couponCode);

  els.cartCountBadge.textContent = String(totals.itemCount);
  els.drawerCartCount.textContent = `(${totals.itemCount})`;

  if (store.recommendedSize) {
    els.headerSizeValue.textContent = store.recommendedSize;
    els.headerSizePill.classList.add('is-visible');
  } else {
    els.headerSizePill.classList.remove('is-visible');
  }

  // Shipping progress bar
  if (totals.itemCount === 0) {
    els.shippingMeterText.textContent = `${formatKRW(STORE_CONFIG.freeShippingThreshold)} 이상 주문 시 웨이하이 특송 무료배송`;
    els.shippingMeterText.classList.remove('is-free');
    els.shippingProgressFill.style.width = '0%';
  } else if (totals.isFreeShipping) {
    els.shippingMeterText.textContent = `무료배송 조건 달성! 웨이하이 특송 배송비 ₩3,500 무료 (총 실측 ${totals.totalWeightG}g)`;
    els.shippingMeterText.classList.add('is-free');
    els.shippingProgressFill.style.width = '100%';
  } else {
    els.shippingMeterText.textContent = `${formatKRW(totals.freeShippingRemaining)} 더 담으면 무료배송 혜택 적용`;
    els.shippingMeterText.classList.remove('is-free');
    els.shippingProgressFill.style.width = `${totals.progressPct}%`;
  }

  // Cart items + smart 70g bundle upsell when under free-shipping threshold
  if (store.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p style="margin:0; font-weight:700; color:var(--ink);">장바구니가 비어 있습니다.</p>
        <p style="margin:0; font-size:13px;">비숑 · 웨스티 성수동 신상 4종을 둘러보세요.</p>
        <button type="button" class="btn btn-outline" id="empty-browse-btn">상품 보러가기</button>
      </div>
    `;
    els.cartItemsContainer.querySelector('#empty-browse-btn')?.addEventListener('click', () => {
      closeLayer(els.cartDrawer);
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    const knitProduct = PRODUCTS.find((p) => p.id === 'pinstripe-knit');
    const hasKnit = store.cart.some((i) => i.productId === 'pinstripe-knit');
    const bundleUpsellSize = store.recommendedSize || 'M';
    const upsellHtml =
      knitProduct && !hasKnit && !totals.isFreeShipping
        ? `
        <div class="cart-bundle-upsell">
          <img src="${knitProduct.images[0].src}" alt="${knitProduct.name}" />
          <div>
            <span class="upsell-tag">70g 초경량 · 무료배송 짝꿍</span>
            <strong>${knitProduct.shortName} (${formatKRW(knitProduct.price)})</strong>
            <p>함께 담으면 ₩50,000 이상 무료배송 즉시 달성!</p>
            <button type="button" class="upsell-add-btn" id="cart-add-knit-upsell">
              ${bundleUpsellSize} 사이즈 바로 추가 +
            </button>
          </div>
        </div>
      `
        : '';

    els.cartItemsContainer.innerHTML =
      store.cart
        .map(
          (item) => `
        <div class="cart-item" data-cart-key="${item.key}">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <div class="cart-item-name">${item.name}</div>
              <button type="button" class="cart-remove-btn" data-remove-key="${item.key}" aria-label="${item.name} 삭제">삭제</button>
            </div>
            <div class="cart-item-meta">${item.option} · 사이즈 <strong>${item.size}</strong>${item.factoryChestCm ? ` (가슴 ${item.factoryChestCm}cm)` : ''}${item.weightG ? ` · ${item.weightG}g` : ''}</div>
            <div class="cart-item-bottom">
              <div class="qty-mini">
                <button type="button" data-qty-key="${item.key}" data-delta="-1" aria-label="수량 감소">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-key="${item.key}" data-delta="1" aria-label="수량 증가">+</button>
              </div>
              <div class="cart-item-price">${formatKRW(item.price * item.qty)}</div>
            </div>
          </div>
        </div>
      `
        )
        .join('') + upsellHtml;

    els.cartItemsContainer.querySelectorAll('[data-qty-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.updateQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
      });
    });

    els.cartItemsContainer.querySelectorAll('[data-remove-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.removeItem(btn.dataset.removeKey);
      });
    });

    els.cartItemsContainer.querySelector('#cart-add-knit-upsell')?.addEventListener('click', () => {
      if (!knitProduct) return;
      store.addToCart({
        product: knitProduct,
        optionLabel: knitProduct.options[0].label,
        size: bundleUpsellSize,
        qty: 1,
      });
      showToast(`70g 핀스트라이프 니트 (${bundleUpsellSize})가 추가되었습니다!`);
    });
  }

  // Coupon state reflection
  if (totals.couponCode) {
    els.couponInput.value = totals.couponCode;
    els.couponFeedback.textContent = `${totals.couponCode} 적용됨 (-20%)`;
    els.couponFeedback.className = 'coupon-feedback is-ok';
    els.quickSpring20Btn.textContent = '쿠폰 해제';
  } else {
    els.quickSpring20Btn.textContent = 'SPRING20 적용';
    if (!els.couponFeedback.classList.contains('is-err')) {
      els.couponFeedback.textContent = '신규 고객 20% 할인 코드 사용 가능';
      els.couponFeedback.className = 'coupon-feedback';
    }
  }

  // Totals breakdown
  els.cartTotalsBox.innerHTML = `
    <div class="totals-line">
      <span>상품 합계</span>
      <strong id="cart-subtotal-val">${formatKRW(totals.subtotal)}</strong>
    </div>
    ${
      totals.discount > 0
        ? `<div class="totals-line is-discount">
            <span>쿠폰 할인 (${totals.couponCode} · 20%)</span>
            <strong id="cart-discount-val">-${formatKRW(totals.discount)}</strong>
          </div>`
        : ''
    }
    <div class="totals-line">
      <span>배송비 (웨이하이 특송)</span>
      <strong id="cart-shipping-val">${totals.itemCount === 0 ? '₩0' : totals.shippingFee === 0 ? '무료' : formatKRW(totals.shippingFee)}</strong>
    </div>
    <div class="totals-line is-grand">
      <span>최종 결제 예정 금액</span>
      <span id="cart-total-val">${formatKRW(totals.total)}</span>
    </div>
  `;

  els.proceedCheckoutBtn.disabled = store.cart.length === 0;

  // Admin counter & drawer refresh
  els.opsOrderCount.textContent = String(store.orders.length);
  if (isAdminMode() && els.adminDrawer.classList.contains('is-open')) {
    renderAdminDrawer(els.adminDrawer, showToast);
  }
}

function applyCouponInput(codeRaw) {
  const res = validateCoupon(codeRaw);
  if (!res.valid) {
    els.couponFeedback.textContent = res.message;
    els.couponFeedback.className = 'coupon-feedback is-err';
    return false;
  }
  store.setCoupon(res.coupon.code);
  els.couponFeedback.textContent = res.message;
  els.couponFeedback.className = 'coupon-feedback is-ok';
  showToast(`${res.coupon.code} 20% 할인이 적용되었습니다.`);
  return true;
}

// 6. Korean Checkout Modal
function openCheckoutModal() {
  if (store.cart.length === 0) return;

  const totals = calculateTotals(store.cart, store.couponCode);
  const hasHostedCheckout = Boolean(STORE_CONFIG.channels.hostedCheckoutUrl);
  const hasKakao = Boolean(STORE_CONFIG.channels.kakaoOpenChatUrl);
  const defaultChannel = hasHostedCheckout ? 'hosted' : 'reservation';

  els.checkoutModalBody.innerHTML = `
    <div class="checkout-summary">
      <div class="checkout-summary-items">
        ${store.cart
          .map(
            (i) => `
          <div class="checkout-summary-item">
            <span>${i.name} (${i.option} / ${i.size}) × ${i.qty}</span>
            <strong>${formatKRW(i.price * i.qty)}</strong>
          </div>`
          )
          .join('')}
      </div>
      <div class="totals-box">
        <div class="totals-line"><span>상품 합계</span><strong>${formatKRW(totals.subtotal)}</strong></div>
        ${
          totals.discount > 0
            ? `<div class="totals-line is-discount"><span>쿠폰 할인 (${totals.couponCode})</span><strong>-${formatKRW(totals.discount)}</strong></div>`
            : ''
        }
        <div class="totals-line"><span>배송비</span><strong>${totals.shippingFee === 0 ? '무료' : formatKRW(totals.shippingFee)}</strong></div>
        <div class="totals-line is-grand"><span>최종 결제 금액</span><span>${formatKRW(totals.total)}</span></div>
      </div>
    </div>

    <form id="checkout-form" novalidate>
      <div class="form-grid form-grid-2">
        <div class="field">
          <label for="co-name">수령인 성함 (한글) <span class="req-star">*</span></label>
          <input type="text" id="co-name" name="name" required placeholder="예: 김민지" autocomplete="name" />
          <span class="field-error" id="err-name"></span>
        </div>

        <div class="field">
          <label for="co-name-en">수령인 영문명 (통관용 · 선택)</label>
          <input type="text" id="co-name-en" name="nameEn" placeholder="예: MINJI KIM (미입력 시 자동 표기)" autocomplete="off" />
          <span class="field-guide">해외특송 세관 신고서에 함께 기재됩니다.</span>
        </div>
      </div>

      <div class="form-grid form-grid-2" style="margin-top:8px;">
        <div class="field">
          <label for="co-phone">휴대폰 번호 <span class="req-star">*</span></label>
          <input type="tel" id="co-phone" name="phone" required placeholder="010-1234-5678" autocomplete="tel" />
          <span class="field-error" id="err-phone"></span>
        </div>

        <div class="field">
          <label for="co-postal">우편번호 (5자리) <span class="req-star">*</span></label>
          <input type="text" id="co-postal" name="postalCode" required maxlength="5" inputmode="numeric" placeholder="예: 04778" />
          <span class="field-error" id="err-postal"></span>
        </div>
      </div>

      <div class="form-grid" style="margin-top:8px;">
        <div class="field">
          <label for="co-address">배송지 기본 주소 <span class="req-star">*</span></label>
          <input type="text" id="co-address" name="address" required placeholder="예: 서울특별시 성동구 연무장길 45" autocomplete="street-address" />
          <span class="field-error" id="err-address"></span>
        </div>

        <div class="form-grid form-grid-2">
          <div class="field">
            <label for="co-address-detail">상세 주소 (동·호수) <span class="req-star">*</span></label>
            <input type="text" id="co-address-detail" name="addressDetail" required placeholder="예: 102동 804호" />
            <span class="field-error" id="err-address-detail"></span>
          </div>

          <div class="field">
            <label for="co-memo">배송 메모</label>
            <select id="co-memo" name="memo">
              <option value="문 앞에 놓아주세요">문 앞에 놓아주세요</option>
              <option value="배송 전 연락 바랍니다">배송 전 연락 바랍니다</option>
              <option value="경비실에 맡겨주세요">경비실에 맡겨주세요</option>
              <option value="부재 시 택배함에 넣어주세요">부재 시 택배함에 넣어주세요</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="co-pccc">개인통관고유부호 (PCCC) <span class="req-star">*</span></label>
          <input type="text" id="co-pccc" name="pccc" required maxlength="13" placeholder="P123456789012 (대문자 P + 숫자 12자리)" autocomplete="off" />
          <span class="field-guide">관세청 유니패스(unipass.customs.go.kr)에서 P로 시작하는 13자리 번호를 1분 만에 무료 조회·발급할 수 있어요.</span>
          <span class="field-error" id="err-pccc" aria-live="polite"></span>
        </div>
      </div>

      <div class="channel-box" style="margin-top:14px;">
        <div class="option-label" style="margin-bottom:2px;"><span>주문 · 결제 진행 방식 선택</span></div>

        <label class="channel-option ${defaultChannel === 'reservation' ? 'is-active' : ''}" data-channel-card="reservation">
          <input type="radio" name="paymentChannel" value="reservation" ${defaultChannel === 'reservation' ? 'checked' : ''} />
          <div>
            <strong>실시간 주문 접수 · 1:1 결제 안내 (카카오톡 오픈채팅 / 계좌·결제링크)</strong>
            <span>지금 카드가 즉시 청구되지 않습니다. 주문서 접수 후 안내되는 주문번호로 ${hasKakao ? '카카오톡 오픈채팅' : '스토어 1:1 채널'}에서 결제 확인 즉시 웨이하이 특송 출고가 진행됩니다.</span>
          </div>
        </label>

        <label class="channel-option ${defaultChannel === 'hosted' ? 'is-active' : ''}" data-channel-card="hosted">
          <input type="radio" name="paymentChannel" value="hosted" ${defaultChannel === 'hosted' ? 'checked' : ''} />
          <div>
            <strong>해외 간편결제 이동 (${STORE_CONFIG.channels.hostedCheckoutProvider || 'Airwallex / PayPal'})</strong>
            <span>${
              hasHostedCheckout
                ? `주문서 저장 후 ${STORE_CONFIG.channels.hostedCheckoutProvider || '안전한 공식 외부 결제 페이지'}로 이동해 결제를 완료합니다.`
                : 'Airwallex / PayPal 외부 간편결제 링크 연동 대기 중입니다. 선택 시 주문이 먼저 안전하게 예약되며 1:1 결제 링크를 발송해 드립니다.'
            }</span>
          </div>
        </label>
      </div>

      <label class="consent-row" style="margin-top:14px;">
        <input type="checkbox" id="co-consent" checked required />
        <span>해외직구 세관 통관을 위한 개인통관고유부호(PCCC) 수집·이용 및 주문 내용에 동의합니다.</span>
      </label>
      <span class="field-error" id="err-consent"></span>

      <button type="submit" class="btn btn-sage btn-full" id="submit-order-btn" style="margin-top:10px;">
        ${formatKRW(totals.total)} 주문 접수 완료하기
      </button>
    </form>
  `;

  const form = els.checkoutModalBody.querySelector('#checkout-form');
  const phoneInput = form.querySelector('#co-phone');
  const pcccInput = form.querySelector('#co-pccc');
  const errPccc = form.querySelector('#err-pccc');

  phoneInput.addEventListener('input', () => {
    phoneInput.value = formatKrPhone(phoneInput.value);
  });

  // Live PCCC validation feedback (strict ^P\d{12}$ regex check)
  pcccInput.addEventListener('input', () => {
    const val = pcccInput.value.trim();
    if (!val) {
      pcccInput.classList.remove('is-valid', 'is-invalid');
      errPccc.textContent = '';
      errPccc.className = 'field-error';
      return;
    }
    const check = validatePCCC(val);
    pcccInput.classList.toggle('is-valid', check.valid);
    pcccInput.classList.toggle('is-invalid', !check.valid);
    errPccc.textContent = check.message;
    errPccc.className = check.valid ? 'field-ok' : 'field-error';
  });

  // Highlight selected channel option
  form.querySelectorAll('input[name="paymentChannel"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      form.querySelectorAll('[data-channel-card]').forEach((card) => {
        card.classList.toggle('is-active', card.dataset.channelCard === radio.value);
      });
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.querySelector('#co-name').value.trim();
    const rawNameEn = form.querySelector('#co-name-en').value.trim();
    const nameEn = rawNameEn ? rawNameEn.toUpperCase() : romanizeKoreanName(name);
    const phoneCheck = validateKrPhone(phoneInput.value);
    const postalCode = form.querySelector('#co-postal').value.trim();
    const address = form.querySelector('#co-address').value.trim();
    const addressDetail = form.querySelector('#co-address-detail').value.trim();
    const memo = form.querySelector('#co-memo').value;
    const pcccCheck = validatePCCC(pcccInput.value);
    const consent = form.querySelector('#co-consent').checked;
    const channel = form.querySelector('input[name="paymentChannel"]:checked')?.value || 'reservation';

    let hasError = false;

    const setErr = (inputSel, errSel, msg) => {
      const inp = form.querySelector(inputSel);
      const err = form.querySelector(errSel);
      if (msg) {
        hasError = true;
        inp?.classList.add('is-invalid');
        inp?.classList.remove('is-valid');
        if (err) {
          err.className = 'field-error';
          err.textContent = msg;
        }
      } else {
        inp?.classList.remove('is-invalid');
        if (err) err.textContent = '';
      }
    };

    setErr('#co-name', '#err-name', name.length >= 2 ? '' : '수령인 성함을 2자 이상 입력해 주세요.');
    setErr('#co-phone', '#err-phone', phoneCheck.valid ? '' : phoneCheck.message);
    setErr('#co-postal', '#err-postal', /^\d{5}$/.test(postalCode) ? '' : '5자리 우편번호를 입력해 주세요.');
    setErr('#co-address', '#err-address', address.length >= 4 ? '' : '배송지 기본 주소를 입력해 주세요.');
    setErr('#co-address-detail', '#err-address-detail', addressDetail.length >= 1 ? '' : '상세 주소(동·호수)를 입력해 주세요.');

    if (!pcccCheck.valid) {
      setErr('#co-pccc', '#err-pccc', pcccCheck.message);
    } else {
      pcccInput.classList.remove('is-invalid');
      pcccInput.classList.add('is-valid');
      errPccc.className = 'field-ok';
      errPccc.textContent = pcccCheck.message;
    }

    const errConsent = form.querySelector('#err-consent');
    if (!consent) {
      hasError = true;
      errConsent.textContent = '통관 정보 수집 및 주문 확인 동의가 필요합니다.';
    } else {
      errConsent.textContent = '';
    }

    if (hasError) {
      showToast('입력 항목을 다시 확인해 주세요.');
      return;
    }

    const orderId = generateOrderId();
    const nowStr = new Date().toLocaleString('ko-KR', { hour12: false });
    const paymentChannelLabel =
      channel === 'hosted'
        ? (STORE_CONFIG.channels.hostedCheckoutProvider || 'Airwallex / PayPal')
        : '1:1 주문 예약 / KakaoTalk 확인';

    const orderRecord = {
      orderId,
      createdAt: nowStr,
      paymentChannel: channel,
      paymentChannelLabel,
      customer: {
        name,
        nameEn,
        phone: phoneCheck.formatted,
        postalCode,
        address,
        addressDetail,
        pccc: pcccCheck.value,
        memo,
      },
      items: store.cart.map((item) => ({ ...item })),
      totals,
    };

    // Save locally for owner Merchant Ops (?admin=1) + Weihai V2 CSV export
    store.saveOrder(orderRecord);

    // Optional live Formspree / Webhook dispatch (only when configured in store-config.js)
    if (STORE_CONFIG.orderWebhookUrl) {
      try {
        await fetch(STORE_CONFIG.orderWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(orderRecord),
        });
      } catch {
        // Order already safely persisted in localStorage
      }
    }

    store.clearCart();
    renderOrderConfirmation(orderRecord);
    showToast(`주문번호 ${orderId} 접수가 완료되었습니다.`);
  });

  openLayer(els.checkoutModal);
}

function renderOrderConfirmation(order) {
  const hostedUrl = STORE_CONFIG.channels.hostedCheckoutUrl;
  const kakaoUrl = STORE_CONFIG.channels.kakaoOpenChatUrl;
  const itemSummary = order.items.map((i) => `${i.name} (${i.size}) × ${i.qty}`).join(', ');
  const copyText = [
    `[OAT & PAW 주문 확인]`,
    `주문번호: ${order.orderId}`,
    `상품: ${itemSummary}`,
    `결제금액: ${formatKRW(order.totals.total)}`,
    `수령인: ${order.customer.name} (${order.customer.nameEn || '-'}) / ${order.customer.phone}`,
    `PCCC: ${order.customer.pccc}`,
  ].join('\n');

  els.checkoutModalBody.innerHTML = `
    <div class="order-confirm-card" id="order-confirmation-view">
      <div class="confirm-icon">✓</div>
      <div>
        <span class="eyebrow">ORDER CONFIRMED</span>
        <h3 style="margin:4px 0 6px; font-size:21px;">주문이 안전하게 접수되었습니다</h3>
        <p style="margin:0; font-size:13.5px; color:var(--muted);">
          현재 카드가 자동 청구되지 않았습니다. 아래 주문번호로 결제 확인 후 영업일 4–6일 내 웨이하이 특송으로 발송됩니다.
        </p>
      </div>

      <div class="confirm-receipt">
        <div><span>주문번호</span><strong id="confirmed-order-id">${order.orderId}</strong></div>
        <div><span>수령인</span><strong>${order.customer.name} (${order.customer.nameEn || '-'})</strong></div>
        <div><span>연락처</span><strong>${order.customer.phone}</strong></div>
        <div><span>개인통관고유부호</span><strong class="ops-mono">${order.customer.pccc}</strong></div>
        <div><span>배송지</span><strong>[${order.customer.postalCode}] ${order.customer.address}</strong></div>
        <div><span>주문 상품</span><strong>${itemSummary}</strong></div>
        <div><span>최종 금액</span><strong style="color:var(--sage);">${formatKRW(order.totals.total)}</strong></div>
      </div>

      <div style="display:flex; flex-direction:column; gap:8px;">
        ${
          order.paymentChannel === 'hosted' && hostedUrl
            ? `<a class="btn btn-sage btn-full" href="${hostedUrl}" target="_blank" rel="noopener noreferrer">${STORE_CONFIG.channels.hostedCheckoutProvider || '외부'} 결제 페이지로 이동 ↗</a>`
            : ''
        }
        ${
          kakaoUrl
            ? `<a class="btn btn-primary btn-full" href="${kakaoUrl}" target="_blank" rel="noopener noreferrer">카카오톡 오픈채팅으로 주문번호 전달 ↗</a>`
            : ''
        }
        <button type="button" class="btn btn-outline btn-full" id="copy-order-summary-btn">주문 내역 복사하기</button>
        <button type="button" class="btn btn-primary btn-full" id="confirm-done-btn">스토어로 돌아가기</button>
      </div>
    </div>
  `;

  els.checkoutModalBody.querySelector('#copy-order-summary-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      showToast('주문 내역이 클립보드에 복사되었습니다.');
    } catch {
      showToast(`주문번호 ${order.orderId}을(를) 메모해 주세요.`);
    }
  });

  els.checkoutModalBody.querySelector('#confirm-done-btn')?.addEventListener('click', () => {
    closeLayer(els.checkoutModal);
  });
}

// 7. Legal Modal
function openLegalModal(docKey) {
  const doc = LEGAL_DOCS[docKey];
  if (!doc) return;
  els.legalModalTitle.textContent = doc.title;
  els.legalModalBody.innerHTML = doc.body.map((p) => `<p>${p}</p>`).join('');
  openLayer(els.legalModal);
}

// 8. Wire Events & Initialize
function bindEvents() {
  // Open product detail modal from catalog, hero cards, or matching SKU pills
  document.addEventListener('click', (e) => {
    const prodTrigger = e.target.closest('[data-open-product]');
    if (prodTrigger) {
      openProductModal(prodTrigger.dataset.openProduct, prodTrigger.dataset.openSize || '');
      return;
    }

    const legalTrigger = e.target.closest('[data-legal]');
    if (legalTrigger) {
      openLegalModal(legalTrigger.dataset.legal);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [els.legalModal, els.checkoutModal, els.productModal, els.cartDrawer, els.adminDrawer].forEach((layer) => {
        if (layer.classList.contains('is-open')) closeLayer(layer);
      });
    }
    if (e.key === 'Enter' && e.target.matches('[data-open-product]')) {
      openProductModal(e.target.dataset.openProduct, e.target.dataset.openSize || '');
    }
  });

  // Backdrop click close
  [els.productModal, els.checkoutModal, els.legalModal, els.cartDrawer, els.adminDrawer].forEach((layer) => {
    layer.addEventListener('click', (e) => {
      if (e.target === layer) closeLayer(layer);
    });
  });

  // Size calculator listeners
  const onManualSlider = () => {
    activePresetId = '';
    renderBreedPresets();
    updateSizeCalculator();
  };
  els.calcChest.addEventListener('input', onManualSlider);
  els.calcBack.addEventListener('input', onManualSlider);
  els.calcFluffy.addEventListener('change', onManualSlider);

  els.applyRecSizeBtn.addEventListener('click', () => {
    store.setRecommendedSize(currentCalcRec.code);
    renderCatalog();
    const availCount = PRODUCTS.filter((p) => isSizeAvailableForProduct(p, currentCalcRec.code)).length;
    showToast(`추천 사이즈 ${currentCalcRec.code} 적용 완료 · 착용 가능 ${availCount}종이 하이라이트되었습니다.`);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  });

  els.headerSizePill.addEventListener('click', () => {
    document.getElementById('size-finder')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Cart drawer & coupon controls
  els.openCartBtn.addEventListener('click', () => openLayer(els.cartDrawer));
  els.closeCartBtn.addEventListener('click', () => closeLayer(els.cartDrawer));
  els.closeProductModal.addEventListener('click', () => closeLayer(els.productModal));
  els.closeCheckoutModal.addEventListener('click', () => closeLayer(els.checkoutModal));
  els.closeLegalModal.addEventListener('click', () => closeLayer(els.legalModal));

  els.applyCouponBtn.addEventListener('click', () => {
    applyCouponInput(els.couponInput.value);
  });

  els.couponInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyCouponInput(els.couponInput.value);
    }
  });

  els.quickSpring20Btn.addEventListener('click', () => {
    if (store.couponCode === 'SPRING20') {
      store.setCoupon('');
      els.couponInput.value = '';
      els.couponFeedback.textContent = '할인 코드가 해제되었습니다.';
      els.couponFeedback.className = 'coupon-feedback';
      showToast('할인 코드 적용이 해제되었습니다.');
    } else {
      applyCouponInput('SPRING20');
    }
  });

  els.announceApplyCoupon.addEventListener('click', () => {
    applyCouponInput('SPRING20');
    if (store.cart.length > 0) {
      openLayer(els.cartDrawer);
    }
  });

  els.proceedCheckoutBtn.addEventListener('click', () => {
    closeLayer(els.cartDrawer);
    openCheckoutModal();
  });

  // Merchant Ops (?admin=1)
  els.openAdminBtn.addEventListener('click', () => {
    renderAdminDrawer(els.adminDrawer, showToast);
    openLayer(els.adminDrawer);
  });
}

function init() {
  renderCatalog();
  renderBreedPresets();
  renderReviews();
  renderFaqs();
  updateSizeCalculator();
  bindEvents();
  store.subscribe(renderCartAndBadges);
  renderCartAndBadges();

  if (isAdminMode()) {
    els.openAdminBtn.classList.add('is-visible');
    renderAdminDrawer(els.adminDrawer, showToast);
    openLayer(els.adminDrawer);
  }
}

init();
