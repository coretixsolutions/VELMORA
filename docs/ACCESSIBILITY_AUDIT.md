# VELMORA — Accessibility Audit

## Improvements applied
- Skip link + main landmark (ISS-017).
- Global :focus-visible outline (ISS-007).
- Mobile menu: aria-expanded, aria-controls, Escape close (ISS-006).
- FAQ accordion: aria-expanded (ISS-008).
- Shop filters: aria-pressed (ISS-009).
- Product gallery: aria-label, aria-current; zoom modal role=dialog, aria-modal, Escape (ISS-010).
- Product card wishlist: dynamic aria-label + aria-pressed (ISS-011).
- Header theme toggles: aria-pressed (ISS-013).
- Form inputs: required, labels/placeholders, focus border.

## Remaining limitations
- No focus trap in mobile menu or zoom modal.
- No automated axe/pa11y run (no tooling installed).
- framer-motion animations not gated by reduced-motion in JS (CSS only).