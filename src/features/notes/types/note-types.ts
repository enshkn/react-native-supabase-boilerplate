import type { Database } from '@/lib/supabase/types';

export type Note = Database['public']['Tables']['notes']['Row'];

export type CreateNoteInput = {
  title: string;
};
