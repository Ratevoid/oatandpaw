# OAT & PAW (오트앤포) V2 Launch & Deployment Guide

This `storefront/` folder is a **100% self-contained, zero-dependency static Korean DTC storefront** (`~1.5 MB` total including all 9 V2 Bichon & Westie lookbooks + factory detail JPGs, zero `node_modules`).

- **Live GitHub Pages URL:** `https://ratevoid.github.io/oatandpaw/`
- **Hidden Merchant Ops Drawer:** `https://ratevoid.github.io/oatandpaw/?admin=1`
- **V2 Verified Lineup:** `OP-2701-V2` (₩29,900 · 160g), `OP-2702-V2` (₩28,900 · 120g), `OP-2703-V2` (₩24,900 · 70g), `OP-2704-V2` (₩34,900 · 300g).

---

## 1. Connect Live Order Alerts & Airwallex / PayPal Links (`src/store-config.js`)

Open `storefront/src/store-config.js` and edit these fields:

```js
orderWebhookUrl: 'https://formspree.io/f/your_form_id',

channels: {
  kakaoOpenChatUrl: 'https://open.kakao.com/o/your_chat_id',
  hostedCheckoutProvider: 'Airwallex', // 'Airwallex' | 'PayPal' | 'Eximbay' | ''
  hostedCheckoutUrl: 'https://checkout.airwallex.com/YOUR_LINK',
}
```

---

## 2. Daily Weihai V2 Dropship Fulfillment (`?admin=1` Merchant Ops Drawer)

Every order placed in the browser is saved in `localStorage` under `oat_paw_orders_v2` (and also sent to your `orderWebhookUrl` if configured).

1. Open `https://ratevoid.github.io/oatandpaw/?admin=1`.
2. Click **`Weihai V2 Fulfillment CSV 다운로드`** to export an Excel-ready UTF-8 BOM CSV (`weihai-fulfillment-v2-YYYYMMDD.csv`) containing exact factory-mapped fulfillment columns:
   - `orderId`, `orderDate`, `recipientNameKr`, `recipientNameEn`, `phone`, `postalCode`, `address`, `pccc`
   - `internalSku`, `productName`, `option`, `krSize`, `qty`
   - **`factoryOfferId`**, **`factorySize` (mapped via `krToFactoryMap[krSize]` — NEVER raw KR size)**, **`factoryColor`**, `factoryOfferUrl`, `weightG`
   - **`hsCode` (`4201.00.9090`)**, **`englishCustomsName`**
   - `unitPriceKrw`, `couponCode`, `discountKrw`, `shippingFeeKrw`, `orderTotalKrw`, `paymentChannel`
