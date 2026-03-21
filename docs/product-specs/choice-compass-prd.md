# Product Requirements Document: Choice Compass

## Problem Statement

People often need to choose between a small set of real options, but the decision gets muddied by inconsistent criteria, gut-feel scoring, and ad hoc notes spread across tabs or paper. Lightweight choices do not justify opening a spreadsheet, yet people still want a structured way to compare trade-offs and feel confident about the result.

## Solution

Choice Compass is a small web app that helps a single user compare `2-4` options against weighted criteria, see a ranked recommendation instantly, and copy a compact summary of the result. The product should feel fast, clear, and trustworthy, with no account setup, no backend, and no paid dependencies.

## User Stories

1. As a user, I want to add multiple options, so that I can compare real choices in one place.
2. As a user, I want to rename options freely, so that the tool matches my actual decision.
3. As a user, I want to define my own criteria, so that the comparison reflects what matters to me.
4. As a user, I want to assign a weight to each criterion, so that more important factors count more.
5. As a user, I want to score each option against every criterion, so that the comparison is consistent instead of fuzzy.
6. As a user, I want to edit weights and scores in place, so that I can refine the decision without starting over.
7. As a user, I want to see total weighted scores update immediately, so that I understand the impact of my changes.
8. As a user, I want to see the best option highlighted clearly, so that I can identify the recommendation at a glance.
9. As a user, I want to see a ranked list of all options, so that I understand the trade-off between first and second place.
10. As a user, I want a short explanation of why the top option won, so that the result feels credible and shareable.
11. As a user, I want starter defaults or a sample decision, so that I can understand the tool quickly on first load.
12. As a user, I want to reset the decision easily, so that I can reuse the tool for another comparison.
13. As a user, I want to copy a summary of the decision, so that I can paste it into chat, notes, or email.
14. As a user on mobile, I want the app to remain usable on a small screen, so that I can compare options without needing a desktop.
15. As a user, I want the page to work without sign-in or waiting for a server, so that the tool feels instant and low-friction.

## Implementation Decisions

- Product scope stays intentionally small: one route, one primary journey, one user, one browser session.
- The app will be a static or near-static frontend with no backend and no required secrets.
- The core experience is a single decision workspace containing:
  - option management
  - criteria and weight management
  - a scoring matrix
  - ranked results
  - a copyable summary
- The scoring model should be deterministic and easy to explain:
  - each criterion has a weight
  - each option gets a score for each criterion
  - totals are computed from weighted scores
- The recommendation view should surface both:
  - the top-ranked option
  - the criteria that most influenced the outcome
- A small set of starter data or demo content should help first-time users understand the product immediately.
- Optional browser-local persistence is acceptable if it stays simple and reversible.
- The design should feel polished and intentional, but implementation should avoid heavy dependencies or complex charting.
- The deploy target should be a low-cost static hosting path with easy preview and live verification.

## Testing Decisions

- Good tests should focus on externally visible behavior and deterministic scoring outcomes, not internal component implementation details.
- The scoring engine should be tested with behavior-focused unit tests because it is the deepest and most reusable module.
- UI tests should cover the core journey:
  - create or edit options
  - add weighted criteria
  - score the matrix
  - observe the recommendation
  - copy the summary
- Browser-backed acceptance proof should verify the shipped user journey on a real deploy, including desktop and mobile checks.
- Accessibility and responsiveness should be validated at the user-flow level for the MVP, even if the app does not yet have a full accessibility audit.

## Out of Scope

- User accounts or authentication
- Cloud persistence, syncing, or saved history across devices
- Real-time collaboration
- AI-generated suggestions or auto-filled criteria
- Advanced analytics, dashboards, or charts
- Payments, subscriptions, or monetization
- Complex templates for multiple verticals in the first release
- Native mobile apps

## Further Notes

- Default to the safest low-cost shipping path even when richer options exist.
- Favor clarity and trust over feature count.
- When in doubt, choose a smaller reversible option that strengthens the end-to-end workflow and deployed user experience.
