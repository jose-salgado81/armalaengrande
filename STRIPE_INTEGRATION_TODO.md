# Stripe integration setup

The Checkout Session endpoint is at `api/create-checkout-session.js`.

## Vercel environment variables

- Configure `STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, and `DOMAIN` in Vercel for each environment.
- For Preview, use Stripe sandbox/test keys and the Price ID created in that same sandbox.
- For Production, use live keys and the live Price ID for HitsterMyPlaylist ($400 MXN). The production Price ID is `price_1UsnMPElxzHYjrwM7BwOTtYM` (Product ID: `prod_VucbnJiYvPY90r`).
- Set `DOMAIN` to the deployed origin for that environment.
- Confirm the thank-you URL at `blog/hitstermyplaylist/comprar/gracias/index.html`.

## Product data still needed

- Add server-side upload storage and accepted image limits for the 1–4 PNG/JPG files.
- Use a Stripe webhook in production to fulfill completed orders and store the order before the customer is redirected.
- Confirm the playlist has 100–300 songs on the server before processing. The Spotify API can be used for this verification.

Never commit real Stripe secret keys.

