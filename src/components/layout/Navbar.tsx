"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/mythology/nigerian", label: "Nigerian traditions" },
  { href: "/mythologies", label: "World mythologies" },
  { href: "/tradition/yoruba", label: "Yoruba" },
  { href: "/tradition/igbo", label: "Igbo" },
  { href: "/tradition/hausa", label: "Hausa" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-[#1D1B18]/12 bg-[#F3EFE8]">
      <div className="wrap flex h-full items-center justify-between gap-3 sm:gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2 font-display text-[18px] sm:text-[21px] tracking-[-0.015em] text-[#1D1B18] shrink-0 whitespace-nowrap"
        >
          <svg
            className="h-[22px] w-[22px] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.4" />
            <polygon
              points="12,4 16.5,12 12,20 7.5,12"
              stroke="#9E3B24"
              strokeWidth="1.4"
              fill="none"
            />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
          <span>Divine Archetype</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium transition-colors py-1 border-b-2 ${
                  active
                    ? "text-[#1D1B18] border-[#9E3B24]"
                    : "text-[#66635F] border-transparent hover:text-[#1D1B18]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/test/nigerian"
            onClick={() => setOpen(false)}
            className="btn-primary h-9 sm:h-10 px-3 sm:px-5 text-[13px] sm:text-[15px] whitespace-nowrap"
          >
            <span>Take the test</span>
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#1D1B18]/18 text-[#1D1B18] hover:bg-[#1D1B18]/5 cursor-pointer shrink-0"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-b border-[#1D1B18]/14 bg-[#F3EFE8] px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-[#1D1B18] border-b border-[#1D1B18]/10 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
