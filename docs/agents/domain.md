# Domain Docs

This repository uses a single-context documentation layout.

## Primary context

- Primary domain document: `CONTEXT.md` at the repository root when it exists.
- Architectural decisions: `docs/adr/` when it exists.

## Current state

- `CONTEXT.md` exists at the repository root and is the preferred repo-level context document.
- `docs/adr/` does not exist yet.
- Until ADRs are added, agent skills should use `CONTEXT.md`, `README.md`, accepted PRDs, and implementation plans as the working source of domain language and architecture decisions.

## Consumer rules

- Prefer root-level context documents over ad hoc notes.
- When a new architectural decision becomes stable, it should move from PRD/plan form into `docs/adr/`.
- Keep terminology consistent with accepted PRDs and implementation plans.
