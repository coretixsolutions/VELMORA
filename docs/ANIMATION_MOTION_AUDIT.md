# VELMORA — Animation & Motion Audit

## Effects present
- Page entrance: Reveal (opacity/y, whileInView, cubic-bezier).
- Product grid: Stagger/StaggerItem (0.08s stagger).
- Product cards: TiltCard (3D rotateX/Y on hover), image scale on hover.
- Buttons: Magnetic (subtle follow).
- Hero image: ParallaxImage (scroll-based translateY, scale 1.12) — converted to next/image.
- Theme switch: background/color transition 0.4s.
- Cart/wishlist feedback: badge counts.

## Checks
- prefers-reduced-motion: CSS media query reduces animation/transition durations to 0.01ms and disables smooth scroll. Framer-motion JS transforms are not individually gated (limitation ISS-018).
- Cleanup: scroll listener removed in ParallaxImage useEffect.
- No duplicated ScrollTriggers (GSAP not used in final components; motion/react used).

## Issues
- TiltCard on touch devices may feel janky; documented.
- No exit animations for modal beyond click-close.