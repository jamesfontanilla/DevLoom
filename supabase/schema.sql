create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  email text not null unique,
  username text not null unique,
  full_name text not null,
  role text not null default 'Developer',
  bio text not null default '',
  headline text not null default '',
  location text not null default '',
  avatar_url text not null default '',
  resume_url text not null default '',
  website_url text not null default '',
  theme text not null default 'professional',
  stack text[] not null default '{}',
  availability text not null default 'Open to work',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  url text not null,
  icon text not null default 'link',
  position int not null default 0,
  clicks int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  image_url text not null default '',
  github_url text not null default '',
  demo_url text not null default '',
  technologies text[] not null default '{}',
  stars int not null default 0,
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.analytics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  event text not null,
  link_id uuid references public.links(id) on delete set null,
  visitor_country text not null default '',
  referrer text not null default '',
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_users_updated_at on public.users;
create trigger set_users_updated_at
before update on public.users
for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.links enable row level security;
alter table public.projects enable row level security;
alter table public.analytics enable row level security;

drop policy if exists "Public profiles are readable" on public.users;
create policy "Public profiles are readable"
on public.users
for select
using (true);

drop policy if exists "Users manage own profile" on public.users;
create policy "Users manage own profile"
on public.users
for all
using (auth.uid() = auth_user_id)
with check (auth.uid() = auth_user_id);

drop policy if exists "Public links are readable" on public.links;
create policy "Public links are readable"
on public.links
for select
using (true);

drop policy if exists "Users manage own links" on public.links;
create policy "Users manage own links"
on public.links
for all
using (
  exists (
    select 1 from public.users where public.users.id = public.links.user_id and public.users.auth_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.users where public.users.id = public.links.user_id and public.users.auth_user_id = auth.uid()
  )
);

drop policy if exists "Public projects are readable" on public.projects;
create policy "Public projects are readable"
on public.projects
for select
using (true);

drop policy if exists "Users manage own projects" on public.projects;
create policy "Users manage own projects"
on public.projects
for all
using (
  exists (
    select 1 from public.users where public.users.id = public.projects.user_id and public.users.auth_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.users where public.users.id = public.projects.user_id and public.users.auth_user_id = auth.uid()
  )
);

drop policy if exists "Users manage own analytics" on public.analytics;
create policy "Users manage own analytics"
on public.analytics
for all
using (
  exists (
    select 1 from public.users where public.users.id = public.analytics.user_id and public.users.auth_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.users where public.users.id = public.analytics.user_id and public.users.auth_user_id = auth.uid()
  )
);
