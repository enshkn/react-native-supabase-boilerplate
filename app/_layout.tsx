import { Stack } from 'expo-router';

import { AppProviders } from '@/app/providers/AppProviders';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';
import { LoadingView } from '@/shared/ui/LoadingView';

function RootNavigator() {
  const { isLoading, session } = useAuthSession();

  if (isLoading) {
    return <LoadingView label="Bootstrapping app..." />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={Boolean(session)}>
        <Stack.Screen name="(private)" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(public)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
