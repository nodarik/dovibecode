-- Supabase schema for VibeCompare
-- Run in Supabase SQL editor or via CLI

create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text not null,
  logo_url text,
  price text,
  release_date date,
  link text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  tool_id uuid not null references public.tools(id) on delete cascade,
  vote_type text not null check (vote_type in ('up','down')),
  created_at timestamp with time zone not null default now(),
  unique (user_id, tool_id)
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  tool_id uuid not null references public.tools(id) on delete cascade,
  created_at timestamp with time zone not null default now(),
  unique (user_id, tool_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  tool_id uuid not null references public.tools(id) on delete cascade,
  content text not null,
  parent_id uuid references public.comments(id) on delete cascade,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  content_md text not null,
  author text,
  published_at timestamp with time zone
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamp with time zone not null default now()
);

-- Suggested indexes
create index if not exists idx_tools_slug on public.tools(slug);
create index if not exists idx_votes_tool on public.votes(tool_id);
create index if not exists idx_fav_tool on public.favorites(tool_id);
create index if not exists idx_comments_tool on public.comments(tool_id);
create index if not exists idx_blog_slug on public.blog_posts(slug);

-- Optional: View for leaderboard
create or replace view public.tools_with_vote_counts as
select t.id, t.name, t.slug, t.logo_url, t.link,
       coalesce(sum(case when v.vote_type = 'up' then 1 when v.vote_type = 'down' then -1 else 0 end),0) as total_votes
from public.tools t
left join public.votes v on v.tool_id = t.id
group by t.id;

-- RLS (example - adjust as needed)
alter table public.tools enable row level security;
alter table public.votes enable row level security;
alter table public.favorites enable row level security;
alter table public.comments enable row level security;
alter table public.blog_posts enable row level security;
alter table public.messages enable row level security;

-- Public read for tools/blog/comments
create policy if not exists "public read tools" on public.tools for select using (true);
create policy if not exists "public read posts" on public.blog_posts for select using (true);
create policy if not exists "public read comments" on public.comments for select using (true);

-- Authenticated insert/update
create policy if not exists "auth votes upsert" on public.votes for insert with check (auth.uid() = user_id);
create policy if not exists "auth votes update" on public.votes for update using (auth.uid() = user_id);
create policy if not exists "auth favorites upsert" on public.favorites for insert with check (auth.uid() = user_id);
create policy if not exists "auth favorites delete" on public.favorites for delete using (auth.uid() = user_id);
create policy if not exists "auth comments insert" on public.comments for insert with check (auth.uid() = user_id);

-- Messages: allow public insert
create policy if not exists "public messages insert" on public.messages for insert with check (true);