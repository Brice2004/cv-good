export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { calculateATSScore } from "@/lib/ai";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { cvData } = await request.json();

  if (!cvData) {
    return new NextResponse("No data provided", { status: 400 });
  }

  const score = await calculateATSScore(cvData);
  
  return NextResponse.json({ 
    score,
    feedback: score < 50 ? "Profil incomplet" : score < 80 ? "Bonne base mais améliorable" : "Profil prêt pour les recruteurs" 
  });
}
