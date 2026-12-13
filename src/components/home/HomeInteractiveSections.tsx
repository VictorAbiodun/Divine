"use client";

import React, { useState } from "react";
import Link from "next/link";

const SAMPLE_OPTIONS = [
  {
    key: "A",
    text: "Find the root cause before making noise.",
    bars: [
      { name: "Vision & foresight", score: 90, top: true },
      { name: "Intellectual curiosity", score: 86, top: true },
      { name: "Strategic thinking", score: 78, top: false },
      { name: "Creativity & craftsmanship", score: 62, top: false },
      { name: "Justice & moral conviction", score: 58, top: false },
      { name: "Communication & diplomacy", score: 54, top: false },
    ],
  },
  {
    key: "B",
    text: "Fix the broken part myself right away.",
    bars: [
      { name: "Creativity & craftsmanship", score: 91, top: true },
      { name: "Courage & determination", score: 84, top: true },
      { name: "Ambition & achievement", score: 76, top: false },
      { name: "Strategic thinking", score: 66, top: false },
      { name: "Justice & moral conviction", score: 60, top: false },
      { name: "Vision & foresight", score: 54, top: false },
    ],
  },
  {
    key: "C",
    text: "Call it out publicly so someone answers for it.",
    bars: [
      { name: "Justice & moral conviction", score: 92, top: true },
      { name: "Leadership & authority", score: 86, top: true },
      { name: "Courage & determination", score: 80, top: false },
      { name: "Independence", score: 68, top: false },
      { name: "Strategic thinking", score: 60, top: false },
      { name: "Empathy & nurturing", score: 52, top: false },
    ],
  },
  {
    key: "D",
    text: "Check who is hurt most and protect them first.",
    bars: [
      { name: "Empathy & nurturing", score: 92, top: true },
      { name: "Communication & diplomacy", score: 85, top: true },
      { name: "Justice & moral conviction", score: 74, top: false },
      { name: "Leadership & authority", score: 64, top: false },
      { name: "Vision & foresight", score: 58, top: false },
      { name: "Adaptability", score: 55, top: false },
    ],
  },
];

export function LiveScenarioPreview() {
  const [picked, setPicked] = useState(1);
  const active = SAMPLE_OPTIONS[picked];

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#1D1B18]/20 bg-[#FAF8F3] lg:grid-cols-12">
      {/* Left interactive question pane */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6 border-b border-[#1D1B18]/12 p-6 sm:p-9 lg:border-b-0 lg:border-r">
        <div>
          <div className="flex items-center justify-between font-mono text-xs text-[#66635F]">
            <span>Nigerian mythology · Scenario 01 of 16</span>
            <span>~70 sec · No account</span>
          </div>
          <div className="mt-2.5 h-[2px] w-full bg-[#1D1B18]/10">
            <div className="h-full w-1/4 bg-[#9E3B24]" />
          </div>
        </div>

        <p className="font-display text-2xl sm:text-[28px] leading-[1.22] tracking-[-0.015em] text-[#1D1B18] max-w-[32ch]">
          Something your community relies on keeps breaking. What do you do first?
        </p>

        <div className="grid gap-2.5" role="radiogroup" aria-label="Sample scenario options">
          {SAMPLE_OPTIONS.map((opt, idx) => {
            const isSelected = idx === picked;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setPicked(idx)}
                className={`grid grid-cols-[24px_1fr] items-baseline gap-3 rounded-lg border px-4 py-3 text-left text-[15px] leading-snug transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#9E3B24] bg-[#F8F0EB] text-[#1D1B18]"
                    : "border-[#1D1B18]/13 bg-white text-[#1D1B18] hover:border-[#1D1B18]/30"
                }`}
              >
                <span
                  className={`font-mono text-xs ${
                    isSelected ? "font-medium text-[#9E3B24]" : "text-[#66635F]"
                  }`}
                >
                  {opt.key}
                </span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right live signal readout */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#F3EFE8] p-6 sm:p-9">
        <div>
          <div className="flex items-baseline justify-between border-b border-[#1D1B18]/12 pb-3">
            <h3 className="text-[15px] font-medium text-[#1D1B18]">
              Twelve-dimension signal
            </h3>
            <span className="font-mono text-xs text-[#9E3B24]">
              Try clicking A–D
            </span>
          </div>

          <div className="mt-5 grid gap-3.5">
            {active.bars.map((bar) => (
              <div key={bar.name} className="grid gap-1.5">
                <div className="flex justify-between text-[13.5px]">
                  <span className="text-[#1D1B18]">{bar.name}</span>
                  <span className="font-mono text-xs text-[#66635F]">
                    {bar.score}
                  </span>
                </div>
                <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#1D1B18]/10">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      bar.top ? "bg-[#9E3B24]" : "bg-[#1D1B18]"
                    }`}
                    style={{ width: `${bar.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#1D1B18]/12 pt-4 flex flex-col gap-3">
          <p className="text-[13px] leading-relaxed text-[#66635F]">
            Scored with cosine alignment and peak-trait overlap across all
            nineteen Nigerian figures — consistent on repeat runs, never tied to
            your name or demographics.
          </p>
          <Link
            href="/test/nigerian"
            className="link-editorial text-sm self-start"
          >
            <span>Start the full 16-scenario test</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

const TRADITION_ITEMS = [
  {
    id: "yoruba",
    title: "Yoruba tradition",
    count: "9 figures",
    summary:
      "Orishas from Ile-Ife and Oyo cosmology — Orunmila, Ogun, Sango, Obatala, Esu, Osun, Oya, Yemoja — alongside legendary queen Moremi Ajasoro.",
    href: "/tradition/yoruba",
    plates: [
      { slug: "sango", name: "Sango", meta: "Orisha · Yoruba", src: "/illustrations/nigerian/sango.svg" },
      { slug: "osun", name: "Osun", meta: "Orisha · Yoruba", src: "/illustrations/nigerian/osun.svg" },
    ],
  },
  {
    id: "igbo",
    title: "Igbo cosmology",
    count: "5 figures",
    summary:
      "Alusi forces Agwu, Amadioha, Ala/Ani and Anyanwu, distinguished carefully from Ikenga as a personal spirit-force and cultural archetype.",
    href: "/tradition/igbo",
    plates: [
      { slug: "ikenga", name: "Ikenga", meta: "Personal archetype · Igbo", src: "/illustrations/nigerian/ikenga.svg" },
      { slug: "amadioha", name: "Amadioha", meta: "Alusi · Igbo", src: "/illustrations/nigerian/amadioha.svg" },
    ],
  },
  {
    id: "hausa",
    title: "Hausa & Northern folklore",
    count: "4 figures",
    summary:
      "Historical warrior queen Sarauniya Amina, Daura sovereign Magajiya Daurama, founder Bayajidda, and the Tatsuniya trickster spider Gizo.",
    href: "/tradition/hausa",
    plates: [
      { slug: "amina", name: "Queen Amina", meta: "Warrior queen · Hausa", src: "/illustrations/nigerian/amina.svg" },
      { slug: "gizo", name: "Gizo", meta: "Folklore · Hausa", src: "/illustrations/nigerian/gizo.svg" },
    ],
  },
  {
    id: "edo",
    title: "Edo & Benin heritage",
    count: "1 figure",
    summary:
      "Iyoba Idia, first Queen Mother of the Benin Kingdom — diplomat, strategist and patron of sixteenth-century Benin royal court art.",
    href: "/tradition/edo",
    plates: [
      { slug: "idia", name: "Iyoba Idia", meta: "Queen Mother · Edo/Benin", src: "/illustrations/nigerian/idia.svg" },
      { slug: "moremi", name: "Moremi Ajasoro", meta: "Legendary queen · Ile-Ife", src: "/illustrations/nigerian/moremi.svg" },
    ],
  },
];

export function TraditionsPeekSection() {
  const [activeId, setActiveId] = useState("yoruba");
  const current =
    TRADITION_ITEMS.find((t) => t.id === activeId) ?? TRADITION_ITEMS[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-5 border-t border-[#F3EFE8]/16">
        {TRADITION_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setActiveId(item.id)}
              className={`w-full text-left grid gap-1.5 py-5 border-b border-[#F3EFE8]/16 transition-all cursor-pointer ${
                isActive
                  ? "pl-4 border-l-2 border-l-[#F3EFE8] text-[#F3EFE8]"
                  : "text-[#A19D97] hover:text-[#F3EFE8]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[26px] leading-tight tracking-[-0.015em] text-[#F3EFE8]">
                  {item.title}
                </h3>
                <span className="font-mono text-xs shrink-0">
                  {item.count}
                </span>
              </div>
              <p className="text-[14.5px] leading-relaxed max-w-[44ch]">
                {item.summary}
              </p>
            </button>
          );
        })}

        <div className="pt-6">
          <Link
            href={current.href}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F3EFE8] border-b border-[#F3EFE8]/40 pb-0.5 hover:border-[#F3EFE8]"
          >
            <span>Explore {current.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="lg:col-span-6 lg:col-start-7 rounded-xl border border-[#F3EFE8]/14 bg-[#292724] p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {current.plates.map((plate) => (
            <Link
              key={plate.slug}
              href={`/archetype/${plate.slug}`}
              className="group grid gap-2.5"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#FAF7F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={plate.src}
                  alt={`${plate.name} handcrafted print plate`}
                  className="h-full w-full object-contain block transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 text-sm text-[#F3EFE8]">
                <span className="font-medium">{plate.name}</span>
                <span className="font-mono text-[11.5px] text-[#A19D97]">
                  {plate.meta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
