import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CulturalMotif } from "@/components/ui/CulturalMotif";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#0A0908] px-5 py-20 text-center">
      <div className="max-w-lg space-y-6">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C69C4E]">
          Archive Entry Not Found
        </p>
        <h1 className="font-display text-5xl sm:text-6xl text-[#F4EFE6]">
          This Story Lies Elsewhere
        </h1>
        <div className="mx-auto max-w-xs text-[#C69C4E]">
          <CulturalMotif variant="nigerian" className="w-full h-5" />
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[#B8AE9E]">
          The archetype reading or cultural archive link you followed could not
          be located. Begin a fresh Nigerian Mythology reading or browse the
          full atlas.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/test/nigerian"
            className="btn-tactile inline-flex items-center gap-2 bg-[#C69C4E] px-6 py-3.5 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
          >
            Discover Your Archetype
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="btn-tactile inline-flex items-center border border-[#383028] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
