# Stripe integration setup

The Checkout Session endpoint is at `api/create-checkout-session.js`.

## Replace remaining placeholders

- The HitsterMyPlaylist Price ID is configured as `price_1UsnMPElxzHYjrwM7BwOTtYM` (Product ID: `prod_VucbnJiYvPY90r`). Confirm that this price is for $500 MXN before accepting payments.
- Set `STRIPE_PUBLISHABLE_KEY` to a valid `pk_test_...` or `pk_live_...` key.
- Set `STRIPE_SECRET_KEY` to a valid `sk_test_...` or `sk_live_...` key.
- Set `DOMAIN` to the production origin, or keep the fallback only until deployment.
- Confirm the thank-you URL at `blog/hitstermyplaylist/comprar/gracias/index.html`.

## Product data still needed

- Add server-side upload storage and accepted image limits for the 1–4 PNG/JPG files.
- Use a Stripe webhook in production to fulfill completed orders and store the order before the customer is redirected.
- Confirm the playlist has 100–300 songs on the server before processing. The Spotify API can be used for this verification.

Never commit real Stripe secret keys.

