import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  NIGERIAN_TRADITIONS,
  NIGERIAN_TRADITION_MAP,
} from "@/data/mythologies";
import { getFiguresByNigerianTradition } from "@/data/figures";
import type { NigerianTraditionId } from "@/lib/types";
import { CulturalMotif } from "@/components/ui/CulturalMotif";
import { FigurePortrait } from "@/components/ui/FigurePortrait";
import { TraditionBadge } from "@/components/ui/TraditionBadge";

export function generateStaticParams() {
  return NIGERIAN_TRADITIONS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = NIGERIAN_TRADITION_MAP[slug as NigerianTraditionId];
  if (!meta) return { title: "Tradition Not Found" };
  return {
    title: `${meta.name} — Nigerian Cultural Archive`,
    description: meta.description,
  };
}

export default async function NigerianTraditionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = NIGERIAN_TRADITION_MAP[slug as NigerianTraditionId];
  if (!meta) notFound();

  const figures = getFiguresByNigerianTradition(meta.id);
  const otherTraditions = NIGERIAN_TRADITIONS.filter((t) => t.id !== meta.id);

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      <section className="surface-grain border-b border-[#26201A] bg-[#0F0D0B] py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-7">
          <div className="flex items-center gap-2 text-xs text-[#9C8F7D]">
            <Link href="/mythology/nigerian" className="hover:text-[#DDB66A]">
              Nigerian Mythology
            </Link>
            <span>/</span>
            <span style={{ color: meta.accentHex }}>{meta.name}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-medium text-[#A89B87]">{meta.region}</p>
              <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.04]">
                {meta.name}
              </h1>
              <p
                className="font-display text-2xl italic"
                style={{ color: meta.accentHex }}
              >
                {meta.tagline}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#C7BCAE]">
                {meta.description}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[#9C8F7D] border-l-2 border-[#C69C4E] pl-3">
                <strong className="text-[#D8CEBE]">Artistic heritage:</strong>{" "}
                {meta.artisticHeritage}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {meta.hasDedicatedTest ? (
                <Link
                  href={`/test/${meta.id}`}
                  className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-7 py-4 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
                >
                  Take Focused {meta.name.split(" ")[0]} Test
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  href="/test/nigerian"
                  className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-7 py-4 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
                >
                  Take Full Nigerian Test
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/test/nigerian"
                className="btn-tactile inline-flex items-center justify-center border border-[#3B3329] px-6 py-3.5 text-xs font-medium tracking-[0.11em] uppercase text-[#EFE9DC] hover:border-[#C69C4E]"
              >
                Compare Across All 18 Nigerian Figures
              </Link>
            </div>
          </div>

          <div style={{ color: meta.accentHex }}>
            <CulturalMotif variant={meta.motifKey} className="w-full h-5" />
          </div>
        </div>
      </section>

      {/* Figures Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-12">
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
                  <h2 className="font-display text-2xl text-[#F4EFE6] group-hover:text-[#DDB66A]">
                    {figure.name}
                  </h2>
                  <p className="text-xs font-medium text-[#C69C4E] mt-0.5">
                    {figure.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8AE9E]">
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

        {/* Cross-navigation to other Nigerian cultural traditions */}
        <div className="border-t border-[#26201A] pt-12 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl text-[#F4EFE6]">
            Explore Other Nigerian Traditions
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherTraditions.map((other) => (
              <Link
                key={other.id}
                href={`/tradition/${other.id}`}
                className="card-lift border border-[#2A241E] bg-[#13110F] p-5 space-y-2 hover:border-[#C69C4E]/60"
              >
                <p className="text-xs text-[#9C8F7D]">{other.region}</p>
                <h3 className="font-display text-2xl text-[#F4EFE6]">
                  {other.name}
                </h3>
                <p className="text-xs text-[#C69C4E]">{other.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
