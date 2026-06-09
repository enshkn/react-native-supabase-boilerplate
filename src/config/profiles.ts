import type { AppEnv, AppProfile, ProfileEnvKey } from '@/config/env';
import { requireEnv } from '@/config/env';

type ProfileKeyMap = {
  url: ProfileEnvKey;
  anonKey: ProfileEnvKey;
};

const PROFILE_KEYS: Record<AppProfile, ProfileKeyMap> = {
  hosted: {
    url: 'EXPO_PUBLIC_SUPABASE_URL',
    anonKey: 'EXPO_PUBLIC_SUPABASE_ANON_KEY',
  },
  local: {
    url: 'EXPO_PUBLIC_SUPABASE_URL_LOCAL',
    anonKey: 'EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL',
  },
  custom: {
    url: 'EXPO_PUBLIC_SUPABASE_URL_CUSTOM',
    anonKey: 'EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM',
  },
};

export function resolveSupabaseProfile(env: AppEnv, profile: AppProfile) {
  const keys = PROFILE_KEYS[profile];

  return {
    url: requireEnv(env, keys.url),
    anonKey: requireEnv(env, keys.anonKey),
  } as const;
}
