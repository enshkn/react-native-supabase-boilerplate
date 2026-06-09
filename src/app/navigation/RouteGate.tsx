import { Redirect } from 'expo-router';

import { useBootstrap } from '@/app/bootstrap/useBootstrap';
import { LoadingView } from '@/shared/ui/LoadingView';

export function RouteGate() {
  const { isLoading, hasSession } = useBootstrap();

  if (isLoading) {
    return <LoadingView label="Restoring session..." />;
  }

  if (!hasSession) {
    return <Redirect href="/(public)/sign-in" />;
  }

  return <Redirect href="/(private)" />;
}
