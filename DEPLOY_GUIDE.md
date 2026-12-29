# OAT & PAW (오트앤포) 5-Minute Launch & Deployment Guide

This `storefront/` folder is a **100% self-contained, zero-dependency static Korean DTC storefront** (`< 1.5 MB` total including all 8 verified real-product JPGs). You pay **$0/month** for hosting on Cloudflare Pages.

---

## 1. Deploy to Cloudflare Pages in 60 Seconds ($0/month)

### Option A — Instant Drag-and-Drop (No Git required)
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name your project `oat-and-paw` (gives you `https://oat-and-paw.pages.dev`).
3. Drag and drop the entire `E:\moneymaker\korea-pet-apparel\storefront\` folder directly into the upload box and click **Deploy site**.
4. Done! `_headers` and `robots.txt` are automatically respected by Cloudflare Pages.

### Option B — Custom Domain (`oatandpaw.kr` / `oatandpaw.shop`)
1. In your Cloudflare Pages project → **Custom domains** → **Set up a custom domain**.
2. Follow the automatic DNS CNAME prompt (free SSL certificate issues in ~2 minutes).
3. Put the live URL directly in your Instagram `@oatandpaw.official` Bio link and Reels CTAs.

---

## 2. Connect Real Order Notifications & Payment Channels (`src/store-config.js`)

Open `storefront/src/store-config.js` and edit these 3 fields:

```js
// 1. Free real-time email / webhook alert for every new Korean order (Formspree free tier = 50 orders/mo)
orderWebhookUrl: 'https://formspree.io/f/your_form_id',

// 2. Payment / Order Confirmation Channels
channels: {
  // Day 1 (Mainland China Sole Proprietor / 个体工商户): 1:1 KakaoTalk OpenChat confirmation
  kakaoOpenChatUrl: 'https://open.kakao.com/o/your_chat_id',

  // Optional Hosted Checkout Redirect (PayPal Business / Creem / Eximbay)
  hostedCheckoutProvider: 'PayPal', // or 'Creem' / 'Eximbay'
  hostedCheckoutUrl: 'https://www.paypal.com/ncp/payment/YOUR_LINK',
}
```

### Quick Setup Links
- **Formspree (Order Email Alerts, Free):** Sign up at [formspree.io](https://formspree.io/) → New Form → copy `https://formspree.io/f/xxxxxx` into `orderWebhookUrl`. Every order (including PCCC, KR address, SKU, size, and total) arrives in your inbox immediately.
- **KakaoTalk OpenChat (Day 1 Conversion):** Create a Korean brand OpenChat room ("오트앤포 주문·사이즈 문의") and paste the invite URL into `kakaoOpenChatUrl`.
- **PayPal / Creem / Eximbay:** Create a hosted payment link or checkout button in your merchant dashboard and paste it into `hostedCheckoutUrl` + set `hostedCheckoutProvider`. The storefront transparently redirects the shopper after capturing their Korean customs PCCC and shipping details — it never fakes an on-site card form.

---

## 3. Daily Weihai Dropship Fulfillment (`?admin=1` Merchant Ops Drawer)

Every order placed in the browser is saved in `localStorage` under `oat_paw_orders_v1` (and also sent to your `orderWebhookUrl` if set).

1. Open your storefront with `?admin=1` appended:
   - Local: `http://127.0.0.1:PORT/?admin=1`
   - Production: `https://oat-and-paw.pages.dev/?admin=1`
2. The hidden **Merchant Ops · Weihai 출고 센터** drawer opens automatically showing:
   - Total orders, total units, and KRW revenue
   - Customer Name, KR Phone, Full Address, and validated **PCCC (`P + 12 digits`)**
   - Direct **1688 발주 ↗** link for each verified SKU (`OP-2701` – `OP-2704`)
3. Click **`Weihai Fulfillment CSV 다운로드`** to export an Excel-ready UTF-8 BOM CSV (`weihai-fulfillment-YYYYMMDD.csv`) containing:
   `Order ID, Order Date, Name, Phone, Postal Code, Address, PCCC, SKU, Product Name, Option, Size, Qty, 1688 Offer URL, Unit Price KRW, Coupon, Order Total KRW, Payment Channel`
4. Send the CSV straight to your Weihai forwarding warehouse (威海专线云仓) and place the corresponding 1688 orders via the included links.
