# VELMORA — Component Micro-Audit

## Shell (Header/Footer)
- Logo: text wordmark VELMORA, tracking 0.18em. Consistent.
- Nav: 5 links, hidden on mobile, hamburger with aria-expanded/controls/Escape.
- Theme toggles: 3 buttons with aria-label, aria-pressed.
- Indicators: wishlist/cart badges with counts.
- Footer: 4 columns + copyright; all links valid routes.

## ProductCard
- Image aspect 4/5, object-cover; New badge; wishlist toggle (dynamic label/pressed); magnetic add-to-cart.
- TiltCard wrapper (3D on hover; no reduced-motion gating — limitation).

## Motion primitives
- Reveal, Stagger/StaggerItem, TiltCard, Magnetic, ParallaxImage.
- ParallaxImage converted to next/image (ISS-015).

## ThemeProvider
- Reads localStorage in useEffect; applies data-theme. Flash possible on first paint (limitation).

## StoreProvider
- Hydration-safe with ready flag; memoized derived values; stable callbacks.

## Forms
- Contact, checkout, newsletter, search all provide feedback.

## Modals/overlays
- Product zoom modal: role=dialog, aria-modal, Escape close. No focus trap (limitation).