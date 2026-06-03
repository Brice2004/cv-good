import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Non autorisé", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const plan = searchParams.get("plan") || "premium";
  const userId = (session.user as any).id;

  try {
    // Simuler le traitement du webhook en base de données (upsert pour éviter la contrainte unique)
    await db.subscription.upsert({
      where: { userId: userId },
      create: {
        userId: userId,
        stripeCustomerId: `cus_mock_${Date.now()}`,
        stripePriceId: `price_mock_${plan}`,
        status: "active",
        plan: plan,
      },
      update: {
        stripePriceId: `price_mock_${plan}`,
        status: "active",
        plan: plan,
      },
    });

    // Optionnel : marquer l'image utilisateur pour l'esthétique premium
    await db.user.update({
      where: { id: userId },
      data: { image: "premium-user" },
    });

    const nextAuthUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    return NextResponse.redirect(`${nextAuthUrl}/cv-list?success=true`);
  } catch (error: any) {
    console.error("MOCK_CHECKOUT_ERROR", error);
    return new NextResponse("Erreur lors de la simulation de paiement", { status: 500 });
  }
}
