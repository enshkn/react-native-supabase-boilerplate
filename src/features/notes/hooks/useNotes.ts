import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createNote, getNotesCount, listNotes } from '@/features/notes/api/notes-api';

const NOTES_QUERY_KEY = ['notes'] as const;
const NOTES_COUNT_QUERY_KEY = ['notes-count'] as const;

export function useNotesQuery() {
  return useQuery({
    queryKey: NOTES_QUERY_KEY,
    queryFn: listNotes,
  });
}

export function useCreateNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: NOTES_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: NOTES_COUNT_QUERY_KEY }),
      ]);
    },
  });
}

export function useNotesCountQuery() {
  return useQuery({
    queryKey: NOTES_COUNT_QUERY_KEY,
    queryFn: getNotesCount,
  });
}
