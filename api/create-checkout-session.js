import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Método no permitido"
    });
  }

  try {
    const { email, spotifyUrl, hitsterName, note, gift } = req.body || {};

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof spotifyUrl !== "string" ||
      !/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]+(?:[?#].*)?$/.test(spotifyUrl) ||
      typeof hitsterName !== "string" ||
      !hitsterName.trim() ||
      hitsterName.length > 80 ||
      typeof note !== "string" ||
      !note.trim() ||
      note.length > 300
    ) {
      return res.status(400).json({
        error: "Revisa los datos de tu pedido."
      });
    }

    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded_page",
      mode: "payment",

      line_items: [
        {
          price: "price_1Ust1uIMBNVjS4zJvOa1TjLn",
          quantity: 1
        }
      ],

      customer_email: email,

      metadata: {
        spotifyUrl,
        hitsterName,
        note,
        gift: gift === true ? "Sí" : "No"
      },

      return_url:
        `https://${process.env.VERCEL_URL}/blog/hitstermyplaylist/comprar/?session_id={CHECKOUT_SESSION_ID}`
    });

    return res.status(200).json({
      clientSecret: session.client_secret,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "No se pudo iniciar el pago."
    });
  }
}