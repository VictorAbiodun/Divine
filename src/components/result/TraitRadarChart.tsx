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
  accentHex = "#C69C4E",
}: TraitRadarChartProps) {
  const size = 420;
  const center = size / 2;
  const maxRadius = 136;
  const ringLevels = [25, 50, 75, 100];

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
      {/* Crisp 12-Axis Radar SVG */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="w-full max-w-[430px] border border-[#2A241E] bg-[#100E0C] p-4 sm:p-6">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`12-dimension personality radar chart comparing your scores with ${figureName}`}
            className="h-auto w-full"
          >
            {/* Concentric rings */}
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
                  stroke="#2C2620"
                  strokeWidth={level === 100 ? "1.1" : "0.75"}
                />
              );
            })}

            {/* Axis spokes & labels */}
            {DIMENSION_ORDER.map((dim, idx) => {
              const outer = getPoint(idx, 100);
              const labelPos = getPoint(idx, 122);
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
                    stroke="#2A241E"
                    strokeWidth="0.8"
                  />
                  <text
                    x={labelPos.x.toFixed(1)}
                    y={(labelPos.y + 4).toFixed(1)}
                    textAnchor={anchor}
                    fill="#BFB5A4"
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
              fill="#F4EFE6"
              fillOpacity="0.06"
              stroke="#E5DAC8"
              strokeOpacity="0.52"
              strokeDasharray="4 4"
              strokeWidth="1.3"
            />

            {/* User score polygon */}
            <polygon
              points={toPolygonPoints(userScores)}
              fill={accentHex}
              fillOpacity="0.24"
              stroke={accentHex}
              strokeWidth="2"
            />

            {/* User data nodes */}
            {DIMENSION_ORDER.map((dim, idx) => {
              const p = getPoint(idx, userScores[dim]);
              return (
                <circle
                  key={`node-${dim}`}
                  cx={p.x.toFixed(1)}
                  cy={p.y.toFixed(1)}
                  r="3.2"
                  fill={accentHex}
                  stroke="#0A0908"
                  strokeWidth="1"
                />
              );
            })}
          </svg>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 border-t border-[#241F1A] pt-4 text-xs text-[#B5AA9A]">
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2.5 w-2.5"
                style={{ backgroundColor: accentHex }}
              />
              Your Profile
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 border-t border-dashed border-[#E5DAC8]" />
              {figureName} Signature
            </span>
          </div>
        </div>
      </div>

      {/* Ordered 12-Dimension Bars */}
      <div className="lg:col-span-6 space-y-3.5">
        {sortedDimensions.map((dim, index) => {
          const def = DIMENSIONS[dim];
          const value = userScores[dim];
          const figureVal = figureWeights[dim];
          const isTopThree = index < 3;

          return (
            <div key={dim} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className={
                      isTopThree
                        ? "font-medium text-[#F4EFE6]"
                        : "text-[#C5BBA9]"
                    }
                  >
                    {def.name}
                  </span>
                  {isTopThree && (
                    <span className="border border-[#C69C4E]/45 bg-[#C69C4E]/12 px-1.5 py-0.5 text-[10px] font-medium text-[#DDB66A]">
                      Peak
                    </span>
                  )}
                </div>
                <span className="tabular-nums font-medium text-[#DDB66A]">
                  {value}%
                </span>
              </div>

              <div className="relative h-2 w-full bg-[#221D18] overflow-hidden">
                {/* User bar */}
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${value}%`,
                    backgroundColor: isTopThree ? accentHex : "#7A6A53",
                  }}
                />
                {/* Matched figure signature marker */}
                <div
                  aria-hidden="true"
                  title={`${figureName} benchmark: ${figureVal}%`}
                  className="absolute top-0 bottom-0 w-0.5 bg-[#F4EFE6]/80"
                  style={{ left: `${figureVal}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
