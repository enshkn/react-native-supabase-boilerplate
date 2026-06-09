import { useState } from 'react';
import { Link, useRouter } from 'expo-router';

import { signInWithPassword } from '@/features/auth/api/auth-api';
import { Screen } from '@/shared/ui/Screen';
import { Stack } from '@/shared/ui/Stack';
import { Text } from '@/shared/ui/Text';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { ErrorText } from '@/shared/ui/ErrorText';

export function AuthSignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    setIsSubmitting(true);
    setError(null);

    const { error: authError } = await signInWithPassword({ email, password });

    setIsSubmitting(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.replace('/(private)');
  }

  return (
    <Screen>
      <Stack gap={24}>
        <Stack>
          <Text variant="title">Sign in</Text>
          <Text tone="muted">Enter your credentials to continue to the private flow.</Text>
        </Stack>
        <Input accessibilityLabel="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input accessibilityLabel="Password" secureTextEntry value={password} onChangeText={setPassword} />
        <ErrorText message={error} />
        <Button loading={isSubmitting} onPress={handleSubmit}>
          Sign in
        </Button>
        <Text tone="muted">
          Need an account? <Link href="/(public)/sign-up">Sign up</Link>
        </Text>
      </Stack>
    </Screen>
  );
}
