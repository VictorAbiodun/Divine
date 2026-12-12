import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Quote,
  Share2,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { getTestResultBySlug } from "@/lib/persistence";
import { getFigureById } from "@/data/figures";
import { getTestCategoryMeta, MYTHOLOGY_MAP } from "@/data/mythologies";
import { DIMENSIONS } from "@/lib/dimensions";
import { getSiteUrl } from "@/lib/utils";
import { CulturalMotif, type MotifVariant } from "@/components/ui/CulturalMotif";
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
  if (!result) {
    return { title: "Archetype Result Not Found" };
  }
  const figure = getFigureById(result.primaryFigureId);
  if (!figure) {
    return { title: "Archetype Result" };
  }

  const categoryMeta = getTestCategoryMeta(result.category);
  const title = `${figure.name} — ${figure.title}`;
  const description = `${figure.name} (${figure.culturalOrigin}) — ${figure.shortSummary} Discover which ${categoryMeta.shortName} mythological figure mirrors your nature.`;

  return {
    title,
    description,
    openGraph: {
      title: `I matched with ${figure.name.toUpperCase()} — ${figure.title}`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `I matched with ${figure.name.toUpperCase()} — ${figure.title}`,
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

  if (!result) {
    notFound();
  }

  const figure = getFigureById(result.primaryFigureId);
  if (!figure) {
    notFound();
  }

  const secondaryFigures = result.secondaryMatches
    .map((m) => ({
      match: m,
      figure: getFigureById(m.figureId),
    }))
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
    <div className="bg-[#0A0908] text-[#F4EFE6]">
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

      {/* ===================================================================
          A. MAIN RESULT HERO — Cinematic Exhibition Unveil
      =================================================================== */}
      <section className="surface-grain border-b border-[#26201A] bg-[#0F0D0B] py-14 sm:py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Bespoke Portrait Plate */}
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

            {/* Matched Identity */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <TraditionBadge classification={figure.classification} />
                <span
                  className="border px-2.5 py-1 text-xs font-semibold"
                  style={{
                    borderColor: `${figure.accentColor}75`,
                    color: figure.accentColor,
                  }}
                >
                  {result.primaryMatch.compatibility}% Resonance
                </span>
                <span className="text-xs text-[#9C8F7D]">
                  Archive ID: {result.slug}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-[#B8AE9E]">
                  {figure.culturalOrigin} — {figure.traditionLabel}
                </p>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] text-[#F4EFE6]">
                  {figure.name}
                </h1>
                {figure.nativeName && figure.nativeName !== figure.name && (
                  <p className="text-sm text-[#9C8F7D]">
                    Traditional spelling: {figure.nativeName}
                  </p>
                )}
                <p
                  className="font-display text-2xl sm:text-3xl italic pt-1"
                  style={{ color: figure.accentColor }}
                >
                  {figure.title}
                </p>
              </div>

              <div style={{ color: figure.accentColor }}>
                <CulturalMotif variant={motifKey} className="w-full h-5" />
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#D8CFC0] max-w-2xl">
                {figure.shortSummary}
              </p>

              {/* Top 3 Matched Dimensions */}
              <div className="flex flex-wrap gap-2">
                {result.topDimensions.map((dim) => (
                  <span
                    key={dim}
                    className="border border-[#383026] bg-[#181511] px-3 py-1.5 text-xs text-[#EFE9DC]"
                  >
                    {DIMENSIONS[dim].name}{" "}
                    <strong className="text-[#DDB66A] ml-1">
                      {result.dimensionScores[dim]}%
                    </strong>
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href="#share-studio"
                  className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-6 py-3.5 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
                >
                  <Share2 className="h-4 w-4" />
                  Share to WhatsApp Status
                </a>
                <Link
                  href={`/test/${result.category}?ref=${encodeURIComponent(result.slug)}`}
                  className="btn-tactile inline-flex items-center justify-center gap-2 border border-[#3B3228] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F4EFE6] hover:border-[#C69C4E] hover:text-[#DDB66A]"
                >
                  {isFreshReveal
                    ? "Take Another Reading"
                    : "Discover Your Own Archetype"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-20">
        {/* ===================================================================
            B. WHY YOU GOT THIS RESULT — Personalized Evidence & Psychology
        =================================================================== */}
        <section className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C69C4E]">
              Personalized Reading
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE6]">
              Why Your Pattern Mirrors {figure.name}
            </h2>
            <p className="text-base leading-relaxed text-[#CFC5B5]">
              {result.whyYouMatched}
            </p>
          </div>

          {/* Distinctive Essence & Decision / Leadership Styles */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="border border-[#2A241E] bg-[#13110F] p-6 space-y-3">
              <h3 className="font-display text-2xl text-[#DDB66A]">
                What Sets You Apart
              </h3>
              <p className="text-sm leading-relaxed text-[#C7BCAE]">
                {result.archetypeDistinction}
              </p>
            </div>

            <div className="border border-[#2A241E] bg-[#13110F] p-6 space-y-3">
              <h3 className="font-display text-2xl text-[#DDB66A]">
                Leadership Style
              </h3>
              <p className="text-sm leading-relaxed text-[#C7BCAE]">
                {figure.leadershipStyle}
              </p>
            </div>

            <div className="border border-[#2A241E] bg-[#13110F] p-6 space-y-3">
              <h3 className="font-display text-2xl text-[#DDB66A]">
                Decision-Making Style
              </h3>
              <p className="text-sm leading-relaxed text-[#C7BCAE]">
                {figure.decisionStyle}
              </p>
            </div>
          </div>

          {/* Specific Answers That Shaped Your Match */}
          <div className="space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE6]">
              Pivotal Choices from Your Assessment
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {result.answerInsights.map((insight) => (
                <div
                  key={insight.questionId}
                  className="border border-[#26201A] bg-[#110F0D] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#C69C4E] font-medium">
                      {DIMENSIONS[insight.topDimension].name}
                    </span>
                    <Quote
                      className="h-3.5 w-3.5 text-[#6D6254]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[#9C9080]">
                    {insight.questionPrompt}
                  </p>
                  <p className="text-sm text-[#EFE9DC] border-l-2 border-[#C69C4E] pl-3 leading-relaxed">
                    “{insight.chosenText}”
                  </p>
                  <p className="text-xs leading-relaxed text-[#C7BCAE]">
                    {insight.insightTag}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Blind Spots */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#2B251E] bg-[#13110F] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#DDB66A]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#F4EFE6]">
                  Core Strengths
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-[#CFC5B5]">
                {figure.strengths.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C69C4E]"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#2B251E] bg-[#13110F] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#C76755]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#F4EFE6]">
                  Watchful Blind Spots
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-[#CFC5B5]">
                {figure.blindSpots.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A84A3A]"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================================================================
            D. 12-DIMENSION PERSONALITY BREAKDOWN & RADAR CHART
        =================================================================== */}
        <section className="space-y-8 border-t border-[#25201B] pt-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C69C4E]">
              12-Dimension Profile
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE6]">
              Your Personality Architecture
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B8AE9E]">
              Each score reflects your cumulative pattern across all assessment
              scenarios. The dashed contour overlays {figure.name}’s signature
              weights so you can inspect exactly where you align and where your
              personal edge differs.
            </p>
          </div>

          <TraitRadarChart
            userScores={result.dimensionScores}
            figureWeights={figure.traitWeights}
            figureName={figure.name}
            accentHex={figure.accentColor}
          />
        </section>

        {/* ===================================================================
            WHATSAPP STATUS SHARING STUDIO
        =================================================================== */}
        <WhatsAppShareStudio
          slug={result.slug}
          figureName={figure.name}
          figureTitle={figure.title}
          mythologyLabel={categoryMeta.shortName}
          topDimensions={result.topDimensions}
          siteUrl={siteUrl}
          accentHex={figure.accentColor}
        />

        {/* ===================================================================
            C. SECONDARY MATCHES — Next Two Closest Figures
        =================================================================== */}
        <section className="space-y-8 border-t border-[#25201B] pt-16">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C69C4E]">
              Close Resonances
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4EFE6]">
              Your Secondary Matches
            </h2>
            <p className="text-sm sm:text-base text-[#B8AE9E]">
              Human nature rarely fits a single note. These two archetypes came
              closest behind {figure.name} in your {categoryMeta.name} scoring.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryFigures.map(({ match, figure: secFig }, idx) => (
              <div
                key={secFig.id}
                className="flex flex-col sm:flex-row border border-[#2B251E] bg-[#13110F] overflow-hidden"
              >
                <div className="sm:w-44 shrink-0">
                  <FigurePortrait
                    figure={secFig}
                    aspect="portrait"
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="h-full border-0 sm:border-r border-b sm:border-b-0 border-[#2B251E]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[#9C8F7D]">
                        #{idx + 2} Closest Match
                      </span>
                      <span className="text-xs font-semibold text-[#DDB66A]">
                        {match.compatibility}% Resonance
                      </span>
                    </div>
                    <h3 className="font-display text-3xl text-[#F4EFE6]">
                      {secFig.name}
                    </h3>
                    <p className="text-xs font-medium text-[#C69C4E]">
                      {secFig.title}
                    </p>
                    <TraditionBadge
                      classification={secFig.classification}
                      className="text-[11px] py-0.5"
                    />
                    <p className="text-sm leading-relaxed text-[#C2B7A7] pt-1">
                      {match.matchReason}
                    </p>
                  </div>

                  <Link
                    href={`/archetype/${secFig.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#DDB66A] hover:text-[#F4EFE6]"
                  >
                    Read {secFig.name}’s Full Dossier
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            E. MYTHOLOGICAL STORY & SCHOLARLY RECORD (Warm Parchment Plate)
        =================================================================== */}
        <section className="parchment-grain border border-[#CFC2AD] p-7 sm:p-12 space-y-8">
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#8A4428]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Documented Cultural Heritage
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#181410]">
                The Tradition Behind {figure.name}
              </h2>
              <p className="text-base leading-relaxed text-[#2C251E]">
                {figure.mythologicalStory}
              </p>

              <div className="space-y-3 pt-2 border-t border-[#D3C6B0]">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Regional Context &amp; Lineage Distinctions
                </h3>
                <p className="text-sm leading-relaxed text-[#463D34]">
                  {figure.regionalVariations}
                </p>
              </div>

              <div className="border-l-2 border-[#8A4428] bg-[#E8DEC9] p-4 text-xs leading-relaxed text-[#3E342A]">
                <strong className="font-semibold text-[#181410]">
                  Editorial &amp; Cultural Distinction:
                </strong>{" "}
                {figure.modernDistinction}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#CBBDA6] bg-[#FAF6EE] p-6 space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Archival Notes
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#706354]">
                      Classification
                    </dt>
                    <dd className="font-medium text-[#181410] mt-0.5">
                      {figure.classification}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#706354]">
                      Alternative Names &amp; Spellings
                    </dt>
                    <dd className="text-[#362E26] mt-0.5">
                      {figure.alternativeNames.join(", ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#706354]">
                      Traditional Domains
                    </dt>
                    <dd className="text-[#362E26] mt-0.5">
                      {figure.domains.join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#706354]">
                      Associated Symbols
                    </dt>
                    <dd className="text-[#362E26] mt-0.5">
                      {figure.symbols.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-[#CBBDA6] bg-[#FAF6EE] p-6 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#181410]">
                  Credible Sources &amp; References
                </h3>
                <ul className="space-y-3 text-xs leading-relaxed text-[#3E352B]">
                  {figure.sources.map((src) => (
                    <li
                      key={`${src.title}-${src.author}`}
                      className="border-b border-[#E6DAC6] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <p className="font-semibold text-[#181410]">
                        {src.title}
                        {src.year ? ` (${src.year})` : ""}
                      </p>
                      <p className="text-[#66594A]">{src.author}</p>
                      {src.note && <p className="text-[#564B3F] mt-0.5">{src.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            F. OTHER MYTHOLOGIES — Dedicated Matching Experiences
        =================================================================== */}
        <section className="space-y-8 border-t border-[#25201B] pt-16">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#C69C4E]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Cross-Tradition Discovery
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE6]">
              Explore Your Counterpart in Other Mythologies
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B8AE9E]">
              Each world mythology on Divine Archetype has its own dedicated
              scenario-based assessment and cultural lens. Below is an early
              mathematical resonance preview from your 12-dimension vector—take
              any tradition’s dedicated test for a full independent reading.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {result.crossMythology.map((item) => {
              const mythMeta = MYTHOLOGY_MAP[item.mythologyId];
              return (
                <div
                  key={item.mythologyId}
                  className="card-lift flex flex-col justify-between border border-[#2A241E] bg-[#13110F] p-5 hover:border-[#C69C4E]/60"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span style={{ color: mythMeta.accentHex }} className="font-medium">
                        {mythMeta.shortName} Tradition
                      </span>
                      <span className="text-[#9E9180]">
                        {item.compatibility}% signal
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[#F4EFE6]">
                      {item.figureName}
                    </h3>
                    <p className="text-xs text-[#C69C4E]">{item.figureTitle}</p>
                    <p className="text-xs text-[#9C9080] leading-relaxed">
                      Resonance estimate from your current 12-trait vector. Take
                      the dedicated {mythMeta.name} test for a full reading.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#241F1A] pt-3.5">
                    <Link
                      href={`/test/${item.mythologyId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#DDB66A] hover:text-[#F4EFE6]"
                    >
                      Take {mythMeta.shortName} Test
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/archetype/${item.figureSlug}`}
                      className="text-xs text-[#A89B87] hover:text-[#F4EFE6]"
                    >
                      Profile
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
