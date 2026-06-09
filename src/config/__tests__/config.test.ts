import { resolveConfig } from '@/config';

describe('resolveConfig', () => {
  const baseEnv = {
    EXPO_PUBLIC_SUPABASE_URL: 'https://hosted.example.supabase.co',
    EXPO_PUBLIC_SUPABASE_ANON_KEY: 'hosted-anon-key',
    EXPO_PUBLIC_SUPABASE_URL_LOCAL: 'http://127.0.0.1:54321',
    EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL: 'local-anon-key',
    EXPO_PUBLIC_SUPABASE_URL_CUSTOM: 'https://custom.example.supabase.co',
    EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM: 'custom-anon-key',
  } as const;

  it('selects hosted profile values', () => {
    const config = resolveConfig({
      EXPO_PUBLIC_APP_PROFILE: 'hosted',
      ...baseEnv,
    });

    expect(config.profile).toBe('hosted');
    expect(config.supabase.url).toBe('https://hosted.example.supabase.co');
    expect(config.supabase.anonKey).toBe('hosted-anon-key');
  });

  it('selects local profile values', () => {
    const config = resolveConfig({
      EXPO_PUBLIC_APP_PROFILE: 'local',
      ...baseEnv,
    });

    expect(config.profile).toBe('local');
    expect(config.supabase.url).toBe('http://127.0.0.1:54321');
    expect(config.supabase.anonKey).toBe('local-anon-key');
  });

  it('throws on missing required env', () => {
    expect(() =>
      resolveConfig({
        EXPO_PUBLIC_APP_PROFILE: 'custom',
        ...baseEnv,
        EXPO_PUBLIC_SUPABASE_URL_CUSTOM: undefined,
      })
    ).toThrow('Missing required environment variable: EXPO_PUBLIC_SUPABASE_URL_CUSTOM');
  });

  it('returns a typed config object', () => {
    const config = resolveConfig({
      EXPO_PUBLIC_APP_PROFILE: 'custom',
      ...baseEnv,
    });

    expect(config).toEqual({
      profile: 'custom',
      supabase: {
        url: 'https://custom.example.supabase.co',
        anonKey: 'custom-anon-key',
      },
    });
  });
});
