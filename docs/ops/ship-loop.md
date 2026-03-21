# Ship Loop

## Deploy surface

- Platform: Vercel
- Linked project: `rajeevgills-projects/choice-compass`
- Link file: `.vercel/project.json`
- Git remote: `https://github.com/Rajeev-SG/choice-compass.git`

## Default loop

1. Validate locally:
   - `pnpm typecheck`
   - `pnpm test`
   - `pnpm build`
2. Push a non-production branch to trigger a preview deployment.
3. Inspect the latest deployment:
   - `vercel ls --scope rajeevgills-projects`
   - `vercel inspect <deployment-url> --scope rajeevgills-projects`
4. Run browser-backed acceptance proof on the preview URL.
5. Only treat the change as shippable when:
   - the deploy is healthy
   - the browser flow passes
   - rollback steps are understood

## Preview verification

- Primary path: Vercel preview deployment created from the branch push
- Health check: `vercel inspect <deployment-url> --scope rajeevgills-projects`
- User check: compare options, adjust weights or scores, confirm the winner updates, and copy the decision summary

## Monitoring expectations

This repo does not yet use a dedicated error-reporting service.

Minimum monitoring loop for the prototype:

- Vercel deployment status
- Vercel build logs
- Browser acceptance proof on the live preview URL

## What blocks shipping

- Failed `pnpm build`
- Failed preview deployment
- Failed browser acceptance flow
- Broken copy-to-clipboard behavior on HTTPS preview

## Rollback

Use the procedure in `docs/ops/rollback.md`.
