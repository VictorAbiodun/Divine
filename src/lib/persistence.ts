import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { put, head } from "@vercel/blob";
import type { StoredTestResult } from "./types";
import { isValidResultSlug } from "./utils";

// Lightweight hot-instance cache (never treated as sole durable store)
const memoryCache = new Map<string, StoredTestResult>();
const MAX_CACHE_ENTRIES = 250;

function cacheResult(result: StoredTestResult) {
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  memoryCache.set(result.slug, result);
}

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function hasBlobStorage(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getLocalDataDir(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "divine-archetype-data");
  }
  return path.join(process.cwd(), ".data");
}

async function saveToLocalDisk(result: StoredTestResult): Promise<void> {
  const dir = path.join(getLocalDataDir(), "results");
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, `${result.slug}.json`);
  await fs.writeFile(filePath, JSON.stringify(result, null, 2), "utf-8");
}

async function loadFromLocalDisk(
  slug: string,
): Promise<StoredTestResult | null> {
  try {
    const filePath = path.join(getLocalDataDir(), "results", `${slug}.json`);
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as StoredTestResult;
  } catch {
    return null;
  }
}

export async function saveTestResult(
  result: StoredTestResult,
): Promise<{ storage: "supabase" | "vercel-blob" | "local" }> {
  if (!isValidResultSlug(result.slug)) {
    throw new Error("Invalid result slug format.");
  }

  cacheResult(result);

  // 1. Prefer Supabase Postgres when configured
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("test_results").insert({
      slug: result.slug,
      category: result.category,
      primary_figure_id: result.primaryFigureId,
      compatibility: result.primaryMatch.compatibility,
      dimension_scores: result.dimensionScores,
      result_payload: result,
      referred_by_slug: result.referredBy ?? null,
      created_at: result.createdAt,
    });

    if (!error) {
      if (result.referredBy && isValidResultSlug(result.referredBy)) {
        await recordReferralEvent({
          referrerSlug: result.referredBy,
          referredResultSlug: result.slug,
          category: result.category,
          eventType: "completed",
        });
      }
      return { storage: "supabase" };
    }
    console.error("[persistence] Supabase insert failed, falling back:", error.message);
  }

  // 2. Vercel Blob durable JSON storage when configured on Vercel
  if (hasBlobStorage()) {
    try {
      await put(`results/${result.slug}.json`, JSON.stringify(result), {
        access: "public",
        addRandomSuffix: false,
        contentType: "application/json",
        cacheControlMaxAge: 31536000,
      });

      if (result.referredBy && isValidResultSlug(result.referredBy)) {
        await recordReferralEvent({
          referrerSlug: result.referredBy,
          referredResultSlug: result.slug,
          category: result.category,
          eventType: "completed",
        });
      }
      return { storage: "vercel-blob" };
    } catch (err) {
      console.error("[persistence] Vercel Blob put failed, falling back:", err);
    }
  }

  // 3. Local filesystem store (dev / fallback)
  await saveToLocalDisk(result);
  if (result.referredBy && isValidResultSlug(result.referredBy)) {
    await recordReferralEvent({
      referrerSlug: result.referredBy,
      referredResultSlug: result.slug,
      category: result.category,
      eventType: "completed",
    });
  }
  return { storage: "local" };
}

export async function getTestResultBySlug(
  rawSlug: string,
): Promise<StoredTestResult | null> {
  const slug = rawSlug.toUpperCase().trim();
  if (!isValidResultSlug(slug)) return null;

  const cached = memoryCache.get(slug);
  if (cached) return cached;

  // 1. Supabase Postgres
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("test_results")
      .select("result_payload")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data?.result_payload) {
      const parsed = data.result_payload as StoredTestResult;
      cacheResult(parsed);
      return parsed;
    }
  }

  // 2. Vercel Blob
  if (hasBlobStorage()) {
    try {
      const blobMeta = await head(`results/${slug}.json`);
      if (blobMeta?.url) {
        const res = await fetch(blobMeta.url, { next: { revalidate: 3600 } });
        if (res.ok) {
          const parsed = (await res.json()) as StoredTestResult;
          cacheResult(parsed);
          return parsed;
        }
      }
    } catch {
      // Not found in Blob store — fall through cleanly
    }
  }

  // 3. Local filesystem
  const local = await loadFromLocalDisk(slug);
  if (local) {
    cacheResult(local);
    return local;
  }

  return null;
}

export interface ReferralEventInput {
  referrerSlug: string;
  referredResultSlug?: string;
  category: string;
  eventType: "visit" | "started" | "completed";
}

export async function recordReferralEvent(
  event: ReferralEventInput,
): Promise<void> {
  if (!isValidResultSlug(event.referrerSlug)) return;

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from("referrals").insert({
        referrer_slug: event.referrerSlug,
        referred_result_slug: event.referredResultSlug ?? null,
        category: event.category,
        event_type: event.eventType,
        created_at: new Date().toISOString(),
      });
      return;
    } catch (err) {
      console.error("[referrals] Supabase insert failed:", err);
    }
  }

  if (hasBlobStorage()) {
    try {
      const key = `referrals/${event.referrerSlug}/${Date.now()}-${event.eventType}.json`;
      await put(
        key,
        JSON.stringify({ ...event, createdAt: new Date().toISOString() }),
        {
          access: "public",
          addRandomSuffix: true,
          contentType: "application/json",
        },
      );
      return;
    } catch {
      // non-fatal
    }
  }

  try {
    const dir = path.join(getLocalDataDir(), "referrals");
    await fs.mkdir(dir, { recursive: true });
    const logPath = path.join(dir, `${event.referrerSlug}.ndjson`);
    await fs.appendFile(
      logPath,
      `${JSON.stringify({ ...event, createdAt: new Date().toISOString() })}\n`,
      "utf-8",
    );
  } catch {
    // non-fatal analytics fallback
  }
}
