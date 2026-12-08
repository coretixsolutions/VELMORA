# VELMORA — Browser / Network Audit

## Runtime evidence
- Initial dev server: 500 on all routes due to Tailwind scanning `.agents` (ISS-001). Fixed.
- Post-fix HTTP checks (dev): `/` 200, `/shop` 200, `/products/aurora-lamp` 200, `/cart` 200, `/nope-route-xyz` 404.
- Headless Chrome screenshots captured (see docs/screenshots/).
- Image sampling: Unsplash IDs returned HTTP 200.

## Warnings
- Build produced a startup notice line during compile (environment/toolchain) but exited 0 and generated routes.

## Limitations
- Full browser console capture across all routes not automated. No Playwright suite.