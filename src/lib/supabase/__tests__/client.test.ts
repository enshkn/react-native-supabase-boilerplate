import { createClient } from '@supabase/supabase-js';

import { createSupabaseClient } from '@/lib/supabase/client';

jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({ auth: {} })),
}));

describe('createSupabaseClient', () => {
  it('creates a client with the selected config', () => {
    createSupabaseClient({
      profile: 'hosted',
      supabase: {
        url: 'https://project.supabase.co',
        anonKey: 'anon-key',
      },
    });

    expect(createClient).toHaveBeenCalledWith(
      'https://project.supabase.co',
      'anon-key',
      expect.objectContaining({
        auth: expect.any(Object),
      })
    );
  });

  it('enables persisted auth session', () => {
    createSupabaseClient({
      profile: 'hosted',
      supabase: {
        url: 'https://project.supabase.co',
        anonKey: 'anon-key',
      },
    });

    expect(createClient).toHaveBeenLastCalledWith(
      expect.any(String),
      expect.any(String),
      expect.objectContaining({
        auth: expect.objectContaining({
          storage: localStorage,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
        }),
      })
    );
  });
});
