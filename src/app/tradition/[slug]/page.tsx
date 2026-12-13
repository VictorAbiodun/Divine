import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  NIGERIAN_TRADITIONS,
  NIGERIAN_TRADITION_MAP,
} from "@/data/mythologies";
import { getFiguresByNigerianTradition } from "@/data/figures";
import type { NigerianTraditionId } from "@/lib/types";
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
  if (!meta) return { title: "Tradition not found" };
  return {
    title: `${meta.name} — Nigerian cultural archive`,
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
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      <section className="border-b border-[#1D1B18]/12 py-14 lg:py-20">
        <div className="wrap space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#66635F]">
            <Link href="/mythology/nigerian" className="hover:text-[#1D1B18]">
              Nigerian mythology
            </Link>
            <span>/</span>
            <span className="text-[#9E3B24]">{meta.name}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs text-[#66635F]">{meta.region}</p>
              <h1 className="font-display text-5xl sm:text-6xl leading-[1.03] tracking-[-0.025em]">
                {meta.name}
              </h1>
              <p className="font-display italic text-2xl text-[#66635F]">
                {meta.tagline}
              </p>
              <p className="max-w-2xl text-[16.5px] leading-relaxed text-[#3F3C38]">
                {meta.description}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[#4E4B47] border-l-2 border-[#9E3B24] pl-3.5">
                <strong className="font-medium text-[#1D1B18]">
                  Artistic heritage:{" "}
                </strong>
                {meta.artisticHeritage}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {meta.hasDedicatedTest ? (
                <Link
                  href={`/test/${meta.id}`}
                  className="btn-primary h-12 px-6 text-sm"
                >
                  Take focused {meta.name.split(" ")[0]} test →
                </Link>
              ) : (
                <Link
                  href="/test/nigerian"
                  className="btn-primary h-12 px-6 text-sm"
                >
                  Take full Nigerian test →
                </Link>
              )}
              <Link
                href="/test/nigerian"
                className="btn-secondary h-11 px-6 text-sm"
              >
                Full 16-scenario Nigerian test
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Figures grid */}
      <section className="border-b border-[#1D1B18]/12 py-16">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {figures.map((fig) => (
              <Link
                key={fig.id}
                href={`/archetype/${fig.slug}`}
                className="group flex flex-col gap-3.5"
              >
                <FigurePortrait figure={fig} aspect="portrait" />
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl text-[#1D1B18] group-hover:text-[#9E3B24]">
                      {fig.name}
                    </h2>
                    {fig.nativeName && fig.nativeName !== fig.name && (
                      <span className="text-xs text-[#66635F]">
                        {fig.nativeName}
                      </span>
                    )}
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

      {/* Other Nigerian traditions */}
      <section className="bg-[#E7E3DC] py-14">
        <div className="wrap space-y-6">
          <h2 className="font-display text-3xl tracking-[-0.015em]">
            Other Nigerian traditions
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {otherTraditions.map((t) => (
              <Link
                key={t.id}
                href={`/tradition/${t.id}`}
                className="rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5 hover:border-[#9E3B24] transition-colors space-y-1.5"
              >
                <p className="font-mono text-[11px] text-[#9E3B24]">
                  {t.region}
                </p>
                <h3 className="font-display text-2xl text-[#1D1B18]">
                  {t.name}
                </h3>
                <p className="text-sm text-[#66635F]">{t.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
