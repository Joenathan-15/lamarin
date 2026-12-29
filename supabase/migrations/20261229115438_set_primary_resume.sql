create or replace function public.set_primary_resume(target_resume_id uuid)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'Sign in before selecting a primary CV.'
      using errcode = '42501';
  end if;

  update public.resumes
  set is_default = false
  where user_id = (select auth.uid())
    and is_default;

  update public.resumes
  set is_default = true
  where id = target_resume_id
    and user_id = (select auth.uid());

  if not found then
    raise exception 'CV not found or access denied.'
      using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.set_primary_resume(uuid) from public, anon;
grant execute on function public.set_primary_resume(uuid) to authenticated;
