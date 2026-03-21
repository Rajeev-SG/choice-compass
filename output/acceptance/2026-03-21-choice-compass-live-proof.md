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
- Initial winner on live deploy: `Hybrid setup`
- After updating the score, winner changed to `Paper notebook`
- Copy action flash message: `Decision summary copied`
- Playwright console capture reported `0` errors and `0` warnings
- Mobile screenshot shows the full flow in a single-column layout with the recommendation and ranking still visible

## Evidence

- Desktop before interaction: `output/playwright/deploy-desktop-before.png`
- Desktop after score change and copy action: `output/playwright/deploy-desktop-after.png`
- Mobile viewport capture: `output/playwright/deploy-mobile.png`
- Console capture: `.playwright-cli/console-2026-03-21T14-47-22-670Z.log`
- Deployment inspection:
  - public preview URL: `https://choice-compass-1rcaa1oum-rajeevgills-projects.vercel.app`
  - public live alias: `https://choice-compass-pi.vercel.app/`
  - deployment id: `dpl_5nNAQMvT6KbEXTmA8Hp6k95Ejo9Y`

## Pass or fail

Pass

## Follow-up risk

- Vercel alias behavior was inconsistent across generated domains during this run:
  - `choice-compass-pi.vercel.app` was public and suitable for acceptance proof
  - other generated aliases redirected to Vercel login
- The ship loop should explicitly call out which alias is public before browser proof starts.
