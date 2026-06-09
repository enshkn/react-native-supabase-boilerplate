import '@testing-library/jest-native/extend-expect';

if (typeof globalThis.localStorage === 'undefined') {
  const storage = new Map<string, string>();

  globalThis.localStorage = {
    clear: () => storage.clear(),
    getItem: (key: string) => storage.get(key) ?? null,
    key: (index: number) => Array.from(storage.keys())[index] ?? null,
    removeItem: (key: string) => storage.delete(key),
    setItem: (key: string, value: string) => {
      storage.set(key, value);
    },
    get length() {
      return storage.size;
    },
  } as Storage;
}

jest.mock('expo-router', () => ({
  Redirect: ({ href }: { href: string }) => href,
  Stack: Object.assign(
    ({ children }: { children: React.ReactNode }) => children,
    {
      Screen: () => null,
      Protected: ({ children }: { children: React.ReactNode }) => children,
    }
  ),
  useRouter: () => ({
    replace: jest.fn(),
    push: jest.fn(),
  }),
  useSegments: () => [],
}));
