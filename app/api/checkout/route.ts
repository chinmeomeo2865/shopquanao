import Stripe from "stripe"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
    apiVersion: "2026-04-22.dahlia",
  })
  try {
    const { items, shipping } = await req.json()

    const amount = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    ) + (shipping ?? 0)

    const intent = await stripe.paymentIntents.create({
      amount: Math.round(amount),
      currency: "vnd",
      automatic_payment_methods: { enabled: true },
    })

    return NextResponse.json({ clientSecret: intent.client_secret })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
