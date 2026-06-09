import type { ComponentProps } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { tokens } from '@/shared/theme/tokens';

export function Input(props: ComponentProps<typeof TextInput>) {
  return <TextInput placeholderTextColor={tokens.colors.mutedText} style={styles.input} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    fontSize: tokens.typography.body,
    color: tokens.colors.text,
  },
});
