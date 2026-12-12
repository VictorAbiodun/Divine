import { NextRequest, NextResponse } from "next/server";
import { evaluatePersonalityTest } from "@/lib/scoring-engine";
import { isValidTestCategory } from "@/data/questions";
import { getFigureById } from "@/data/figures";
import { generateResultSlug, isValidResultSlug } from "@/lib/utils";
import { saveTestResult } from "@/lib/persistence";
import type { StoredTestResult } from "@/lib/types";

interface CreateResultBody {
  category?: unknown;
  answers?: unknown;
  referredBy?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateResultBody;

    if (typeof body.category !== "string" || !isValidTestCategory(body.category)) {
      return NextResponse.json(
        { error: "Invalid mythology or tradition category." },
        { status: 400 },
      );
    }

    if (
      !body.answers ||
      typeof body.answers !== "object" ||
      Array.isArray(body.answers)
    ) {
      return NextResponse.json(
        { error: "Answers payload must be a valid question-to-option map." },
        { status: 400 },
      );
    }

    const sanitizedAnswers: Record<string, string> = {};
    for (const [k, v] of Object.entries(
      body.answers as Record<string, unknown>,
    )) {
      if (typeof k === "string" && typeof v === "string" && k.length < 40 && v.length < 40) {
        sanitizedAnswers[k] = v;
      }
    }

    const computed = evaluatePersonalityTest(body.category, sanitizedAnswers);
    const matchedFigure = getFigureById(computed.primaryFigureId);
    if (!matchedFigure) {
      return NextResponse.json(
        { error: "Unable to resolve matched mythological figure." },
        { status: 500 },
      );
    }

    const referredBy =
      typeof body.referredBy === "string" &&
      isValidResultSlug(body.referredBy.toUpperCase().trim())
        ? body.referredBy.toUpperCase().trim()
        : undefined;

    const slug = generateResultSlug(matchedFigure.code);

    const stored: StoredTestResult = {
      ...computed,
      slug,
      createdAt: new Date().toISOString(),
      referredBy,
    };

    const { storage } = await saveTestResult(stored);

    return NextResponse.json(
      {
        slug: stored.slug,
        url: `/result/${stored.slug}`,
        figureName: matchedFigure.name,
        storage,
      },
      { status: 201 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to evaluate personality test.";
    const status = message.includes("Missing or invalid answer") ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
