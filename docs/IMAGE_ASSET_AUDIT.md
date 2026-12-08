# VELMORA — Image & Asset Audit

## Source
- All product/category/hero images from Unsplash (remote).
- next.config remotePatterns allows images.unsplash.com.

## Inventory checks
- Sampled Unsplash photo IDs return HTTP 200.
- ProductCard uses next/image with fill + sizes (50vw mobile, 25vw desktop).
- Product detail main image priority; thumbnails 80px.
- ParallaxImage converted to next/image fill.

## Issues fixed
- Duplicate image IDs in velmora-chair and oak-stool replaced (ISS-012).

## Limitations
- Images are remote; no local fallback if Unsplash unavailable.
- Some products share photo IDs across categories (intentional reuse).