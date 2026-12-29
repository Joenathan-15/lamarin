create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  preferred_name text,
  date_of_birth date,
  phone text,
  address_line_1 text,
  address_line_2 text,
  city text,
  region text,
  postal_code text,
  country text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on column public.profiles.date_of_birth is
  'Optional sensitive personal data. Collect only when needed for a CV.';

create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'My CV',
  extracted_text text not null,
  parsed_sections jsonb not null default '{}'::jsonb,
  source_file_path text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint resumes_title_not_empty check (length(trim(title)) > 0),
  constraint resumes_parsed_sections_object check (jsonb_typeof(parsed_sections) = 'object')
);

create index resumes_user_updated_at_idx
  on public.resumes (user_id, updated_at desc);

create unique index resumes_one_default_per_user_idx
  on public.resumes (user_id)
  where is_default;

alter table public.profiles enable row level security;
alter table public.resumes enable row level security;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.resumes to authenticated;

create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy "Users can create their own profile"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Users can read their own resumes"
  on public.resumes for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own resumes"
  on public.resumes for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own resumes"
  on public.resumes for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own resumes"
  on public.resumes for delete to authenticated
  using ((select auth.uid()) = user_id);

insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

create function public.create_lamarin_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_lamarin_auth_user_created
  after insert on auth.users
  for each row execute function public.create_lamarin_profile_for_new_user();

create function public.set_lamarin_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_lamarin_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_lamarin_updated_at();

create trigger set_lamarin_resumes_updated_at
  before update on public.resumes
  for each row execute function public.set_lamarin_updated_at();

revoke execute on function public.create_lamarin_profile_for_new_user()
  from public, anon, authenticated;
revoke execute on function public.set_lamarin_updated_at()
  from public, anon, authenticated;
