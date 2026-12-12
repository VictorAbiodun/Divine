import { NextRequest, NextResponse } from "next/server";
import { getTestResultBySlug } from "@/lib/persistence";
import { isValidResultSlug } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const normalizedSlug = slug.toUpperCase().trim();

  if (!isValidResultSlug(normalizedSlug)) {
    return NextResponse.json(
      { error: "Malformed result identifier." },
      { status: 400 },
    );
  }

  const result = await getTestResultBySlug(normalizedSlug);
  if (!result) {
    return NextResponse.json(
      { error: "Result not found." },
      { status: 404 },
    );
  }

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}
