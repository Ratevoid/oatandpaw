// Hidden Merchant Ops Drawer (?admin=1) & 1-Click V2 Weihai Fulfillment CSV Export
// Resolves every order line via verified per-SKU krToFactoryMap -> factorySize (NEVER raw KR size),
// factoryOfferId, factoryColor, hsCode (4201.00.9090), englishCustomsName, and KR/EN recipient customs fields.
// Zero Chinese characters in served JS.

import { store } from './state.js';
import { PRODUCTS, getProductFactorySpec } from './products.js';
import { formatKRW, romanizeKoreanName } from './pricing.js';

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function resolveFulfillmentLine(item) {
  const prod =
    PRODUCTS.find((p) => p.id === item.productId) ||
    PRODUCTS.find((p) => p.sku === item.sku || p.internalSku === item.internalSku);

  const krSize = item.krSize || item.size || '';
  const spec = prod ? getProductFactorySpec(prod, krSize) : null;
  const optObj = prod?.options?.find((o) => o.label === item.option) || prod?.options?.[0];

  // Always prefer authoritative catalog mapping (krToFactoryMap[krSize]) so raw KR size is NEVER leaked
  const mappedFactorySize =
    spec && spec.available && spec.factorySize
      ? spec.factorySize
      : item.factorySize || 'UNMAPPED';

  return {
    internalSku: prod?.internalSku || item.internalSku || item.sku || '',
    productName: item.name || prod?.name || '',
    option: item.option || optObj?.label || '',
    krSize,
    qty: Number(item.qty) || 1,
    factoryOfferId: prod?.factoryOfferId || item.factoryOfferId || '',
    factorySize: mappedFactorySize,
    factoryColor: optObj?.factoryColor || item.factoryColor || '',
    factoryOfferUrl: prod?.supplierUrl || item.supplierUrl || '',
    weightG: prod?.weightG ?? item.weightG ?? '',
    hsCode: prod?.hsCode || item.hsCode || '4201.00.9090',
    englishCustomsName: prod?.englishCustomsName || item.englishCustomsName || '',
    unitPriceKrw: Number(item.price) || prod?.price || 0,
  };
}

export function buildWeihaiCsv(orders) {
  const headers = [
    'orderId',
    'orderDate',
    'recipientNameKr',
    'recipientNameEn',
    'phone',
    'postalCode',
    'address',
    'pccc',
    'internalSku',
    'productName',
    'option',
    'krSize',
    'qty',
    'factoryOfferId',
    'factorySize',
    'factoryColor',
    'factoryOfferUrl',
    'weightG',
    'hsCode',
    'englishCustomsName',
    'unitPriceKrw',
    'couponCode',
    'discountKrw',
    'shippingFeeKrw',
    'orderTotalKrw',
    'paymentChannel',
  ];

  const rows = [headers.map(csvEscape).join(',')];

  for (const order of orders) {
    const items = Array.isArray(order.items) && order.items.length ? order.items : [];
    const recipientNameKr = order.customer?.name || '';
    const recipientNameEn =
      order.customer?.nameEn?.trim() || romanizeKoreanName(recipientNameKr);

    for (const item of items) {
      const line = resolveFulfillmentLine(item);
      rows.push(
        [
          order.orderId,
          order.createdAt,
          recipientNameKr,
          recipientNameEn,
          order.customer?.phone || '',
          order.customer?.postalCode || '',
          `${order.customer?.address || ''} ${order.customer?.addressDetail || ''}`.trim(),
          order.customer?.pccc || '',
          line.internalSku,
          line.productName,
          line.option,
          line.krSize,
          line.qty,
          line.factoryOfferId,
          line.factorySize,
          line.factoryColor,
          line.factoryOfferUrl,
          line.weightG,
          line.hsCode,
          line.englishCustomsName,
          line.unitPriceKrw,
          order.totals?.couponCode || '-',
          order.totals?.discount || 0,
          order.totals?.shippingFee || 0,
          order.totals?.total || 0,
          order.paymentChannelLabel || 'Order Reservation',
        ]
          .map(csvEscape)
          .join(',')
      );
    }
  }

  return '\uFEFF' + rows.join('\r\n');
}

export function exportWeihaiCsv(orders) {
  const csvContent = buildWeihaiCsv(orders);
  // Expose for instant verification / debugging in headless QA without breaking real download
  window.__LAST_EXPORTED_CSV__ = csvContent;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const a = document.createElement('a');
  a.href = url;
  a.download = `weihai-fulfillment-v2-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return csvContent;
}

export function renderAdminDrawer(drawerEl, onToast) {
  const orders = store.orders;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totals?.total || 0), 0);
  const totalQty = orders.reduce(
    (sum, o) => sum + (o.items || []).reduce((s, i) => s + i.qty, 0),
    0
  );

  const listHtml = orders.length
    ? orders
        .map((order) => {
          const nameEn = order.customer.nameEn || romanizeKoreanName(order.customer.name);
          return `
      <article class="ops-order-card" data-order-id="${escapeHtml(order.orderId)}">
        <div class="ops-order-head">
          <div>
            <strong class="ops-order-id">${escapeHtml(order.orderId)}</strong>
            <span class="ops-order-date">${escapeHtml(order.createdAt)}</span>
          </div>
          <span class="ops-order-total">${formatKRW(order.totals.total)}</span>
        </div>
        <div class="ops-meta-grid">
          <div><span>수령인</span><strong>${escapeHtml(order.customer.name)} (${escapeHtml(nameEn)})</strong></div>
          <div><span>연락처</span><strong>${escapeHtml(order.customer.phone)}</strong></div>
          <div><span>PCCC</span><strong class="ops-mono">${escapeHtml(order.customer.pccc)}</strong></div>
          <div><span>채널</span><strong>${escapeHtml(order.paymentChannelLabel || '주문 예약')}</strong></div>
        </div>
        <div class="ops-address">
          [${escapeHtml(order.customer.postalCode)}] ${escapeHtml(order.customer.address)} ${escapeHtml(order.customer.addressDetail || '')}
        </div>
        <div class="ops-items">
          ${order.items
            .map((item) => {
              const line = resolveFulfillmentLine(item);
              return `
            <div class="ops-item-row">
              <div>
                <span class="ops-sku">${escapeHtml(line.internalSku)}</span>
                <strong>${escapeHtml(line.productName)}</strong>
                <span class="ops-opt">
                  KR <strong>${escapeHtml(line.krSize)}</strong> → Factory <strong>${escapeHtml(line.factorySize)}</strong> × ${line.qty} · ${escapeHtml(line.factoryColor)}
                </span>
                <span class="ops-opt ops-mono">
                  Offer ${escapeHtml(line.factoryOfferId)} · HS ${escapeHtml(line.hsCode)} · ${escapeHtml(line.englishCustomsName)}
                </span>
              </div>
              <a class="ops-1688-link" href="${escapeHtml(line.factoryOfferUrl)}" target="_blank" rel="noopener noreferrer">1688 발주 ↗</a>
            </div>`;
            })
            .join('')}
        </div>
      </article>`;
        })
        .join('')
    : `<div class="ops-empty">아직 저장된 주문이 없습니다.<br/>스토어에서 테스트 주문을 완료하면 이곳에 자동 기록됩니다.</div>`;

  drawerEl.innerHTML = `
    <div class="drawer-panel ops-panel" role="dialog" aria-modal="true" aria-label="Merchant Ops Order Manager">
      <div class="drawer-head">
        <div>
          <span class="eyebrow">MERCHANT OPS V2 · ?admin=1</span>
          <h2>주문 관리 · Weihai V2 출고 센터</h2>
        </div>
        <button type="button" class="icon-btn" id="close-admin-btn" aria-label="닫기">✕</button>
      </div>
      <div class="ops-kpi-row">
        <div class="ops-kpi"><span>누적 주문</span><strong>${orders.length}건</strong></div>
        <div class="ops-kpi"><span>총 수량</span><strong>${totalQty}벌</strong></div>
        <div class="ops-kpi"><span>총 매출</span><strong>${formatKRW(totalRevenue)}</strong></div>
      </div>
      <div class="ops-actions">
        <button type="button" class="btn btn-sage btn-full" id="export-weihai-csv-btn" ${orders.length ? '' : 'disabled'}>
          Weihai V2 Fulfillment CSV 다운로드 (${orders.length}건)
        </button>
      </div>
      <div class="ops-csv-status" id="ops-csv-status" aria-live="polite"></div>
      <div class="drawer-body ops-list">
        ${listHtml}
      </div>
    </div>
  `;

  drawerEl.querySelector('#close-admin-btn')?.addEventListener('click', () => {
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
  });

  drawerEl.querySelector('#export-weihai-csv-btn')?.addEventListener('click', () => {
    const csv = exportWeihaiCsv(store.orders);
    const lines = csv.trim().split('\r\n').length - 1;
    const statusEl = drawerEl.querySelector('#ops-csv-status');
    if (statusEl) {
      statusEl.textContent = `V2 CSV 추출 완료: ${lines}개 품목 행 (factoryOfferId · mapped factorySize · HS 4201.00.9090 · 영문품명 포함)`;
      statusEl.classList.add('is-visible');
    }
    onToast?.(`Weihai V2 Fulfillment CSV (${lines}행) 다운로드 완료`);
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
