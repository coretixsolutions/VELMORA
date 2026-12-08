# VELMORA — Visual Design Audit

## Palette (from CSS variables)
- Ivory Editorial: background #F6F2EA, foreground #242521, accent #183D32, bronze #A77B4D, terracotta #B86E51, sage #AAB9A3, stone border #D8D0C2.
- Forest Luxe: dark green bg #183D32, light fg #F6F2EA.
- Stone & Earth: #E6DED0 bg, #2A2520 fg, accent #B86E51.
All match the requested palette.

## Typography
- System font stack (system-ui/Segoe UI/Roboto). No custom font files. Consistent weights and tracking.
- Headings use tracking-tight, uppercase micro-labels for category.

## Spacing/layout
- Max-width 7xl container, px-4 sm:px-6.
- Cards rounded-2xl, consistent borders.

## Themes
- Three themes verified in code; toggles in header and mobile menu. localStorage persistence.

## Surfaces
- Soft shadow via --shadow; surfaces use --surface/--surface-2.

## Issues fixed
- Focus-visible outline added (ISS-007).
- 404 now uses same shell (ISS-005).