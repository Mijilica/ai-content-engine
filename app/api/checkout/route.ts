import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [
      {
        price: "price_1TkhzU0xjAMCSyqPKJ4bPgpS",
        quantity: 1,
      },
    ],
    success_url: "https://YOUR-VERCEL-URL.vercel.app/generate",
    cancel_url: "https://YOUR-VERCEL-URL.vercel.app/generate",
  });

  return NextResponse.json({ url: session.url });
}