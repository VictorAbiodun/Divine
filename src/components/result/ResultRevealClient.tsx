"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import type { MotifVariant } from "@/components/ui/CulturalMotif";

interface ResultRevealClientProps {
  slug: string;
  category: string;
  figureName: string;
  figureTitle: string;
  culturalOrigin: string;
  accentHex: string;
  motifKey: MotifVariant;
  isFreshReveal: boolean;
}

export function ResultRevealClient({
  slug,
  category,
  figureName,
  isFreshReveal,
}: ResultRevealClientProps) {
  // Record anonymous visit when someone opens a friend's shared result link
  useEffect(() => {
    if (isFreshReveal) return;
    fetch("/api/referrals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referrerSlug: slug,
        category,
        eventType: "visit",
      }),
    }).catch(() => {});
  }, [isFreshReveal, slug, category]);

  if (isFreshReveal) {
    return null;
  }

  return (
    <div className="border-b border-[#1D1B18]/14 bg-[#E7E3DC]">
      <div className="wrap py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#3F3C38] leading-relaxed">
          Viewing a shared result (<strong className="font-medium text-[#1D1B18]">{figureName}</strong>).
          Take the test yourself to receive your own unique link — this result is never overwritten.
        </p>
        <Link
          href={`/test/${category}?ref=${encodeURIComponent(slug)}`}
          className="btn-primary h-10 px-5 text-sm shrink-0 self-start sm:self-auto"
        >
          <span>Take the test yourself</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
