import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { productOption, quantity } = req.body;

    // Example server-side pricing.
    // Replace these with your actual product options and prices.
    const prices = {
      standard: 25000,
      premium: 40000
    };

    if (!Object.hasOwn(prices, productOption)) {
      return res.status(400).json({ error: "Invalid product option" });
    }

    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
      return res.status(400).json({ error: "Invalid quantity" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "mxn",
            product_data: {
              name: `Custom Product - ${productOption}`
            },
            unit_amount: prices[productOption]
          },
          quantity: qty
        }
      ],
      success_url: `${req.headers.origin}/success.html`,
      cancel_url: `${req.headers.origin}/`
    });

    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Checkout failed" });
  }
}