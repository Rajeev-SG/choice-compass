# Choice Compass Acceptance Proof

## Target flow

Verify the live deployed app on `https://choice-compass-pi.vercel.app/` by exercising the core user journey:

1. Load the starter decision
2. Confirm the initial winner
3. Change a score in the matrix
4. Confirm the recommendation updates
5. Copy the decision summary
6. Confirm the app remains usable on mobile

## Expected behavior

- The page loads without login or server-side dependencies
- The starter decision recommends `Hybrid setup`
- Changing `Paper notebook` to `5` for `Decision clarity` flips the winner to `Paper notebook`
- Clicking `Copy summary` succeeds on HTTPS
- The page renders without console errors
- The mobile layout remains functional

## Observed behavior

- Live alias `https://choice-compass-pi.vercel.app/` returned HTTP `200`
- Production deployment `dpl_BfdRQfGbzrkfoXfX6aoEV2xNNd4p` was `Ready`
- Initial winner on live deploy: `Hybrid setup`
- After updating `Paper notebook` to `5` for `Decision clarity`, winner changed to `Paper notebook`
- Copy action flash message: `Decision summary copied`
- Browser console reported `0` errors and `0` warnings during the live proof
- Mobile layout now follows the product journey in order: setup, shortlist, weighting, scoring, then recommendation and ranking
- Desktop layout keeps the recommendation visible alongside the setup and scoring workspace

## Evidence

- Desktop live capture: `output/playwright/deploy-desktop-2026-03-21.png`
- Mobile live capture: `output/playwright/deploy-mobile-2026-03-21.png`
- Console evidence: Playwright browser console readout showed `0` errors and `0` warnings during the live run
- Deployment inspection:
  - production deployment URL: `https://choice-compass-odrdyjhb0-rajeevgills-projects.vercel.app`
  - public live alias: `https://choice-compass-pi.vercel.app/`
  - deployment id: `dpl_BfdRQfGbzrkfoXfX6aoEV2xNNd4p`

## Pass or fail

Pass

## Follow-up risk

- Vercel alias behavior was inconsistent across generated domains during this run:
  - `choice-compass-pi.vercel.app` was public and suitable for acceptance proof
  - other generated aliases redirected to Vercel login
- The ship loop should explicitly call out which alias is public before browser proof starts.
