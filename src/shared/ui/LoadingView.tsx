import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { tokens } from '@/shared/theme/tokens';
import { Text } from '@/shared/ui/Text';

export function LoadingView({ label = 'Loading...' }: { label?: string }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={tokens.colors.accent} />
      <Text tone="muted">{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    backgroundColor: tokens.colors.background,
  },
});
