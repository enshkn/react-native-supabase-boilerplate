import { getAppProfile, type AppEnv, type AppProfile } from '@/config/env';
import { resolveSupabaseProfile } from '@/config/profiles';

export type AppConfig = {
  profile: AppProfile;
  supabase: {
    url: string;
    anonKey: string;
  };
};

export function resolveConfig(env: AppEnv = process.env): AppConfig {
  const profile = getAppProfile(env);

  return {
    profile,
    supabase: resolveSupabaseProfile(env, profile),
  };
}

export const config = new Proxy({} as AppConfig, {
  get(_target, property) {
    return resolveConfig(process.env)[property as keyof AppConfig];
  },
});
