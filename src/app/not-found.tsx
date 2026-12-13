import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100svh-72px)] flex items-center justify-center bg-[#F3EFE8] px-6 py-20 text-center">
      <div className="max-w-md space-y-5">
        <p className="font-mono text-xs text-[#9E3B24]">404 · Page not found</p>
        <h1 className="font-display text-4xl sm:text-5xl leading-tight tracking-[-0.02em] text-[#1D1B18]">
          That record isn’t in the archive.
        </h1>
        <p className="text-sm leading-relaxed text-[#66635F]">
          The result link or figure page may have moved. You can start a fresh
          Nigerian mythology test or browse the full atlas below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/test/nigerian" className="btn-primary h-11 px-6 text-sm">
            Take the test →
          </Link>
          <Link href="/" className="btn-secondary h-11 px-5 text-sm">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
