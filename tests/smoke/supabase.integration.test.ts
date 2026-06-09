import { createNote, getNotesCount, listNotes } from '@/features/notes/api/notes-api';
import { getSession, signInWithPassword, signOut } from '@/features/auth/api/auth-api';
import { resolveConfig } from '@/config';

const requiredEnv = [
  'EXPO_PUBLIC_APP_PROFILE',
  'EXPO_PUBLIC_SUPABASE_URL',
  'EXPO_PUBLIC_SUPABASE_ANON_KEY',
] as const;

describe('supabase smoke', () => {
  const missingEnv = requiredEnv.filter((key) => !process.env[key]);

  if (missingEnv.length > 0) {
    it('requires real Supabase environment variables', () => {
      throw new Error(
        `Missing required smoke-test environment variables: ${missingEnv.join(', ')}`
      );
    });

    return;
  }

  it('connects through the selected profile and exercises auth + notes + rpc', async () => {
    const config = resolveConfig(process.env);

    expect(config.supabase.url).toBeTruthy();
    expect(config.supabase.anonKey).toBeTruthy();

    await expect(getSession()).resolves.not.toBeUndefined();

    if (process.env.SMOKE_TEST_EMAIL && process.env.SMOKE_TEST_PASSWORD) {
      await signInWithPassword({
        email: process.env.SMOKE_TEST_EMAIL,
        password: process.env.SMOKE_TEST_PASSWORD,
      });
    }

    await expect(listNotes()).resolves.toBeInstanceOf(Array);
    await expect(getNotesCount()).resolves.toEqual(expect.any(Number));

    if (process.env.SMOKE_TEST_ALLOW_WRITE === 'true') {
      await expect(
        createNote({
          title: `Smoke note ${new Date().toISOString()}`,
        })
      ).resolves.toBeTruthy();
    }

    await signOut();
  });
});
