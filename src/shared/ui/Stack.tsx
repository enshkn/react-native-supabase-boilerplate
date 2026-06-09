import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

type StackProps = PropsWithChildren<{
  gap?: number;
}>;

export function Stack({ children, gap = 16 }: StackProps) {
  return <View style={[styles.stack, { gap }]}>{children}</View>;
}

const styles = StyleSheet.create({
  stack: {
    width: '100%',
  },
});
