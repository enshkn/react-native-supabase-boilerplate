import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { tokens } from '@/shared/theme/tokens';
import { Text } from '@/shared/ui/Text';

type ButtonProps = PropsWithChildren<{
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}>;

export function Button({ children, onPress, disabled, loading }: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable disabled={isDisabled} onPress={onPress} style={[styles.button, isDisabled && styles.disabled]}>
      {loading ? <ActivityIndicator color="#fff" /> : <Text>{children}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: tokens.colors.primary,
    borderRadius: tokens.radius.md,
    paddingVertical: tokens.spacing.sm,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
