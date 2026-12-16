# Meenah Perfection Fabrics

A small React + Vite storefront for browsing and ordering fabrics by the yard or in pre-cut bundles.

## What’s included

- **Catalog & shop**: browse fabrics by category, search, filter by price, and sort.
- **Product pages**: view fabric details, choose purchase type (by the yard or pre-cut bundle), and add to cart.
- **Cart**: persistent cart (saved in `localStorage`) with quantity controls and stock limits.
- **Checkout**: collects customer/delivery details, builds an order summary, and lets the customer send the order via WhatsApp or email for confirmation (delivery fee and payment confirmed directly with the store).

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` – production build
- `npm run preview` – preview the production build
- `npm run lint` – run Oxlint

## Configure checkout contact details

Checkout generates an order message the customer can send to the store. Update these constants in `src/pages/Checkout.jsx`:

- `WHATSAPP_NUMBER` – store WhatsApp number in international format (no `+`, no spaces), e.g. `2348012345678`
- `ORDER_EMAIL` – email address that should receive emailed orders

## Project structure

- `src/data/catalog.js` – product/category/variant/bundle data (currently hardcoded)
- `src/services/productService.js` – catalog access/filtering helpers
- `src/hooks/useCart.jsx` – cart state & persistence
- `src/pages/` – route pages (Home, Shop, Product, Cart, Checkout)

## Notes

- Prices are stored in kobo and displayed in Naira (₦).
- Payment is not collected on-site in this version; orders are confirmed directly with the store.
