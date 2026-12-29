// Persistent client-side state (Cart, Coupon, Recommended Size, Captured Orders)

import { STORE_CONFIG } from './store-config.js';
import { normalizeCoupon } from './pricing.js';

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted private modes
  }
}

const listeners = new Set();

export const store = {
  cart: safeRead(STORE_CONFIG.storageKeys.cart, []),
  couponCode: safeRead(STORE_CONFIG.storageKeys.coupon, ''),
  recommendedSize: safeRead(STORE_CONFIG.storageKeys.recommendedSize, ''),
  orders: safeRead(STORE_CONFIG.storageKeys.orders, []),

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  notify() {
    listeners.forEach((fn) => fn(this));
  },

  addToCart({ product, optionLabel, size, qty = 1 }) {
    const key = `${product.sku}__${optionLabel}__${size}`;
    const existing = this.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        key,
        productId: product.id,
        sku: product.sku,
        name: product.name,
        option: optionLabel,
        size,
        price: product.price,
        qty,
        image: product.images[0].src,
        supplierUrl: product.supplierUrl,
        supplierCostCny: product.supplierCostCny,
      });
    }
    safeWrite(STORE_CONFIG.storageKeys.cart, this.cart);
    this.notify();
  },

  updateQty(key, delta) {
    const idx = this.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    this.cart[idx].qty += delta;
    if (this.cart[idx].qty <= 0) {
      this.cart.splice(idx, 1);
    }
    safeWrite(STORE_CONFIG.storageKeys.cart, this.cart);
    this.notify();
  },

  removeItem(key) {
    this.cart = this.cart.filter((i) => i.key !== key);
    safeWrite(STORE_CONFIG.storageKeys.cart, this.cart);
    this.notify();
  },

  clearCart() {
    this.cart = [];
    this.couponCode = '';
    safeWrite(STORE_CONFIG.storageKeys.cart, this.cart);
    safeWrite(STORE_CONFIG.storageKeys.coupon, this.couponCode);
    this.notify();
  },

  setCoupon(code) {
    this.couponCode = normalizeCoupon(code);
    safeWrite(STORE_CONFIG.storageKeys.coupon, this.couponCode);
    this.notify();
  },

  setRecommendedSize(sizeCode) {
    this.recommendedSize = sizeCode;
    safeWrite(STORE_CONFIG.storageKeys.recommendedSize, this.recommendedSize);
    this.notify();
  },

  saveOrder(orderRecord) {
    this.orders = [orderRecord, ...this.orders];
    safeWrite(STORE_CONFIG.storageKeys.orders, this.orders);
    this.notify();
  },

  deleteOrder(orderId) {
    this.orders = this.orders.filter((o) => o.orderId !== orderId);
    safeWrite(STORE_CONFIG.storageKeys.orders, this.orders);
    this.notify();
  },
};

export function isAdminMode() {
  const params = new URLSearchParams(window.location.search);
  return params.get('admin') === '1';
}
