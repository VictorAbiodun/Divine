import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ShieldAlert, Sparkles } from "lucide-react";
import { ALL_FIGURES, getFigureBySlug } from "@/data/figures";
import { MYTHOLOGY_MAP } from "@/data/mythologies";
import { DIMENSION_ORDER, DIMENSIONS } from "@/lib/dimensions";
import { CulturalMotif, type MotifVariant } from "@/components/ui/CulturalMotif";
import { FigurePortrait } from "@/components/ui/FigurePortrait";
import { TraditionBadge } from "@/components/ui/TraditionBadge";

export function generateStaticParams() {
  return ALL_FIGURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const figure = getFigureBySlug(slug);
  if (!figure) return { title: "Archetype Not Found" };
  return {
    title: `${figure.name} — ${figure.title} (${figure.culturalOrigin})`,
    description: `${figure.shortSummary} Explore ${figure.name}’s documented history, symbolism, personality traits, and cultural sources.`,
  };
}

export default async function ArchetypeDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const figure = getFigureBySlug(slug);
  if (!figure) notFound();

  const mythMeta = MYTHOLOGY_MAP[figure.mythologyId];
  const motifKey = (figure.subTradition ?? figure.mythologyId) as MotifVariant;

  const topSignatureDims = [...DIMENSION_ORDER]
    .sort((a, b) => figure.traitWeights[b] - figure.traitWeights[a])
    .slice(0, 5);

  const testHref =
    figure.subTradition &&
    (figure.subTradition === "yoruba" ||
      figure.subTradition === "igbo" ||
      figure.subTradition === "hausa")
      ? `/test/nigerian`
      : `/test/${figure.mythologyId}`;

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      {/* Dossier Header */}
      <section className="surface-grain border-b border-[#26201A] bg-[#0F0D0B] py-14 sm:py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#9C8F7D]">
            <Link href="/mythologies" className="hover:text-[#DDB66A]">
              Atlas
            </Link>
            <span>/</span>
            <Link
              href={`/mythology/${figure.mythologyId}`}
              className="hover:text-[#DDB66A]"
            >
              {mythMeta.name}
            </Link>
            {figure.subTradition && (
              <>
                <span>/</span>
                <Link
                  href={`/tradition/${figure.subTradition}`}
                  className="hover:text-[#DDB66A] capitalize"
                >
                  {figure.subTradition}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#F4EFE6]">{figure.name}</span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md border border-[#302922] bg-[#14110F] p-2.5">
                <FigurePortrait
                  figure={figure}
                  aspect="portrait"
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <TraditionBadge classification={figure.classification} />
              <div className="space-y-2">
                <p className="text-sm text-[#B8AE9E]">
                  {figure.culturalOrigin} — {figure.traditionLabel}
                </p>
                <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.03]">
                  {figure.name}
                </h1>
                {figure.nativeName && figure.nativeName !== figure.name && (
                  <p className="text-sm text-[#9C8F7D]">
                    Traditional spelling: {figure.nativeName}
                  </p>
                )}
                <p
                  className="font-display text-2xl sm:text-3xl italic"
                  style={{ color: figure.accentColor }}
                >
                  {figure.title}
                </p>
              </div>

              <div style={{ color: figure.accentColor }}>
                <CulturalMotif variant={motifKey} className="w-full h-5" />
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#D8CFC0]">
                {figure.shortSummary}
              </p>

              <p className="text-sm leading-relaxed text-[#B8AE9E]">
                {figure.distinctiveEssence}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={testHref}
                  className="btn-tactile inline-flex items-center gap-2 bg-[#C69C4E] px-6 py-3.5 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
                >
                  See If You Match {figure.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/mythology/${figure.mythologyId}`}
                  className="btn-tactile inline-flex items-center border border-[#3B3329] px-5 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E]"
                >
                  All {mythMeta.shortName} Figures
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dossier Body */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-16">
        {/* Signature Trait Profile & Strengths/Blind Spots */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 border border-[#2B251E] bg-[#13110F] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-3xl text-[#F4EFE6]">
              Archetype Signature
            </h2>
            <p className="text-xs leading-relaxed text-[#A89B87]">
              Key personality dimensions defining {figure.name}’s profile in our
              12-dimension engine:
            </p>
            <div className="space-y-4">
              {topSignatureDims.map((dim) => (
                <div key={dim} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#E5DBCA]">{DIMENSIONS[dim].name}</span>
                    <span className="font-semibold text-[#DDB66A]">
                      {figure.traitWeights[dim]}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#241F1A]">
                    <div
                      className="h-full"
                      style={{
                        width: `${figure.traitWeights[dim]}%`,
                        backgroundColor: figure.accentColor,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="border border-[#2B251E] bg-[#13110F] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#DDB66A]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-2xl text-[#F4EFE6]">
                  Strengths
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#CFC5B5]">
                {figure.strengths.map((s) => (
                  <li key={s} className="leading-relaxed">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#2B251E] bg-[#13110F] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#C76755]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-display text-2xl text-[#F4EFE6]">
                  Blind Spots
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#CFC5B5]">
                {figure.blindSpots.map((b) => (
                  <li key={b} className="leading-relaxed">
                    • {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 grid grid-cols-1 gap-5 sm:grid-cols-2 border border-[#2B251E] bg-[#13110F] p-6">
              <div className="space-y-2">
                <h3 className="font-display text-xl text-[#DDB66A]">
                  Leadership Style
                </h3>
                <p className="text-sm leading-relaxed text-[#C7BCAE]">
                  {figure.leadershipStyle}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl text-[#DDB66A]">
                  Decision Style
                </h3>
                <p className="text-sm leading-relaxed text-[#C7BCAE]">
                  {figure.decisionStyle}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Parchment Historical & Source Record */}
        <section className="parchment-grain border border-[#CFC2AD] p-7 sm:p-12">
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#8A4428]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Cultural &amp; Historical Record
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181410]">
                Mythological Context
              </h2>
              <p className="text-base leading-relaxed text-[#2C251E]">
                {figure.mythologicalStory}
              </p>
              <div className="space-y-2 pt-3 border-t border-[#D3C6B0]">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Regional Variations
                </h3>
                <p className="text-sm leading-relaxed text-[#463D34]">
                  {figure.regionalVariations}
                </p>
              </div>
              <p className="border-l-2 border-[#8A4428] bg-[#E8DEC9] p-4 text-xs leading-relaxed text-[#3E342A]">
                <strong className="font-semibold text-[#181410]">
                  Editorial Distinction:
                </strong>{" "}
                {figure.modernDistinction}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#CBBDA6] bg-[#FAF6EE] p-6 space-y-3 text-sm">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Reference Data
                </h3>
                <p>
                  <span className="text-xs text-[#6E6153] block">
                    Alternative Names
                  </span>
                  <span className="text-[#2C251E]">
                    {figure.alternativeNames.join(", ")}
                  </span>
                </p>
                <p>
                  <span className="text-xs text-[#6E6153] block">Domains</span>
                  <span className="text-[#2C251E]">
                    {figure.domains.join(" · ")}
                  </span>
                </p>
                <p>
                  <span className="text-xs text-[#6E6153] block">Symbols</span>
                  <span className="text-[#2C251E]">
                    {figure.symbols.join(" · ")}
                  </span>
                </p>
              </div>

              <div className="border border-[#CBBDA6] bg-[#FAF6EE] p-6 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Academic &amp; Museum Sources
                </h3>
                <ul className="space-y-2.5 text-xs text-[#3E352B]">
                  {figure.sources.map((src) => (
                    <li key={`${src.title}-${src.author}`}>
                      <strong className="text-[#181410]">
                        {src.title}
                        {src.year ? ` (${src.year})` : ""}
                      </strong>{" "}
                      — {src.author}
                      {src.note ? ` · ${src.note}` : ""}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
