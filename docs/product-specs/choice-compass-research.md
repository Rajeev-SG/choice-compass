# Choice Compass Research Pack

## PRD context

This research pack supports the MVP defined in `docs/product-specs/choice-compass-prd.md`: a static or near-static single-page app that lets one user compare `2-4` options with weighted criteria, see a ranked recommendation, and copy a summary.

## Research questions

1. What is the lowest-friction frontend stack for a small static React app in this environment?
2. What deployment path gives us cheap previews, a live URL, and rollback support with the auth already available on this machine?
3. Are browser-local persistence and copy-to-clipboard safe for the MVP?

## Sources

- [Vite build guide](https://vite.dev/guide/build.html)
  - Chosen because it is the official source for static build behavior and base-path handling.
- [Vercel CLI overview](https://vercel.com/docs/cli)
  - Chosen because it is the official source for current CLI behavior.
- [Vercel deploy command](https://vercel.com/docs/cli/deploy)
  - Chosen because it documents preview and production deployment commands.
- [Vercel rollback command](https://vercel.com/docs/cli/rollback)
  - Chosen because it documents the lowest-friction rollback path for this deploy target.
- [MDN Clipboard writeText](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
  - Chosen because it documents browser requirements for copy-to-clipboard.
- [MDN Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API)
  - Chosen because it explains the secure-context and user-activation constraints behind clipboard access.
- [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
  - Chosen because it documents persistence scope and protocol behavior.
- [MDN Using the Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)
  - Chosen because it documents availability caveats and feature-detection concerns.

## High-confidence findings

### Frontend stack

Confidence: high confidence

- Vite produces a static production bundle via `vite build`, which fits the MVP's no-backend requirement.
- Vite's build system is a strong fit for a small React TypeScript app with minimal configuration overhead.
- If the app ever needs a nested deploy path, Vite's `base` config is the correct place to express that.

### Deploy surface

Confidence: high confidence

- Vercel CLI can deploy directly from the project root with `vercel`.
- Vercel CLI can create a production deployment with `vercel --prod`.
- Vercel provides a direct rollback command with `vercel rollback [deployment-id or url]`.
- This machine already has authenticated `gh` and `vercel` CLIs, so Vercel is the lowest-friction path to a live URL for this evaluation.

### Clipboard behavior

Confidence: high confidence

- `navigator.clipboard.writeText()` requires a secure context such as HTTPS.
- Clipboard writes are tied to user activation expectations, so the MVP should trigger copy from an explicit button press.
- Because Vercel deploys use HTTPS, a deployed environment is suitable for clipboard-based summary copying.

### Local persistence

Confidence: high confidence

- `localStorage` persists across browser sessions for the same origin.
- `localStorage` behavior is origin-specific and varies for `file:` URLs, so the app should be exercised through the dev server and deployed URL instead of by opening the built HTML directly.
- Availability checks matter because some privacy contexts can expose the API while making it unusable, so persistence should fail gracefully.

## Decisions unblocked

- Use a small React + TypeScript frontend bootstrapped with Vite.
- Keep the MVP static with no backend and no secrets.
- Use browser-local state with optional `localStorage` persistence only for convenience, not as a critical dependency.
- Provide summary copying via an explicit user action and fall back gracefully if clipboard access fails.
- Use Vercel for preview and production deployment, with CLI-based deploy and rollback guidance captured in repo docs.

## Recommended implementation notes

- Keep the scoring engine framework-agnostic so it can be unit tested separately from the UI.
- Treat the summary copy action as progressive enhancement:
  - success path on HTTPS deploys
  - friendly failure message if clipboard access is unavailable
- Keep the initial app to one route and one data model so acceptance proof can focus on a single end-to-end journey.

## Questions still open

Confidence: medium confidence

- Whether the MVP should persist the last decision automatically on every edit or only preserve starter data until the user changes it. This is reversible and can be decided during implementation.
- Whether the first release should include URL-based sharing in addition to copyable text. This is useful but not required for the smallest shippable slice.

## Tooling notes

- Repo-local PRD was read first.
- Official docs were gathered via Context7 and official web results.
- No browser-intelligence sweep was needed because the product does not depend on dynamic third-party site behavior.
