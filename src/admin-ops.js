// Hidden Merchant Ops Drawer (?admin=1) & 1-Click Weihai Fulfillment CSV Export
// All labels are clean Korean/English ops UI (zero Chinese characters in served JS).

import { store } from './state.js';
import { formatKRW } from './pricing.js';

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function buildWeihaiCsv(orders) {
  const headers = [
    'Order ID',
    'Order Date',
    'Name',
    'Phone',
    'Postal Code',
    'Address',
    'PCCC',
    'SKU',
    'Product Name',
    'Option',
    'Size',
    'Qty',
    '1688 Offer URL',
    'Unit Price KRW',
    'Coupon',
    'Order Total KRW',
    'Payment Channel',
  ];

  const rows = [headers.map(csvEscape).join(',')];

  for (const order of orders) {
    const items = Array.isArray(order.items) && order.items.length ? order.items : [];
    for (const item of items) {
      rows.push(
        [
          order.orderId,
          order.createdAt,
          order.customer.name,
          order.customer.phone,
          order.customer.postalCode,
          `${order.customer.address} ${order.customer.addressDetail || ''}`.trim(),
          order.customer.pccc,
          item.sku,
          item.name,
          item.option,
          item.size,
          item.qty,
          item.supplierUrl || '',
          item.price,
          order.totals.couponCode || '-',
          order.totals.total,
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
  a.download = `weihai-fulfillment-${stamp}.csv`;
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
        .map(
          (order) => `
      <article class="ops-order-card" data-order-id="${order.orderId}">
        <div class="ops-order-head">
          <div>
            <strong class="ops-order-id">${order.orderId}</strong>
            <span class="ops-order-date">${order.createdAt}</span>
          </div>
          <span class="ops-order-total">${formatKRW(order.totals.total)}</span>
        </div>
        <div class="ops-meta-grid">
          <div><span>수령인</span><strong>${escapeHtml(order.customer.name)}</strong></div>
          <div><span>연락처</span><strong>${escapeHtml(order.customer.phone)}</strong></div>
          <div><span>PCCC</span><strong class="ops-mono">${escapeHtml(order.customer.pccc)}</strong></div>
          <div><span>채널</span><strong>${escapeHtml(order.paymentChannelLabel || '주문 예약')}</strong></div>
        </div>
        <div class="ops-address">
          [${escapeHtml(order.customer.postalCode)}] ${escapeHtml(order.customer.address)} ${escapeHtml(order.customer.addressDetail || '')}
        </div>
        <div class="ops-items">
          ${order.items
            .map(
              (item) => `
            <div class="ops-item-row">
              <div>
                <span class="ops-sku">${escapeHtml(item.sku)}</span>
                <strong>${escapeHtml(item.name)}</strong>
                <span class="ops-opt">${escapeHtml(item.option)} · ${escapeHtml(item.size)} × ${item.qty}</span>
              </div>
              <a class="ops-1688-link" href="${escapeHtml(item.supplierUrl)}" target="_blank" rel="noopener noreferrer">1688 발주 ↗</a>
            </div>`
            )
            .join('')}
        </div>
      </article>`
        )
        .join('')
    : `<div class="ops-empty">아직 저장된 주문이 없습니다.<br/>스토어에서 테스트 주문을 완료하면 이곳에 자동 기록됩니다.</div>`;

  drawerEl.innerHTML = `
    <div class="drawer-panel ops-panel" role="dialog" aria-modal="true" aria-label="Merchant Ops Order Manager">
      <div class="drawer-head">
        <div>
          <span class="eyebrow">MERCHANT OPS · ?admin=1</span>
          <h2>주문 관리 · Weihai 출고 센터</h2>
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
          Weihai Fulfillment CSV 다운로드 (${orders.length}건)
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
      statusEl.textContent = `CSV 추출 완료: ${lines}개 품목 행 (Weihai 특송 + 1688 발주 URL 포함)`;
      statusEl.classList.add('is-visible');
    }
    onToast?.(`Weihai Fulfillment CSV (${lines}행) 다운로드 완료`);
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
