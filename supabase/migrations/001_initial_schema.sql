-- =============================================================================
-- DIVINE ARCHETYPE — PostgreSQL / Supabase Initial Schema & RLS Policies
-- Zero PII stored: anonymous test sessions, immutable unique result slugs,
-- and anonymous referral attribution.
-- =============================================================================

-- 1. Mythologies catalog
create table if not exists public.mythologies (
  id text primary key,
  name text not null,
  subtitle text not null,
  region text not null,
  description text not null,
  accent_hex text not null,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Personality dimensions (12 weighted axes)
create table if not exists public.personality_dimensions (
  id text primary key,
  name text not null,
  short_name text not null,
  description text not null,
  sort_order smallint not null
);

-- 3. Mythological figures (distinct classifications: Orisha, Alusi, Queen, Folklore, etc.)
create table if not exists public.mythological_figures (
  id text primary key,
  slug text not null unique,
  code text not null,
  name text not null,
  native_name text,
  mythology_id text not null references public.mythologies(id) on delete cascade,
  sub_tradition text,
  cultural_origin text not null,
  classification text not null,
  title text not null,
  short_summary text not null,
  mythological_story text not null,
  regional_variations text,
  modern_distinction text not null,
  sources jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_figures_mythology
  on public.mythological_figures (mythology_id);

create index if not exists idx_figures_sub_tradition
  on public.mythological_figures (sub_tradition)
  where sub_tradition is not null;

-- 4. Figure trait weights (normalized 0-100 across the 12 dimensions)
create table if not exists public.figure_trait_weights (
  figure_id text not null references public.mythological_figures(id) on delete cascade,
  dimension_id text not null references public.personality_dimensions(id) on delete cascade,
  weight smallint not null check (weight >= 0 and weight <= 100),
  primary key (figure_id, dimension_id)
);

-- 5. Questions
create table if not exists public.questions (
  id text primary key,
  category text not null,
  scenario_context text not null,
  prompt text not null,
  sort_order smallint not null
);

create index if not exists idx_questions_category
  on public.questions (category, sort_order);

-- 6. Answer options & dimension weights
create table if not exists public.answer_options (
  id text primary key,
  question_id text not null references public.questions(id) on delete cascade,
  option_label char(1) not null check (option_label in ('A', 'B', 'C', 'D')),
  option_text text not null,
  weights jsonb not null,
  insight_tag text not null
);

create index if not exists idx_answer_options_question
  on public.answer_options (question_id);

-- 7. Anonymous test sessions (optional server audit, no personal identifiers)
create table if not exists public.test_sessions (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  referred_by_slug text,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

-- 8. Immutable shareable test results (e.g., slug = 'ORUNMILA-8X29K')
create table if not exists public.test_results (
  slug text primary key check (slug ~ '^[A-Z0-9]{2,16}-[23456789ABCDEFGHJKMNPQRSTVWXYZ]{5}$'),
  category text not null,
  primary_figure_id text not null,
  compatibility smallint not null check (compatibility >= 0 and compatibility <= 100),
  dimension_scores jsonb not null,
  result_payload jsonb not null,
  referred_by_slug text,
  created_at timestamptz not null default now()
);

create index if not exists idx_test_results_category_created
  on public.test_results (category, created_at desc);

create index if not exists idx_test_results_referred_by
  on public.test_results (referred_by_slug)
  where referred_by_slug is not null;

-- 9. Anonymous referral attribution events
create table if not exists public.referrals (
  id bigint generated always as identity primary key,
  referrer_slug text not null,
  referred_result_slug text,
  category text not null,
  event_type text not null check (event_type in ('visit', 'started', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_referrals_referrer_slug
  on public.referrals (referrer_slug, created_at desc);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Strictly enforce read-only public catalog & immutable results; writes happen
-- exclusively via server-side Route Handlers using SUPABASE_SERVICE_ROLE_KEY.
-- =============================================================================

alter table public.mythologies enable row level security;
alter table public.personality_dimensions enable row level security;
alter table public.mythological_figures enable row level security;
alter table public.figure_trait_weights enable row level security;
alter table public.questions enable row level security;
alter table public.answer_options enable row level security;
alter table public.test_sessions enable row level security;
alter table public.test_results enable row level security;
alter table public.referrals enable row level security;

-- Public read access to reference mythology catalog
create policy "Public read mythologies"
  on public.mythologies for select
  to anon, authenticated
  using (true);

create policy "Public read personality dimensions"
  on public.personality_dimensions for select
  to anon, authenticated
  using (true);

create policy "Public read mythological figures"
  on public.mythological_figures for select
  to anon, authenticated
  using (true);

create policy "Public read figure trait weights"
  on public.figure_trait_weights for select
  to anon, authenticated
  using (true);

create policy "Public read questions"
  on public.questions for select
  to anon, authenticated
  using (true);

create policy "Public read answer options"
  on public.answer_options for select
  to anon, authenticated
  using (true);

-- Public read access for shared result links (immutable: no update/delete policies for anon/authenticated)
create policy "Public read shared results"
  on public.test_results for select
  to anon, authenticated
  using (true);

-- Note: No INSERT/UPDATE/DELETE policies are granted to anon or authenticated on
-- test_results, test_sessions, or referrals. All mutations execute securely through
-- Next.js server-side Route Handlers using the server-only service role key.
