import { Text } from '@/shared/ui/Text';

export function ErrorText({ message }: { message?: string | null }) {
  if (!message) {
    return null;
  }

  return <Text tone="danger">{message}</Text>;
}
