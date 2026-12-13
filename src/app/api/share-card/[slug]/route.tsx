import React from "react";
import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";
import { getTestResultBySlug } from "@/lib/persistence";
import { getFigureById } from "@/data/figures";
import { DIMENSIONS } from "@/lib/dimensions";
import { getTestCategoryMeta } from "@/data/mythologies";
import { getSiteUrl } from "@/lib/utils";

export const runtime = "nodejs";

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

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const result = await getTestResultBySlug(slug);
  if (!result) {
    return new Response("Result not found", { status: 404 });
  }

  const figure = getFigureById(result.primaryFigureId);
  if (!figure) {
    return new Response("Figure not found", { status: 404 });
  }

  const formatParam = request.nextUrl.searchParams.get("format");
  const isSquare = formatParam === "square";
  const width = 1080;
  const height = isSquare ? 1080 : 1920;

  const plateSrc = await loadIllustrationDataUri(figure.imagePath);
  const categoryMeta = getTestCategoryMeta(result.category);
  const topTraits = result.topDimensions
    .slice(0, 3)
    .map((d) => DIMENSIONS[d].shortName);
  const cleanHost = getSiteUrl().replace(/^https?:\/\//, "");
  const displayUrl = `${cleanHost}/result/${result.slug}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: `${width}px`,
          height: `${height}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1D1B18",
          color: "#F3EFE8",
          padding: isSquare ? "56px" : "80px 72px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Subtle crisp archival inset hairline */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            left: "28px",
            right: "28px",
            bottom: "28px",
            border: "1px solid rgba(243,239,232,0.18)",
            display: "flex",
          }}
        />

        {/* Top Branding Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "26px",
                color: "#F3EFE8",
                letterSpacing: "1px",
              }}
            >
              Divine Archetype
            </span>
            <span
              style={{
                fontSize: "16px",
                color: "#A19D97",
                fontFamily: "sans-serif",
              }}
            >
              {categoryMeta.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              backgroundColor: "#9E3B24",
              color: "#F3EFE8",
              padding: "10px 20px",
              borderRadius: "6px",
              fontSize: "20px",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            {result.primaryMatch.compatibility}% match
          </div>
        </div>

        {/* Center Content */}
        {isSquare ? (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "44px",
              width: "100%",
            }}
          >
            {/* Handcrafted SVG Plate */}
            <div
              style={{
                width: "400px",
                height: "500px",
                backgroundColor: "#FAF7F0",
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
                  width={400}
                  height={500}
                  style={{ width: "400px", height: "500px", objectFit: "contain" }}
                />
              ) : null}
            </div>

            {/* Figure Details */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                flex: 1,
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  color: "#A19D97",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.culturalOrigin} · {figure.classification}
              </span>
              <span
                style={{
                  fontSize: "66px",
                  lineHeight: 1.03,
                  color: "#F3EFE8",
                }}
              >
                {figure.name}
              </span>
              <span
                style={{
                  fontSize: "28px",
                  color: "#D8C8B2",
                  fontStyle: "italic",
                }}
              >
                {figure.title}
              </span>
              <span
                style={{
                  fontSize: "20px",
                  lineHeight: 1.45,
                  color: "#D2CDC6",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.shortSummary}
              </span>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "6px" }}>
                {topTraits.map((trait) => (
                  <span
                    key={trait}
                    style={{
                      border: "1px solid rgba(243,239,232,0.22)",
                      backgroundColor: "#292724",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      fontSize: "16px",
                      color: "#F3EFE8",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* 9:16 WhatsApp Status Portrait Layout */
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "32px",
              width: "100%",
            }}
          >
            {/* Large Handcrafted 4:5 Printmaking Plate */}
            <div
              style={{
                width: "700px",
                height: "875px",
                backgroundColor: "#FAF7F0",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {plateSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={plateSrc}
                  alt={figure.name}
                  width={700}
                  height={875}
                  style={{ width: "700px", height: "875px", objectFit: "contain" }}
                />
              ) : null}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                width: "100%",
              }}
            >
              <span
                style={{
                  fontSize: "21px",
                  color: "#A19D97",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.culturalOrigin} · {figure.classification}
              </span>
              <span
                style={{
                  fontSize: "86px",
                  lineHeight: 1.02,
                  color: "#F3EFE8",
                }}
              >
                {figure.name}
              </span>
              <span
                style={{
                  fontSize: "34px",
                  color: "#D8C8B2",
                  fontStyle: "italic",
                }}
              >
                {figure.title}
              </span>
              <span
                style={{
                  fontSize: "24px",
                  lineHeight: 1.45,
                  color: "#D2CDC6",
                  maxWidth: "820px",
                  fontFamily: "sans-serif",
                  marginTop: "6px",
                }}
              >
                {figure.shortSummary}
              </span>
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  marginTop: "14px",
                  justifyContent: "center",
                }}
              >
                {topTraits.map((trait) => (
                  <span
                    key={trait}
                    style={{
                      border: "1px solid rgba(243,239,232,0.22)",
                      backgroundColor: "#292724",
                      padding: "10px 20px",
                      borderRadius: "6px",
                      fontSize: "20px",
                      color: "#F3EFE8",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Invitation Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(243,239,232,0.18)",
            paddingTop: "24px",
            width: "100%",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "20px", color: "#F3EFE8", fontWeight: 500 }}>
              Which {categoryMeta.shortName} figure mirrors your nature?
            </span>
            <span style={{ fontSize: "17px", color: "#A19D97" }}>
              {displayUrl}
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#D8C8B2",
              fontWeight: 500,
            }}
          >
            Take the 1-min test →
          </span>
        </div>
      </div>
    ),
    {
      width,
      height,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    },
  );
}
