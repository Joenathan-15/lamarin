import { getSupabaseClient } from './supabase-client';
import { defaultFavoritePortalIds, jobPortals } from '../utils/job-portals';

export type UserPreferences = {
  themeColor: string | null;
  favoritePortalIds: string[];
  onboardingCompleted: boolean;
};

async function getAuthenticatedUserId() {
  const { data, error } = await getSupabaseClient().auth.getUser();

  if (error) throw error;
  if (!data.user) throw new Error('Sign in before saving your preferences.');

  return data.user.id;
}

export async function loadUserPreferences(): Promise<UserPreferences> {
  const userId = await getAuthenticatedUserId();
  const { data, error } = await getSupabaseClient()
    .from('profiles')
    .select('theme_color, favorite_portal_ids, onboarding_completed')
    .eq('id', userId)
    .single();

  if (error) throw error;

  const savedPortalIds = data.favorite_portal_ids;
  const candidatePortalIds: string[] = Array.isArray(savedPortalIds)
    ? savedPortalIds.filter(
        (portalId): portalId is string => typeof portalId === 'string',
      )
    : [...defaultFavoritePortalIds];
  const favoritePortalIds = [...new Set(candidatePortalIds)]
    .filter((portalId) => jobPortals.some((portal) => portal.id === portalId))
    .slice(0, 3);

  return {
    themeColor: data.theme_color,
    favoritePortalIds,
    onboardingCompleted: data.onboarding_completed,
  };
}

export async function saveUserThemeColor(themeColor: string | null) {
  if (themeColor && !/^#[0-9a-f]{6}$/i.test(themeColor)) {
    throw new Error('Theme color must be a six-digit hex color.');
  }

  const userId = await getAuthenticatedUserId();
  const { error } = await getSupabaseClient()
    .from('profiles')
    .update({ theme_color: themeColor })
    .eq('id', userId);

  if (error) throw error;
}

export async function saveFavoritePortalIds(portalIds: string[]) {
  const uniquePortalIds = [...new Set(portalIds)];
  const hasUnknownPortal = uniquePortalIds.some(
    (portalId) => !jobPortals.some((portal) => portal.id === portalId),
  );

  if (uniquePortalIds.length > 3 || hasUnknownPortal) {
    throw new Error('Choose up to three valid job portals.');
  }

  const userId = await getAuthenticatedUserId();
  const { error } = await getSupabaseClient()
    .from('profiles')
    .update({ favorite_portal_ids: uniquePortalIds })
    .eq('id', userId);

  if (error) throw error;
}

export async function markUserOnboardingCompleted() {
  const userId = await getAuthenticatedUserId();
  const { error } = await getSupabaseClient()
    .from('profiles')
    .update({ onboarding_completed: true })
    .eq('id', userId);

  if (error) throw error;
}
