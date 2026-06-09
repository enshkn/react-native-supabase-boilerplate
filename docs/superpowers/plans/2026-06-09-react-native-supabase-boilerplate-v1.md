# React Native Supabase Boilerplate V1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expo + React Native + Supabase tabanli, tekrar kullanilabilir, minimal ama saglam bir boilerplate kurmak; auth, database read/write, RPC, config ve feature-first mimariyi kanitlamak.

**Architecture:** Uygulama `expo-router` ile calisacak, route dosyalari ince kalacak, is mantigi `src/features` altinda moduler tutulacak. Supabase erisimi dogrudan ekranlara verilmeyecek; `src/config`, `src/lib/supabase`, `src/features/*/api` ve `src/features/*/hooks` katmanlarindan gececek. Konfigurasyon tek merkezden okunacak ve `hosted | local | custom` profilleri ile yonetilecek.

**Tech Stack:** Expo, React Native, TypeScript, expo-router, @supabase/supabase-js, TanStack Query, Jest, React Native Testing Library, Supabase CLI

---

## Karar Ozeti

- Kapsam: `auth + env/config + routing + Supabase client + temel veri erisim katmani + test altyapisi + 1 ornek feature`
- Ilk surumde olmayanlar: kapsamli UI kit, push notification, analytics, odeme, offline sync, advanced theming
- Uygulama akisi: `bootstrap`, `public`, `private`
- Auth kapsami: `sign up`, `sign in`, `sign out`, `restore session`
- Supabase erisimi: ekranlardan degil feature API/hook katmanindan
- Config: sadece dosya tabanli, uygulama ici developer settings yok
- Config profilleri: `hosted`, `local`, `custom`
- Mimari: `src/app`, `src/config`, `src/lib`, `src/features`, `src/shared`
- Router: `expo-router`, route dosyalari ince
- State: `TanStack Query + kucuk auth/session state + local component state`
- UI: minimal ama duzgun, token bazli ve kolay degistirilebilir
- Basari olcutu: `auth + read + write + rpc`
- Ornek domain: `notes`
- DB assetleri repoda: migration, RLS, RPC, gerekirse seed
- Local gelistirme: resmi `Supabase CLI` akisina dayanan scriptler
- Type safety: generated Supabase database types
- `profiles` tablosu yok; `auth.users` + `notes.user_id`
- Feature contract yazili olacak

## Hedef Dosya Yapisi

### Uygulama

- `package.json`
- `app/_layout.tsx`
- `app/index.tsx`
- `app/(public)/sign-in.tsx`
- `app/(public)/sign-up.tsx`
- `app/(private)/index.tsx`
- `app/(private)/notes.tsx`
- `src/app/providers/AppProviders.tsx`
- `src/app/navigation/RouteGate.tsx`
- `src/app/bootstrap/useBootstrap.ts`

### Config

- `src/config/index.ts`
- `src/config/env.ts`
- `src/config/profiles.ts`
- `.env.example`
- `.env.local.example`

### Supabase

- `src/lib/supabase/client.ts`
- `src/lib/supabase/types.ts`
- `src/lib/supabase/auth-storage.ts`

### Features

- `src/features/auth/api/auth-api.ts`
- `src/features/auth/hooks/useAuthSession.ts`
- `src/features/auth/screens/AuthSignInScreen.tsx`
- `src/features/auth/screens/AuthSignUpScreen.tsx`
- `src/features/auth/types/auth-types.ts`
- `src/features/notes/api/notes-api.ts`
- `src/features/notes/hooks/useNotes.ts`
- `src/features/notes/screens/NotesScreen.tsx`
- `src/features/notes/types/note-types.ts`

### Shared

- `src/shared/theme/tokens.ts`
- `src/shared/ui/Screen.tsx`
- `src/shared/ui/Stack.tsx`
- `src/shared/ui/Text.tsx`
- `src/shared/ui/Input.tsx`
- `src/shared/ui/Button.tsx`
- `src/shared/ui/LoadingView.tsx`
- `src/shared/ui/ErrorText.tsx`

### Database

- `supabase/config.toml`
- `supabase/migrations/<timestamp>_create_notes.sql`
- `supabase/seed.sql`

### Tests

- `jest.config.ts`
- `jest.setup.ts`
- `src/config/__tests__/config.test.ts`
- `src/features/auth/api/__tests__/auth-api.test.ts`
- `src/features/notes/api/__tests__/notes-api.test.ts`
- `src/features/notes/screens/__tests__/NotesScreen.test.tsx`
- `tests/smoke/supabase.integration.test.ts`

### Docs

- `README.md`
- `docs/feature-contract.md`

## Done Tanimi

V1 asagidaki maddeler ayni anda saglaniyorsa tamam sayilir:

- Expo uygulamasi aciliyor
- `expo-router` ile `public/private/bootstrap` akisi calisiyor
- Config tek merkezden okunuyor
- `hosted | local | custom` profilleri destekleniyor
- Supabase auth session restore calisiyor
- `notes` icin read/write akisi calisiyor
- `RPC` function cagrisi calisiyor
- Migration ve SQL repoda mevcut
- Generated database types uretilmis
- Feature-first yapi kurulu
- Minimal shared UI mevcut
- README ile setup akisi anlasilir
- Supabase baglantisi smoke/integration test ile kanitlanmis

## Task 1: Expo ve TypeScript temelini kur

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `babel.config.js`
- Create: `app.json`
- Create: `app/_layout.tsx`
- Create: `app/index.tsx`

- [ ] **Step 1: Expo iskeletini olustur**

Kurulacak bagimliliklar:

```bash
npx create-expo-app@latest . --template blank-typescript
npx expo install expo-router react-native-safe-area-context react-native-screens react-native-url-polyfill expo-sqlite
```

- [ ] **Step 2: Router giris yapisini ekle**

Beklenen ilk yapi:

```tsx
// app/index.tsx
import { Redirect } from 'expo-router';

export default function IndexPage() {
  return <Redirect href="/(private)" />;
}
```

- [ ] **Step 3: TypeScript ve path alias yapisini hazirla**

Eklenmesi gereken hedef:

```json
{
  "compilerOptions": {
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

- [ ] **Step 4: Uygulama acilisini dogrula**

Run:

```bash
npx expo start --clear
```

Expected:

```text
Expo development server starts without module resolution errors
```

## Task 2: Config sistemini tek merkezde kur

**Files:**
- Create: `src/config/index.ts`
- Create: `src/config/env.ts`
- Create: `src/config/profiles.ts`
- Create: `.env.example`
- Create: `.env.local.example`
- Test: `src/config/__tests__/config.test.ts`

- [ ] **Step 1: Config testi yaz**

Test edilmesi gereken durumlar:

```ts
it('selects hosted profile values', () => {});
it('selects local profile values', () => {});
it('throws on missing required env', () => {});
it('returns a typed config object', () => {});
```

- [ ] **Step 2: Env semasini tanimla**

Beklenen alanlar:

```ts
type AppProfile = 'hosted' | 'local' | 'custom';
```

Gerekli degiskenler:

```text
EXPO_PUBLIC_APP_PROFILE
EXPO_PUBLIC_SUPABASE_URL
EXPO_PUBLIC_SUPABASE_ANON_KEY
EXPO_PUBLIC_SUPABASE_URL_LOCAL
EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL
EXPO_PUBLIC_SUPABASE_URL_CUSTOM
EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM
```

- [ ] **Step 3: Tek giris noktasi olan config nesnesini olustur**

Hedef API:

```ts
export const config = {
  profile: 'hosted',
  supabase: {
    url: '',
    anonKey: '',
  },
} as const;
```

- [ ] **Step 4: Config testlerini calistir**

Run:

```bash
npm test -- src/config/__tests__/config.test.ts
```

Expected:

```text
All config tests pass
```

## Task 3: Supabase client ve auth session persistence katmanini kur

**Files:**
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/auth-storage.ts`
- Modify: `src/config/index.ts`
- Test: `src/features/auth/api/__tests__/auth-api.test.ts`

- [ ] **Step 1: Supabase client olusum testi yaz**

Test hedefleri:

```ts
it('creates a client with the selected config', () => {});
it('enables persisted auth session', () => {});
```

- [ ] **Step 2: Client olustur**

Beklenen cekirdek:

```ts
createClient(config.supabase.url, config.supabase.anonKey, {
  auth: {
    storage: localStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
```

- [ ] **Step 3: Auth API iskeletini ekle**

Beklenen yuzey:

```ts
signInWithPassword(...)
signUp(...)
signOut(...)
getSession(...)
onAuthStateChange(...)
```

- [ ] **Step 4: Auth testlerini calistir**

Run:

```bash
npm test -- src/features/auth/api/__tests__/auth-api.test.ts
```

Expected:

```text
Auth API tests pass
```

## Task 4: Bootstrap, provider ve route gate akisini kur

**Files:**
- Create: `src/app/providers/AppProviders.tsx`
- Create: `src/app/navigation/RouteGate.tsx`
- Create: `src/app/bootstrap/useBootstrap.ts`
- Modify: `app/_layout.tsx`
- Create: `app/(public)/sign-in.tsx`
- Create: `app/(public)/sign-up.tsx`
- Create: `app/(private)/index.tsx`

- [ ] **Step 1: Bootstrap state davranis testi yaz**

Test davranislari:

```ts
it('shows loading while session is being restored', () => {});
it('routes to public screens when there is no session', () => {});
it('routes to private screens when a session exists', () => {});
```

- [ ] **Step 2: Provider zincirini kur**

Provider kapsamı:

```tsx
SafeAreaProvider
QueryClientProvider
Auth/session provider
```

- [ ] **Step 3: RouteGate yaz**

Mantik:

```ts
if (isLoading) show loading
if (!session) go to /(public)/sign-in
if (session) go to /(private)
```

- [ ] **Step 4: Navigation akisini elle dogrula**

Run:

```bash
npx expo start
```

Expected:

```text
Unsigned user sees public auth flow, signed user lands in private flow
```

## Task 5: Minimal shared theme ve UI katmanini kur

**Files:**
- Create: `src/shared/theme/tokens.ts`
- Create: `src/shared/ui/Screen.tsx`
- Create: `src/shared/ui/Stack.tsx`
- Create: `src/shared/ui/Text.tsx`
- Create: `src/shared/ui/Input.tsx`
- Create: `src/shared/ui/Button.tsx`
- Create: `src/shared/ui/LoadingView.tsx`
- Create: `src/shared/ui/ErrorText.tsx`

- [ ] **Step 1: Theme tokenlarini tanimla**

Token turleri:

```ts
colors
spacing
radius
typography
```

- [ ] **Step 2: Nötr ve kolay degistirilebilir UI bilesenlerini yaz**

Kural:

```text
No feature-specific styles, no product branding, no complex design system
```

- [ ] **Step 3: Auth ekranlarinda ortak UI kullan**

Beklenen sonuc:

```text
Auth screens look clean, readable, and easy to restyle later
```

## Task 6: Auth feature ekranlarini tamamla

**Files:**
- Create: `src/features/auth/types/auth-types.ts`
- Create: `src/features/auth/api/auth-api.ts`
- Create: `src/features/auth/hooks/useAuthSession.ts`
- Create: `src/features/auth/screens/AuthSignInScreen.tsx`
- Create: `src/features/auth/screens/AuthSignUpScreen.tsx`
- Modify: `app/(public)/sign-in.tsx`
- Modify: `app/(public)/sign-up.tsx`

- [ ] **Step 1: Sign in ve sign up ekran davranis testlerini yaz**

Test hedefleri:

```ts
it('submits sign-in form with email and password', () => {});
it('submits sign-up form with email and password', () => {});
it('shows Supabase error messages', () => {});
```

- [ ] **Step 2: Auth API ve hook baglantisini tamamla**

Beklenen davranis:

```text
Form submit -> auth API -> loading state -> success/error handling
```

- [ ] **Step 3: Session degisiminde route akisini dogrula**

Beklenen davranis:

```text
Successful sign in redirects to private area
Sign out redirects to public area
```

## Task 7: Notes domaini icin migration, RLS ve RPC ekle

**Files:**
- Create: `supabase/config.toml`
- Create: `supabase/migrations/<timestamp>_create_notes.sql`
- Create: `supabase/seed.sql`

- [ ] **Step 1: Notes tablosu SQL'ini yaz**

Gerekli alanlar:

```sql
id uuid primary key
user_id uuid not null
title text not null
created_at timestamptz not null default now()
```

- [ ] **Step 2: RLS policy ekle**

Beklenen politika:

```sql
authenticated users can select their own notes
authenticated users can insert their own notes
authenticated users can update their own notes
authenticated users can delete their own notes
```

- [ ] **Step 3: RPC function ekle**

Onerilen function:

```sql
get_notes_count()
```

Donus:

```sql
returns integer for current authenticated user's notes count
```

- [ ] **Step 4: Migrationi local Supabase uzerinde calistir**

Run:

```bash
npx supabase start
npx supabase db reset
```

Expected:

```text
Local database boots and notes schema is applied successfully
```

## Task 8: Generated Supabase types akisini kur

**Files:**
- Create: `src/lib/supabase/types.ts`
- Modify: `package.json`

- [ ] **Step 1: Type generation script ekle**

Beklenen script:

```json
"supabase:types:local": "supabase gen types typescript --local > src/lib/supabase/types.ts"
```

- [ ] **Step 2: Types dosyasini feature API'de kullan**

Hedef:

```ts
Database['public']['Tables']['notes']['Row']
```

- [ ] **Step 3: Type generation komutunu dogrula**

Run:

```bash
npm run supabase:types:local
```

Expected:

```text
types.ts is generated without CLI errors
```

## Task 9: Notes feature API, hooks ve ekranini tamamla

**Files:**
- Create: `src/features/notes/types/note-types.ts`
- Create: `src/features/notes/api/notes-api.ts`
- Create: `src/features/notes/hooks/useNotes.ts`
- Create: `src/features/notes/screens/NotesScreen.tsx`
- Modify: `app/(private)/notes.tsx`
- Test: `src/features/notes/api/__tests__/notes-api.test.ts`
- Test: `src/features/notes/screens/__tests__/NotesScreen.test.tsx`

- [ ] **Step 1: Notes API testlerini yaz**

Test hedefleri:

```ts
it('reads notes for the current user', () => {});
it('creates a note for the current user', () => {});
it('retrieves the notes count via RPC', () => {});
```

- [ ] **Step 2: Notes API yuzeyini yaz**

Beklenen fonksiyonlar:

```ts
listNotes()
createNote(input)
getNotesCount()
```

- [ ] **Step 3: TanStack Query hook'larini yaz**

Beklenen hook'lar:

```ts
useNotesQuery()
useCreateNoteMutation()
useNotesCountQuery()
```

- [ ] **Step 4: Notes ekranini tamamla**

Beklenen davranis:

```text
User can see notes, create a note, and see notes count from RPC
```

## Task 10: Supabase smoke/integration testlerini kur

**Files:**
- Create: `tests/smoke/supabase.integration.test.ts`
- Modify: `package.json`

- [ ] **Step 1: Smoke test kapsamini yaz**

Test sirasi:

```text
sign up or sign in test user
restore session
insert note
fetch notes
call get_notes_count RPC
sign out
```

- [ ] **Step 2: Ayrik komut tanimla**

Beklenen script:

```json
"test:supabase": "jest --runInBand tests/smoke/supabase.integration.test.ts"
```

- [ ] **Step 3: Gercek baglanti dogrulamasi yap**

Run:

```bash
npm run test:supabase
```

Expected:

```text
Auth, read, write, and RPC smoke tests pass against the selected Supabase profile
```

## Task 11: Feature contract ve dokumantasyonu tamamla

**Files:**
- Create: `docs/feature-contract.md`
- Modify: `README.md`

- [ ] **Step 1: Feature contract dokumanini yaz**

Mutlaka yer alsin:

```text
where screens live
where hooks live
where API code lives
where shared UI belongs
what should never import Supabase directly
```

- [ ] **Step 2: README kurulum akisini yaz**

Mutlaka yer alsin:

```text
project bootstrap
env setup
hosted/local/custom profile usage
supabase local startup
migration reset
type generation
run app
run tests
add a new feature
```

- [ ] **Step 3: README done-checklist ekle**

Beklenen:

```text
A maintainer can verify the boilerplate by following a concise checklist
```

## Task 12: Son dogrulama

**Files:**
- Modify: `README.md` if needed

- [ ] **Step 1: Tum testleri calistir**

Run:

```bash
npm test
npm run test:supabase
```

Expected:

```text
Unit, integration, and smoke tests pass
```

- [ ] **Step 2: Manuel acceptance akisini kontrol et**

Checklist:

```text
Can sign up
Can sign in
Session persists across reload
Can create note
Can fetch note list
Can fetch note count via RPC
Can switch config profile from env
```

- [ ] **Step 3: GitHub push oncesi son hijyen**

Run:

```bash
git status
```

Expected:

```text
Only intentional boilerplate files are modified
```

## Notlar

- Bu boilerplate bir urun arayuzu degil, tekrar kullanilabilir bir iskelet olacak.
- Config sadece dosya tabanli olacak; uygulama ici developer settings ekrani olmayacak.
- UI sade, temiz ve hizli degistirilebilir olacak.
- Supabase icin `Storage`, `Realtime` ve `Edge Functions` ilk surumde zorunlu degil.
- Ilk surumun entegrasyon kaniti `auth + read + write + rpc` olacak.

## Sonraki Asamalar

V1 sonrasi istege bagli genisletmeler:

- Storage module
- Realtime example feature
- Edge Functions example
- CI pipeline
- E2E test setup
- Template generation script for new features
