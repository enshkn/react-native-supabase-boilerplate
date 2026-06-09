export type AppProfile = 'hosted' | 'local' | 'custom';

export type AppEnv = Partial<Record<string, string | undefined>>;

export type ProfileEnvKey =
  | 'EXPO_PUBLIC_SUPABASE_URL'
  | 'EXPO_PUBLIC_SUPABASE_ANON_KEY'
  | 'EXPO_PUBLIC_SUPABASE_URL_LOCAL'
  | 'EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL'
  | 'EXPO_PUBLIC_SUPABASE_URL_CUSTOM'
  | 'EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM';

const PROFILES = ['hosted', 'local', 'custom'] as const satisfies readonly AppProfile[];

export function getAppProfile(env: AppEnv): AppProfile {
  const rawProfile = env.EXPO_PUBLIC_APP_PROFILE ?? 'hosted';

  if (PROFILES.includes(rawProfile as AppProfile)) {
    return rawProfile as AppProfile;
  }

  throw new Error(
    `Unsupported EXPO_PUBLIC_APP_PROFILE "${rawProfile}". Expected hosted, local, or custom.`
  );
}

export function requireEnv(env: AppEnv, key: ProfileEnvKey): string {
  const value = env[key];

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}
