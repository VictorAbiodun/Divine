import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTestResultBySlug } from "@/lib/persistence";
import { getFigureById } from "@/data/figures";
import { getTestCategoryMeta, MYTHOLOGY_MAP } from "@/data/mythologies";
import { DIMENSIONS } from "@/lib/dimensions";
import { getSiteUrl } from "@/lib/utils";
import type { MotifVariant } from "@/components/ui/CulturalMotif";
import { FigurePortrait } from "@/components/ui/FigurePortrait";
import { TraditionBadge } from "@/components/ui/TraditionBadge";
import { TraitRadarChart } from "@/components/result/TraitRadarChart";
import { WhatsAppShareStudio } from "@/components/result/WhatsAppShareStudio";
import { ResultRevealClient } from "@/components/result/ResultRevealClient";

interface ResultPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ fresh?: string }>;
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getTestResultBySlug(slug);
  if (!result) return { title: "Result not found" };
  const figure = getFigureById(result.primaryFigureId);
  if (!figure) return { title: "Result" };

  const categoryMeta = getTestCategoryMeta(result.category);
  const title = `${figure.name} — ${figure.title}`;
  const description = `${figure.name} (${figure.culturalOrigin}) — ${figure.shortSummary} Take the ${categoryMeta.shortName} mythology personality test.`;

  return {
    title,
    description,
    openGraph: {
      title: `I matched with ${figure.name} — ${figure.title}`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `I matched with ${figure.name} — ${figure.title}`,
      description,
    },
  };
}

export default async function ResultPage({
  params,
  searchParams,
}: ResultPageProps) {
  const { slug } = await params;
  const { fresh } = await searchParams;
  const result = await getTestResultBySlug(slug);
  if (!result) notFound();

  const figure = getFigureById(result.primaryFigureId);
  if (!figure) notFound();

  const secondaryFigures = result.secondaryMatches
    .map((m) => ({ match: m, figure: getFigureById(m.figureId) }))
    .filter(
      (
        item,
      ): item is {
        match: (typeof result.secondaryMatches)[number];
        figure: NonNullable<ReturnType<typeof getFigureById>>;
      } => Boolean(item.figure),
    );

  const categoryMeta = getTestCategoryMeta(result.category);
  const motifKey = (figure.subTradition ?? figure.mythologyId) as MotifVariant;
  const isFreshReveal = fresh === "1";
  const siteUrl = getSiteUrl();

  return (
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      <ResultRevealClient
        slug={result.slug}
        category={result.category}
        figureName={figure.name}
        figureTitle={figure.title}
        culturalOrigin={figure.culturalOrigin}
        accentHex={figure.accentColor}
        motifKey={motifKey}
        isFreshReveal={isFreshReveal}
      />

      {/* A. MAIN RESULT MONOGRAPH HERO */}
      <section className="border-b border-[#1D1B18]/12 py-12 lg:py-16">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[360px]">
                <FigurePortrait figure={figure} aspect="portrait" priority />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <TraditionBadge classification={figure.classification} />
                <span className="font-mono text-xs text-[#9E3B24] font-medium">
                  {result.primaryMatch.compatibility}% alignment
                </span>
                <span className="font-mono text-xs text-[#66635F]">
                  /result/{result.slug}
                </span>
              </div>

              <div className="space-y-2">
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
                <p className="font-display italic text-2xl sm:text-[26px] text-[#66635F] pt-1">
                  {figure.title}
                </p>
              </div>

              <p className="text-[17px] leading-[1.6] text-[#1D1B18] max-w-2xl">
                {figure.shortSummary}
              </p>

              {/* Top 3 Dimensions */}
              <div className="flex flex-wrap gap-2">
                {result.topDimensions.map((dim) => (
                  <span
                    key={dim}
                    className="rounded-md border border-[#1D1B18]/14 bg-[#FAF8F3] px-3 py-1.5 text-xs text-[#1D1B18]"
                  >
                    {DIMENSIONS[dim].name}{" "}
                    <strong className="font-mono text-[#9E3B24] ml-1">
                      {result.dimensionScores[dim]}%
                    </strong>
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#share-studio" className="btn-primary h-12 px-6 text-sm">
                  Share to WhatsApp Status →
                </a>
                <Link
                  href={`/test/${result.category}`}
                  className="btn-secondary h-12 px-5 text-sm"
                >
                  Retake test
                </Link>
                <Link
                  href={`/archetype/${figure.slug}`}
                  className="btn-secondary h-12 px-5 text-sm"
                >
                  Full figure dossier
                </Link>
              </div>

              <p className="text-xs leading-relaxed text-[#66635F] max-w-2xl">
                Personality storytelling grounded in published historical and
                cultural scholarship — not a spiritual consultation or religious
                identity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. WHY YOU GOT THIS RESULT */}
      <section className="border-b border-[#1D1B18]/12 bg-[#E7E3DC] py-16">
        <div className="wrap space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
              Why you matched {figure.name}
            </h2>
            <p className="text-base text-[#4E4B47]">
              How your specific scenario answers aligned with this archetype’s
              twelve-dimension signature.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-3">
                {result.answerInsights.map((ins) => (
                  <div
                    key={ins.questionId}
                    className="rounded-lg border-l-2 border-[#9E3B24] bg-[#FAF8F3] p-4 space-y-1"
                  >
                    <p className="font-mono text-xs text-[#9E3B24]">
                      {DIMENSIONS[ins.topDimension].name}
                    </p>
                    <p className="text-[15px] text-[#1D1B18] leading-relaxed">
                      {ins.insightTag}
                    </p>
                    <p className="text-xs text-[#66635F]">
                      {ins.questionPrompt} — “{ins.chosenText}”
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-[#1D1B18] mb-2">
                    Core strengths
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#4E4B47] list-disc pl-4">
                    {figure.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#1D1B18]/10 pt-4">
                  <h3 className="text-sm font-medium text-[#1D1B18] mb-2">
                    Blind spots to watch
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#4E4B47] list-disc pl-4">
                    {figure.blindSpots.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#1D1B18]/10 pt-4">
                  <h3 className="text-sm font-medium text-[#1D1B18] mb-1.5">
                    Leadership &amp; decision style
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4E4B47]">
                    {figure.leadershipStyle}
                  </p>
                </div>

                <div className="border-t border-[#1D1B18]/10 pt-4">
                  <h3 className="text-sm font-medium text-[#1D1B18] mb-1.5">
                    What sets this archetype apart
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4E4B47]">
                    {figure.distinctiveEssence}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. 12-DIMENSION PERSONALITY BREAKDOWN */}
      <section className="border-b border-[#1D1B18]/12 py-16">
        <div className="wrap space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
              Twelve-dimension breakdown
            </h2>
            <p className="text-base text-[#66635F]">
              Your measured profile overlaid against {figure.name}’s reference
              signature.
            </p>
          </div>
          <TraitRadarChart
            userScores={result.dimensionScores}
            figureWeights={figure.traitWeights}
            figureName={figure.name}
          />
        </div>
      </section>

      {/* D. NEXT TWO CLOSEST MATCHES */}
      {secondaryFigures.length > 0 && (
        <section className="border-b border-[#1D1B18]/12 bg-[#E7E3DC] py-16">
          <div className="wrap space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
                Next closest matches
              </h2>
              <p className="text-base text-[#4E4B47]">
                No personality fits one box cleanly. These two figures also
                aligned strongly with your answers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryFigures.map(({ match, figure: sec }) => (
                <div
                  key={sec.id}
                  className="grid grid-cols-[104px_1fr] gap-5 rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5 items-start"
                >
                  <FigurePortrait figure={sec} aspect="portrait" />
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-[#1D1B18]">
                        {sec.name}
                      </h3>
                      <span className="font-mono text-xs text-[#9E3B24]">
                        {match.compatibility}% match
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[#66635F]">
                      {sec.culturalOrigin} · {sec.classification}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4E4B47]">
                      {match.matchReason || sec.shortSummary}
                    </p>
                    <Link
                      href={`/archetype/${sec.slug}`}
                      className="link-editorial text-xs mt-1"
                    >
                      Read dossier →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E. MYTHOLOGICAL STORY & PUBLISHED SOURCES */}
      <section className="border-b border-[#1D1B18]/12 py-16">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
                Mythological background — {figure.name}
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

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-6 space-y-4">
                <div>
                  <h3 className="font-mono text-xs text-[#9E3B24] mb-2">
                    Traditional domains
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {figure.domains.map((d) => (
                      <span
                        key={d}
                        className="rounded border border-[#1D1B18]/14 bg-[#F3EFE8] px-2.5 py-1 text-xs text-[#1D1B18]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#1D1B18]/10 pt-4">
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
                      Alternative spellings
                    </h3>
                    <p className="text-sm text-[#4E4B47]">
                      {figure.alternativeNames.join(", ")}
                    </p>
                  </div>
                )}

                <div className="border-t border-[#1D1B18]/10 pt-4">
                  <h3 className="font-mono text-xs text-[#9E3B24] mb-2">
                    Sources &amp; references
                  </h3>
                  <ul className="space-y-2 text-xs text-[#66635F]">
                    {figure.sources.map((src) => (
                      <li key={src.title}>
                        <strong className="font-medium text-[#1D1B18]">
                          {src.author}
                        </strong>
                        {src.year ? ` (${src.year})` : ""} —{" "}
                        <em>{src.title}</em>
                        {src.note ? `. ${src.note}` : "."}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. WHATSAPP STATUS SHARE STUDIO */}
      <section className="border-b border-[#1D1B18]/12 bg-[#E7E3DC] py-16">
        <div className="wrap">
          <WhatsAppShareStudio
            slug={result.slug}
            figureName={figure.name}
            figureTitle={figure.title}
            mythologyLabel={categoryMeta.shortName}
            topDimensions={result.topDimensions}
            siteUrl={siteUrl}
            accentHex={figure.accentColor}
          />
        </div>
      </section>

      {/* G. CROSS-MYTHOLOGY COUNTERPARTS */}
      {result.crossMythology.length > 0 && (
        <section className="py-16">
          <div className="wrap space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.02em]">
                Counterparts across world mythologies
              </h2>
              <p className="text-base text-[#66635F]">
                Calculated by comparing your twelve-dimension pattern against
                each tradition separately — never random substitutions.
              </p>
            </div>

            <div className="border-t border-[#1D1B18]/14">
              {result.crossMythology.map((cm) => {
                const cmFig = getFigureById(cm.figureId);
                const mythMeta = MYTHOLOGY_MAP[cm.mythologyId];
                if (!cmFig || !mythMeta) return null;
                return (
                  <div
                    key={cm.mythologyId}
                    className="grid grid-cols-[42px_1fr_auto] sm:grid-cols-[44px_180px_1fr_92px_124px] items-center gap-4 border-b border-[#1D1B18]/12 py-3.5"
                  >
                    <Link
                      href={`/archetype/${cmFig.slug}`}
                      className="h-[52px] w-[42px] overflow-hidden rounded-[3px] border border-[#1D1B18]/14 bg-[#FAF7F0] block"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cmFig.imagePath}
                        alt={cmFig.name}
                        className="h-full w-full object-contain block"
                      />
                    </Link>
                    <span className="font-mono text-xs text-[#66635F]">
                      {mythMeta.name}
                    </span>
                    <Link
                      href={`/archetype/${cmFig.slug}`}
                      className="font-display text-xl text-[#1D1B18] hover:text-[#9E3B24]"
                    >
                      {cmFig.name}{" "}
                      <span className="font-sans text-sm text-[#66635F]">
                        — {cmFig.title}
                      </span>
                    </Link>
                    <span className="hidden sm:block text-right font-mono text-xs text-[#9E3B24]">
                      {cm.compatibility}%
                    </span>
                    <Link
                      href={`/test/${cm.mythologyId}`}
                      className="text-right text-sm font-medium text-[#9E3B24] hover:underline whitespace-nowrap"
                    >
                      Take test →
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
