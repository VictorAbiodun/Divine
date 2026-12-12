import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Crockford-style base32 alphabet (no I, L, O, U to avoid ambiguous characters in shared URLs)
const SLUG_ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

export function generateResultSlug(figureCode: string): string {
  const cleanCode = figureCode
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 14);
  const bytes = new Uint8Array(5);
  globalThis.crypto.getRandomValues(bytes);
  let suffix = "";
  for (let i = 0; i < 5; i++) {
    suffix += SLUG_ALPHABET[bytes[i] % SLUG_ALPHABET.length];
  }
  return `${cleanCode}-${suffix}`;
}

export function isValidResultSlug(slug: string): boolean {
  return /^[A-Z0-9]{2,16}-[23456789ABCDEFGHJKMNPQRSTVWXYZ]{5}$/.test(slug);
}

export function formatPercentage(value: number): string {
  return `${Math.round(Math.max(0, Math.min(100, value)))}%`;
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}
