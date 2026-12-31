import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items: [
        {
          price: "price_1Ust1uIMBNVjS4zJvOa1TjLn",
          quantity: 1
        }
      ],

      success_url:
        "https://armalaengrande-hhp4toq86-josemanuelsalgadox2-8821.vercel.app/",

      cancel_url:
        "https://armalaengrande-hhp4toq86-josemanuelsalgadox2-8821.vercel.app/"
    });

    return res.status(200).json({
      url: session.url
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Unable to create checkout"
    });
  }
}