import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#1D1B18]/12 bg-[#E7E3DC] text-[#1D1B18]">
      <div className="wrap py-16 lg:py-20">
        {/* Closing editorial statement */}
        <div className="flex flex-col gap-6 pb-12 border-b border-[#1D1B18]/14 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] max-w-[18ch]">
            Start with the Nigerian mythology test.
          </h2>
          <Link
            href="/test/nigerian"
            className="btn-primary h-14 px-7 text-base shrink-0 self-start md:self-auto"
          >
            <span>Take the test</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#1D1B18]">Divine Archetype</h3>
            <p className="text-sm leading-relaxed text-[#66635F] max-w-[34ch]">
              An editorial personality platform built around Nigerian cultural
              traditions and seven additional world mythologies.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#1D1B18]">Nigerian traditions</h3>
            <ul className="space-y-2 text-sm text-[#66635F]">
              <li>
                <Link href="/tradition/yoruba" className="hover:text-[#1D1B18]">
                  Yoruba tradition
                </Link>
              </li>
              <li>
                <Link href="/tradition/igbo" className="hover:text-[#1D1B18]">
                  Igbo cosmology
                </Link>
              </li>
              <li>
                <Link href="/tradition/hausa" className="hover:text-[#1D1B18]">
                  Hausa &amp; Northern folklore
                </Link>
              </li>
              <li>
                <Link href="/tradition/edo" className="hover:text-[#1D1B18]">
                  Edo &amp; Benin heritage
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#1D1B18]">World mythologies</h3>
            <ul className="space-y-2 text-sm text-[#66635F]">
              <li>
                <Link href="/mythology/greek" className="hover:text-[#1D1B18]">
                  Greek &amp; Egyptian
                </Link>
              </li>
              <li>
                <Link href="/mythology/norse" className="hover:text-[#1D1B18]">
                  Norse &amp; Hindu
                </Link>
              </li>
              <li>
                <Link href="/mythology/chinese" className="hover:text-[#1D1B18]">
                  Chinese, Korean &amp; Japanese
                </Link>
              </li>
              <li>
                <Link href="/mythologies" className="hover:text-[#1D1B18]">
                  Full mythology atlas
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#1D1B18]">Take a test</h3>
            <ul className="space-y-2 text-sm text-[#66635F]">
              <li>
                <Link href="/test/nigerian" className="hover:text-[#1D1B18]">
                  Nigerian mythology (16 scenarios)
                </Link>
              </li>
              <li>
                <Link href="/test/yoruba" className="hover:text-[#1D1B18]">
                  Focused Yoruba test
                </Link>
              </li>
              <li>
                <Link href="/test/igbo" className="hover:text-[#1D1B18]">
                  Focused Igbo test
                </Link>
              </li>
              <li>
                <Link href="/test/hausa" className="hover:text-[#1D1B18]">
                  Focused Hausa test
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Honest cultural methodology line */}
        <div className="flex flex-col gap-3 border-t border-[#1D1B18]/12 pt-6 text-[13px] leading-relaxed text-[#66635F] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Cultural personality storytelling for reflection and entertainment —
            not a religious consultation or spiritual determination.
          </p>
          <p>
            All 19 Nigerian figures &amp; 56 world figures researched from published
            historical and museum sources.
          </p>
        </div>
      </div>
    </footer>
  );
}
