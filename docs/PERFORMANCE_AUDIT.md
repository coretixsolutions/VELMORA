# VELMORA — Performance Audit

## Build
- Production build passes (Next.js 16.5.0 Turbopack).
- 21 routes generated (static + dynamic).

## Code-level
- next/image used for product/category images and ParallaxImage (after fix).
- No obvious infinite loops after stabilizing store callbacks.
- Scroll listener in ParallaxImage cleaned up.
- No console errors in build.

## Limitations
- No Lighthouse/real-user metrics captured in this environment.
- Remote Unsplash images depend on network.
- Motion effects (TiltCard, Magnetic) use mousemove handlers (lightweight).