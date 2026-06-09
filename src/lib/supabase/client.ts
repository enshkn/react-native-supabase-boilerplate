import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { config, type AppConfig } from '@/config';
import { authStorage } from '@/lib/supabase/auth-storage';
import type { Database } from '@/lib/supabase/types';

export function createSupabaseClient(appConfig: AppConfig): SupabaseClient<Database> {
  return createClient<Database>(appConfig.supabase.url, appConfig.supabase.anonKey, {
    auth: {
      storage: authStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
}

let cachedClient: SupabaseClient<Database> | undefined;

export function getSupabaseClient() {
  if (!cachedClient) {
    cachedClient = createSupabaseClient(config);
  }

  return cachedClient;
}

export const supabase = new Proxy({} as SupabaseClient<Database>, {
  get(_target, property) {
    return getSupabaseClient()[property as keyof SupabaseClient<Database>];
  },
});
