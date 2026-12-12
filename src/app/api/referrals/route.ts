import { NextRequest, NextResponse } from "next/server";
import { recordReferralEvent } from "@/lib/persistence";
import { isValidResultSlug } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      referrerSlug?: unknown;
      category?: unknown;
      eventType?: unknown;
    };

    const referrerSlug =
      typeof body.referrerSlug === "string"
        ? body.referrerSlug.toUpperCase().trim()
        : "";

    if (!isValidResultSlug(referrerSlug)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const eventType =
      body.eventType === "visit" || body.eventType === "started"
        ? body.eventType
        : "visit";
    const category =
      typeof body.category === "string" && body.category.length < 32
        ? body.category
        : "nigerian";

    await recordReferralEvent({
      referrerSlug,
      category,
      eventType,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
