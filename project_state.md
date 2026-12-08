# VELMORA — Project State

## Identity
- Project: VELMORA premium home & lifestyle ecommerce portfolio demonstration
- Tagline: Live beautifully. Live intentionally.
- Stack: Next.js 16.5.0 (App Router), React 19.3.1, TypeScript 5, Tailwind CSS 4, Motion (motion/react), GSAP 3.15, lucide-react
- Directory: D:/Coretix Projects/VELMORA
- Skills source: D:/Coretix Projects/ESTORA/.agents/skills (copied & SHA-256 verified)

## Structure
- src/app: App Router routes (21 incl. 404)
- src/components: shell, theme-provider, providers, motion, product-card
- src/data: categories, products
- src/lib: store (cart/wishlist/orders/recently viewed)
- public: (none local; images via Unsplash)

## Themes
- ivory (default), forest, stone. Persisted in localStorage (velmora-theme), applied via data-theme attribute.

## Routes
/, /shop, /search, /products/[slug], /categories/[slug], /collections, /collections/[slug], /cart, /wishlist, /checkout, /checkout/confirmation, /about, /journal, /journal/[slug], /contact, /faq, /shipping, /privacy, /terms, /account, 404

## Persistence
- velmora-cart, velmora-wishlist, velmora-orders, velmora-recent, velmora-theme (localStorage)

## Build
- `npm run build` succeeds (21 routes)
- `npm run lint` passes (0 errors)
- `npx tsc --noEmit` passes

## Skills integrity
- Source files: 17999, destination files: 17999
- Missing: 0, mismatched: 0, missing dirs: 0

## Audit status
- Full audit docs in docs/. Issue register: 21 issues (18 fixed, 3 documented limitations).
- Screenshots in docs/screenshots/.