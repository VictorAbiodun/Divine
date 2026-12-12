import React from "react";
import Link from "next/link";
import { MYTHOLOGIES, NIGERIAN_TRADITIONS } from "@/data/mythologies";
import { CulturalMotif } from "@/components/ui/CulturalMotif";

export function Footer() {
  return (
    <footer className="border-t border-[#25201B] bg-[#080706] text-[#B8AE9E] safe-bottom">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand colophon */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center border border-[#C69C4E]/60 text-[#C69C4E] font-display text-base font-semibold"
              >
                DA
              </span>
              <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#F4EFE6]">
                DIVINE ARCHETYPE
              </span>
            </div>
            <p className="font-display text-lg italic text-[#D9CEBC]">
              Discover the divine force that mirrors your nature.
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#9B9080]">
              An interactive cultural discovery archive pairing modern
              multi-dimensional personality assessment with researched Nigerian
              and world mythological traditions.
            </p>
          </div>

          {/* Nigerian Traditions */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg text-[#F4EFE6]">
              Nigerian Heritage
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/test/nigerian"
                  className="text-[#C69C4E] hover:text-[#DDB66A] transition-colors"
                >
                  Nigerian Mythology Test
                </Link>
              </li>
              <li>
                <Link
                  href="/mythology/nigerian"
                  className="hover:text-[#F4EFE6] transition-colors"
                >
                  All Nigerian Figures
                </Link>
              </li>
              {NIGERIAN_TRADITIONS.map((tradition) => (
                <li key={tradition.id}>
                  <Link
                    href={`/tradition/${tradition.id}`}
                    className="hover:text-[#F4EFE6] transition-colors"
                  >
                    {tradition.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* World Mythologies */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-lg text-[#F4EFE6]">
              World Mythologies
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {MYTHOLOGIES.filter((m) => m.id !== "nigerian").map((myth) => (
                <li key={myth.id}>
                  <Link
                    href={`/mythology/${myth.id}`}
                    className="hover:text-[#F4EFE6] transition-colors"
                  >
                    {myth.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-10 text-[#C69C4E]">
          <CulturalMotif variant="nigerian" className="w-full h-5" />
        </div>

        {/* Cultural & Editorial Disclaimer */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between text-xs leading-relaxed text-[#877C6C]">
          <p className="max-w-3xl">
            <strong className="font-medium text-[#B8AE9E]">
              Cultural &amp; Editorial Note:
            </strong>{" "}
            Divine Archetype is a personality exploration and cultural
            storytelling platform created for reflection and entertainment. It
            is not a religious consultation, divination service, or assignment
            of real spiritual identity. Yoruba, Igbo, Hausa, Edo, and world
            traditions are presented as distinct cultural lineages rather than
            one interchangeable belief system.
          </p>
          <p className="shrink-0 text-[#7A7061]">
            © {new Date().getFullYear()} Divine Archetype
          </p>
        </div>
      </div>
    </footer>
  );
}
