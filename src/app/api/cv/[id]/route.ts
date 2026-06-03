export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// DELETE a CV
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const cv = await db.cV.findUnique({
    where: { id },
  });

  if (!cv || cv.userId !== (session.user as any).id) {
    return new NextResponse("Not Found or Unauthorized", { status: 404 });
  }

  await db.cV.delete({
    where: { id },
  });

  return new NextResponse(null, { status: 204 });
}

// GET a specific CV
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const cv = await db.cV.findUnique({
    where: { id },
  });

  if (!cv || cv.userId !== (session.user as any).id) {
    return new NextResponse("Not Found or Unauthorized", { status: 404 });
  }

  return NextResponse.json(cv);
}

// PATCH update a CV
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const cvBody = await db.cV.findUnique({
      where: { id }
    });

    if (!cvBody || cvBody.userId !== (session.user as any).id) {
        return new NextResponse("Not Found or Unauthorized", { status: 404 });
    }

    const body = await request.json();
    const { title, data, templateId } = body;

    const cv = await db.cV.update({
      where: { id },
      data: {
        title: title || cvBody.title,
        data: data || cvBody.data,
        templateId: templateId || cvBody.templateId,
      }
    });

    return NextResponse.json(cv);
}
