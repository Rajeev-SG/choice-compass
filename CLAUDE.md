# CLAUDE.md

This repo mirrors the shared guidance in `/Users/rajeev/.claude/CLAUDE.md`.

## Repo-specific notes

- Prefer `pnpm` for package management and `playwright-cli` for automated browser validation.
- Use repo-local docs as the source of truth once they exist:
  - `README.md`
  - `AGENTS.md`
  - `plans/`
  - `docs/ops/`
  - `docs/product-specs/`

- Project shape is intentionally small:
  - one route
  - no backend
  - no auth
  - deterministic client-side scoring

## Default workflow

`plan/backlog -> implement -> acceptance-proof -> ship-loop`

## Validation

- Validate with:
  - `pnpm typecheck`
  - `pnpm test`
  - `pnpm build`
- For user-visible behavior, do not stop at build success; capture browser-backed acceptance proof.
