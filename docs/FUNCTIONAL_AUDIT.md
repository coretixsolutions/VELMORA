# VELMORA — Functional Audit

## Product discovery
- Shop: category filter + sort (featured/new/price) + search input. Works by state.
- Search page: query param synced to input; filters products. Empty state shown.
- Category/collection pages: server-rendered lists.

## Product detail
- Gallery with thumbnail selection and zoom modal.
- Variant selection (where present).
- Quantity controls; add to cart; wishlist toggle.
- Recently viewed tracked (effect) with stable store action.

## Cart
- Add/remove/update quantity; subtotal/total.
- Persistence via localStorage; hydration guarded.

## Checkout
- Required fields, email type. Simulated payment. Order placed to store, cart cleared, redirect to confirmation.
- Double-submit guarded.

## Wishlist/account
- Toggle, persistence, account shows orders/recently viewed/wishlist count.

## Forms
- Newsletter: feedback shown.
- Contact: simulated submit with confirmation.
- Checkout: required validation.

## Limitations
- No real payment/auth. Demo only.