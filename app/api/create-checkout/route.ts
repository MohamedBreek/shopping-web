import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripeSecret = process.env.STRIPE_SECRET_KEY;
if (!stripeSecret) {
  console.warn("STRIPE_SECRET_KEY is not set. Checkout API will fail until configured.");
}

const stripe = new Stripe(stripeSecret || "", { apiVersion: "2022-11-15" });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = body.items || [];

    const stripeCurrency = (process.env.STRIPE_CURRENCY || "usd").toLowerCase();
    const exchangeRate = parseFloat(process.env.EXCHANGE_RATE_USD_TO_ILS || "3.7");

    const line_items = items.map((it: any) => ({
      price_data: {
        currency: stripeCurrency,
        product_data: {
          name: it.name,
          images: it.image ? [it.image] : undefined,
        },
        unit_amount: Math.round(
          (stripeCurrency === "ils" ? it.price * exchangeRate : it.price) * 100
        ),
      },
      quantity: it.quantity,
    }));

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${baseUrl}/?success=true`,
      cancel_url: `${baseUrl}/?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
