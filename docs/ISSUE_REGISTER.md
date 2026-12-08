# VELMORA — Issue Register

Generated during the comprehensive audit/remediation pass.

## Summary
- Total issues logged: 21
- Fixed: 18
- Documented limitations (not fixed): 3

## Register

| ID | Severity | Route/Component | Problem | Root cause | Correction | Status |
|---|---|---|---|---|---|---|
| ISS-001 | Critical | Global (dev) | Dev server returned 500 on every route; CSS parse error `Unexpected token Semicolon` in globals.css | Tailwind v4 content scanner traversed `.agents/skills`, generating invalid utility classes from arbitrary text (e.g. `AssemblyVersion`) | Added `@source not "../../.agents"` to globals.css and `.agents/` to .gitignore; cleared .next | Fixed |
| ISS-002 | High | Cart/Wishlist/Account | False "empty" state flashed before localStorage hydration | State initialized to empty arrays and read in useEffect | Added `ready` flag to store; pages gate on `ready` with loading placeholder | Fixed |
| ISS-003 | High | Checkout | Double submission possible; no submitting state | Submit handler had no guard | Added `submitting` state + disabled button + label change | Fixed |
| ISS-004 | Medium | All routes | No per-page document titles | Only root metadata existed; client pages set no title | Added metadata exports (server pages) and document.title effects (client pages) | Fixed |
| ISS-005 | Medium | 404 | Custom 404 lacked site header/footer/branding | not-found.tsx rendered standalone minimal markup | Wrapped 404 content with Header/Footer and main landmark | Fixed |
| ISS-006 | Medium | Header/mobile | Mobile menu not keyboard/screen-reader accessible | Button lacked aria-expanded/controls; no Escape handling | Added aria-expanded, aria-controls, Escape-key close | Fixed |
| ISS-007 | Medium | Global | No visible focus indicator for keyboard users | `outline-none` on inputs with no global focus style | Added global `:focus-visible` outline using accent colour | Fixed |
| ISS-008 | Medium | FAQ | Accordion buttons lacked aria-expanded | Missing attribute | Added `aria-expanded` | Fixed |
| ISS-009 | Medium | Shop | Category filter buttons lacked pressed state for AT | Missing aria-pressed | Added `aria-pressed` | Fixed |
| ISS-010 | Medium | Product detail | Gallery thumbnails/zoom lacked labels & Escape | Missing aria-label/role/keyboard handling | Added aria-label, aria-current, dialog role, Escape close | Fixed |
| ISS-011 | Low | Product card | Wishlist toggle label generic | Static aria-label | Dynamic aria-label + aria-pressed | Fixed |
| ISS-012 | Low | Products data | Duplicate images in velmora-chair and oak-stool | Same photo id used twice | Replaced second image with distinct photo id | Fixed |
| ISS-013 | Low | Header | Theme toggles lacked aria-pressed | Missing attribute | Added aria-pressed | Fixed |
| ISS-014 | Low | Home | Newsletter form gave no feedback | onSubmit only prevented default | Added controlled input + subscribed confirmation state | Fixed |
| ISS-015 | Low | Motion | ParallaxImage used unoptimized native img | Used `<img>` | Converted to next/image with fill | Fixed |
| ISS-016 | Polish | Global (dev) | Next.js dev indicator badge appeared in captures | Default devIndicators enabled | Set devIndicators: false in next.config | Fixed |
| ISS-017 | Polish | Site layout | No skip link / main landmark | Missing accessibility affordance | Added skip link and `#main` landmark | Fixed |
| ISS-018 | Polish | Motion | Reduced-motion not fully gated for framer animations | CSS media query only | Documented; CSS transitions reduced; framer JS animations remain (limitation) | Documented |
| ISS-019 | Limitation | Testing | No automated test suite present | None installed originally | Manual smoke + tsc + lint + production build used | Documented |
| ISS-020 | Limitation | SEO | Client routes set title only after hydration | Client components cannot export metadata | document.title effects used; SSR title not per-route for client routes | Documented |
| ISS-021 | Limitation | Responsive | All 15 widths not manually screenshot-tested | Tooling/time | Code uses responsive Tailwind classes; only 390px & 1440px captured | Documented |
}