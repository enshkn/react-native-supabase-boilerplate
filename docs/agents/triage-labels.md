# Triage Labels

This repository uses the default triage label vocabulary.

## Canonical labels

- `needs-triage`: Maintainer evaluation is required.
- `needs-info`: Waiting on more information from the reporter.
- `ready-for-agent`: Fully specified and ready for an agent to implement without extra human context.
- `ready-for-human`: Needs human implementation or decision-making.
- `wontfix`: Will not be actioned.

## Agent rules

- Do not invent alternate labels when these labels are sufficient.
- When publishing a PRD-backed issue, apply `ready-for-agent`.
- Preserve any unrelated existing labels unless the user asks to change them.
