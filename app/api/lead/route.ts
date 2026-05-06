import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const required = ["firstName", "lastName", "email", "phone"] as const;
    for (const key of required) {
      if (!body[key] || typeof body[key] !== "string") {
        return NextResponse.json(
          { ok: false, error: `Missing field: ${key}` },
          { status: 400 }
        );
      }
    }

    // TODO(rta-marketing): wire to creative_remodeling@yahoo.com + CRM.
    console.log("[lead]", {
      ts: new Date().toISOString(),
      ...body,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[lead] error", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
