import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  MYTHOLOGIES,
  MYTHOLOGY_MAP,
  NIGERIAN_TRADITIONS,
} from "@/data/mythologies";
import { FIGURES_BY_MYTHOLOGY } from "@/data/figures";
import type { MythologyId } from "@/lib/types";
import { CulturalMotif } from "@/components/ui/CulturalMotif";
import { FigurePortrait } from "@/components/ui/FigurePortrait";
import { TraditionBadge } from "@/components/ui/TraditionBadge";

export function generateStaticParams() {
  return MYTHOLOGIES.map((m) => ({ slug: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = MYTHOLOGY_MAP[slug as MythologyId];
  if (!meta) return { title: "Mythology Not Found" };
  return {
    title: `${meta.name} — Archetypes & Personality Test`,
    description: meta.description,
  };
}

export default async function MythologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = MYTHOLOGY_MAP[slug as MythologyId];
  if (!meta) notFound();

  const figures = FIGURES_BY_MYTHOLOGY[meta.id];
  const isNigerian = meta.id === "nigerian";

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      {/* Exhibition Header */}
      <section className="surface-grain border-b border-[#26201A] bg-[#0F0D0B] py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-7">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link
              href="/mythologies"
              className="text-[#9E9180] hover:text-[#DDB66A]"
            >
              Atlas
            </Link>
            <span className="text-[#5C5347]">/</span>
            <span style={{ color: meta.accentHex }} className="font-medium">
              {meta.region}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.04]">
                {meta.name}
              </h1>
              <p
                className="font-display text-2xl italic"
                style={{ color: meta.accentHex }}
              >
                {meta.subtitle}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#C7BCAE]">
                {meta.description}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[#9C8F7D]">
                {meta.culturalNote}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href={`/test/${meta.id}`}
                className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
              >
                Take {meta.shortName} Personality Test
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-center text-xs text-[#9C8F7D]">
                {meta.questionCount} scenarios · {figures.length} documented
                archetypes
              </span>
            </div>
          </div>

          <div style={{ color: meta.accentHex }}>
            <CulturalMotif variant={meta.motifKey} className="w-full h-5" />
          </div>
        </div>
      </section>

      {/* Figures Archive */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 space-y-16">
        {isNigerian ? (
          // Keep Yoruba, Igbo, Hausa, and Edo cleanly separated!
          NIGERIAN_TRADITIONS.map((tradition) => {
            const group = figures.filter(
              (f) => f.subTradition === tradition.id,
            );
            return (
              <div key={tradition.id} className="space-y-7">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#25201B] pb-6">
                  <div className="space-y-2 max-w-2xl">
                    <p
                      className="text-xs font-medium tracking-[0.12em] uppercase"
                      style={{ color: tradition.accentHex }}
                    >
                      {tradition.region}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl text-[#F4EFE6]">
                      {tradition.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#B8AE9E]">
                      {tradition.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/tradition/${tradition.id}`}
                      className="btn-tactile border border-[#383028] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#EFE9DC] hover:border-[#C69C4E]"
                    >
                      Tradition Page
                    </Link>
                    {tradition.hasDedicatedTest && (
                      <Link
                        href={`/test/${tradition.id}`}
                        className="btn-tactile bg-[#C69C4E] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0A0908] hover:bg-[#DDB66A]"
                      >
                        Take {tradition.name.split(" ")[0]} Test
                      </Link>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.map((figure) => (
                    <Link
                      key={figure.id}
                      href={`/archetype/${figure.slug}`}
                      className="group card-lift flex flex-col border border-[#2A241E] bg-[#13110F] overflow-hidden hover:border-[#C69C4E]/60"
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
                          <h3 className="font-display text-2xl text-[#F4EFE6] group-hover:text-[#DDB66A] transition-colors">
                            {figure.name}
                          </h3>
                          <p className="text-xs font-medium text-[#C69C4E] mt-0.5">
                            {figure.title}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#B8AE9E] line-clamp-2">
                            {figure.shortSummary}
                          </p>
                        </div>
                        <p className="pt-3 border-t border-[#241F1A] text-xs text-[#9C8F7D]">
                          {figure.domains.slice(0, 3).join(" · ")}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {figures.map((figure) => (
              <Link
                key={figure.id}
                href={`/archetype/${figure.slug}`}
                className="group card-lift flex flex-col border border-[#2A241E] bg-[#13110F] overflow-hidden hover:border-[#C69C4E]/60"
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
                    <h2 className="font-display text-2xl text-[#F4EFE6] group-hover:text-[#DDB66A] transition-colors">
                      {figure.name}
                    </h2>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: figure.accentColor }}
                    >
                      {figure.title}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B8AE9E] line-clamp-3">
                      {figure.shortSummary}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-[#241F1A] text-xs text-[#9C8F7D]">
                    {figure.domains.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
