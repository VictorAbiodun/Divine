import React from "react";
import Link from "next/link";
import { MYTHOLOGIES } from "@/data/mythologies";
import { FIGURES_BY_MYTHOLOGY } from "@/data/figures";
import {
  LiveScenarioPreview,
  TraditionsPeekSection,
} from "@/components/home/HomeInteractiveSections";

const FEATURED_FIGURES = [
  {
    slug: "orunmila",
    name: "Orunmila",
    meta: "Yoruba · Orisha",
    line: "Ifa divination, pattern recognition, patience and long-range counsel.",
    src: "/illustrations/nigerian/orunmila.svg",
  },
  {
    slug: "ikenga",
    name: "Ikenga",
    meta: "Igbo · Personal archetype",
    line: "Personal enterprise, industry, self-mastery and earned accomplishment.",
    src: "/illustrations/nigerian/ikenga.svg",
  },
  {
    slug: "daurama",
    name: "Queen Daurama",
    meta: "Hausa · Legendary queen",
    line: "Constitutional statesmanship, institutional continuity and calm alliance-building.",
    src: "/illustrations/nigerian/daurama.svg",
  },
  {
    slug: "idia",
    name: "Iyoba Idia",
    meta: "Edo / Benin · Queen Mother",
    line: "Strategic foresight, political courage and enduring cultural stewardship.",
    src: "/illustrations/nigerian/idia.svg",
  },
];

const WORLD_THUMBS: Record<string, string> = {
  greek: "/illustrations/world/athena.svg",
  egyptian: "/illustrations/world/thoth.svg",
  norse: "/illustrations/world/odin.svg",
  hindu: "/illustrations/world/saraswati.svg",
  chinese: "/illustrations/world/sun-wukong.svg",
  korean: "/illustrations/world/dangun.svg",
  japanese: "/illustrations/world/amaterasu.svg",
};

export default function HomePage() {
  const worldMythologies = MYTHOLOGIES.filter((m) => m.id !== "nigerian");

  return (
    <div className="bg-[#F3EFE8] text-[#1D1B18]">
      {/* ===================================================================
          SCREEN 1 — HERO TRIPTYCH (3-column editorial collage)
      =================================================================== */}
      <section className="min-h-[calc(100svh-72px)] flex items-center py-10 lg:py-12">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left column: Plain direct H1 + single crisp fact */}
            <div className="lg:col-span-3 space-y-4">
              <h1 className="font-display text-[42px] sm:text-[50px] lg:text-[54px] leading-[1.03] tracking-[-0.025em] text-[#1D1B18]">
                Nigerian mythology personality test
              </h1>
              <p className="text-[16px] leading-[1.55] text-[#66635F] max-w-[30ch]">
                Sixteen quick scenarios across Yoruba, Igbo, Hausa and Edo
                traditions — plus seven world mythologies.
              </p>
            </div>

            {/* Center column: Four handcrafted editorial print plates */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-[560px] mx-auto">
                <Link
                  href="/archetype/orunmila"
                  className="group aspect-[4/5] overflow-hidden rounded-[6px] border border-[#1D1B18]/12 bg-[#FAF7F0] shadow-[0_14px_34px_-22px_rgba(29,27,24,0.34)] lg:translate-y-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/nigerian/orunmila.svg"
                    alt="Orunmila Yoruba Opon Ifa woodcut plate"
                    className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <Link
                  href="/archetype/amina"
                  className="group aspect-[4/5] overflow-hidden rounded-[6px] border border-[#1D1B18]/12 bg-[#FAF7F0] shadow-[0_14px_34px_-22px_rgba(29,27,24,0.34)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/nigerian/amina.svg"
                    alt="Queen Amina Hausa Zazzau woodcut plate"
                    className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <Link
                  href="/archetype/ikenga"
                  className="group aspect-[4/5] overflow-hidden rounded-[6px] border border-[#1D1B18]/12 bg-[#FAF7F0] shadow-[0_14px_34px_-22px_rgba(29,27,24,0.34)] lg:translate-y-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/nigerian/ikenga.svg"
                    alt="Ikenga Igbo Uli woodcut plate"
                    className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <Link
                  href="/archetype/idia"
                  className="group aspect-[4/5] overflow-hidden rounded-[6px] border border-[#1D1B18]/12 bg-[#FAF7F0] shadow-[0_14px_34px_-22px_rgba(29,27,24,0.34)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/nigerian/idia.svg"
                    alt="Iyoba Idia Benin ivory relief plate"
                    className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Single consistent primary CTA + quiet browse link */}
            <div className="lg:col-span-3 flex flex-col items-stretch lg:items-end gap-4">
              <Link
                href="/test/nigerian"
                className="btn-primary h-[60px] px-7 text-[17px] w-full lg:w-auto"
              >
                <span>Take the test</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/mythology/nigerian"
                className="link-editorial text-[15px] text-[#66635F] self-center lg:self-end"
              >
                <span>Browse all 19 figures</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCREEN 2 — LIVE SCENARIO PREVIEW (Surface ground #E7E3DC)
      =================================================================== */}
      <section className="border-t border-[#1D1B18]/10 bg-[#E7E3DC] py-20 lg:py-24">
        <div className="wrap space-y-10">
          <div className="max-w-[720px] space-y-3">
            <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em]">
              Sixteen quick scenarios, not personality labels
            </h2>
            <p className="text-[18px] leading-[1.5] text-[#4E4B47]">
              Short everyday choices that take about a minute — every tap weights
              twelve dimensions at once so no answer points straight to one figure.
            </p>
          </div>

          <LiveScenarioPreview />
        </div>
      </section>

      {/* ===================================================================
          SCREEN 3 — FOUR NIGERIAN TRADITIONS (The single dark contrast band)
      =================================================================== */}
      <section className="bg-[#1D1B18] text-[#F3EFE8] py-20 lg:py-24">
        <div className="wrap space-y-10">
          <div className="max-w-[720px] space-y-3">
            <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em] text-[#F3EFE8]">
              Four Nigerian traditions, kept distinct
            </h2>
            <p className="text-[18px] leading-[1.5] text-[#C8C3BC]">
              Orishas, Alusi, historical queens and folklore characters each stay
              inside their own documented cultural history.
            </p>
          </div>

          <TraditionsPeekSection />
        </div>
      </section>

      {/* ===================================================================
          SCREEN 4 — FEATURED NIGERIAN FIGURES (Open museum exhibition tiles)
      =================================================================== */}
      <section className="bg-[#F3EFE8] py-20 lg:py-24">
        <div className="wrap space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[680px] space-y-3">
              <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em]">
                Nineteen figures from regional history
              </h2>
              <p className="text-[18px] leading-[1.5] text-[#66635F]">
                Every result includes traditional spellings, domains, regional
                context and published scholarship.
              </p>
            </div>
            <Link
              href="/mythology/nigerian"
              className="link-editorial text-[15px] shrink-0 self-start sm:self-auto"
            >
              <span>View all 19 figures</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_FIGURES.map((fig) => (
              <Link
                key={fig.slug}
                href={`/archetype/${fig.slug}`}
                className="group flex flex-col gap-3.5"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[6px] bg-[#FAF7F0] border border-[#1D1B18]/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={fig.src}
                    alt={`${fig.name} editorial print plate`}
                    className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl leading-tight tracking-[-0.015em] text-[#1D1B18] group-hover:text-[#9E3B24] transition-colors">
                    {fig.name}
                  </h3>
                  <p className="font-mono text-[11.5px] text-[#9E3B24] mt-1">
                    {fig.meta}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#66635F] mt-1.5">
                    {fig.line}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCREEN 5 — WHATSAPP STATUS 9:16 CARD SPLIT (Surface ground #E7E3DC)
      =================================================================== */}
      <section className="border-t border-[#1D1B18]/10 bg-[#E7E3DC] py-20 lg:py-24">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em]">
                A result built for WhatsApp Status
              </h2>
              <p className="text-[17px] leading-[1.55] text-[#4E4B47]">
                Finish the test and receive a permanent result link plus a crisp
                9:16 portrait print card ready for WhatsApp Status.
              </p>

              <ul className="divide-y divide-[#1D1B18]/12 border-y border-[#1D1B18]/12 text-[15px] text-[#4E4B47]">
                <li className="py-3.5">
                  <strong className="block font-medium text-[#1D1B18] mb-0.5">
                    Grounded in your own answers
                  </strong>
                  Explains which specific choices led to your match, your blind
                  spots and two closest secondary figures.
                </li>
                <li className="py-3.5">
                  <strong className="block font-medium text-[#1D1B18] mb-0.5">
                    Friends preview, then take their own
                  </strong>
                  Your unique URL never gets overwritten when a friend clicks
                  through from your Status.
                </li>
                <li className="py-3.5">
                  <strong className="block font-medium text-[#1D1B18] mb-0.5">
                    Honest native sharing
                  </strong>
                  Uses mobile share sheets where supported, with instant PNG
                  download and invite text everywhere else.
                </li>
              </ul>

              <div>
                <Link
                  href="/test/nigerian"
                  className="btn-primary h-12 px-6 text-[15px]"
                >
                  <span>Take the test</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 gap-6 sm:grid-cols-[270px_1fr] sm:items-center">
              {/* Sample 9:16 WhatsApp Status print card */}
              <div className="mx-auto w-full max-w-[270px] aspect-[9/16] rounded-[14px] bg-[#1D1B18] text-[#F3EFE8] p-5 flex flex-col justify-between border border-[#1D1B18]/20">
                <div className="flex justify-between font-mono text-[10px] text-[#A19D97]">
                  <span>DIVINE ARCHETYPE</span>
                  <span>YORUBA · ORISHA</span>
                </div>
                <div className="my-2 aspect-[4/5] overflow-hidden rounded-[6px] bg-[#FAF7F0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/nigerian/orunmila.svg"
                    alt="Sample Orunmila 9:16 WhatsApp Status card"
                    className="h-full w-full object-contain block"
                  />
                </div>
                <div>
                  <div className="font-display text-[26px] leading-tight text-[#F3EFE8]">
                    Orunmila
                  </div>
                  <div className="text-xs text-[#D6C8B6] mt-1">
                    The Keeper of Foresight · 91% alignment
                  </div>
                </div>
                <div className="mt-2 pt-2.5 border-t border-[#F3EFE8]/16 font-mono text-[10px] text-[#A19D97] flex justify-between">
                  <span>/result/ORUNMILA-8X29K</span>
                  <span>Take yours →</span>
                </div>
              </div>

              {/* Companion explanation card */}
              <div className="rounded-xl border border-[#1D1B18]/18 bg-[#FAF8F3] p-6 space-y-4">
                <h3 className="font-display text-[22px] text-[#1D1B18]">
                  Why you matched Orunmila
                </h3>
                <p className="border-l-2 border-[#9E3B24] pl-3.5 text-sm leading-relaxed text-[#4E4B47]">
                  Across sixteen scenarios, you paused to trace root causes
                  before speaking — choosing counsel and durable repair over
                  haste.
                </p>
                <div className="divide-y divide-[#1D1B18]/10 border-t border-[#1D1B18]/12 pt-2 text-[13.5px]">
                  <div className="flex justify-between py-2">
                    <span className="text-[#66635F]">Secondary match</span>
                    <span className="font-mono text-xs text-[#1D1B18]">
                      Agwu (Igbo) · 84%
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#66635F]">Third match</span>
                    <span className="font-mono text-xs text-[#1D1B18]">
                      Obatala (Yoruba) · 80%
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#66635F]">Greek counterpart</span>
                    <span className="font-mono text-xs text-[#1D1B18]">
                      Athena
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#66635F]">Egyptian counterpart</span>
                    <span className="font-mono text-xs text-[#1D1B18]">
                      Thoth
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCREEN 6 — SEVEN WORLD MYTHOLOGIES LEDGER (Clean hairline rows)
      =================================================================== */}
      <section className="bg-[#F3EFE8] py-20 lg:py-24">
        <div className="wrap space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[680px] space-y-3">
              <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em]">
                Seven more world mythologies
              </h2>
              <p className="text-[18px] leading-[1.5] text-[#66635F]">
                Each tradition runs its own quick twelve-scenario test with
                distinct printmaking plates and published sources.
              </p>
            </div>
            <Link
              href="/mythologies"
              className="link-editorial text-[15px] shrink-0 self-start sm:self-auto"
            >
              <span>Open full atlas</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="border-t border-[#1D1B18]/14">
            {worldMythologies.map((myth) => {
              const figs = FIGURES_BY_MYTHOLOGY[myth.id];
              const previewNames = figs
                .slice(0, 7)
                .map((f) => f.name)
                .join(", ");
              return (
                <div
                  key={myth.id}
                  className="grid grid-cols-[44px_1fr_auto] lg:grid-cols-[44px_220px_1fr_92px_124px] items-center gap-4 lg:gap-6 border-b border-[#1D1B18]/12 py-3.5"
                >
                  <Link
                    href={`/mythology/${myth.id}`}
                    className="h-[52px] w-[42px] overflow-hidden rounded-[3px] border border-[#1D1B18]/14 bg-[#FAF7F0] block shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={WORLD_THUMBS[myth.id]}
                      alt={`${myth.name} print sample`}
                      className="h-full w-full object-contain block"
                    />
                  </Link>
                  <Link
                    href={`/mythology/${myth.id}`}
                    className="font-display text-[22px] tracking-[-0.015em] text-[#1D1B18] hover:text-[#9E3B24] transition-colors"
                  >
                    {myth.name}
                  </Link>
                  <p className="hidden lg:block text-[14.5px] text-[#66635F] truncate">
                    {previewNames}
                  </p>
                  <span className="hidden lg:block text-right font-mono text-xs text-[#66635F]">
                    {figs.length} figures
                  </span>
                  <Link
                    href={`/test/${myth.id}`}
                    className="text-right text-[14.5px] font-medium text-[#9E3B24] hover:underline whitespace-nowrap"
                  >
                    Start test →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
