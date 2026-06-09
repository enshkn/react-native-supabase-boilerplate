import { useAuthSession } from '@/features/auth/hooks/useAuthSession';

export function useBootstrap() {
  const { isLoading, session } = useAuthSession();

  return {
    isLoading,
    hasSession: Boolean(session),
  };
}
