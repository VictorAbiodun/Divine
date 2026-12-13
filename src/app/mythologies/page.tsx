import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MYTHOLOGIES, NIGERIAN_TRADITIONS } from "@/data/mythologies";
import { FIGURES_BY_MYTHOLOGY, NIGERIAN_FIGURES } from "@/data/figures";

export const metadata: Metadata = {
  title: "Atlas of mythologies — Nigerian & world traditions",
  description:
    "Explore Nigerian mythology (Yoruba, Igbo, Hausa, and Edo traditions) alongside Greek, Egyptian, Norse, Hindu, Chinese, Korean, and Japanese mythological personality tests.",
};

const WORLD_SAMPLE_SRC: Record<string, string> = {
  greek: "/illustrations/world/athena.svg",
  egyptian: "/illustrations/world/thoth.svg",
  norse: "/illustrations/world/odin.svg",
  hindu: "/illustrations/world/saraswati.svg",
  chinese: "/illustrations/world/sun-wukong.svg",
  korean: "/illustrations/world/dangun.svg",
  japanese: "/illustrations/world/amaterasu.svg",
};

const TRADITION_SAMPLE_SRC: Record<string, string> = {
  yoruba: "/illustrations/nigerian/orunmila.svg",
  igbo: "/illustrations/nigerian/ikenga.svg",
  hausa: "/illustrations/nigerian/amina.svg",
  edo: "/illustrations/nigerian/idia.svg",
};

export default function MythologiesAtlasPage() {
  const nigerianMeta = MYTHOLOGIES.find((m) => m.id === "nigerian")!;
  const worldMythologies = MYTHOLOGIES.filter((m) => m.id !== "nigerian");

  return (
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      {/* Opening header */}
      <section className="border-b border-[#1D1B18]/12 py-14 lg:py-20">
        <div className="wrap space-y-5">
          <p className="font-mono text-xs text-[#9E3B24]">
            Cultural atlas · 8 mythologies · 75 documented figures
          </p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[1.04] tracking-[-0.025em] max-w-3xl">
            Every personality has a mythology.
          </h1>
          <p className="max-w-2xl text-[17px] leading-[1.6] text-[#4E4B47]">
            Start with our flagship Nigerian mythology test or choose any of
            seven world traditions — each with its own quick scenario quiz,
            handcrafted editorial plates, and published cultural sources.
          </p>
        </div>
      </section>

      {/* Flagship Nigerian Banner + 4 Sub-Traditions */}
      <section className="border-b border-[#1D1B18]/12 bg-[#E7E3DC] py-16">
        <div className="wrap space-y-12">
          <div className="grid grid-cols-1 gap-8 rounded-xl border border-[#1D1B18]/16 bg-[#FAF8F3] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs text-[#9E3B24]">
                Featured experience · {NIGERIAN_FIGURES.length} figures ·{" "}
                {nigerianMeta.questionCount} quick scenarios
              </p>
              <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.02em]">
                {nigerianMeta.name}
              </h2>
              <p className="text-[16px] leading-relaxed text-[#4E4B47]">
                {nigerianMeta.description}
              </p>
              <p className="text-xs leading-relaxed text-[#66635F]">
                {nigerianMeta.culturalNote}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/test/nigerian"
                className="btn-primary h-12 px-6 text-sm"
              >
                Take the Nigerian test →
              </Link>
              <Link
                href="/mythology/nigerian"
                className="btn-secondary h-11 px-6 text-sm"
              >
                Browse all {NIGERIAN_FIGURES.length} figures
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-3xl tracking-[-0.015em]">
              Explore individual Nigerian cultural traditions
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NIGERIAN_TRADITIONS.map((trad) => {
                const count = NIGERIAN_FIGURES.filter(
                  (f) => f.subTradition === trad.id,
                ).length;
                return (
                  <div
                    key={trad.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#1D1B18]/14 bg-[#FAF8F3] p-5"
                  >
                    <div className="space-y-3">
                      <Link
                        href={`/tradition/${trad.id}`}
                        className="block aspect-[4/5] overflow-hidden rounded-[4px] border border-[#1D1B18]/10 bg-[#FAF7F0]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={TRADITION_SAMPLE_SRC[trad.id]}
                          alt={`${trad.name} print plate`}
                          className="h-full w-full object-contain block"
                        />
                      </Link>
                      <div>
                        <p className="font-mono text-[11px] text-[#9E3B24]">
                          {count} {count === 1 ? "figure" : "figures"} ·{" "}
                          {trad.region}
                        </p>
                        <h4 className="font-display text-2xl mt-1">
                          <Link
                            href={`/tradition/${trad.id}`}
                            className="hover:text-[#9E3B24]"
                          >
                            {trad.name}
                          </Link>
                        </h4>
                        <p className="text-sm leading-relaxed text-[#66635F] mt-1.5">
                          {trad.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-3 border-t border-[#1D1B18]/10 text-sm">
                      <Link
                        href={`/tradition/${trad.id}`}
                        className="link-editorial text-xs"
                      >
                        View archive →
                      </Link>
                      {trad.hasDedicatedTest && (
                        <Link
                          href={`/test/${trad.id}`}
                          className="text-xs font-medium text-[#9E3B24] hover:underline"
                        >
                          Take test →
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

      {/* Seven World Mythologies Ledger */}
      <section className="py-16 lg:py-20">
        <div className="wrap space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-4xl tracking-[-0.02em]">
              World mythologies
            </h2>
            <p className="text-base text-[#66635F]">
              Seven additional mythologies, each with twelve quick scenarios and
              handcrafted print plates rooted in its regional art tradition.
            </p>
          </div>

          <div className="border-t border-[#1D1B18]/14">
            {worldMythologies.map((myth) => {
              const figs = FIGURES_BY_MYTHOLOGY[myth.id];
              return (
                <div
                  key={myth.id}
                  className="grid grid-cols-1 gap-5 border-b border-[#1D1B18]/12 py-6 md:grid-cols-[84px_1fr_auto] md:items-center"
                >
                  <Link
                    href={`/mythology/${myth.id}`}
                    className="h-[104px] w-[84px] overflow-hidden rounded-[4px] border border-[#1D1B18]/14 bg-[#FAF7F0] block shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={WORLD_SAMPLE_SRC[myth.id]}
                      alt={`${myth.name} print sample`}
                      className="h-full w-full object-contain block"
                    />
                  </Link>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-2xl sm:text-3xl">
                        <Link
                          href={`/mythology/${myth.id}`}
                          className="hover:text-[#9E3B24]"
                        >
                          {myth.name}
                        </Link>
                      </h3>
                      <span className="font-mono text-xs text-[#9E3B24]">
                        {figs.length} figures · {myth.questionCount} scenarios
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4E4B47] max-w-2xl">
                      {myth.description}
                    </p>
                    <p className="text-xs text-[#66635F]">
                      Figures: {figs.map((f) => f.name).join(", ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 md:flex-col md:items-end">
                    <Link
                      href={`/test/${myth.id}`}
                      className="btn-primary h-10 px-5 text-sm whitespace-nowrap"
                    >
                      Take test →
                    </Link>
                    <Link
                      href={`/mythology/${myth.id}`}
                      className="link-editorial text-xs whitespace-nowrap"
                    >
                      Browse figures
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
