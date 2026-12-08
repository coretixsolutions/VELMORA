# VELMORA — Security & Privacy Audit

## Findings
- No secrets/hardcoded credentials in source.
- Forms are simulated; no data transmitted.
- localStorage used only for demo preferences (theme, cart, wishlist, orders, recent).
- No analytics/tracking scripts.
- No unsafe HTML rendering (no dangerouslySetInnerHTML).
- External image host limited to images.unsplash.com via remotePatterns.
- No real auth/payment.

## Boundaries respected
- No real customer data collected.
- No production backend added.