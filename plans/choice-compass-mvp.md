# Plan: Choice Compass MVP

> Source PRD: GitHub issue `#1` and `docs/product-specs/choice-compass-prd.md`

## Architectural decisions

Durable decisions that apply across all phases:

- **Routes**: single-page app on `/`
- **Deploy target**: Vercel static frontend deployment with preview and production URLs
- **Runtime model**: client-side only, no backend, no auth, no required secrets
- **Key models**:
  - `Option`
  - `Criterion`
  - `Score entry`
  - `Decision summary`
- **Scoring model**: weighted deterministic scoring where each option total is derived from criterion weights and per-criterion scores
- **Persistence**: browser-local persistence may be added only as optional convenience
- **Acceptance focus**: real user can complete one compare-and-decide journey on desktop and mobile and copy the summary on a live deploy

---

## Phase 1: Starter Decision Flow

**User stories**: 1, 4, 5, 7, 8, 9, 11, 15

### What to build

Create a working starter experience that loads a sample decision, shows a scoring matrix, computes totals deterministically, and highlights a visible winner. This slice should prove the core product value without requiring users to configure every field from scratch.

### Acceptance criteria

- [ ] A user can open the app and immediately see a sample decision with multiple options and weighted criteria
- [ ] The app calculates weighted totals and ranks the available options
- [ ] The highest-ranked option is clearly highlighted with a concise recommendation
- [ ] The page runs as a static frontend with no backend dependency

---

## Phase 2: Editable Decision Workspace

**User stories**: 2, 3, 5, 6, 7, 8, 9, 10

### What to build

Turn the starter flow into a real workspace where users can edit option names, criteria, weights, and scores, with live updates to rankings and a short explanation of why the top option is winning.

### Acceptance criteria

- [ ] A user can add, edit, and remove options within the supported MVP limits
- [ ] A user can add, edit, and remove criteria and adjust their weights
- [ ] Updating a score or weight changes totals and ranking immediately
- [ ] The recommendation section explains the winning option in plain language

---

## Phase 3: Share, Reuse, and Ship

**User stories**: 12, 13, 14, 15

### What to build

Complete the smallest shippable slice by adding summary copying, reset behavior, optional local persistence, responsive polish, and deploy verification so the product is useful on a live URL.

### Acceptance criteria

- [ ] A user can copy a concise decision summary from an explicit action
- [ ] A user can reset the workspace to start a new decision
- [ ] The app remains usable on a small-screen mobile viewport
- [ ] The deployed app is verified on a real Vercel URL with browser-backed acceptance proof
