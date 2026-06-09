import { supabase } from '@/lib/supabase/client';
import type { CreateNoteInput, Note } from '@/features/notes/types/note-types';
import type { Database } from '@/lib/supabase/types';

export async function listNotes(): Promise<Note[]> {
  const notesTable = supabase.from('notes') as any;
  const { data, error } = await notesTable.select('*').order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function createNote(input: CreateNoteInput): Promise<Note | null> {
  const payload: Database['public']['Tables']['notes']['Insert'] = { title: input.title };
  const notesTable = supabase.from('notes') as any;
  const { data, error } = await notesTable.insert(payload).select().single();

  if (error) {
    throw error;
  }

  return data;
}

export async function getNotesCount(): Promise<number> {
  const { data, error } = await supabase.rpc('get_notes_count');

  if (error) {
    throw error;
  }

  return data ?? 0;
}
