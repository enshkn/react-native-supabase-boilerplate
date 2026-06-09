# React Native Supabase Boilerplate

Reusable Expo + React Native + Supabase backbone with:

- bootstrap/public/private routing
- file-based config profiles: `hosted | local | custom`
- persisted auth session foundation
- notes read/write + RPC example slice
- migration-backed database setup
- typed feature-first structure

## Project bootstrap

```bash
npm install
```

## Env setup

Copy the example values you need:

```bash
cp .env.example .env
cp .env.local.example .env.local
```

Required keys:

- `EXPO_PUBLIC_APP_PROFILE`
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_SUPABASE_URL_LOCAL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL`
- `EXPO_PUBLIC_SUPABASE_URL_CUSTOM`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM`

## Profile usage

- `hosted`: reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `local`: reads `EXPO_PUBLIC_SUPABASE_URL_LOCAL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY_LOCAL`
- `custom`: reads `EXPO_PUBLIC_SUPABASE_URL_CUSTOM` and `EXPO_PUBLIC_SUPABASE_ANON_KEY_CUSTOM`

## Local Supabase

Start local services:

```bash
npx supabase start
```

Reset and apply migrations:

```bash
npx supabase db reset
```

Generate local database types:

```bash
npm run supabase:types:local
```

## Run the app

```bash
npm start
```

## Run tests

Unit and integration-style tests:

```bash
npm test
npx tsc --noEmit
```

Real Supabase smoke verification:

```bash
npm run test:supabase
```

## Add a new feature

Follow the contract in [docs/feature-contract.md](/Users/a1863/Documents/react-native-supabase-boilerplate/docs/feature-contract.md):

1. Add `types`
2. Add `api`
3. Add `hooks`
4. Add `screens`
5. Keep the route file thin

## Done checklist

- Config resolves exactly one profile
- App gates users into public/private flow
- Auth API supports sign in, sign up, sign out, and session restore
- Notes API supports read, write, and RPC count
- Supabase schema lives in repo migrations
- Typescript and targeted tests pass
