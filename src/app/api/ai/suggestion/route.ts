import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { generateExperienceDescription } from "@/lib/ai";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { title, company, currentDesc } = await request.json();

  if (!title || !company) {
    return new NextResponse("Missing fields", { status: 400 });
  }

  try {
    const result = await generateExperienceDescription({ title, company, currentDesc });
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("AI_SUGGESTION_ERROR", error);
    return new NextResponse("IA Service unavailable", { status: 500 });
  }
}
