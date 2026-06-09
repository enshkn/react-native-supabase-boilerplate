# Context

## Purpose

This repository is a reusable Expo + React Native + Supabase boilerplate. Its job is to prove a dependable mobile app backbone before product-specific work begins.

## Product shape

- The boilerplate targets a minimal but real integration surface: auth, session restore, notes read/write, RPC support, migration-backed schema, and generated Supabase types.
- The app is organized around three user-facing flows: bootstrap, public, and private.
- Configuration is file-based and resolves exactly one active profile: hosted, local, or custom.
- The example domain is notes because it demonstrates authenticated ownership and row-level security without adding product-specific complexity.

## Architecture expectations

- `expo-router` drives navigation, and route files stay thin.
- Feature code owns screens, hooks, API access, and feature-level types.
- Screens should not talk to Supabase directly; access flows through feature APIs and hooks.
- Shared UI stays intentionally small and easy to replace.
- The boilerplate is infrastructure-first, not a finished product app.

## Canonical terminology

Use [UBIQUITOUS_LANGUAGE.md](/Users/a1863/Documents/react-native-supabase-boilerplate/UBIQUITOUS_LANGUAGE.md) as the source of truth for domain language. In particular:

- Say **Boilerplate** for this repository, not template or starter kit.
- Say **Bootstrap flow**, **Public flow**, and **Private flow** for routing states.
- Say **Config** and **Profile** for runtime configuration concepts.
- Say **Hosted profile**, **Local profile**, and **Custom profile** for backend targets.
- Say **Notes**, **RPC**, **Migration**, and **Generated types** for the Supabase proof surface.

## Success criteria for v1

V1 is successful when the boilerplate can demonstrate:

- auth sign up, sign in, sign out, and session restore
- notes read/write against Supabase
- RPC invocation from the client
- migration-backed schema and row-level security
- generated database types consumed by the app
- a documented, reusable feature-first structure

## Documentation rules for agents

- Prefer this file for repo-level context.
- Prefer [UBIQUITOUS_LANGUAGE.md](/Users/a1863/Documents/react-native-supabase-boilerplate/UBIQUITOUS_LANGUAGE.md) for precise term choices and ambiguity handling.
- Prefer accepted PRDs and implementation plans when confirming scope boundaries or acceptance criteria.
