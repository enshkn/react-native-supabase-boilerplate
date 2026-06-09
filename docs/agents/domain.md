# Domain Docs

This repository uses a single-context documentation layout.

## Primary context

- Primary domain document: `CONTEXT.md` at the repository root when it exists.
- Architectural decisions: `docs/adr/` when it exists.

## Current state

- `CONTEXT.md` does not exist yet.
- `docs/adr/` does not exist yet.
- Until they are added, agent skills should use `README.md`, accepted PRDs, and implementation plans as the working source of domain language and architecture decisions.

## Consumer rules

- Prefer root-level context documents over ad hoc notes.
- When a new architectural decision becomes stable, it should move from PRD/plan form into `docs/adr/`.
- Keep terminology consistent with accepted PRDs and implementation plans.
