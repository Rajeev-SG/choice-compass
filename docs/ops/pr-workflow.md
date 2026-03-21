# Pull Request Workflow

Use this workflow for Choice Compass issue-driven work so GitHub, Linear, and deploy verification stay aligned.

## Defaults

- Use one branch per active execution issue.
- Reuse the same branch and PR until that issue is merged.
- Keep all Choice Compass Linear issues attached to the `Choice Compass` Linear project.
- Move a Linear issue to `In Progress` when branch work starts.
- Move a Linear issue to `In Review` only when a PR exists and work is waiting on checks or review.
- Move a Linear issue to `Done` only after merge and, for user-facing work, deploy verification and browser proof.

## Branch naming

- Preferred format: `codex/issue-<number>-<slug>`
- Examples:
  - `codex/issue-4-ship-ready-polish`
  - `codex/issue-7-scoring-copy-refresh`

## Commit message contract

Use a concise subject line followed by three sections:

```text
Issue #4: tighten mobile flow and ship workflow

Why:
- mobile order was confusing and the repo had no usable PR path

What:
- moved mobile results below the scoring flow
- added repo-local PR workflow docs and template

Validation:
- pnpm typecheck
- pnpm test
- pnpm build
- browser-backed desktop and mobile verification
```

## PR flow

1. Confirm `gh auth status` is healthy.
2. Push the issue branch.
3. Create or update the PR using `.github/pull_request_template.md`.
4. Link the PR back to the Linear issue and record the validation snapshot.
5. Merge only after checks are green and acceptance proof is complete for user-facing changes.

## Closeout rules

- Close GitHub issues through merge when possible with `Closes #<issue>`.
- If historical work landed before this workflow existed, close the issue manually with a note that links the relevant commit or PR.
- Close the PRD issue after the shipped MVP scope is complete and all child execution issues are resolved.
