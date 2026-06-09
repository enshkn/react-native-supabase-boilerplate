## Problem Statement

The current mobile app experimentation flow has been too fragile. Features were added quickly, but without a dependable backbone or consistent verification, it became hard to tell whether failures came from product logic, infrastructure setup, or missing tests. The user needs a reusable React Native + Expo + Supabase boilerplate that is small enough to stay maintainable, but complete enough to prove that the core integration actually works before future product features are built on top of it.

## Solution

Build a reusable Expo-based mobile boilerplate with a feature-first architecture, file-based environment configuration, and a minimal but reliable Supabase integration. The boilerplate should establish a stable application skeleton with authentication, session restore, database read/write, RPC function support, local or hosted Supabase profile switching, generated database types, migration-backed backend setup, and a small example feature built around user-owned notes. The result should be a foundation that can be cloned for future projects and extended feature-by-feature with confidence.

## User Stories

1. As a solo mobile product builder, I want a reusable React Native + Expo + Supabase starter, so that I do not rebuild the same infrastructure for every project.
2. As a developer, I want the boilerplate to stay minimal, so that I can understand it quickly and avoid fighting unnecessary abstractions.
3. As a developer, I want the boilerplate to still include the essential integration pieces, so that I can trust it as a real foundation rather than a toy demo.
4. As a developer, I want all environment-driven configuration to come from one place, so that I do not hunt through multiple files to change setup values.
5. As a developer, I want configuration to be file-based instead of app-screen-based, so that the boilerplate remains infrastructure-focused rather than product-focused.
6. As a developer, I want to switch between hosted, local, and custom Supabase profiles, so that I can develop flexibly across different backend targets.
7. As a developer, I want the active Supabase profile to resolve through typed configuration, so that mistakes are caught early.
8. As a developer, I want the application structure to separate bootstrap, public, and private flows, so that auth-dependent routing stays easy to reason about.
9. As a developer, I want public auth screens separated from private product screens, so that future feature growth stays organized.
10. As a developer, I want routing to use Expo-native conventions, so that the app fits naturally into the Expo ecosystem.
11. As a developer, I want route files to remain thin, so that feature logic does not get scattered across navigation files.
12. As a developer, I want feature code to live in modules, so that I can immediately see where a new feature belongs.
13. As a developer, I want Supabase access hidden behind feature APIs and hooks, so that screens do not become tightly coupled to backend details.
14. As a developer, I want a small shared UI foundation, so that the app looks clean enough to use while still being easy to reskin later.
15. As a developer, I want theme tokens centralized, so that I can revise the visual layer without rewriting every screen.
16. As a developer, I want the starter auth flow to include sign up, sign in, sign out, and session restore, so that the most basic real-world app access pattern is already proven.
17. As a developer, I want auth session persistence in React Native, so that app restarts do not break the signed-in experience.
18. As a developer, I want a small example domain, so that I can verify real backend behavior without dragging in product-specific complexity.
19. As a developer, I want the example domain to be user-owned notes, so that data ownership and auth boundaries are demonstrated clearly.
20. As a developer, I want read operations against Supabase to work, so that I know the client can fetch data correctly.
21. As a developer, I want write operations against Supabase to work, so that I know the client can create data correctly.
22. As a developer, I want RPC function support to work, so that I can later use database functions without redesigning the stack.
23. As a developer, I want generated database types, so that future feature work benefits from stronger type safety.
24. As a developer, I want migrations stored in the repository, so that backend structure is versioned and repeatable.
25. As a developer, I want row-level security included in the baseline schema, so that the starter is safe by default for user-owned data.
26. As a developer, I want the example data model tied to the authenticated user, so that data-access rules are demonstrated from the beginning.
27. As a developer, I want local Supabase development support, so that I can work without depending exclusively on a hosted environment.
28. As a developer, I want the local workflow to follow the official Supabase CLI path, so that the setup is portable and understandable.
29. As a developer, I want the hosted workflow to remain equally valid, so that I can use the same boilerplate across different project stages.
30. As a developer, I want smoke-level proof that auth, read, write, and RPC all work, so that I can trust the starter before adding product features.
31. As a developer, I want test focus on observable behavior, so that tests remain useful even if implementation details change.
32. As a developer, I want a documented feature contract, so that every future feature follows a predictable shape.
33. As a developer, I want a clear done definition for v1, so that implementation does not drift into endless setup work.
34. As a maintainer, I want README instructions for setup, profile switching, migrations, type generation, app startup, and test execution, so that the boilerplate is actually reusable by future-me.
35. As a maintainer, I want the starter to avoid heavy state-management or UI-framework decisions up front, so that it stays adaptable across future projects.
36. As a future project owner, I want to clone this repo and start building features immediately, so that project kickoff becomes fast and reliable.
37. As a future project owner, I want to add a new screen or feature module without searching through dozens of files, so that ongoing development stays calm and scalable.
38. As a future project owner, I want the boilerplate to prove infrastructure first, so that product iteration starts from a trustworthy base instead of guesswork.

## Implementation Decisions

- The boilerplate will target Expo + React Native with `expo-router` as the navigation model.
- The app architecture will be explicitly split into bootstrap, public, and private flows.
- Route files will remain thin wrappers around feature-owned screen components.
- The codebase will follow a feature-first module layout, while preserving separate core areas for app wiring, configuration, infrastructure, and shared UI.
- Configuration will be file-driven only. There will be no in-app developer settings surface in v1.
- Configuration resolution will support three profiles: `hosted`, `local`, and `custom`.
- All runtime configuration will be exposed through one typed configuration entry point.
- The UI layer will stay intentionally minimal and neutral, but shared styling tokens will still be centralized for easy future redesign.
- Global state will remain light: TanStack Query for server state, a small auth/session layer for identity state, and local component state for screen-local concerns.
- Supabase access will not happen directly inside screens. Screens will consume feature hooks and APIs instead.
- Auth scope in v1 is limited to sign up, sign in, sign out, and session restore.
- The starter will not include a separate user profiles domain in v1. Auth will rely on the built-in auth user, and the example data model will relate records to authenticated users directly.
- The example domain will be notes, chosen for its simplicity and neutrality.
- The starter database schema will include a user-owned notes table, row-level security policies, and an RPC function that demonstrates database-function invocation.
- Database setup will be versioned in the repository through migrations rather than implied setup steps.
- Local development support will follow the official Supabase CLI workflow rather than custom orchestration.
- Generated Supabase database types will be part of the baseline workflow and consumed by feature APIs.
- The boilerplate will define and document a feature contract so new modules follow a consistent structure.
- The v1 acceptance criteria are fixed around working auth, session restore, database read/write, RPC support, generated types, migration-backed schema, and a documented reusable architecture.

## Testing Decisions

- Good tests will focus on externally visible behavior and integration confidence, not implementation details such as hook internals, local state mechanics, or styling structure.
- The highest-value verification seam is the end-to-end Supabase interaction path inside the app backbone: auth state, session restoration, notes read/write, and RPC calls.
- A second seam is the typed configuration boundary, where profile selection and required environment validation can be tested without app UI complexity.
- A third seam is the feature API layer, where auth and notes behavior can be tested as stable contracts between the UI and Supabase.
- Route behavior should be tested at the bootstrap/public/private flow level rather than by asserting low-level router implementation details.
- The shared UI layer should receive only light behavioral coverage, enough to verify user interactions on auth and notes flows without snapshot-heavy tests.
- Smoke or integration verification should prove that the selected Supabase profile can authenticate, persist a session, create a note, read notes, and call the notes RPC successfully.
- Because the current repo has no prior test suite, new tests will establish the initial testing patterns for configuration, feature APIs, and Supabase smoke validation.

## Out of Scope

- Storage support
- Realtime subscriptions
- Edge Functions support as a required v1 capability
- Offline-first sync
- Push notifications
- Analytics
- Payments
- A comprehensive design system
- A large state-management framework rollout
- A separate profiles domain
- Product-specific business features beyond the example notes module
- End-to-end mobile automation beyond smoke/integration proof

## Further Notes

- This boilerplate is meant to be a reusable backbone, not a finished product application.
- The key success metric is confidence: the repo should make it obvious that the Supabase integration truly works before future feature development begins.
- The initial notes feature exists to prove architecture and backend behavior, not to define the product direction of future apps.
- The documentation set should include both a reusable feature contract and a practical setup guide so future clones of the repo can move quickly.
- The implementation plan created alongside this PRD should remain the operational reference for task ordering, while this PRD remains the product and architecture contract.
