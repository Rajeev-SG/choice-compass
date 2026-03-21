# AGENTS.md

This repo follows the machine-level guidance in `/Users/rajeev/.codex/AGENTS.md` and keeps Choice Compass specifics here.

## Current repo posture

- Treat this as a small, shippable product repo rather than a blank scaffold.
- Prefer installed tools already available on this machine.
- Prefer `pnpm` for Node workflows.
- Prefer `playwright-cli` for browser validation.
- Deploy target is Vercel, linked via `.vercel/project.json`.

## Working approach

- Start with local search: `rg --files`, `rg -n`, `fd`, and direct file reads.
- Escalate to `probe`, `qmd`, `context7`, or browser tooling when local search stops paying off.
- If roughly `8-10` shell inspection commands are not narrowing the problem, switch tools or make a small observability improvement instead of looping.
- Use parallelism deliberately when workstreams are cleanly separable.

## Workflow chain

For this repo, the default product workflow is:

`docs/product-specs -> plans -> GitHub/Linear backlog -> implement -> acceptance-proof -> ship-loop`

## Validation posture

- Validate changed surfaces with:
  - `pnpm typecheck`
  - `pnpm test`
  - `pnpm build`
- Do not claim completion without relevant validation.
- For user-facing changes, require real browser evidence.
- Store acceptance artifacts under `output/acceptance/` and `output/playwright/` if the repo does not establish another convention later.
- Use Vercel preview URLs for real acceptance proof before calling deploy work complete.

## Docs map

- Planning docs: `plans/`
- Ops docs: `docs/ops/`
- Product docs: `docs/product-specs/`

## Product shape

- One route on `/`
- No backend or auth
- Deterministic weighted scoring engine
- Optional browser-local persistence only

## Deploy loop

- Vercel project: `choice-compass`
- Preview verification and rollback guidance live in `docs/ops/ship-loop.md` and `docs/ops/rollback.md`
