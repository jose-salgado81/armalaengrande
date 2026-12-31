const { Stripe } = require("stripe");

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Método no permitido." });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY;
  const priceId = process.env.STRIPE_PRICE_ID;
  if (!secretKey || !publishableKey || !priceId) {
    return response.status(503).json({
      error: "Stripe todavía no está configurado. Revisa STRIPE_INTEGRATION_TODO.md."
    });
  }

  const body = request.body || {};
  const requiredFields = [
    "customerName",
    "email",
    "phone",
    "state",
    "address",
    "spotifyUrl",
    "hitsterName",
    "note"
  ];
  if (requiredFields.some((field) => !String(body[field] || "").trim())) {
    return response.status(400).json({ error: "Completa todos los datos obligatorios del pedido." });
  }
  if (!String(body.spotifyUrl).startsWith("https://open.spotify.com/playlist/")) {
    return response.status(400).json({ error: "La playlist debe usar una URL pública de Spotify." });
  }

  const stripe = new Stripe(secretKey, {
    apiVersion: "2026-03-25.dahlia"
  });

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "form",
      mode: "payment",
      billing_address_collection: "required",
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      submit_type: "auto",
      shipping_address_collection: { allowed_countries: ["MX"] },
      name_collection: {
        individual: { enabled: true }
      },
      metadata: {
        integration_identifier: "custom_embedded_web_0001",
        spotifyUrl: body.spotifyUrl,
        hitsterName: body.hitsterName,
        note: body.note,
        gift: String(Boolean(body.gift))
      },
      return_url: `${process.env.DOMAIN || "https://armalaengrande.vercel.app"}/blog/hitstermyplaylist/comprar/gracias/?session_id={CHECKOUT_SESSION_ID}`,
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ]
    });

    return response.status(200).json({
      clientSecret: session.client_secret,
      publishableKey
    });
  } catch (error) {
    return response.status(500).json({
      error: error.message || "No se pudo crear la sesión de pago."
    });
  }
};
