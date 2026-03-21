# Secrets

## Current status

The first shipped prototype is expected to run without application secrets.

## Source of truth

If the repo later needs secrets, use Infisical as the source of truth.

- Shared project: `personal-agent-secrets`
- Environments:
  - local development -> `dev`
  - preview or pre-release -> `staging`
  - production -> `prod`

## Repo contract

- Keep `.env.example` as names-only documentation.
- Do not commit real secret values.
- Prefer `infisical run --env=dev -- <command>` when local commands need secrets.

## Notes

- No `.infisical.json` has been added yet because the initial prototype does not require secrets.
- If secrets are introduced, add the minimal Infisical setup and update this document in the same change.
