export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET all CVs for the current user
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const cvs = await db.cV.findMany({
    where: {
      userId: (session.user as any).id,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return NextResponse.json(cvs);
}

// POST create a new CV
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const body = await request.json();
  const { title, templateId, data } = body;

  const cv = await db.cV.create({
    data: {
      title: title || "Nouveau CV",
      templateId: templateId || "modern",
      data: data || {}, // Initial empty data structure
      userId: (session.user as any).id,
    },
  });

  return NextResponse.json(cv);
}
