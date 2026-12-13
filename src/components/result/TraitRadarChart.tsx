"use client";

import React from "react";
import { DIMENSION_ORDER, DIMENSIONS } from "@/lib/dimensions";
import type { DimensionVector } from "@/lib/types";

interface TraitRadarChartProps {
  userScores: DimensionVector;
  figureWeights: DimensionVector;
  figureName: string;
  accentHex?: string;
}

export function TraitRadarChart({
  userScores,
  figureWeights,
  figureName,
}: TraitRadarChartProps) {
  const size = 420;
  const center = size / 2;
  const maxRadius = 132;
  const ringLevels = [25, 50, 75, 100];
  const accent = "#9E3B24";

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / DIMENSION_ORDER.length - Math.PI / 2;
    const radius = (Math.max(0, Math.min(100, value)) / 100) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  const toPolygonPoints = (vector: DimensionVector) =>
    DIMENSION_ORDER.map((dim, idx) => {
      const p = getPoint(idx, vector[dim]);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(" ");

  const sortedDimensions = [...DIMENSION_ORDER].sort(
    (a, b) => userScores[b] - userScores[a],
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
      {/* Crisp 12-Axis Radar SVG on light museum card */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="w-full max-w-[440px] rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5 sm:p-6">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`12-dimension personality radar chart comparing your scores with ${figureName}`}
            className="h-auto w-full"
          >
            {ringLevels.map((level) => {
              const pts = DIMENSION_ORDER.map((_, idx) => {
                const p = getPoint(idx, level);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              }).join(" ");
              return (
                <polygon
                  key={level}
                  points={pts}
                  fill="none"
                  stroke="#1D1B18"
                  strokeOpacity={level === 100 ? "0.22" : "0.1"}
                  strokeWidth={level === 100 ? "1.1" : "0.8"}
                />
              );
            })}

            {DIMENSION_ORDER.map((dim, idx) => {
              const outer = getPoint(idx, 100);
              const labelPos = getPoint(idx, 123);
              const anchor =
                Math.abs(labelPos.x - center) < 12
                  ? "middle"
                  : labelPos.x > center
                    ? "start"
                    : "end";

              return (
                <g key={dim}>
                  <line
                    x1={center}
                    y1={center}
                    x2={outer.x.toFixed(1)}
                    y2={outer.y.toFixed(1)}
                    stroke="#1D1B18"
                    strokeOpacity="0.1"
                    strokeWidth="0.8"
                  />
                  <text
                    x={labelPos.x.toFixed(1)}
                    y={(labelPos.y + 4).toFixed(1)}
                    textAnchor={anchor}
                    fill="#4E4B47"
                    fontSize="10.5"
                    fontFamily="var(--font-sans), system-ui, sans-serif"
                  >
                    {DIMENSIONS[dim].shortName}
                  </text>
                </g>
              );
            })}

            {/* Matched figure reference polygon */}
            <polygon
              points={toPolygonPoints(figureWeights)}
              fill="#1D1B18"
              fillOpacity="0.06"
              stroke="#1D1B18"
              strokeOpacity="0.45"
              strokeDasharray="4 4"
              strokeWidth="1.3"
            />

            {/* User score polygon */}
            <polygon
              points={toPolygonPoints(userScores)}
              fill={accent}
              fillOpacity="0.18"
              stroke={accent}
              strokeWidth="2"
            />

            {DIMENSION_ORDER.map((dim, idx) => {
              const p = getPoint(idx, userScores[dim]);
              return (
                <circle
                  key={`node-${dim}`}
                  cx={p.x.toFixed(1)}
                  cy={p.y.toFixed(1)}
                  r="3.2"
                  fill={accent}
                  stroke="#FAF8F3"
                  strokeWidth="1"
                />
              );
            })}
          </svg>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 border-t border-[#1D1B18]/10 pt-4 text-xs text-[#66635F]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#9E3B24]" />
              Your profile
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 border-t border-dashed border-[#1D1B18]/60" />
              {figureName} signature
            </span>
          </div>
        </div>
      </div>

      {/* Ranked 12-dimension breakdown bars */}
      <div className="lg:col-span-6 space-y-3.5">
        {sortedDimensions.map((dim, idx) => {
          const score = userScores[dim];
          const isTop = idx < 3;
          return (
            <div key={dim} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={isTop ? "font-medium text-[#1D1B18]" : "text-[#4E4B47]"}>
                  {DIMENSIONS[dim].name}
                </span>
                <span className="font-mono text-xs text-[#66635F]">{score}%</span>
              </div>
              <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#1D1B18]/10">
                <div
                  className={`h-full rounded-full ${isTop ? "bg-[#9E3B24]" : "bg-[#1D1B18]"}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
