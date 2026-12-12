import React from "react";

export type MotifVariant =
  | "nigerian"
  | "yoruba"
  | "igbo"
  | "hausa"
  | "edo"
  | "greek"
  | "egyptian"
  | "norse"
  | "hindu"
  | "chinese"
  | "korean"
  | "japanese";

interface CulturalMotifProps {
  variant: MotifVariant;
  className?: string;
  color?: string;
}

/**
 * Distinct, restrained geometric hairline motifs honoring individual cultural
 * artistic grammars rather than combining unrelated symbols.
 */
export function CulturalMotif({
  variant,
  className = "w-full h-5",
  color = "currentColor",
}: CulturalMotifProps) {
  switch (variant) {
    case "yoruba":
      // Inspired by Ife striated lines and Adire diamond resist rhythms
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="112" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
          <path
            d="M124 10L134 3L144 10L134 17Z M150 10L160 2L170 10L160 18Z M176 10L186 3L196 10L186 17Z"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          <circle cx="160" cy="10" r="2.2" fill={color} fillOpacity="0.9" />
          <line x1="208" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
        </svg>
      );

    case "igbo":
      // Inspired by Igbo-Ukwu coiled bronze spirals and organic Uli line sweeps
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="116" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
          <path
            d="M132 10c0-3.5 2.8-6 6.2-6 3.8 0 6.8 3 6.8 6.5 0 2.8-2.2 4.8-4.8 4.8-2 0-3.4-1.5-3.4-3.3 0-1.4 1.1-2.4 2.4-2.4"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="10" r="3" stroke={color} strokeOpacity="0.9" strokeWidth="1.2" />
          <path
            d="M188 10c0 3.5-2.8 6-6.2 6-3.8 0-6.8-3-6.8-6.5 0-2.8 2.2-4.8 4.8-4.8 2 0 3.4 1.5 3.4 3.3 0 1.4-1.1 2.4-2.4 2.4"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <line x1="204" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
        </svg>
      );

    case "hausa":
      // Inspired by traditional Northern Hausa architectural interlace (Dagi knot)
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="122" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
          <path
            d="M148 10C148 5.5 154 3 160 10C166 17 172 14.5 172 10C172 5.5 166 3 160 10C154 17 148 14.5 148 10Z"
            stroke={color}
            strokeOpacity="0.9"
            strokeWidth="1.2"
          />
          <rect
            x="156.5"
            y="6.5"
            width="7"
            height="7"
            transform="rotate(45 160 10)"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <line x1="198" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
        </svg>
      );

    case "edo":
      // Inspired by Benin royal brass guilloche braid borders
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="116" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
          <path
            d="M126 10c6-7 16-7 22 0s16 7 22 0 16-7 24 0"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <path
            d="M126 10c6 7 16 7 22 0s16-7 22 0 16 7 24 0"
            stroke={color}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <line x1="204" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.32" strokeWidth="1" />
        </svg>
      );

    case "greek":
      // Restrained Attic key meander
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="122" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          <path
            d="M132 14V6h12v6h-6V9h3 M154 6h12v8h-12V6z M188 14V6h-12v6h6V9h-3"
            stroke={color}
            strokeOpacity="0.82"
            strokeWidth="1.15"
          />
          <line x1="198" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case "egyptian":
      // Solar horizon bar with disciplined geometric wing lines
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="122" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          <path d="M130 12h18 M134 8h14 M172 12h18 M172 8h14" stroke={color} strokeOpacity="0.7" strokeWidth="1.1" />
          <circle cx="160" cy="10" r="5" stroke={color} strokeOpacity="0.9" strokeWidth="1.2" />
          <circle cx="160" cy="10" r="1.8" fill={color} />
          <line x1="198" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case "norse":
      // Angular carved timber chevron geometry
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="122" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          <path
            d="M136 10l8-6 8 6-8 6-8-6z M152 10l8-6 8 6-8 6-8-6z M168 10l8-6 8 6-8 6-8-6z"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.15"
          />
          <line x1="198" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case "hindu":
      // Symmetrical lotus-petal geometric divider
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="124" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          <path
            d="M160 3c3.5 3.5 3.5 10.5 0 14-3.5-3.5-3.5-10.5 0-14z M146 10c4-4 10-4 14 0-4 4-10 4-14 0z M160 10c4-4 10-4 14 0-4 4-10 4-14 0z"
            stroke={color}
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          <line x1="196" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case "chinese":
    case "korean":
    case "japanese":
      // Architectural cloud-scroll / lattice hairline
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="124" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          <rect x="148" y="6" width="24" height="8" rx="4" stroke={color} strokeOpacity="0.85" strokeWidth="1.15" />
          <circle cx="160" cy="10" r="2" fill={color} />
          <circle cx="138" cy="10" r="1.5" fill={color} fillOpacity="0.7" />
          <circle cx="182" cy="10" r="1.5" fill={color} fillOpacity="0.7" />
          <line x1="196" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case "nigerian":
    default:
      // Neutral museum exhibition brass rule for the pan-Nigerian overview
      return (
        <svg
          viewBox="0 0 320 20"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <line x1="0" y1="10" x2="132" y2="10" stroke={color} strokeOpacity="0.34" strokeWidth="1" />
          <polygon points="160,3 167,10 160,17 153,10" stroke={color} strokeOpacity="0.9" strokeWidth="1.2" />
          <circle cx="144" cy="10" r="1.5" fill={color} fillOpacity="0.65" />
          <circle cx="176" cy="10" r="1.5" fill={color} fillOpacity="0.65" />
          <line x1="188" y1="10" x2="320" y2="10" stroke={color} strokeOpacity="0.34" strokeWidth="1" />
        </svg>
      );
  }
}
