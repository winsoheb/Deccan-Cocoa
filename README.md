# Deccan Cocoa — Artisanal Custom Chocolates & Gift Hampers (Pune)

> *"From Deccan's soil to modern taste."*  
> *"Where tradition melts, and modern elegance lingers."*

A modern, mobile-responsive e-commerce storefront for **Deccan Cocoa**, a home-based artisanal custom chocolate packing, festive gift box, and corporate hamper brand based in Pune, Maharashtra, India.

## Features
- **Product Catalog & Category Filtering:** Interactive filtering across *All*, *Festive Boxes*, *Custom Bars*, *Kids Return Gifts*, and *Corporate & Wedding Hampers*.
- **Interactive "Build Your Custom Chocolate Bar" Atelier:** Step-by-step selection of Morde chocolate base, multi-select toppings/add-ins with live price calculation, packaging & occasion sleeves, and custom personal note preview.
- **Persistent Shopping Cart (`localStorage`):** Slide-over cart drawer with `+ / -` quantity controls, item removal, subtotal, and gift/delivery notes.
- **Pune Checkout & WhatsApp / Razorpay Integration:** Collects customer details, Pune delivery area, preferred delivery date, and order type, then generates a pre-filled **Confirm Order via WhatsApp** link alongside a **Razorpay / UPI payment stub**.
- **Bulk / Corporate & Return Gift Inquiry Form:** Client-side validated inquiry form for B2B corporate gifting, wedding favors, and kids' birthday return gifts (MOQ 10–25+ boxes) with toast confirmation.
- **Trust & Compliance:** 100% Vegetarian indicator, Made with Morde Compound Chocolate, Fresh Home-Based Preparation, and FSSAI Registration placeholder.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates the static production bundle in `dist/`.

## Running with Docker

Build and start the production Nginx container on port `8080`:

```bash
docker compose up --build -d
```

Then open [http://localhost:8080](http://localhost:8080) (or [http://localhost:8080/admin](http://localhost:8080/admin) for the Owner Admin Console, demo PIN `2026`).

Or using plain Docker:

```bash
docker build -t deccan-cocoa .
docker run -d -p 8080:80 --name deccan-cocoa-web deccan-cocoa
```

## Deploying to Netlify

1. Push this repository to **GitHub**.
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Connect your GitHub repository. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**.

## Customization Notes
- Update `WHATSAPP_NUMBER` in `src/components/CheckoutModal.jsx` and the footer WhatsApp link in `src/components/TrustFooter.jsx` with your live business number.
- Replace the FSSAI registration placeholder (`21526XXXXXXXXX`) in `src/components/TrustFooter.jsx` once issued.
- Connect your live Razorpay Key ID in `src/components/CheckoutModal.jsx` when ready to accept online UPI/card payments.
