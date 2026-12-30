// Persistent client-side state (Cart, Coupon, Recommended Size, Captured Orders)
// Enforces per-SKU factory size availability so unavailable sizes can NEVER be added to cart.

import { STORE_CONFIG } from './store-config.js';
import { normalizeCoupon } from './pricing.js';
import { getProductFactorySpec } from './products.js';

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
    const spec = getProductFactorySpec(product, size);
    if (!spec || !spec.available || !spec.factorySize) {
      return false;
    }

    const optObj =
      product.options?.find((o) => o.label === optionLabel) ||
      product.options?.[0] || { label: optionLabel, factoryColor: '' };

    const key = `${product.sku}__${optObj.label}__${size}`;
    const existing = this.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        key,
        productId: product.id,
        sku: product.sku,
        internalSku: product.internalSku || product.sku,
        name: product.name,
        option: optObj.label,
        size,
        krSize: size,
        factoryOfferId: product.factoryOfferId,
        factorySize: spec.factorySize,
        factoryColor: optObj.factoryColor,
        factoryChestCm: spec.chestCm,
        factoryBackCm: spec.backCm,
        weightG: product.weightG,
        hsCode: product.hsCode,
        englishCustomsName: product.englishCustomsName,
        price: product.price,
        qty,
        image: product.images[optObj.imageIdx ?? 0]?.src || product.images[0].src,
        supplierUrl: product.supplierUrl,
        supplierCostCny: product.supplierCostCny,
      });
    }
    safeWrite(STORE_CONFIG.storageKeys.cart, this.cart);
    this.notify();
    return true;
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
