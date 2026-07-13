import { NextResponse } from "next/server";
import { analyticsEventSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = analyticsEventSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid analytics payload" },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      event: parsed.data,
      message: "Analytics endpoint is scaffolded and ready for Supabase persistence.",
    },
    { status: 202 },
  );
}

