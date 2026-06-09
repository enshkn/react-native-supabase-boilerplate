import type { PropsWithChildren } from 'react';
import { StyleSheet, Text as RNText } from 'react-native';

import { tokens } from '@/shared/theme/tokens';

type TextProps = PropsWithChildren<{
  variant?: 'title' | 'heading' | 'body' | 'caption';
  tone?: 'default' | 'muted' | 'danger';
}>;

export function Text({ children, variant = 'body', tone = 'default' }: TextProps) {
  return <RNText style={[styles.base, styles[variant], styles[tone]]}>{children}</RNText>;
}

const styles = StyleSheet.create({
  base: {
    color: tokens.colors.text,
  },
  title: {
    fontSize: tokens.typography.title,
    fontWeight: '700',
  },
  heading: {
    fontSize: tokens.typography.heading,
    fontWeight: '600',
  },
  body: {
    fontSize: tokens.typography.body,
  },
  caption: {
    fontSize: tokens.typography.caption,
  },
  default: {
    color: tokens.colors.text,
  },
  muted: {
    color: tokens.colors.mutedText,
  },
  danger: {
    color: tokens.colors.danger,
  },
});
