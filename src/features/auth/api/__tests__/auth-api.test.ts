const mockAuth = {
  signInWithPassword: jest.fn(),
  signUp: jest.fn(),
  signOut: jest.fn(),
  getSession: jest.fn(),
  onAuthStateChange: jest.fn(),
};

jest.mock('@/lib/supabase/client', () => ({
  supabase: {
    auth: mockAuth,
  },
}));

const {
  getSession,
  onAuthStateChange,
  signInWithPassword,
  signOut,
  signUp,
} = require('@/features/auth/api/auth-api');

describe('authApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('signs in with email and password', async () => {
    mockAuth.signInWithPassword.mockResolvedValue({ data: { session: null }, error: null });

    await signInWithPassword({ email: 'test@example.com', password: 'secret123' });

    expect(mockAuth.signInWithPassword).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'secret123',
    });
  });

  it('signs up with email and password', async () => {
    mockAuth.signUp.mockResolvedValue({ data: { user: null }, error: null });

    await signUp({ email: 'test@example.com', password: 'secret123' });

    expect(mockAuth.signUp).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'secret123',
    });
  });

  it('returns the current session', async () => {
    mockAuth.getSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'token',
        },
      },
      error: null,
    });

    const result = await getSession();

    expect(result).toEqual({
      access_token: 'token',
    });
  });

  it('subscribes to auth state changes', () => {
    const listener = jest.fn();

    onAuthStateChange(listener);

    expect(mockAuth.onAuthStateChange).toHaveBeenCalledWith(listener);
  });

  it('signs out the current user', async () => {
    mockAuth.signOut.mockResolvedValue({ error: null });

    await signOut();

    expect(mockAuth.signOut).toHaveBeenCalled();
  });
});
