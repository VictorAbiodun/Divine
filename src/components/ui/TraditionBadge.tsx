import React from "react";
import type { FigureClassification } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TraditionBadgeProps {
  classification: FigureClassification;
  tone?: "dark" | "parchment";
  className?: string;
}

export function TraditionBadge({
  classification,
  tone = "dark",
  className,
}: TraditionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2.5 py-1 text-xs font-medium tracking-wide",
        tone === "dark"
          ? "border-[#383028] bg-[#171411]/90 text-[#D8CDBB]"
          : "border-[#C5B59B] bg-[#E7DCC8] text-[#3B3126]",
        className,
      )}
    >
      {classification}
    </span>
  );
}
