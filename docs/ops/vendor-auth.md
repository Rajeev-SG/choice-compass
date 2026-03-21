# Vendor Auth

Use native vendor CLIs for auth checks.

## GitHub

- Check auth with `gh auth status`

## Vercel

- Check auth with `vercel whoami`
- Linked project file: `.vercel/project.json`
- Current linked project: `rajeevgills-projects/choice-compass`

## Cloudflare

- If the repo ever adopts Cloudflare, document a repo-safe Wrangler auth check such as `pnpm wrangler whoami`

## Google Cloud

- Check auth with `gcloud auth list`

## Current expectation

Choice Compass ships on Vercel. Use preview deploys for branch pushes and the Vercel CLI for inspection and rollback.
