export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { stripe, PRICING_MAP, PLANS } from "@/lib/stripe";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { plan } = await request.json();

  if (!plan || !(plan in PRICING_MAP)) {
    return new NextResponse("Invalid plan", { status: 400 });
  }

  const isPlaceholder = !process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === "sk_test_placeholder";

  if (isPlaceholder) {
    const nextAuthUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const mockUrl = `${nextAuthUrl}/api/checkout/mock?plan=${plan}`;
    return NextResponse.json({ url: mockUrl });
  }

  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: PRICING_MAP[plan as keyof typeof PRICING_MAP].price_id,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXTAUTH_URL}/cv-list?success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/cv-list?canceled=true`,
      metadata: {
        userId: (session.user as any).id,
        plan: plan,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error("STRIPE_CHECKOUT_ERROR", error);
    return new NextResponse("Checkout error", { status: 500 });
  }
}
