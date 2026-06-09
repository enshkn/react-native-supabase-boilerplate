# Issue Tracker

This repository uses GitHub Issues as its issue tracker.

## Repository

- Owner: `enshkn`
- Repository: `react-native-supabase-boilerplate`

## How agent skills should use it

- `to-prd` should publish PRDs as GitHub Issues when requested.
- `to-issues` should create implementation issues in GitHub Issues.
- `triage` should read and update GitHub Issues labels directly.
- `qa` and similar skills should treat GitHub Issues as the source of truth for tracked work.

## Operational notes

- Prefer the GitHub CLI (`gh`) or the GitHub plugin when creating and updating issues.
- Apply the `ready-for-agent` label to fully specified issues created from accepted PRDs.
- Use repository-native issue titles and bodies; do not maintain a separate external tracker for the same work.
