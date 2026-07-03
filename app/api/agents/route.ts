import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { verifyToken } from "@/src/lib/jwt";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  console.log("========== AGENTS GET ==========");
  console.log("TOKEN EXISTS:", !!token);

  if (!token) {
    console.log("NO TOKEN");
    return NextResponse.json([]);
  }

  let payload: any;

  try {
    payload = verifyToken(token);

    console.log("PAYLOAD:", payload);
  } catch (error) {
    console.log("TOKEN ERROR:", error);

    return NextResponse.json([]);
  }

  const agents = await prisma.agent.findMany({
    where: {
      ownerId: payload.userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  console.log("USER ID:", payload.userId);
  console.log("AGENTS FOUND:", agents.length);

  return NextResponse.json(agents);
}

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    let payload: any;

    try {
      payload = verifyToken(token);
    } catch {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }

    const body = await req.json();

    const { name, description, systemPrompt } = body;

    if (!name || !description || !systemPrompt) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const agent = await prisma.agent.create({
      data: {
        ownerId: payload.userId,
        name,
        description,
        systemPrompt,
      },
    });

    return NextResponse.json(agent);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
