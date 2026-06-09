import { useState } from 'react';

import { useAuthSession } from '@/features/auth/hooks/useAuthSession';
import { useCreateNoteMutation, useNotesCountQuery, useNotesQuery } from '@/features/notes/hooks/useNotes';
import { Screen } from '@/shared/ui/Screen';
import { Stack } from '@/shared/ui/Stack';
import { Text } from '@/shared/ui/Text';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { LoadingView } from '@/shared/ui/LoadingView';
import { ErrorText } from '@/shared/ui/ErrorText';

export function NotesScreen() {
  const { session, signOut } = useAuthSession();
  const [title, setTitle] = useState('');
  const notesQuery = useNotesQuery();
  const notesCountQuery = useNotesCountQuery();
  const createNoteMutation = useCreateNoteMutation();

  if (notesQuery.isPending || notesCountQuery.isPending) {
    return <LoadingView label="Loading notes..." />;
  }

  return (
    <Screen>
      <Stack gap={24}>
        <Stack>
          <Text variant="title">Notes backbone</Text>
          <Text tone="muted">{session?.user.email ?? 'Authenticated user'}</Text>
          <Text tone="muted">RPC note count: {notesCountQuery.data ?? 0}</Text>
        </Stack>
        <Input accessibilityLabel="Note title" value={title} onChangeText={setTitle} placeholder="Write a note title" />
        <ErrorText message={(notesQuery.error as Error | null)?.message ?? (createNoteMutation.error as Error | null)?.message} />
        <Button
          loading={createNoteMutation.isPending}
          onPress={async () => {
            if (!title.trim()) {
              return;
            }

            await createNoteMutation.mutateAsync({ title: title.trim() });
            setTitle('');
          }}
        >
          Create note
        </Button>
        <Stack>
          {(notesQuery.data ?? []).map((note) => (
            <Text key={note.id}>{note.title}</Text>
          ))}
        </Stack>
        <Button onPress={() => void signOut()}>Sign out</Button>
      </Stack>
    </Screen>
  );
}
