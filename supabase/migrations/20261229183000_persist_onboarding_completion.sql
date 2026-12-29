alter table public.profiles
  add column onboarding_completed boolean not null default false;

update public.profiles
set onboarding_completed = true;
