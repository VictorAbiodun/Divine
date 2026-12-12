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

async function loadPortraitDataUri(imagePath?: string): Promise<string | null> {
  if (!imagePath) return null;
  try {
    const absPath = path.join(
      process.cwd(),
      "public",
      imagePath.replace(/^\//, ""),
    );
    const buffer = await fs.readFile(absPath);
    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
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
            backgroundColor: "#0A0908",
            color: "#F4EFE6",
            fontFamily: "Georgia, serif",
            gap: "16px",
          }}
        >
          <span style={{ fontSize: "24px", letterSpacing: "6px", color: "#C69C4E" }}>
            DIVINE ARCHETYPE
          </span>
          <span style={{ fontSize: "58px" }}>Discover Your Mythological Nature</span>
        </div>
      ),
      size,
    );
  }

  const portraitSrc = await loadPortraitDataUri(figure.imagePath);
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
          backgroundColor: "#0A0908",
          color: "#F4EFE6",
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
            border: `2px solid ${figure.accentColor}50`,
            display: "flex",
          }}
        />

        {/* Portrait frame */}
        <div
          style={{
            width: "360px",
            height: "480px",
            border: `2px solid ${figure.accentColor}75`,
            backgroundColor: "#14110F",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {portraitSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={portraitSrc}
              alt={figure.name}
              width={360}
              height={480}
              style={{ width: "360px", height: "480px", objectFit: "cover" }}
            />
          ) : (
            <div
              style={{
                width: "210px",
                height: "210px",
                borderRadius: "999px",
                border: `2px solid ${figure.accentColor}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "76px",
                color: figure.accentColor,
              }}
            >
              {figure.emblemGlyph}
            </div>
          )}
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
                fontSize: "18px",
                letterSpacing: "5px",
                color: "#C69C4E",
                fontFamily: "sans-serif",
                fontWeight: 700,
              }}
            >
              DIVINE ARCHETYPE
            </span>
            <span
              style={{
                fontSize: "18px",
                color: "#DDB66A",
                border: `1px solid ${figure.accentColor}70`,
                padding: "6px 14px",
                fontFamily: "sans-serif",
              }}
            >
              {result.primaryMatch.compatibility}% Match
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "19px", color: "#A89B87", fontFamily: "sans-serif" }}>
              {figure.culturalOrigin} • {figure.classification}
            </span>
            <span style={{ fontSize: "68px", lineHeight: 1.0, fontWeight: 700 }}>
              {figure.name.toUpperCase()}
            </span>
            <span style={{ fontSize: "30px", color: figure.accentColor, fontStyle: "italic" }}>
              {figure.title}
            </span>
            <span
              style={{
                fontSize: "21px",
                lineHeight: 1.4,
                color: "#CFC5B5",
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
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #2A241E",
              paddingTop: "18px",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              {topTraits.map((t) => (
                <span
                  key={t}
                  style={{
                    backgroundColor: "#C69C4E",
                    color: "#0A0908",
                    padding: "6px 16px",
                    fontSize: "16px",
                    fontWeight: 700,
                    fontFamily: "sans-serif",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <span
              style={{
                fontSize: "18px",
                color: "#EFE9DC",
                fontFamily: "sans-serif",
              }}
            >
              Discover yours →
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
