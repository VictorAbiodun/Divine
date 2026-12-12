import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Share2, Sparkles, Layers } from "lucide-react";
import { MYTHOLOGIES, NIGERIAN_TRADITIONS } from "@/data/mythologies";
import {
  NIGERIAN_FIGURES,
  getPopularHomepageFigures,
} from "@/data/figures";
import { CulturalMotif } from "@/components/ui/CulturalMotif";
import { FigurePortrait } from "@/components/ui/FigurePortrait";
import { TraditionBadge } from "@/components/ui/TraditionBadge";
import { MythologyCardArt } from "@/components/ui/MythologyCardArt";

const NIGERIAN_SHOWCASE_IDS = [
  "orunmila",
  "ikenga",
  "sango",
  "ala",
  "ogun",
  "osun",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Answer the scenarios",
    description:
      "Respond to twenty grounded dilemmas—how you navigate broken systems, rare insight, conflict, and risk—without obvious deity labels.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Map your 12-dimension pattern",
    description:
      "Our weighted scoring engine evaluates your complete answer signature across twelve behavioral dimensions, from foresight and craftsmanship to moral conviction.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Meet your mythological counterpart",
    description:
      "Uncover your closest match, two secondary resonances, specific reasoning tied to your choices, and documented cultural history with academic sources.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Share your result card",
    description:
      "Generate a bespoke WhatsApp Status portrait and unique shareable link so friends can preview your archetype and discover their own.",
    icon: Share2,
  },
];

export default function HomePage() {
  const nigerianShowcase = NIGERIAN_SHOWCASE_IDS.map((id) =>
    NIGERIAN_FIGURES.find((f) => f.id === id),
  ).filter((f): f is (typeof NIGERIAN_FIGURES)[number] => Boolean(f));

  const worldMythologies = MYTHOLOGIES.filter((m) => m.id !== "nigerian");
  const popularFigures = getPopularHomepageFigures().slice(0, 8);

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      {/* =====================================================================
          1. HERO SECTION — Full-height museum exhibition opening (100svh)
      ===================================================================== */}
      <section className="relative min-h-[calc(100svh-4rem)] flex items-center overflow-hidden border-b border-[#25201B]">
        {/* Background museum oil artwork */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero/nigerian-pantheon-hero.jpg"
            alt="Cast brass royal sculptural silhouette emerging from obsidian shadow with antique bronze light"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0908] via-[#0A0908]/88 to-[#0A0908]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-[#0A0908]/50"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl space-y-7">
            <div className="inline-flex items-center gap-3 border border-[#3A3126] bg-[#12100E]/85 px-3.5 py-1.5 text-xs text-[#D8C5A0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C69C4E]" />
              Featured Experience: Nigerian Mythology (18 Archetypes)
            </div>

            <h1 className="font-display text-5xl font-medium leading-[1.03] tracking-tight text-[#F4EFE6] sm:text-6xl lg:text-7xl">
              WHAT FORCE SHAPES YOUR NATURE?
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#CFC6B6] sm:text-lg">
              Across generations and civilisations, stories have given names to
              the forces that shape human nature. Discover the mythological
              figure whose story mirrors yours.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/test/nigerian"
                className="btn-tactile inline-flex items-center justify-center gap-2.5 bg-[#C69C4E] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
              >
                Discover Your Archetype
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#nigerian-mythology"
                className="btn-tactile inline-flex items-center justify-center border border-[#3E352B] bg-[#141210]/80 px-6 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E] hover:text-[#DDB66A]"
              >
                Explore Nigerian Heritage
              </Link>
            </div>

            {/* Grounded factual proof strip */}
            <div className="grid grid-cols-3 gap-6 border-t border-[#2B241D] pt-7 max-w-lg">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#DDB66A]">
                  18
                </p>
                <p className="text-xs text-[#A59A89] mt-0.5">
                  Nigerian figures across 4 traditions
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#DDB66A]">
                  12
                </p>
                <p className="text-xs text-[#A59A89] mt-0.5">
                  Weighted personality dimensions
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#DDB66A]">
                  8
                </p>
                <p className="text-xs text-[#A59A89] mt-0.5">
                  World mythological archives
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. NIGERIAN MYTHOLOGY FEATURE — Flagship Exhibition Showcase
      ===================================================================== */}
      <section
        id="nigerian-mythology"
        className="scroll-mt-20 surface-grain border-b border-[#25201B] bg-[#0F0D0B] py-20 sm:py-28"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#C69C4E]">
                Primary Collection — West Africa
              </p>
              <h2 className="font-display text-4xl font-medium leading-[1.08] text-[#F4EFE6] sm:text-5xl lg:text-[3.35rem]">
                START WITH THE STORIES OF OUR LAND.
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[#C2B8A8]">
                Nigerian oral history is not one monolith. Our flagship reading
                honors Yoruba Orisha philosophy, Igbo cosmology and personal
                archetypes, Hausa royal chronicles and folklore, and Benin court
                strategy—each grounded in its own cultural lineage and scholarly
                record.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/test/nigerian"
                className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-6 py-3.5 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
              >
                Begin Nigerian Test
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mythology/nigerian"
                className="btn-tactile inline-flex items-center justify-center border border-[#3B3228] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F4EFE6] hover:border-[#C69C4E] hover:text-[#DDB66A]"
              >
                Explore Nigerian Mythology
              </Link>
            </div>
          </div>

          <div className="my-10 text-[#C69C4E]">
            <CulturalMotif variant="nigerian" className="w-full h-5" />
          </div>

          {/* 6 Bespoke Oil-Portrait Exhibition Plates */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nigerianShowcase.map((figure) => (
              <Link
                key={figure.id}
                href={`/archetype/${figure.slug}`}
                className="group card-lift flex flex-col border border-[#2A241E] bg-[#141210] overflow-hidden hover:border-[#C69C4E]/60"
              >
                <div className="relative">
                  <FigurePortrait
                    figure={figure}
                    aspect="portrait"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="border-0 border-b border-[#2A241E]"
                  />
                  <div className="absolute left-3.5 top-3.5">
                    <TraditionBadge classification={figure.classification} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div>
                    <p className="text-xs text-[#A89B87]">
                      {figure.culturalOrigin}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#F4EFE6] mt-1 group-hover:text-[#DDB66A] transition-colors">
                      {figure.name}
                    </h3>
                    <p className="text-sm font-medium text-[#C69C4E] mt-0.5">
                      {figure.title}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#BEB4A4] line-clamp-2">
                      {figure.shortSummary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#241F1A]">
                    {figure.domains.slice(0, 3).map((domain) => (
                      <span
                        key={domain}
                        className="text-[11px] text-[#9E9280] bg-[#1C1814] px-2 py-0.5"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2B. DISTINCT NIGERIAN CULTURAL TRADITIONS — Warm Archival Parchment Spread
      ===================================================================== */}
      <section className="parchment-grain border-b border-[#CFC2AD] py-20 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#8C4327]">
              Distinct Traditions — Never Flattened
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#181410] sm:text-5xl">
              Explore Yoruba, Igbo, Hausa &amp; Edo Lineages Individually
            </h2>
            <p className="text-base leading-relaxed text-[#4C4339]">
              Every community across Nigeria carries its own cosmology, royal
              chronicles, artistic grammar, and storytelling tradition. Browse
              each heritage archive separately or take a focused assessment
              within a single tradition.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {NIGERIAN_TRADITIONS.map((tradition) => {
              const count = NIGERIAN_FIGURES.filter(
                (f) => f.subTradition === tradition.id,
              ).length;
              return (
                <div
                  key={tradition.id}
                  className="flex flex-col justify-between border border-[#CBBDA6] bg-[#FAF6EE] p-6 sm:p-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#6C5E4E]">
                        {tradition.region}
                      </span>
                      <span className="border border-[#CBBDA6] bg-[#EFE7D7] px-2.5 py-0.5 text-xs font-medium text-[#3D3328]">
                        {count} {count === 1 ? "Figure" : "Figures"}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-semibold text-[#181410]">
                      {tradition.name}
                    </h3>

                    <div style={{ color: tradition.secondaryHex }}>
                      <CulturalMotif
                        variant={tradition.motifKey}
                        className="w-full h-4"
                      />
                    </div>

                    <p className="text-sm font-medium text-[#7A3F26]">
                      {tradition.tagline}
                    </p>

                    <p className="text-sm leading-relaxed text-[#4A4137]">
                      {tradition.description}
                    </p>

                    <p className="text-xs leading-relaxed text-[#6E6153] border-l-2 border-[#C69C4E] pl-3">
                      <strong className="font-medium text-[#3B3126]">
                        Artistic lineage:
                      </strong>{" "}
                      {tradition.artisticHeritage}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-[#E2D6C3]">
                    <Link
                      href={`/tradition/${tradition.id}`}
                      className="btn-tactile inline-flex items-center gap-2 border border-[#181410] bg-[#181410] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#F4EFE6] hover:bg-[#2F2820]"
                    >
                      Explore {tradition.name.split(" ")[0]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {tradition.hasDedicatedTest && (
                      <Link
                        href={`/test/${tradition.id}`}
                        className="btn-tactile inline-flex items-center gap-1.5 border border-[#B9A88E] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#2A221A] hover:border-[#181410]"
                      >
                        Take {tradition.name.split(" ")[0]} Test
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. EXPLORE OTHER MYTHOLOGIES — Seven World Archives
      ===================================================================== */}
      <section className="border-b border-[#25201B] bg-[#0B0A09] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-medium text-[#C69C4E]">
                Global Archives
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight text-[#F4EFE6] sm:text-5xl">
                Explore Other World Mythologies
              </h2>
              <p className="text-base leading-relaxed text-[#B8AE9E]">
                Each tradition carries its own dedicated scenario test, curated
                figures, scoring signature, and visual heritage—never random
                substitutions.
              </p>
            </div>
            <Link
              href="/mythologies"
              className="btn-tactile inline-flex items-center gap-2 self-start border border-[#383028] px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E] hover:text-[#DDB66A]"
            >
              View Complete Atlas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {worldMythologies.map((myth) => (
              <div
                key={myth.id}
                className="card-lift flex flex-col justify-between border border-[#27211B] bg-[#13110F] hover:border-[#C69C4E]/55"
              >
                <div>
                  <MythologyCardArt
                    mythologyId={myth.id}
                    accentHex={myth.accentHex}
                    secondaryHex={myth.secondaryHex}
                  />
                  <div className="p-5 space-y-2.5">
                    <p className="text-xs text-[#9C8F7E]">{myth.region}</p>
                    <h3 className="font-display text-2xl font-medium text-[#F4EFE6]">
                      {myth.name}
                    </h3>
                    <p
                      className="text-xs font-medium"
                      style={{ color: myth.accentHex }}
                    >
                      {myth.subtitle}
                    </p>
                    <p className="text-sm leading-relaxed text-[#B5AA9A] line-clamp-3">
                      {myth.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#221D18] px-5 py-4">
                  <Link
                    href={`/test/${myth.id}`}
                    className="text-xs font-semibold tracking-[0.1em] uppercase text-[#DDB66A] hover:text-[#F4EFE6] transition-colors"
                  >
                    Take Test
                  </Link>
                  <Link
                    href={`/mythology/${myth.id}`}
                    className="inline-flex items-center gap-1 text-xs text-[#B8AE9E] hover:text-[#F4EFE6] transition-colors"
                  >
                    Archive
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW IT WORKS — Ordered 4-Step Editorial Sequence
      ===================================================================== */}
      <section className="border-b border-[#25201B] bg-[#12100E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#C69C4E]">Methodology</p>
            <h2 className="font-display text-4xl font-medium text-[#F4EFE6] sm:text-5xl">
              How Your Archetype Is Discovered
            </h2>
            <p className="text-base leading-relaxed text-[#B8AE9E]">
              Every result is computed from your full answer pattern—never your
              name, gender, or obvious stereotypes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="border border-[#2A241E] bg-[#171411] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl text-[#C69C4E]">
                      {item.step}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#9C8B74]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#F4EFE6]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B5AA9A]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. POPULAR ARCHETYPES — Curated Figures Dossier Row
      ===================================================================== */}
      <section className="border-b border-[#25201B] bg-[#0A0908] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#C69C4E]">
                Curated Dossiers
              </p>
              <h2 className="font-display text-4xl font-medium text-[#F4EFE6] sm:text-5xl">
                Popular Archetypes
              </h2>
              <p className="text-base leading-relaxed text-[#B8AE9E]">
                Study documented figures, their cultural origins, domains, and
                academic references—clearly distinguishing deities, spirits,
                queens, founders, and tricksters.
              </p>
            </div>
            <Link
              href="/mythology/nigerian"
              className="btn-tactile inline-flex items-center gap-2 self-start border border-[#383028] px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E] hover:text-[#DDB66A]"
            >
              Browse All Archetypes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularFigures.map((figure) => (
              <Link
                key={figure.id}
                href={`/archetype/${figure.slug}`}
                className="group card-lift flex flex-col justify-between border border-[#26211C] bg-[#12100E] hover:border-[#C69C4E]/60"
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] text-[#9E9180]">
                      {figure.culturalOrigin}
                    </span>
                    <span
                      className="h-2 w-2 shrink-0 rounded-full mt-1.5"
                      style={{ backgroundColor: figure.accentColor }}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#F4EFE6] group-hover:text-[#DDB66A] transition-colors">
                    {figure.name}
                  </h3>
                  <p className="text-xs font-medium text-[#C69C4E]">
                    {figure.title}
                  </p>
                  <TraditionBadge
                    classification={figure.classification}
                    className="text-[11px] py-0.5 px-2"
                  />
                  <p className="text-xs leading-relaxed text-[#B3A898] pt-1">
                    {figure.domains.slice(0, 3).join(" · ")}
                  </p>
                </div>
                <div className="border-t border-[#221D18] px-5 py-3 text-xs text-[#C69C4E] flex items-center justify-between">
                  <span>Read Dossier</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FINAL CTA — Atmospheric Closing Invitation
      ===================================================================== */}
      <section className="surface-grain bg-[#110F0D] py-24 sm:py-32">
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 space-y-7">
          <div className="mx-auto max-w-xs text-[#C69C4E]">
            <CulturalMotif variant="nigerian" className="w-full h-5" />
          </div>

          <h2 className="font-display text-4xl font-medium leading-[1.08] text-[#F4EFE6] sm:text-6xl">
            YOUR STORY IS WAITING TO BE DISCOVERED.
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#C2B8A8] sm:text-lg">
            No account required. Twenty thoughtful scenarios, a full twelve-trait
            breakdown, academic cultural background, and a shareable card ready
            for your WhatsApp Status.
          </p>

          <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row">
            <Link
              href="/test/nigerian"
              className="btn-tactile inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C69C4E] px-8 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
            >
              Begin Nigerian Mythology Test
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/mythologies"
              className="btn-tactile inline-flex w-full sm:w-auto items-center justify-center border border-[#3C3329] px-7 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#EFE9DC] hover:border-[#C69C4E] hover:text-[#DDB66A]"
            >
              Choose Another Mythology
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
