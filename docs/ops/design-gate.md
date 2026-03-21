# Design Gate

Use this workflow for any user-facing Choice Compass change so design skills do not stop at "looks better" while the actual journey remains confusing.

## Why this exists

The first mobile redesign pass improved polish and hierarchy but still put the recommendation ahead of the setup flow on small screens. The design skills helped with tone, hierarchy, and proof, but they did not by themselves enforce narrative order.

This repo therefore treats design as a gated workflow, not a loose aesthetic pass.

## Required sequence

1. `frontend-design`
2. `critique`
3. `distill` when the page feels cognitively noisy or the primary job is unclear
4. `audit`
5. `polish`
6. `design-proof`
7. `acceptance-proof` when user behavior also matters

## Mandatory checks

Every user-facing pass must answer all of these before it is considered done.

### Context

- Who is the user?
- What is the primary job on this screen?
- What should the interface feel like?

### Narrative order

- On desktop, does the layout support the primary job without hiding the answer?
- On mobile, does the vertical order match the user journey?
- Does the screen ask the user to understand output before they have completed the inputs?

For tools like Choice Compass, the expected mobile order is:

1. frame the decision
2. shape the shortlist
3. weight the criteria
4. score the options
5. review the recommendation
6. review the ranking

If the mobile layout breaks this order, the pass fails even if the page looks polished.

### Primary-action clarity

- Can a new user tell what to do in under two seconds?
- Is the primary action visually dominant?
- Is there any competing panel that steals attention too early?

### Responsive usability

- Are touch targets large enough?
- Is critical functionality still present on mobile?
- Does the mobile layout adapt the interaction instead of just shrinking it?

### Proof

- Desktop screenshot captured
- Mobile screenshot captured
- Console check captured
- Visible delta summarized in plain language

## Design-review output

A complete design pass should leave behind:

- the art direction in one sentence
- the critique verdict
- the specific issue found, if any
- what changed after distill or polish
- proof that desktop and mobile both work

## Failure rule

Do not declare a design pass successful if:

- the screen is prettier but the task flow is still confusing
- the mobile layout changes emphasis but not order
- screenshots exist but do not demonstrate why the new layout is better
