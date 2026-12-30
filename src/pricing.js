// Pure KRW pricing, coupon, shipping, Korean SM size calculator, PCCC validation & Hangul Romanization helpers

import { STORE_CONFIG } from './store-config.js';
import { SIZE_TABLE } from './products.js';

export function formatKRW(amount) {
  const n = Math.round(Number(amount) || 0);
  return `₩${n.toLocaleString('ko-KR')}`;
}

export function normalizeCoupon(raw) {
  return String(raw || '').trim().toUpperCase();
}

export function validateCoupon(raw) {
  const code = normalizeCoupon(raw);
  if (!code) return { valid: false, message: '할인 코드를 입력해 주세요.' };
  const found = STORE_CONFIG.coupons[code];
  if (!found) {
    return { valid: false, message: `'${code}'은(는) 유효하지 않은 코드입니다. (신규 20%: SPRING20)` };
  }
  return { valid: true, coupon: found, message: `${found.code} 적용 완료 · ${Math.round(found.rate * 100)}% 할인` };
}

export function calculateTotals(items, couponCode) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalWeightG = items.reduce((sum, item) => sum + (Number(item.weightG) || 0) * item.qty, 0);
  const code = normalizeCoupon(couponCode);
  const couponObj = code ? STORE_CONFIG.coupons[code] : null;
  const discount = couponObj && subtotal > 0 ? Math.round(subtotal * couponObj.rate) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  // Free shipping threshold applies cleanly on subtotal >= ₩50,000 so 2 items stay free-ship friendly
  const freeShippingRemaining = Math.max(0, STORE_CONFIG.freeShippingThreshold - subtotal);
  const isFreeShipping = subtotal >= STORE_CONFIG.freeShippingThreshold;
  const shippingFee = subtotal === 0 ? 0 : (isFreeShipping ? 0 : STORE_CONFIG.shippingFee);
  const total = discountedSubtotal + shippingFee;
  const progressPct = Math.min(100, Math.round((subtotal / STORE_CONFIG.freeShippingThreshold) * 100));

  return {
    itemCount,
    totalWeightG,
    subtotal,
    couponCode: couponObj ? couponObj.code : '',
    couponLabel: couponObj ? couponObj.label : '',
    discount,
    discountedSubtotal,
    shippingFee,
    isFreeShipping,
    freeShippingRemaining,
    progressPct,
    total,
  };
}

export function recommendKoreanSize({ chestCm, backCm, isFluffy }) {
  const effChest = Number(chestCm) + (isFluffy ? 2 : 0);
  const back = Number(backCm);
  const matched =
    SIZE_TABLE.find((s) => effChest <= s.chestMax && back <= s.backMax + 2) ||
    SIZE_TABLE[SIZE_TABLE.length - 1];
  return {
    ...matched,
    effectiveChest: effChest,
    rawChest: Number(chestCm),
    rawBack: back,
    isFluffy: Boolean(isFluffy),
  };
}

export const PCCC_REGEX = /^P\d{12}$/;
export const KR_PHONE_REGEX = /^01[016789]-\d{3,4}-\d{4}$/;

export function validatePCCC(raw) {
  const value = String(raw || '').trim();
  if (!value) {
    return { valid: false, value, message: '해외직구 통관을 위해 개인통관고유부호(P+숫자 12자리)를 입력해 주세요.' };
  }
  if (!PCCC_REGEX.test(value)) {
    return {
      valid: false,
      value,
      message: '형식이 올바르지 않습니다. 대문자 P로 시작하는 13자리(예: P123456789012)로 입력해 주세요.',
    };
  }
  return { valid: true, value, message: '올바른 개인통관고유부호 형식입니다.' };
}

export function formatKrPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function validateKrPhone(raw) {
  const formatted = formatKrPhone(raw);
  if (!KR_PHONE_REGEX.test(formatted)) {
    return { valid: false, formatted, message: '010-0000-0000 형식으로 휴대폰 번호를 입력해 주세요.' };
  }
  return { valid: true, formatted, message: '' };
}

// Lightweight Revised Romanization fallback for Weihai customs Recipient EN when shopper leaves EN name blank
const INITIALS = ['G', 'KK', 'N', 'D', 'TT', 'R', 'M', 'B', 'PP', 'S', 'SS', '', 'J', 'JJ', 'CH', 'K', 'T', 'P', 'H'];
const MEDIALS = ['A', 'AE', 'YA', 'YAE', 'EO', 'E', 'YEO', 'YE', 'O', 'WA', 'WAE', 'OE', 'YO', 'U', 'WO', 'WE', 'WI', 'YU', 'EU', 'UI', 'I'];
const FINALS = ['', 'K', 'K', 'K', 'N', 'N', 'N', 'T', 'L', 'L', 'L', 'L', 'L', 'L', 'L', 'L', 'M', 'P', 'P', 'T', 'T', 'NG', 'T', 'T', 'K', 'T', 'P', 'T'];

export function romanizeKoreanName(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/^[A-Za-z\s'-]+$/.test(trimmed)) return trimmed.toUpperCase();
  const out = [];
  for (const ch of trimmed) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const idx = code - 0xac00;
      const cho = Math.floor(idx / 588);
      const jung = Math.floor((idx % 588) / 28);
      const jong = idx % 28;
      out.push(INITIALS[cho] + MEDIALS[jung] + FINALS[jong]);
    } else if (/[A-Za-z0-9\s-]/.test(ch)) {
      out.push(ch.toUpperCase());
    }
  }
  return out.join(' ').replace(/\s+/g, ' ').trim();
}

export function generateOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `OP-${y}${m}${d}-${rand}`;
}
