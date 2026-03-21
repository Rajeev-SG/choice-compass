import { describe, expect, it } from 'vitest'
import { analyzeDecision, buildDecisionSummary, winnerLead } from './scoring'
import { sampleDecision } from '../data/sampleDecision'

describe('scoring analysis', () => {
  it('ranks the sample decision with a clear winner', () => {
    const analysis = analyzeDecision(sampleDecision)

    expect(analysis.rankedOptions[0]?.optionName).toBe('Hybrid setup')
    expect(analysis.rankedOptions[0]?.normalized).toBeGreaterThan(
      analysis.rankedOptions[1]?.normalized ?? 0,
    )
    expect(winnerLead(analysis)).toBeGreaterThan(0)
  })

  it('builds a shareable summary', () => {
    const analysis = analyzeDecision(sampleDecision)
    const summary = buildDecisionSummary(sampleDecision, analysis)

    expect(summary).toContain('Top recommendation: Hybrid setup')
    expect(summary).toContain('Ranking:')
  })
})
