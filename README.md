# MODE — Hybrid Fashion Marketplace + Storefront (Demo)

A responsive, interactive **Next.js App Router + TypeScript** mockup for a fashion marketplace, individual brand storefronts, and seller analytics. No backend is required to explore the demo.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Check production build
```bash
npm run build
npm run start
```

## Pages
- `/` — Fashion Marketplace: collections, search/filter, sort, brand discovery, cart
- `/shop/studio-01`, `/shop/forme`, `/shop/archive`, `/shop/objects` — Individual storefronts
- `/seller` — Seller dashboard (illustrative metrics and orders)

## Functionality
- Category filter, text search, price sorting
- Add/remove and update quantities in shopping bag
- Cart persisted to browser localStorage
- Favorite toggle (in-memory only)
- Responsive desktop, tablet and mobile layouts
- Demo-only checkout that **does not** take payment

## Design system
- Charcoal `#191919`
- Warm Ivory `#f7f6f2`
- Warm Cream `#f2efe8`
- Vintage Red `#d92727`
- Neutral Grey `#777777`

## Where to edit
- `src/lib/data.ts` — Mock stores and products
- `src/app/globals.css` — Entire design system and responsive styles
- `src/components/product-grid.tsx` — Product search, sort and filter
- `src/components/cart-context.tsx` — Client cart state
- `src/app/shop/[slug]/page.tsx` — Dynamic storefront
- `src/app/seller/page.tsx` — Demo dashboard

## Production readiness warning
This is a **runnable UI prototype**, not a live commerce backend. Before accepting payments or onboarding actual merchants, add secure authentication/authorization, a database and API, validation, inventory reservations, payment webhooks and settlement, refunds, privacy terms, security testing, and operations/monitoring. The external Unsplash images are for demo purposes and require an appropriate license/use review before commercial deployment.

## Notes
- No .env required for the demo.
- Image URLs use external demo photography and require internet access to load.
- All pricing/sales/orders in this repo are dummy data.
- SEO indexing is disabled in `src/app/layout.tsx` to avoid indexing a demo.
