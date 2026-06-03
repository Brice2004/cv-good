export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import Stripe from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === "checkout.session.completed") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    if (!session?.metadata?.userId) {
      return new NextResponse("User id is required", { status: 400 });
    }

    await db.subscription.upsert({
      where: { userId: session.metadata.userId },
      create: {
        userId: session.metadata.userId,
        stripeCustomerId: session.customer as string,
        stripePriceId: subscription.items.data[0].price.id,
        status: "active",
        plan: session.metadata.plan || "premium",
      },
      update: {
        stripeCustomerId: session.customer as string,
        stripePriceId: subscription.items.data[0].price.id,
        status: "active",
        plan: session.metadata.plan || "premium",
      },
    });

    await db.user.update({
        where: { id: session.metadata.userId },
        data: { image: "premium-user" }
    });
  }

  if (event.type === "invoice.payment_succeeded") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    await db.subscription.update({
      where: {
        stripeCustomerId: session.customer as string,
      },
      data: {
        stripePriceId: subscription.items.data[0].price.id,
        status: "active",
      },
    });
  }

  return new NextResponse(null, { status: 200 });
}
