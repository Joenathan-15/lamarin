import type { Session } from '@supabase/supabase-js';
import { getSupabaseClient } from './supabase-client';

export async function hasStoredAuthSession() {
  const { data, error } = await getSupabaseClient().auth.getSession();

  if (error) throw error;
  return data.session !== null;
}

export async function signOutAuthenticatedUser(): Promise<void> {
  const { error } = await getSupabaseClient().auth.signOut();

  if (error) throw error;
}

export async function signInWithEmailPassword(
  email: string,
  password: string,
): Promise<Session> {
  const { data, error } = await getSupabaseClient().auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  if (!data.session)
    throw new Error('Sign-in did not return an active session.');

  return data.session;
}

export async function signUpWithEmailPassword(
  email: string,
  password: string,
): Promise<Session | null> {
  const { data, error } = await getSupabaseClient().auth.signUp({
    email,
    password,
  });

  if (error) throw error;
  return data.session;
}
