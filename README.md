# DIVINE ARCHETYPE

> *"Discover the divine force that mirrors your nature."*

**Divine Archetype** is a mythology personality discovery platform anchored in **Nigerian mythological and historical traditions**—Yoruba, Igbo, Hausa & Northern folklore, and Edo/Benin royal history—alongside seven world mythologies (Greek, Egyptian, Norse, Hindu, Chinese, Korean, and Japanese).

## Key Features

- **Flagship Nigerian Mythology Reading (18 Figures, 20 Scenarios)**: Draws across Yoruba Orishas & legends, Igbo Alusi & cultural archetypes (such as *Ikenga*), Hausa founding chronicles, historical queens, and *tatsuniya* folklore, plus Edo royal history (*Iyoba Idia*), clearly distinguishing deities, spirits, queens, founders, and folklore figures without conflating distinct traditions.
- **Individual Cultural Exploration Categories**: Dedicated archives and focused assessments for Yoruba, Igbo, and Hausa traditions, plus Edo/Benin heritage.
- **Seven World Mythologies**: Dedicated scenario-based tests, visual motifs, academic citations, and mathematical cross-mythology resonance previews for Greek, Egyptian, Norse, Hindu, Chinese, Korean, and Japanese traditions.
- **Weighted 12-Dimension Personality Scoring Engine**: Evaluates complete answer patterns across twelve dimensions using hybrid centered-cosine similarity, Euclidean proximity, top-trait signature alignment, and deterministic tie-breaking.
- **Cinematic Result Experience & 12-Axis Radar Visualization**: Personalized reasoning tied to specific pivotal answers, strengths, blind spots, leadership & decision styles, secondary matches, and scholarly references.
- **WhatsApp Status Sharing & Immutable Referral Links**:
  - Unique permanent URLs (`/result/ORUNMILA-8X29K`) that never expose quiz answers in the URL and never overwrite a friend’s result.
  - Dynamically generated **1080×1920 WhatsApp Status (9:16)** and **1080×1080 Square (1:1)** PNG cards (`/api/share-card/[slug]`).
  - Dynamic **1200×630 Open Graph** previews (`/result/[slug]/opengraph-image`).
  - Native mobile image sharing (`navigator.share` with files) plus desktop download, direct `wa.me` share, copy link, and copy caption flows.

## Architecture & Persistence

Built with **Next.js App Router (TypeScript)** and **Tailwind CSS v4**.

Server-side result persistence (`src/lib/persistence.ts`) supports three zero-PII tiers automatically:
1. **Supabase Postgres** (when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured; schema & RLS policies live in `supabase/migrations/001_initial_schema.sql`).
2. **Vercel Blob** (when `BLOB_READ_WRITE_TOKEN` is provisioned on Vercel).
3. **Local file storage** (`.data/results/`) for instant local development without external credentials.

## Local Development

```bash
npm install
npm test
npm run dev
```

## Cultural & Editorial Note

Divine Archetype is a personality exploration and cultural storytelling platform built for reflection and entertainment. It is not a religious consultation, divination service, or assignment of spiritual identity.
