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

  const portraitSrc = await loadPortraitDataUri(figure.imagePath);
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
          backgroundColor: "#0A0908",
          color: "#F4EFE6",
          padding: isSquare ? "54px" : "76px 68px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Outer architectural bronze border */}
        <div
          style={{
            position: "absolute",
            top: "26px",
            left: "26px",
            right: "26px",
            bottom: "26px",
            border: `2px solid ${figure.accentColor}55`,
            display: "flex",
          }}
        />

        {/* Header Branding */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                border: `2px solid ${figure.accentColor}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: figure.accentColor,
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              DA
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "24px",
                  letterSpacing: "5px",
                  color: "#F4EFE6",
                  fontWeight: 700,
                }}
              >
                DIVINE ARCHETYPE
              </span>
              <span
                style={{
                  fontSize: "15px",
                  letterSpacing: "2px",
                  color: "#A89B87",
                  fontFamily: "sans-serif",
                }}
              >
                {categoryMeta.name.toUpperCase()}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              border: `1px solid ${figure.accentColor}80`,
              backgroundColor: "#171411",
              padding: "10px 20px",
              fontSize: "18px",
              color: "#DDB66A",
              fontFamily: "sans-serif",
            }}
          >
            {result.primaryMatch.compatibility}% Match
          </div>
        </div>

        {/* Centerpiece: Portrait / Emblem + Identity */}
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
            {/* Left Portrait */}
            <div
              style={{
                width: "390px",
                height: "520px",
                border: `2px solid ${figure.accentColor}70`,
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
                  width={390}
                  height={520}
                  style={{ width: "390px", height: "520px", objectFit: "cover" }}
                />
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "260px",
                    height: "260px",
                    borderRadius: "999px",
                    border: `2px solid ${figure.accentColor}`,
                    color: figure.accentColor,
                    fontSize: "84px",
                  }}
                >
                  {figure.emblemGlyph}
                </div>
              )}
            </div>

            {/* Right Identity */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                flex: 1,
              }}
            >
              <span
                style={{
                  fontSize: "18px",
                  color: "#B8AE9E",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.culturalOrigin}
              </span>
              <span
                style={{
                  fontSize: "66px",
                  lineHeight: 1.02,
                  color: "#F4EFE6",
                  fontWeight: 700,
                }}
              >
                {figure.name.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: "30px",
                  color: figure.accentColor,
                  fontStyle: "italic",
                }}
              >
                {figure.title}
              </span>
              <span
                style={{
                  fontSize: "18px",
                  color: "#D8CDBB",
                  border: "1px solid #352E26",
                  backgroundColor: "#161310",
                  padding: "8px 16px",
                  alignSelf: "flex-start",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.classification}
              </span>
              <span
                style={{
                  fontSize: "22px",
                  lineHeight: 1.45,
                  color: "#CFC5B5",
                  fontFamily: "sans-serif",
                }}
              >
                {figure.shortSummary}
              </span>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {topTraits.map((trait) => (
                  <span
                    key={trait}
                    style={{
                      fontSize: "18px",
                      color: "#0A0908",
                      backgroundColor: "#C69C4E",
                      padding: "8px 18px",
                      fontFamily: "sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "28px",
              width: "100%",
            }}
          >
            {/* Large Vertical Portrait for WhatsApp Status */}
            <div
              style={{
                width: "660px",
                height: "840px",
                border: `2px solid ${figure.accentColor}75`,
                backgroundColor: "#14110F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {portraitSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={portraitSrc}
                  alt={figure.name}
                  width={660}
                  height={840}
                  style={{ width: "660px", height: "840px", objectFit: "cover" }}
                />
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "300px",
                      height: "300px",
                      borderRadius: "999px",
                      border: `3px solid ${figure.accentColor}`,
                      color: figure.accentColor,
                      fontSize: "110px",
                    }}
                  >
                    {figure.emblemGlyph}
                  </div>
                  <span
                    style={{
                      fontSize: "24px",
                      letterSpacing: "4px",
                      color: "#B8AE9E",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {figure.traditionLabel.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span
                style={{
                  fontSize: "21px",
                  color: "#B8AE9E",
                  fontFamily: "sans-serif",
                  letterSpacing: "2px",
                }}
              >
                {figure.culturalOrigin.toUpperCase()} • {figure.classification}
              </span>
              <span
                style={{
                  fontSize: "86px",
                  lineHeight: 1.0,
                  color: "#F4EFE6",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}
              >
                {figure.name.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: "38px",
                  color: figure.accentColor,
                  fontStyle: "italic",
                }}
              >
                {figure.title}
              </span>
            </div>

            <span
              style={{
                fontSize: "26px",
                lineHeight: 1.48,
                color: "#D3C9B9",
                maxWidth: "860px",
                fontFamily: "sans-serif",
              }}
            >
              {figure.shortSummary}
            </span>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              {topTraits.map((trait) => (
                <span
                  key={trait}
                  style={{
                    fontSize: "22px",
                    color: "#0A0908",
                    backgroundColor: "#C69C4E",
                    padding: "10px 26px",
                    fontFamily: "sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer Invitation */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            borderTop: "1px solid #2D261F",
            paddingTop: isSquare ? "22px" : "30px",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: isSquare ? "22px" : "26px",
              color: "#EFE9DC",
              fontFamily: "sans-serif",
            }}
          >
            Which {categoryMeta.shortName} mythological figure mirrors YOU?
          </span>
          <span
            style={{
              fontSize: isSquare ? "20px" : "24px",
              color: "#DDB66A",
              fontFamily: "sans-serif",
              letterSpacing: "0.5px",
            }}
          >
            {displayUrl}
          </span>
        </div>
      </div>
    ),
    {
      width,
      height,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    },
  );
}
