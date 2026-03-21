# Choice Compass

Choice Compass is a tiny web app for comparing a few options with weighted criteria and getting a clear recommendation without opening a spreadsheet.

This repo was built as an end-to-end harness evaluation using:

`repo-bootstrap -> write-a-prd -> docs-sweep -> prd-to-plan -> prd-to-issues -> implement -> acceptance-proof -> ship-loop`

## Product

- Audience: people comparing a handful of practical options such as tools, purchases, plans, or workflows
- Core journey: add options, weight criteria, score the matrix, review the winner, and copy a summary
- Deploy model: static frontend on Vercel with no backend and no required secrets
- Live URL: `https://choice-compass-pi.vercel.app/`

## Stack

- React + TypeScript + Vite
- Browser-local persistence via `localStorage`
- Copy-to-clipboard with HTTPS-first behavior
- Vercel preview deploys for live verification

## Commands

- Install: `pnpm install`
- Run locally: `pnpm dev`
- Type-check: `pnpm typecheck`
- Test: `pnpm test`
- Build: `pnpm build`

## Source of truth

- Repo guidance: `AGENTS.md`
- Claude mirror guidance: `CLAUDE.md`
- Product definition: `docs/product-specs/choice-compass-prd.md`
- Product research: `docs/product-specs/choice-compass-research.md`
- Product backlog: `docs/product-specs/choice-compass-backlog.md`
- Implementation plan: `plans/choice-compass-mvp.md`
- Design gate: `docs/ops/design-gate.md`
- PR workflow: `docs/ops/pr-workflow.md`
- Secrets and env contract: `docs/ops/secrets.md`
- Vendor auth checks: `docs/ops/vendor-auth.md`
- Ship loop: `docs/ops/ship-loop.md`
- Rollback procedure: `docs/ops/rollback.md`

## Validation and evidence

- Browser-backed acceptance artifacts: `output/acceptance/`
- Screenshots and browser captures: `output/playwright/`

## Current status

The repo has a real PRD, research pack, plan, paired GitHub and Linear tickets, an implemented MVP, a live Vercel deployment, and browser-backed proof for both acceptance and visual QA.

The repo now expects:

- one shared Linear project for all Choice Compass work
- one PR per execution issue
- detailed commit messages with `Why`, `What`, and `Validation`
- browser-backed proof before a user-facing issue is marked done
