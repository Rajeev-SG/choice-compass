import type { DecisionState } from '../lib/scoring'

export const sampleDecision: DecisionState = {
  title: 'Choose a focus tool for the next quarter',
  options: [
    { id: 'option-notebook', name: 'Paper notebook' },
    { id: 'option-kanban', name: 'Kanban app' },
    { id: 'option-hybrid', name: 'Hybrid setup' },
  ],
  criteria: [
    { id: 'criterion-speed', name: 'Fast to update', weight: 4 },
    { id: 'criterion-clarity', name: 'Decision clarity', weight: 5 },
    { id: 'criterion-cost', name: 'Low cost', weight: 3 },
    { id: 'criterion-stickiness', name: 'Easy to keep using', weight: 4 },
  ],
  scores: {
    'option-notebook:criterion-speed': 4,
    'option-notebook:criterion-clarity': 3,
    'option-notebook:criterion-cost': 5,
    'option-notebook:criterion-stickiness': 4,
    'option-kanban:criterion-speed': 3,
    'option-kanban:criterion-clarity': 4,
    'option-kanban:criterion-cost': 3,
    'option-kanban:criterion-stickiness': 3,
    'option-hybrid:criterion-speed': 4,
    'option-hybrid:criterion-clarity': 5,
    'option-hybrid:criterion-cost': 4,
    'option-hybrid:criterion-stickiness': 4,
  },
}
