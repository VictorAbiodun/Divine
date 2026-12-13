import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MYTHOLOGIES,
  MYTHOLOGY_MAP,
  NIGERIAN_TRADITIONS,
} from "@/data/mythologies";
import { FIGURES_BY_MYTHOLOGY } from "@/data/figures";
import type { MythologyId } from "@/lib/types";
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
  if (!meta) return { title: "Mythology not found" };
  return {
    title: `${meta.name} — Archetypes & personality test`,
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
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      {/* Header */}
      <section className="border-b border-[#1D1B18]/12 py-14 lg:py-20">
        <div className="wrap space-y-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#66635F]">
            <Link href="/mythologies" className="hover:text-[#1D1B18]">
              Atlas
            </Link>
            <span>/</span>
            <span className="text-[#9E3B24]">{meta.region}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-display text-5xl sm:text-6xl leading-[1.03] tracking-[-0.025em]">
                {meta.name}
              </h1>
              <p className="font-display italic text-2xl text-[#66635F]">
                {meta.subtitle}
              </p>
              <p className="max-w-2xl text-[16.5px] leading-relaxed text-[#3F3C38]">
                {meta.description}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[#66635F] border-l-2 border-[#9E3B24] pl-3.5">
                {meta.culturalNote}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-2.5">
              <Link
                href={`/test/${meta.id}`}
                className="btn-primary h-12 px-7 text-sm w-full sm:w-auto"
              >
                Take {meta.shortName} test →
              </Link>
              <span className="font-mono text-xs text-[#66635F]">
                {meta.questionCount} quick scenarios · {figures.length} figures
              </span>
            </div>
          </div>

          {isNigerian && (
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#1D1B18]/10">
              {NIGERIAN_TRADITIONS.map((t) => (
                <Link
                  key={t.id}
                  href={`/tradition/${t.id}`}
                  className="rounded-lg border border-[#1D1B18]/16 bg-[#FAF8F3] px-3.5 py-2 text-xs font-medium text-[#1D1B18] hover:border-[#9E3B24] hover:text-[#9E3B24]"
                >
                  {t.name} →
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Open museum exhibition grid of every figure */}
      <section className="py-16">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {figures.map((fig) => (
              <Link
                key={fig.id}
                href={`/archetype/${fig.slug}`}
                className="group flex flex-col gap-3.5"
              >
                <FigurePortrait figure={fig} aspect="portrait" />
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl leading-tight text-[#1D1B18] group-hover:text-[#9E3B24] transition-colors">
                      {fig.name}
                    </h2>
                    <span className="text-xs text-[#66635F]">
                      {fig.culturalOrigin}
                    </span>
                  </div>
                  <TraditionBadge classification={fig.classification} />
                  <p className="text-sm leading-relaxed text-[#66635F] pt-1">
                    {fig.shortSummary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
