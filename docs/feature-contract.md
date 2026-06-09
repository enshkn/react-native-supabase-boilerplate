# Feature Contract

## Structure

- Screens live in `src/features/<feature>/screens`.
- Hooks live in `src/features/<feature>/hooks`.
- API code lives in `src/features/<feature>/api`.
- Feature-level types live in `src/features/<feature>/types`.
- Shared UI belongs in `src/shared/ui`.
- App wiring belongs in `src/app`.

## Rules

- Route files under `app/` stay thin and render feature-owned screens.
- Screens must not import Supabase directly.
- Supabase access flows through `src/lib/supabase` and feature API modules.
- Shared UI stays product-neutral and reusable.
- Config reads go through `src/config`.

## Boilerplate expectation

Each new feature should preserve the same vertical slice shape:

1. `types` define the public data contract.
2. `api` owns backend reads and writes.
3. `hooks` own server-state orchestration.
4. `screens` own user interaction and composition.
