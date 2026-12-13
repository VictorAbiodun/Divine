"use client";

import React, { useState, useMemo } from "react";
import { Check, Copy, Download, ExternalLink, MessageCircle, Share2 } from "lucide-react";
import { DIMENSIONS } from "@/lib/dimensions";
import type { DimensionId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface WhatsAppShareStudioProps {
  slug: string;
  figureName: string;
  figureTitle: string;
  mythologyLabel: string;
  topDimensions: DimensionId[];
  siteUrl: string;
  accentHex: string;
}

export function WhatsAppShareStudio({
  slug,
  figureName,
  figureTitle,
  mythologyLabel,
  topDimensions,
  siteUrl,
}: WhatsAppShareStudioProps) {
  const [format, setFormat] = useState<"status" | "square">("status");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [sharingImage, setSharingImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const resultUrl = useMemo(() => {
    const base =
      typeof window !== "undefined" ? window.location.origin : siteUrl;
    return `${base.replace(/\/$/, "")}/result/${slug}`;
  }, [siteUrl, slug]);

  const cardImageUrl = `/api/share-card/${slug}?format=${format}`;

  const topTraitNames = topDimensions
    .slice(0, 3)
    .map((d) => DIMENSIONS[d].name.toLowerCase());

  const traitSentence =
    topTraitNames.length === 3
      ? `${topTraitNames[0]}, ${topTraitNames[1]} and ${topTraitNames[2]}`
      : topTraitNames.join(" and ");

  const shareText = `I matched with ${figureName.toUpperCase()} — ${figureTitle}.\n\nMy strongest traits: ${traitSentence}.\n\nWhich ${mythologyLabel} mythological figure mirrors you?\n\nSee my result and take the 1-minute test:\n${resultUrl}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resultUrl);
      setCopiedLink(true);
      setStatusMessage("Result link copied to your clipboard.");
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setStatusMessage("Copy blocked by browser — select the link directly.");
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedCaption(true);
      setStatusMessage("WhatsApp caption and link copied.");
      window.setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      setStatusMessage("Copy blocked by browser — copy the caption manually.");
    }
  };

  const handleDownloadCard = async () => {
    if (downloading) return;
    setDownloading(true);
    setStatusMessage(null);
    try {
      const response = await fetch(cardImageUrl);
      if (!response.ok) throw new Error("Could not generate share card.");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `divine-archetype-${slug.toLowerCase()}-${format}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
      setStatusMessage(
        "Card downloaded. Open WhatsApp → Status to upload it, then paste your result link.",
      );
    } catch {
      setStatusMessage("Could not download the image right now. Please retry.");
    } finally {
      setDownloading(false);
    }
  };

  const handleNativeImageShare = async () => {
    if (sharingImage) return;
    setSharingImage(true);
    setStatusMessage(null);

    try {
      const response = await fetch(cardImageUrl);
      if (!response.ok) throw new Error("Card generation failed.");
      const blob = await response.blob();
      const file = new File(
        [blob],
        `divine-archetype-${slug.toLowerCase()}.png`,
        { type: "image/png" },
      );

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: `${figureName} — ${figureTitle} | Divine Archetype`,
          text: shareText,
        });
        setStatusMessage("Share sheet opened — select WhatsApp → My Status.");
      } else {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `divine-archetype-${slug.toLowerCase()}-${format}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(blobUrl);
        setStatusMessage(
          "Direct WhatsApp Status file sharing isn't supported in this browser, so your PNG card has been saved. Upload it to WhatsApp Status and paste your link below.",
        );
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setStatusMessage(null);
      } else {
        setStatusMessage(
          "Could not open native share. Use Download card and Share via WhatsApp below.",
        );
      }
    } finally {
      setSharingImage(false);
    }
  };

  return (
    <section
      id="share-studio"
      className="scroll-mt-24 rounded-xl border border-[#1D1B18]/16 bg-[#FAF8F3] p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Generated Print Card Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#9E3B24]">
              Generated print card
            </span>
            <div
              role="group"
              aria-label="Share card format"
              className="inline-flex rounded-lg border border-[#1D1B18]/16 bg-[#F3EFE8] p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setFormat("status")}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors cursor-pointer",
                  format === "status"
                    ? "bg-[#1D1B18] text-[#F3EFE8] font-medium"
                    : "text-[#66635F] hover:text-[#1D1B18]",
                )}
              >
                WhatsApp Status (9:16)
              </button>
              <button
                type="button"
                onClick={() => setFormat("square")}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors cursor-pointer",
                  format === "square"
                    ? "bg-[#1D1B18] text-[#F3EFE8] font-medium"
                    : "text-[#66635F] hover:text-[#1D1B18]",
                )}
              >
                Square (1:1)
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[300px] overflow-hidden rounded-xl border border-[#1D1B18]/16 bg-[#1D1B18]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cardImageUrl}
              alt={`${figureName} shareable ${format === "status" ? "WhatsApp Status" : "square"} card`}
              className={cn(
                "w-full h-auto block object-contain",
                format === "status" ? "aspect-[9/16]" : "aspect-square",
              )}
            />
          </div>
        </div>

        {/* Right: Actions & Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em] text-[#1D1B18]">
              Share to WhatsApp Status
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#4E4B47]">
              Post your 9:16 print card to WhatsApp Status or send your unique
              link. Friends who open it can preview your card and start their
              own test without overwriting your result.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleNativeImageShare}
              disabled={sharingImage}
              className="btn-primary h-12 px-5 text-sm"
            >
              <Share2 className="h-4 w-4" />
              <span>
                {sharingImage ? "Preparing image..." : "Share card image"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={downloading}
              className="btn-secondary h-12 px-5 text-sm"
            >
              <Download className="h-4 w-4" />
              <span>{downloading ? "Downloading..." : "Download PNG card"}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-12 px-5 text-sm"
            >
              <MessageCircle className="h-4 w-4 text-[#9E3B24]" />
              <span>Share link via WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#66635F]" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="btn-secondary h-12 px-5 text-sm"
            >
              {copiedLink ? (
                <Check className="h-4 w-4 text-[#9E3B24]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copiedLink ? "Link copied" : "Copy result link"}</span>
            </button>
          </div>

          {statusMessage && (
            <p
              role="status"
              className="rounded-lg border border-[#9E3B24]/30 bg-[#F7ECE6] px-4 py-3 text-sm text-[#1D1B18]"
            >
              {statusMessage}
            </p>
          )}

          {/* Ready-to-paste WhatsApp caption */}
          <div className="rounded-lg border border-[#1D1B18]/14 bg-[#F3EFE8] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#66635F]">
                WhatsApp caption + unique link
              </span>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E3B24] hover:underline cursor-pointer"
              >
                {copiedCaption ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedCaption ? "Copied" : "Copy caption"}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#3F3C38]">
              {shareText}
            </pre>
          </div>

          <p className="text-xs leading-relaxed text-[#66635F]">
            Note: No website can publish directly to WhatsApp Status without
            your confirmation. On supported mobile browsers, “Share card image”
            opens your native share sheet so you can pick WhatsApp → My Status;
            on desktop it saves the PNG straight to your device.
          </p>
        </div>
      </div>
    </section>
  );
}
