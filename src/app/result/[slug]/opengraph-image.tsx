import React from "react";
import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { getTestResultBySlug } from "@/lib/persistence";
import { getFigureById } from "@/data/figures";
import { DIMENSIONS } from "@/lib/dimensions";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadIllustrationDataUri(imagePath?: string): Promise<string | null> {
  if (!imagePath) return null;
  try {
    const absPath = path.join(
      process.cwd(),
      "public",
      imagePath.replace(/^\//, ""),
    );
    const buffer = await fs.readFile(absPath);
    const ext = path.extname(absPath).toLowerCase();
    const mime =
      ext === ".svg"
        ? "image/svg+xml"
        : ext === ".png"
          ? "image/png"
          : "image/jpeg";
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function ResultOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getTestResultBySlug(slug);
  const figure = result ? getFigureById(result.primaryFigureId) : undefined;

  if (!result || !figure) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "1200px",
            height: "630px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#F3EFE8",
            color: "#1D1B18",
            fontFamily: "Georgia, serif",
            gap: "16px",
          }}
        >
          <span style={{ fontSize: "24px", color: "#9E3B24", fontFamily: "sans-serif" }}>
            Divine Archetype
          </span>
          <span style={{ fontSize: "58px" }}>Nigerian mythology personality test</span>
        </div>
      ),
      size,
    );
  }

  const plateSrc = await loadIllustrationDataUri(figure.imagePath);
  const topTraits = result.topDimensions
    .slice(0, 3)
    .map((d) => DIMENSIONS[d].shortName);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#F3EFE8",
          color: "#1D1B18",
          padding: "46px 56px",
          gap: "48px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "18px",
            left: "18px",
            right: "18px",
            bottom: "18px",
            border: "1px solid rgba(29,27,24,0.16)",
            display: "flex",
          }}
        />

        {/* Handcrafted Print Plate */}
        <div
          style={{
            width: "384px",
            height: "480px",
            backgroundColor: "#FAF7F0",
            border: "1px solid rgba(29,27,24,0.14)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {plateSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={plateSrc}
              alt={figure.name}
              width={384}
              height={480}
              style={{ width: "384px", height: "480px", objectFit: "contain" }}
            />
          ) : null}
        </div>

        {/* Right Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: "480px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontSize: "20px",
                color: "#66635F",
                fontFamily: "sans-serif",
                fontWeight: 500,
              }}
            >
              Divine Archetype
            </span>
            <span
              style={{
                backgroundColor: "#9E3B24",
                color: "#F3EFE8",
                padding: "8px 16px",
                borderRadius: "6px",
                fontSize: "18px",
                fontFamily: "sans-serif",
                fontWeight: 600,
              }}
            >
              {result.primaryMatch.compatibility}% match
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "18px", color: "#9E3B24", fontFamily: "sans-serif" }}>
              {figure.culturalOrigin} · {figure.classification}
            </span>
            <span style={{ fontSize: "66px", lineHeight: 1.02, color: "#1D1B18" }}>
              {figure.name}
            </span>
            <span style={{ fontSize: "28px", color: "#66635F", fontStyle: "italic" }}>
              {figure.title}
            </span>
            <span
              style={{
                fontSize: "19px",
                lineHeight: 1.45,
                color: "#4E4B47",
                fontFamily: "sans-serif",
                marginTop: "6px",
              }}
            >
              {figure.shortSummary}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(29,27,24,0.14)",
              paddingTop: "16px",
              fontFamily: "sans-serif",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              {topTraits.map((t) => (
                <span
                  key={t}
                  style={{
                    border: "1px solid rgba(29,27,24,0.16)",
                    backgroundColor: "#FAF8F3",
                    padding: "6px 12px",
                    borderRadius: "5px",
                    fontSize: "15px",
                    color: "#1D1B18",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <span style={{ fontSize: "16px", color: "#9E3B24", fontWeight: 600 }}>
              Take yours →
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
