import React from "react";
import Image from "next/image";
import type { MythologicalFigure } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FigurePortraitProps {
  figure: Pick<
    MythologicalFigure,
    | "name"
    | "nativeName"
    | "title"
    | "culturalOrigin"
    | "classification"
    | "accentColor"
    | "imagePath"
    | "emblemGlyph"
    | "domains"
  >;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspect?: "portrait" | "square" | "wide";
}

function EmblemPlateSvg({
  glyph,
  accent,
}: {
  glyph: string;
  accent: string;
}) {
  // Architectural museum engraving medallions keyed by symbolic archetype domain
  return (
    <svg
      viewBox="0 0 240 300"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Subtle geometric museum frame */}
      <rect
        x="16"
        y="16"
        width="208"
        height="268"
        stroke={accent}
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      <rect
        x="24"
        y="24"
        width="192"
        height="252"
        stroke={accent}
        strokeOpacity="0.16"
        strokeWidth="0.75"
      />
      {/* Corner brass accents */}
      <path
        d="M16 32V16h16 M208 16h16v16 M224 268v16h-16 M32 284H16v-16"
        stroke={accent}
        strokeOpacity="0.72"
        strokeWidth="1.5"
      />
      {/* Astrolabe / cosmological rings */}
      <circle
        cx="120"
        cy="132"
        r="64"
        stroke={accent}
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      <circle
        cx="120"
        cy="132"
        r="49"
        stroke={accent}
        strokeOpacity="0.2"
        strokeDasharray="3 5"
        strokeWidth="1"
      />
      <circle
        cx="120"
        cy="132"
        r="34"
        stroke={accent}
        strokeOpacity="0.52"
        strokeWidth="1.2"
      />
      {/* Cardinal ticks */}
      <line x1="120" y1="54" x2="120" y2="68" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1="120" y1="196" x2="120" y2="210" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1="42" y1="132" x2="56" y2="132" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1="184" y1="132" x2="198" y2="132" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
      {/* Diamond geometry */}
      <polygon
        points="120,76 168,132 120,188 72,132"
        stroke={accent}
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Center monogram */}
      <text
        x="120"
        y="141"
        textAnchor="middle"
        fill={accent}
        fontSize="28"
        fontFamily="Georgia, serif"
        letterSpacing="3"
      >
        {glyph}
      </text>
    </svg>
  );
}

export function FigurePortrait({
  figure,
  sizes = "(max-width: 768px) 100vw, 420px",
  priority = false,
  className,
  aspect = "portrait",
}: FigurePortraitProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "wide"
        ? "aspect-[4/3]"
        : "aspect-[3/4]";

  if (figure.imagePath) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-[#12100E] border border-[#2C2620]",
          aspectClass,
          className,
        )}
      >
        <Image
          src={figure.imagePath}
          alt={`${figure.name} — ${figure.title} (${figure.culturalOrigin})`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top media-zoom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-transparent to-[#0A0908]/15"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#12100E] border border-[#2C2620] flex flex-col justify-between",
        aspectClass,
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 38%, ${figure.accentColor}22 0%, #12100E 66%)`,
      }}
    >
      <div className="absolute inset-0">
        <EmblemPlateSvg glyph={figure.emblemGlyph} accent={figure.accentColor} />
      </div>
      <div className="relative z-10 mt-auto p-5 pt-16 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/85 to-transparent">
        <p className="text-[11px] tracking-wider text-[#B8AE9E]">
          {figure.culturalOrigin}
        </p>
        <p className="font-display text-2xl font-medium text-[#F4EFE6] mt-0.5">
          {figure.name}
        </p>
        <p className="text-xs text-[#C69C4E] mt-1">{figure.title}</p>
      </div>
    </div>
  );
}
