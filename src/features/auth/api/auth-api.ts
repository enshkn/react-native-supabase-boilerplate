import type { AuthChangeEvent, Session } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase/client';
import type { AuthCredentials } from '@/features/auth/types/auth-types';

export async function signInWithPassword(credentials: AuthCredentials) {
  return supabase.auth.signInWithPassword(credentials);
}

export async function signUp(credentials: AuthCredentials) {
  return supabase.auth.signUp(credentials);
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession();

  return data.session;
}

export function onAuthStateChange(
  listener: (event: AuthChangeEvent, session: Session | null) => void
) {
  return supabase.auth.onAuthStateChange(listener);
}
