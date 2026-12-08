# VELMORA — Page-by-Page Audit

All routes discovered from `src/app` and verified returning 200 (except intentional 404).

| Route | Type | Title | Header/Footer | Notes |
|---|---|---|---|---|
| / | client | set via effect | yes | Hero, categories, featured, collections, philosophy, newsletter |
| /shop | client | set via effect | yes | Category filter, sort, search input; empty state |
| /search | client | set via effect | yes | Suspense; query param sync |
| /products/[slug] | client | set via effect | yes | Gallery, variants, qty, zoom modal, related |
| /categories/[slug] | server | generateMetadata | yes | Grid of products |
| /collections | server | static metadata | yes | Collection cards |
| /collections/[slug] | server | generateMetadata | yes | Products grid |
| /cart | client | set via effect | yes | Empty state; qty controls; summary |
| /wishlist | client | set via effect | yes | Empty state |
| /checkout | client | set via effect | yes | Delivery + payment (simulated); summary |
| /checkout/confirmation | client | set via effect | yes | Order ref display |
| /about | server | static metadata | yes | Principles grid |
| /journal | server | static metadata | yes | Post cards |
| /journal/[slug] | server | generateMetadata | yes | Article |
| /contact | client | set via effect | yes | Form + success state |
| /faq | client | set via effect | yes | Accordion |
| /shipping | server | static metadata | yes | Policy sections |
| /privacy | server | static metadata | yes | Policy |
| /terms | server | static metadata | yes | Policy |
| /account | client | set via effect | yes | Orders, recently viewed, wishlist count |
| (404) | server | default | yes (fixed) | Header/Footer now included |

## Per-route checks performed
- HTTP status: 200 for all real routes, 404 for unknown.
- Console: dev server no longer emits CSS parse error after ISS-001 fix.
- Hydration: store ready-gating avoids false empty states.
- Navigation: header nav links verified against route list.
- Footer links verified against route list.