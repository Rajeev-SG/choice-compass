# Rollback

## When to roll back

- The preview or live deployment renders incorrectly
- The scoring journey fails in the browser
- Copy-to-clipboard or local persistence regresses in a user-visible way

## Fast path

1. Identify the previously healthy deployment:
   - `vercel ls --scope rajeevgills-projects`
2. Roll back to the previous deployment:
   - `vercel rollback <deployment-url-or-id> --scope rajeevgills-projects`
3. Re-run the critical browser flow against the rolled-back deployment.

## After rollback

- Record the failing deployment URL in the issue or acceptance notes
- Reproduce locally before attempting another deploy
