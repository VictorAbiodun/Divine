import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_FIGURES, getFigureBySlug } from "@/data/figures";
import { MYTHOLOGY_MAP } from "@/data/mythologies";
import { DIMENSION_ORDER, DIMENSIONS } from "@/lib/dimensions";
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
  if (!figure) return { title: "Archetype not found" };
  return {
    title: `${figure.name} — ${figure.title} (${figure.culturalOrigin})`,
    description: `${figure.shortSummary} Explore ${figure.name}'s documented history, symbolism, personality traits, and cultural sources.`,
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
  const topSignatureDims = [...DIMENSION_ORDER]
    .sort((a, b) => figure.traitWeights[b] - figure.traitWeights[a])
    .slice(0, 6);

  const testHref =
    figure.subTradition &&
    (figure.subTradition === "yoruba" ||
      figure.subTradition === "igbo" ||
      figure.subTradition === "hausa")
      ? "/test/nigerian"
      : `/test/${figure.mythologyId}`;

  return (
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      {/* Dossier Header */}
      <section className="border-b border-[#1D1B18]/12 py-12 lg:py-16">
        <div className="wrap space-y-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#66635F]">
            <Link href="/mythologies" className="hover:text-[#1D1B18]">
              Atlas
            </Link>
            <span>/</span>
            <Link
              href={`/mythology/${figure.mythologyId}`}
              className="hover:text-[#1D1B18]"
            >
              {mythMeta.name}
            </Link>
            {figure.subTradition && (
              <>
                <span>/</span>
                <Link
                  href={`/tradition/${figure.subTradition}`}
                  className="hover:text-[#1D1B18] capitalize"
                >
                  {figure.subTradition}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#9E3B24]">{figure.name}</span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[360px]">
                <FigurePortrait figure={figure} aspect="portrait" priority />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <TraditionBadge classification={figure.classification} />

              <div className="space-y-1.5">
                <p className="text-sm text-[#66635F]">
                  {figure.culturalOrigin} · {figure.traditionLabel}
                </p>
                <h1 className="font-display text-5xl sm:text-6xl leading-[1.02] tracking-[-0.025em]">
                  {figure.name}
                </h1>
                {figure.nativeName && figure.nativeName !== figure.name && (
                  <p className="text-sm text-[#66635F]">
                    Traditional spelling: {figure.nativeName}
                  </p>
                )}
                <p className="font-display italic text-2xl text-[#66635F] pt-1">
                  {figure.title}
                </p>
              </div>

              <p className="text-[17px] leading-[1.6] text-[#1D1B18] max-w-2xl">
                {figure.shortSummary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={testHref} className="btn-primary h-12 px-6 text-sm">
                  Take the {mythMeta.shortName} test →
                </Link>
                <Link
                  href={`/mythology/${figure.mythologyId}`}
                  className="btn-secondary h-12 px-5 text-sm"
                >
                  All {mythMeta.shortName} figures
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story + Personality Profile */}
      <section className="border-b border-[#1D1B18]/12 bg-[#E7E3DC] py-16">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
                Historical &amp; cultural context
              </h2>
              <p className="text-base leading-[1.7] text-[#3F3C38]">
                {figure.mythologicalStory}
              </p>
              <p className="text-sm leading-relaxed text-[#4E4B47] border-l-2 border-[#9E3B24] pl-4">
                {figure.modernDistinction}
              </p>
              {figure.regionalVariations && (
                <p className="text-sm leading-relaxed text-[#66635F]">
                  <strong className="font-medium text-[#1D1B18]">
                    Regional notes:{" "}
                  </strong>
                  {figure.regionalVariations}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5 space-y-2">
                <h3 className="text-sm font-medium text-[#1D1B18]">Strengths</h3>
                <ul className="space-y-1.5 text-sm text-[#4E4B47] list-disc pl-4">
                  {figure.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5 space-y-2">
                <h3 className="text-sm font-medium text-[#1D1B18]">Blind spots</h3>
                <ul className="space-y-1.5 text-sm text-[#4E4B47] list-disc pl-4">
                  {figure.blindSpots.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-6 space-y-4">
              <h3 className="font-display text-2xl">Signature dimensions</h3>
              <div className="space-y-3">
                {topSignatureDims.map((dim, i) => (
                  <div key={dim} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{DIMENSIONS[dim].name}</span>
                      <span className="font-mono text-xs text-[#66635F]">
                        {figure.traitWeights[dim]}%
                      </span>
                    </div>
                    <div className="h-[5px] rounded-full bg-[#1D1B18]/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${i < 2 ? "bg-[#9E3B24]" : "bg-[#1D1B18]"}`}
                        style={{ width: `${figure.traitWeights[dim]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-6 space-y-4">
              <div>
                <h3 className="font-mono text-xs text-[#9E3B24] mb-2">
                  Associated symbols
                </h3>
                <ul className="space-y-1 text-sm text-[#4E4B47]">
                  {figure.symbols.map((sym) => (
                    <li key={sym}>· {sym}</li>
                  ))}
                </ul>
              </div>

              {figure.alternativeNames.length > 0 && (
                <div className="border-t border-[#1D1B18]/10 pt-4">
                  <h3 className="font-mono text-xs text-[#9E3B24] mb-1">
                    Alternative names &amp; spellings
                  </h3>
                  <p className="text-sm text-[#4E4B47]">
                    {figure.alternativeNames.join(", ")}
                  </p>
                </div>
              )}

              <div className="border-t border-[#1D1B18]/10 pt-4">
                <h3 className="font-mono text-xs text-[#9E3B24] mb-2">
                  Published sources
                </h3>
                <ul className="space-y-2 text-xs text-[#66635F]">
                  {figure.sources.map((src) => (
                    <li key={src.title}>
                      <strong className="font-medium text-[#1D1B18]">
                        {src.author}
                      </strong>
                      {src.year ? ` (${src.year})` : ""} — <em>{src.title}</em>
                      {src.note ? `. ${src.note}` : "."}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
