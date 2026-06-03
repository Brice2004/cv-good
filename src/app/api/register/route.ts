export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";


import { getServerSession } from "next-auth/next";

import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, first_name, last_name, password } = body;

    if (!email || !password || !first_name || !last_name) {
      return new NextResponse("Missing fields", { status: 400 });
    }

    const exists = await db.user.findUnique({
      where: { email },
    });

    if (exists) {
      return new NextResponse("User already exists", { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await db.user.create({
      data: {
        email,
        name: `${first_name} ${last_name}`,
        password: hashedPassword,
      },
    });

    return NextResponse.json(user);
  } catch (error: any) {
    console.log(error, "REGISTRATION_ERROR");
    return new NextResponse("Internal Error", { status: 500 });
  }
}
