"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/mythology/nigerian", label: "Nigerian Traditions" },
  { href: "/mythologies", label: "World Mythologies" },
  { href: "/tradition/yoruba", label: "Yoruba" },
  { href: "/tradition/igbo", label: "Igbo" },
  { href: "/tradition/hausa", label: "Hausa" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 safe-top border-b border-[#25201B] bg-[#0A0908]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[#F4EFE6] focus-visible:outline-[#C69C4E]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-[#C69C4E]/60 text-[#C69C4E] font-display text-base font-semibold transition-colors group-hover:border-[#DDB66A]"
          >
            DA
          </span>
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F4EFE6]">
            DIVINE ARCHETYPE
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors duration-150",
                  active
                    ? "text-[#DDB66A] font-medium"
                    : "text-[#C9C0B1] hover:text-[#F4EFE6]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/test/nigerian"
            className="btn-tactile hidden sm:inline-flex items-center justify-center border border-[#C69C4E] bg-[#C69C4E] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#0E0C0A] hover:bg-[#DDB66A] hover:border-[#DDB66A]"
          >
            Take the Test
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="btn-tactile inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#302A23] text-[#F4EFE6]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between bg-[#0A0908] px-6 py-8 safe-bottom overflow-y-auto overscroll-contain lg:hidden"
        >
          <div className="space-y-2">
            <p className="text-xs text-[#9C8E7A] mb-4">Explore Traditions</p>
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block border-b border-[#221D18] py-4 font-display text-2xl transition-colors",
                    active ? "text-[#DDB66A]" : "text-[#F4EFE6]",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-8 space-y-4">
            <Link
              href="/test/nigerian"
              onClick={() => setMenuOpen(false)}
              className="btn-tactile flex w-full items-center justify-center bg-[#C69C4E] px-6 py-4 text-sm font-semibold tracking-[0.12em] uppercase text-[#0A0908]"
            >
              Discover Your Archetype
            </Link>
            <p className="text-xs leading-relaxed text-[#9C8E7A]">
              A cultural storytelling and personality discovery experience. Not
              a spiritual consultation or religious designation.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
