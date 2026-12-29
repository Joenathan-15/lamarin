alter table public.profiles
  add column theme_color text,
  add column favorite_portal_ids text[] not null
    default array['jobstreet', 'linkedin', 'glints']::text[],
  add constraint profiles_theme_color_hex_check
    check (theme_color is null or theme_color ~ '^#[0-9A-Fa-f]{6}$'),
  add constraint profiles_favorite_portal_ids_max_three_check
    check (cardinality(favorite_portal_ids) <= 3);
