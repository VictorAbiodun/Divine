import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MYTHOLOGIES, NIGERIAN_TRADITIONS } from "@/data/mythologies";
import { FIGURES_BY_MYTHOLOGY, NIGERIAN_FIGURES } from "@/data/figures";
import { CulturalMotif } from "@/components/ui/CulturalMotif";
import { MythologyCardArt } from "@/components/ui/MythologyCardArt";

export const metadata: Metadata = {
  title: "Atlas of Mythologies — Nigerian & World Traditions",
  description:
    "Explore Nigerian mythology (Yoruba, Igbo, Hausa, and Edo traditions) alongside Greek, Egyptian, Norse, Hindu, Chinese, Korean, and Japanese mythological personality tests.",
};

export default function MythologiesAtlasPage() {
  const nigerianMeta = MYTHOLOGIES.find((m) => m.id === "nigerian")!;
  const worldMythologies = MYTHOLOGIES.filter((m) => m.id !== "nigerian");

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      {/* Opening Header */}
      <section className="surface-grain border-b border-[#26201A] bg-[#0F0D0B] py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-6">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C69C4E]">
            Complete Cultural Atlas
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.06] max-w-3xl">
            Every Personality Has a Mythology.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#C2B8A8]">
            Begin with our flagship Nigerian Mythology reading or step into any
            of seven world traditions—each built with its own scenario test,
            researched cultural lineage, and distinct visual identity.
          </p>
        </div>
      </section>

      {/* Flagship Nigerian Feature Banner */}
      <section className="border-b border-[#26201A] bg-[#12100E] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 gap-8 border border-[#322A21] bg-[#171411] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block border border-[#C69C4E]/50 bg-[#C69C4E]/12 px-3 py-1 text-xs font-semibold text-[#DDB66A]">
                Primary Featured Experience — {NIGERIAN_FIGURES.length} Figures ·{" "}
                {nigerianMeta.questionCount} Scenarios
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#F4EFE6]">
                {nigerianMeta.name}
              </h2>
              <p className="text-base leading-relaxed text-[#C7BCAE]">
                {nigerianMeta.description}
              </p>
              <p className="text-xs leading-relaxed text-[#9C8F7D]">
                {nigerianMeta.culturalNote}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/test/nigerian"
                className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#C69C4E] px-6 py-4 text-xs font-semibold tracking-[0.13em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
              >
                Take Nigerian Mythology Test
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mythology/nigerian"
                className="btn-tactile inline-flex items-center justify-center border border-[#3B3329] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F4EFE6] hover:border-[#C69C4E]"
              >
                Browse All 18 Nigerian Figures
              </Link>
            </div>
          </div>

          {/* Individual Nigerian Sub-Traditions */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE6]">
              Explore Individual Nigerian Cultural Traditions
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NIGERIAN_TRADITIONS.map((trad) => {
                const count = NIGERIAN_FIGURES.filter(
                  (f) => f.subTradition === trad.id,
                ).length;
                return (
                  <div
                    key={trad.id}
                    className="flex flex-col justify-between border border-[#2B251E] bg-[#141210] p-5 space-y-4"
                  >
                    <div className="space-y-2.5">
                      <p className="text-[11px] text-[#9E9180]">{trad.region}</p>
                      <h4 className="font-display text-2xl text-[#F4EFE6]">
                        {trad.name}
                      </h4>
                      <div style={{ color: trad.accentHex }}>
                        <CulturalMotif
                          variant={trad.motifKey}
                          className="w-full h-4"
                        />
                      </div>
                      <p className="text-xs leading-relaxed text-[#B5AA9A]">
                        {trad.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#241F1A] pt-3.5 text-xs">
                      <Link
                        href={`/tradition/${trad.id}`}
                        className="font-semibold text-[#DDB66A] hover:text-[#F4EFE6]"
                      >
                        Explore ({count})
                      </Link>
                      {trad.hasDedicatedTest && (
                        <Link
                          href={`/test/${trad.id}`}
                          className="text-[#B8AE9E] hover:text-[#F4EFE6]"
                        >
                          Take Test →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* World Mythologies Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C69C4E]">
              Seven World Traditions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F4EFE6]">
              World Mythological Tests
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {worldMythologies.map((myth) => {
              const figures = FIGURES_BY_MYTHOLOGY[myth.id];
              return (
                <div
                  key={myth.id}
                  className="card-lift flex flex-col justify-between border border-[#2A241E] bg-[#13110F] hover:border-[#C69C4E]/60"
                >
                  <div>
                    <MythologyCardArt
                      mythologyId={myth.id}
                      accentHex={myth.accentHex}
                      secondaryHex={myth.secondaryHex}
                    />
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#9C8F7D]">
                        <span>{myth.region}</span>
                        <span>
                          {figures.length} figures · {myth.questionCount} Qs
                        </span>
                      </div>
                      <h3 className="font-display text-3xl text-[#F4EFE6]">
                        {myth.name}
                      </h3>
                      <p
                        className="text-xs font-medium"
                        style={{ color: myth.accentHex }}
                      >
                        {myth.subtitle}
                      </p>
                      <p className="text-sm leading-relaxed text-[#B8AE9E]">
                        {myth.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#241F1A] px-6 py-4">
                    <Link
                      href={`/test/${myth.id}`}
                      className="btn-tactile inline-flex items-center gap-1.5 bg-[#C69C4E] px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#0A0908] hover:bg-[#DDB66A]"
                    >
                      Start Test
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/mythology/${myth.id}`}
                      className="text-xs font-medium text-[#C9C0B1] hover:text-[#DDB66A]"
                    >
                      Explore Figures →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
