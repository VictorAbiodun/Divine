"use client";

import React, { useState, useMemo } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  Share2,
} from "lucide-react";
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
  accentHex,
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

  const shareText = `I discovered my mythological archetype!\n\nI am ${figureName.toUpperCase()} — ${figureTitle}.\n\nMy personality reflects ${traitSentence}.\n\nWhich ${mythologyLabel} mythological figure represents YOU?\n\nSee my result & discover yours here:\n${resultUrl}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resultUrl);
      setCopiedLink(true);
      setStatusMessage("Unique result link copied to your clipboard.");
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setStatusMessage("Copy blocked by browser—select and copy the URL directly.");
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedCaption(true);
      setStatusMessage("WhatsApp caption and link copied—ready to paste on Status.");
      window.setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      setStatusMessage("Copy blocked by browser—please copy the caption manually.");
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
        "Result card downloaded! Open WhatsApp → Status to upload it, then paste your result link.",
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
        setStatusMessage("Opened your device share sheet — choose WhatsApp → My Status.");
      } else {
        // Graceful desktop / unsupported browser fallback: download image + guide clearly
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `divine-archetype-${slug.toLowerCase()}-${format}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(blobUrl);
        setStatusMessage(
          "This browser does not support direct WhatsApp Status file sharing, so your PNG card has been saved. Upload it to WhatsApp Status and share your link below.",
        );
      }
    } catch (err) {
      // User cancelling native share sheet is not an error
      if (err instanceof Error && err.name === "AbortError") {
        setStatusMessage(null);
      } else {
        setStatusMessage(
          "Could not launch native image sharing. Use Download Card and Share via WhatsApp below.",
        );
      }
    } finally {
      setSharingImage(false);
    }
  };

  return (
    <section
      id="share-studio"
      className="scroll-mt-24 border border-[#2D261F] bg-[#12100E] p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Live Generated Share Card Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#C69C4E]">
              Generated Share Card
            </span>
            <div
              role="group"
              aria-label="Share card format"
              className="inline-flex border border-[#2F2820] bg-[#0B0A09] p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setFormat("status")}
                className={cn(
                  "px-3 py-1 transition-colors cursor-pointer",
                  format === "status"
                    ? "bg-[#C69C4E] text-[#0A0908] font-semibold"
                    : "text-[#B5AA9A] hover:text-[#F4EFE6]",
                )}
              >
                WhatsApp Status (9:16)
              </button>
              <button
                type="button"
                onClick={() => setFormat("square")}
                className={cn(
                  "px-3 py-1 transition-colors cursor-pointer",
                  format === "square"
                    ? "bg-[#C69C4E] text-[#0A0908] font-semibold"
                    : "text-[#B5AA9A] hover:text-[#F4EFE6]",
                )}
              >
                Square (1:1)
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[310px] border border-[#302922] bg-[#0A0908] p-2">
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

        {/* Right: WhatsApp Status Actions & Invitation Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C69C4E]">
              Share to WhatsApp Status &amp; Friends
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4EFE6]">
              Invite Friends to Discover Their Archetype
            </h2>
            <p className="text-sm leading-relaxed text-[#B8AE9E]">
              Your reading lives at its own permanent URL. When friends tap your
              link from WhatsApp Status, they preview your archetype and can
              start a brand-new reading without ever changing your result.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleNativeImageShare}
              disabled={sharingImage}
              className="btn-tactile inline-flex items-center justify-center gap-2.5 bg-[#C69C4E] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0A0908] hover:bg-[#DDB66A] cursor-pointer disabled:opacity-60"
            >
              <Share2 className="h-4 w-4" />
              {sharingImage ? "Preparing Card..." : "Share Image to Status"}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center gap-2.5 border border-[#3E6A4E] bg-[#16291D] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#DCEFE2] hover:bg-[#1E3827]"
            >
              <MessageCircle className="h-4 w-4" />
              Share via WhatsApp
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={downloading}
              className="btn-tactile inline-flex items-center justify-center gap-2 border border-[#3A3229] bg-[#181512] px-5 py-3.5 text-xs font-semibold tracking-[0.11em] uppercase text-[#F4EFE6] hover:border-[#C69C4E] cursor-pointer disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {downloading ? "Saving PNG..." : "Download Result Card"}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="btn-tactile inline-flex items-center justify-center gap-2 border border-[#3A3229] bg-[#181512] px-5 py-3.5 text-xs font-semibold tracking-[0.11em] uppercase text-[#F4EFE6] hover:border-[#C69C4E] cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-[#C69C4E]" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Result Link
                </>
              )}
            </button>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="border border-[#C69C4E]/40 bg-[#C69C4E]/10 px-4 py-3 text-xs leading-relaxed text-[#E9D7B2]"
            >
              {statusMessage}
            </div>
          )}

          {/* Unique Result URL Display */}
          <div className="space-y-2 border-t border-[#26201A] pt-5">
            <label
              htmlFor="unique-result-url"
              className="block text-xs font-medium text-[#A89B87]"
            >
              Your Unique Shareable Result URL
            </label>
            <div className="flex items-center gap-2">
              <input
                id="unique-result-url"
                type="text"
                readOnly
                value={resultUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full border border-[#302922] bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#E8DFCE] font-mono"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="btn-tactile shrink-0 border border-[#3A3229] bg-[#181512] px-3.5 py-2.5 text-xs font-medium text-[#E8DFCE] hover:border-[#C69C4E] cursor-pointer"
              >
                {copiedLink ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Ready-to-Post WhatsApp Caption */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#A89B87]">
                Ready-to-Post WhatsApp Caption
              </span>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-1.5 text-xs text-[#DDB66A] hover:text-[#F4EFE6] cursor-pointer"
              >
                {copiedCaption ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Caption Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Caption
                  </>
                )}
              </button>
            </div>
            <pre
              className="whitespace-pre-wrap border border-[#26201A] bg-[#0B0A09] p-4 font-sans text-xs sm:text-sm leading-relaxed text-[#CFC5B5]"
              style={{ borderLeftColor: accentHex, borderLeftWidth: "2px" }}
            >
              {shareText}
            </pre>
          </div>

          <p className="text-xs leading-relaxed text-[#877C6C]">
            <strong className="font-medium text-[#B3A896]">
              How WhatsApp Status works:
            </strong>{" "}
            Websites cannot publish automatically to your WhatsApp Status
            without your permission. On mobile, tap{" "}
            <em>Share Image to Status</em> and choose WhatsApp → My Status. On
            desktop or browsers without native file sharing, download the 9:16
            PNG card, post it to WhatsApp Status, and add your copied link as a
            caption or link sticker.
          </p>
        </div>
      </div>
    </section>
  );
}
