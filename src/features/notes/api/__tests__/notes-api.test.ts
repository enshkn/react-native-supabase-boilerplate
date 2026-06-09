const mockSelect = jest.fn();
const mockOrder = jest.fn();
const mockInsert = jest.fn();
const mockSingle = jest.fn();
const mockRpc = jest.fn();

jest.mock('@/lib/supabase/client', () => ({
  supabase: {
    from: jest.fn(() => ({
      select: mockSelect,
      insert: mockInsert,
    })),
    rpc: mockRpc,
  },
}));

mockSelect.mockReturnValue({
  order: mockOrder,
});

mockInsert.mockReturnValue({
  select: jest.fn(() => ({
    single: mockSingle,
  })),
});

const { createNote, getNotesCount, listNotes } = require('@/features/notes/api/notes-api');

describe('notesApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSelect.mockReturnValue({
      order: mockOrder,
    });
    mockInsert.mockReturnValue({
      select: jest.fn(() => ({
        single: mockSingle,
      })),
    });
  });

  it('reads notes for the current user', async () => {
    mockOrder.mockResolvedValue({
      data: [
        {
          id: '1',
          user_id: 'user-1',
          title: 'My note',
          created_at: '2026-06-09T00:00:00.000Z',
        },
      ],
      error: null,
    });

    const result = await listNotes();

    expect(result).toHaveLength(1);
    expect(mockOrder).toHaveBeenCalledWith('created_at', { ascending: false });
  });

  it('creates a note for the current user', async () => {
    mockSingle.mockResolvedValue({
      data: {
        id: '1',
        user_id: 'user-1',
        title: 'My note',
        created_at: '2026-06-09T00:00:00.000Z',
      },
      error: null,
    });

    const result = await createNote({ title: 'My note' });

    expect(result?.title).toBe('My note');
    expect(mockInsert).toHaveBeenCalledWith({ title: 'My note' });
  });

  it('retrieves the notes count via RPC', async () => {
    mockRpc.mockResolvedValue({
      data: 3,
      error: null,
    });

    const result = await getNotesCount();

    expect(result).toBe(3);
    expect(mockRpc).toHaveBeenCalledWith('get_notes_count');
  });
});
