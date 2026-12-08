# VELMORA — SEO / Metadata Audit

## Root
- lang="en", title and description in root layout.

## Per-route
- Server routes: static metadata or generateMetadata (about, collections, categories, journal, shipping, privacy, terms).
- Client routes: document.title set in useEffect (home, shop, search, product, cart, wishlist, checkout, confirmation, account, contact, faq).

## Gaps (documented)
- No favicon/app icon present.
- No Open Graph/Twitter metadata.
- No sitemap/robots.
- Client-route titles are client-side only (SSR still uses root title).