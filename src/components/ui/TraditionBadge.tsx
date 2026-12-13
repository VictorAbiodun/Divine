import React from "react";
import { cn } from "@/lib/utils";

interface TraditionBadgeProps {
  classification: string;
  className?: string;
  inverted?: boolean;
}

export function TraditionBadge({
  classification,
  className,
  inverted = false,
}: TraditionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono text-[11.5px] leading-none px-2.5 py-1.5 rounded-[4px] border",
        inverted
          ? "border-[#F3EFE8]/20 bg-[#292724] text-[#F3EFE8]"
          : "border-[#1D1B18]/16 bg-[#FAF8F3] text-[#9E3B24]",
        className,
      )}
    >
      {classification}
    </span>
  );
}
