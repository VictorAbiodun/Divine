import React from "react";
import type { MythologyId } from "@/lib/types";

interface MythologyCardArtProps {
  mythologyId: MythologyId;
  accentHex: string;
  secondaryHex: string;
}

export function MythologyCardArt({
  mythologyId,
  accentHex,
  secondaryHex,
}: MythologyCardArtProps) {
  return (
    <div
      aria-hidden="true"
      className="relative h-40 w-full overflow-hidden border-b border-[#2A241E] bg-[#100E0C]"
      style={{
        backgroundImage: `radial-gradient(circle at 75% 28%, ${accentHex}24 0%, transparent 56%), radial-gradient(circle at 18% 85%, ${secondaryHex}24 0%, transparent 58%)`,
      }}
    >
      <svg
        viewBox="0 0 360 160"
        fill="none"
        className="h-full w-full opacity-90"
      >
        {/* Subtle outer museum hairline */}
        <rect
          x="12"
          y="12"
          width="336"
          height="136"
          stroke={accentHex}
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />

        {mythologyId === "greek" && (
          <g stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.1">
            {/* Attic column flutes & solar laurel geometry */}
            <line x1="68" y1="32" x2="68" y2="128" />
            <line x1="82" y1="32" x2="82" y2="128" />
            <line x1="96" y1="32" x2="96" y2="128" />
            <rect x="58" y="24" width="48" height="8" />
            <rect x="58" y="128" width="48" height="8" />
            <circle cx="235" cy="80" r="42" strokeOpacity="0.45" />
            <circle cx="235" cy="80" r="26" strokeDasharray="3 4" />
            <path d="M235 44L250 80L235 116L220 80Z" fill={accentHex} fillOpacity="0.12" />
          </g>
        )}

        {mythologyId === "egyptian" && (
          <g stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.15">
            {/* Horizon sun-disc, pyramid geometry, and wings of Ma'at */}
            <polygon points="180,34 252,126 108,126" fill={secondaryHex} fillOpacity="0.14" />
            <circle cx="180" cy="64" r="16" fill={accentHex} fillOpacity="0.18" />
            <line x1="62" y1="64" x2="152" y2="64" strokeOpacity="0.45" />
            <line x1="208" y1="64" x2="298" y2="64" strokeOpacity="0.45" />
            <line x1="80" y1="74" x2="148" y2="74" strokeOpacity="0.3" />
            <line x1="212" y1="74" x2="280" y2="74" strokeOpacity="0.3" />
            <line x1="52" y1="126" x2="308" y2="126" strokeOpacity="0.4" />
          </g>
        )}

        {mythologyId === "norse" && (
          <g stroke={accentHex} strokeOpacity="0.68" strokeWidth="1.15">
            {/* Interlaced angular diamond-tree geometry (Yggdrasil & runic compass) */}
            <line x1="180" y1="26" x2="180" y2="134" />
            <path d="M180 34L224 80L180 126L136 80Z" fill={secondaryHex} fillOpacity="0.14" />
            <path d="M180 50L210 80L180 110L150 80Z" />
            <path d="M100 80L136 52M100 80L136 108M260 80L224 52M260 80L224 108" strokeOpacity="0.45" />
            <circle cx="180" cy="80" r="6" fill={accentHex} fillOpacity="0.35" />
          </g>
        )}

        {mythologyId === "hindu" && (
          <g stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.1">
            {/* Sacred architectural lotus mandala */}
            <circle cx="180" cy="80" r="44" strokeOpacity="0.35" />
            <circle cx="180" cy="80" r="24" strokeOpacity="0.55" />
            <path d="M180 32C194 52 194 108 180 128C166 108 166 52 180 32Z" fill={accentHex} fillOpacity="0.12" />
            <path d="M132 80C152 66 208 66 228 80C208 94 152 94 132 80Z" fill={secondaryHex} fillOpacity="0.14" />
            <path d="M146 46C172 56 204 88 214 114C188 104 156 72 146 46Z" strokeOpacity="0.45" />
            <path d="M214 46C204 72 172 104 146 114C156 88 188 56 214 46Z" strokeOpacity="0.45" />
          </g>
        )}

        {mythologyId === "chinese" && (
          <g stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.15">
            {/* Octagonal Bagua frame & carpenter's precision geometry */}
            <polygon
              points="180,30 216,44 230,80 216,116 180,130 144,116 130,80 144,44"
              fill={secondaryHex}
              fillOpacity="0.14"
            />
            <circle cx="180" cy="80" r="26" />
            <line x1="76" y1="68" x2="112" y2="68" />
            <line x1="76" y1="80" x2="92" y2="80" />
            <line x1="96" y1="80" x2="112" y2="80" />
            <line x1="76" y1="92" x2="112" y2="92" />
            <line x1="248" y1="68" x2="284" y2="68" />
            <line x1="248" y1="80" x2="284" y2="80" />
            <line x1="248" y1="92" x2="264" y2="92" />
            <line x1="268" y1="92" x2="284" y2="92" />
          </g>
        )}

        {mythologyId === "korean" && (
          <g stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.15">
            {/* Baekdu mountain ridge & dual-tide horizon */}
            <path
              d="M44 122L126 52L180 94L232 46L316 122"
              fill={secondaryHex}
              fillOpacity="0.15"
            />
            <circle cx="180" cy="48" r="14" fill={accentHex} fillOpacity="0.18" />
            <path d="M84 128Q132 114 180 128T276 128" strokeOpacity="0.5" />
          </g>
        )}

        {mythologyId === "japanese" && (
          <g stroke={accentHex} strokeOpacity="0.72" strokeWidth="1.15">
            {/* Sacred bronze mirror (Yata no Kagami) & torii lintel proportion */}
            <circle cx="180" cy="78" r="34" fill={secondaryHex} fillOpacity="0.14" />
            <circle cx="180" cy="78" r="22" strokeDasharray="2 4" />
            <path d="M84 42Q180 54 276 42" strokeOpacity="0.65" strokeWidth="1.6" />
            <line x1="100" y1="56" x2="260" y2="56" strokeOpacity="0.42" />
            <line x1="118" y1="47" x2="118" y2="130" strokeOpacity="0.45" />
            <line x1="242" y1="47" x2="242" y2="130" strokeOpacity="0.45" />
          </g>
        )}

        {mythologyId === "nigerian" && (
          <g stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.15">
            <polygon points="180,28 232,80 180,132 128,80" fill={accentHex} fillOpacity="0.12" />
            <circle cx="180" cy="80" r="22" />
          </g>
        )}
      </svg>
    </div>
  );
}
