"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CulturalMotif, type MotifVariant } from "@/components/ui/CulturalMotif";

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
  figureTitle,
  culturalOrigin,
  accentHex,
  motifKey,
  isFreshReveal,
}: ResultRevealClientProps) {
  const [showCurtain, setShowCurtain] = useState(isFreshReveal);

  // Respect prefers-reduced-motion & auto-dismiss curtain gracefully
  useEffect(() => {
    if (!isFreshReveal) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setShowCurtain(false);
      return;
    }
    const timer = window.setTimeout(() => setShowCurtain(false), 1650);
    return () => window.clearTimeout(timer);
  }, [isFreshReveal]);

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

  return (
    <>
      {/* Ceremonial First-Reveal Curtain for the user who just finished the test */}
      {showCurtain && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080706] px-6 text-center"
        >
          <div className="max-w-xl space-y-6 animate-reveal-plate">
            <p className="text-xs tracking-[0.22em] uppercase text-[#A89B87]">
              {culturalOrigin}
            </p>
            <h2 className="font-display text-5xl sm:text-7xl font-medium text-[#F4EFE6]">
              {figureName}
            </h2>
            <p
              className="font-display text-2xl italic"
              style={{ color: accentHex }}
            >
              {figureTitle}
            </p>
            <div className="mx-auto max-w-xs pt-2" style={{ color: accentHex }}>
              <CulturalMotif variant={motifKey} className="w-full h-5" />
            </div>
            <button
              type="button"
              onClick={() => setShowCurtain(false)}
              className="btn-tactile mt-4 inline-flex items-center gap-2 border border-[#3B3329] px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-[#D8CEBE] hover:border-[#C69C4E] cursor-pointer"
            >
              Enter Reading
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Viral Friend Preview Invitation Bar when visiting a shared URL */}
      {!isFreshReveal && (
        <div className="border-b border-[#342B22] bg-[#161310]">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-start gap-3">
              <Sparkles
                className="h-4 w-4 shrink-0 text-[#C69C4E] mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-[#DED4C4]">
                You are viewing a shared Divine Archetype reading (
                <strong className="font-medium text-[#F4EFE6]">
                  {figureName}
                </strong>
                ). Take the test yourself to get your own unique result—this
                link will never be overwritten.
              </p>
            </div>
            <Link
              href={`/test/${category}?ref=${encodeURIComponent(slug)}`}
              className="btn-tactile shrink-0 inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-5 py-2.5 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
            >
              Discover Your Own Archetype
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
