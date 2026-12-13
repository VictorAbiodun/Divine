import React from "react";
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

export function FigurePortrait({
  figure,
  className,
  aspect = "portrait",
}: FigurePortraitProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "wide"
        ? "aspect-[4/3]"
        : "aspect-[4/5]";

  const src = figure.imagePath || "/illustrations/nigerian/orunmila.svg";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[6px] bg-[#FAF7F0] border border-[#1D1B18]/12",
        aspectClass,
        className,
      )}
    >
      {/* Handcrafted editorial printmaking SVG plate — crisp at every resolution, zero dark scrim */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${figure.name} — ${figure.title} (${figure.culturalOrigin})`}
        loading="lazy"
        className="h-full w-full object-contain block"
      />
    </div>
  );
}
