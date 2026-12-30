// OAT & PAW (오트앤포) V2 Storefront Configuration
// Edit this file to bind your live Formspree webhook, KakaoTalk OpenChat, or Airwallex / PayPal hosted checkout links.

export const STORE_CONFIG = {
  brandName: 'OAT & PAW',
  brandNameKr: '오트앤포',
  seasonLabel: '2027 EARLY SPRING · BICHON & WESTIE EDITION',
  instagramHandle: '@oatandpaw.official',
  instagramUrl: 'https://www.instagram.com/oatandpaw.official/',
  supportEmail: 'hello@oatandpaw.kr',

  // Shipping & Coupon Policy (KRW)
  currency: 'KRW',
  freeShippingThreshold: 50000,
  shippingFee: 3500,
  coupons: {
    SPRING20: {
      code: 'SPRING20',
      rate: 0.2,
      label: '신규 런칭 20% 할인',
    },
  },

  // Order Submission Webhook (Optional — paste your free Formspree / Make / n8n endpoint)
  // Example: 'https://formspree.io/f/xxxxxxxx'
  orderWebhookUrl: '',

  // Payment & Order Channel Configuration
  // Never fakes a credit card charge. Choose 'reservation' (Day 1 zero-fee KakaoTalk / order confirmation)
  // or populate Airwallex / PayPal hosted checkout URL below to enable direct external payment redirect.
  channels: {
    kakaoOpenChatUrl: '', // Example: 'https://open.kakao.com/o/xxxxxxxx'
    hostedCheckoutProvider: '', // 'Airwallex' | 'PayPal' | 'Eximbay' | ''
    hostedCheckoutUrl: '', // Example: 'https://checkout.airwallex.com/...' or 'https://www.paypal.com/ncp/payment/XXXX'
  },

  // Storage keys for localStorage cart & merchant order capture (?admin=1) — bumped to v2 to clear stale V1 carts
  storageKeys: {
    cart: 'oat_paw_cart_v2',
    coupon: 'oat_paw_coupon_v2',
    recommendedSize: 'oat_paw_rec_size_v2',
    orders: 'oat_paw_orders_v2',
  },
};
