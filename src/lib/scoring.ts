export type Option = {
  id: string
  name: string
}

export type Criterion = {
  id: string
  name: string
  weight: number
}

export type DecisionState = {
  title: string
  options: Option[]
  criteria: Criterion[]
  scores: Record<string, number>
}

export type Contribution = {
  criterionId: string
  criterionName: string
  weight: number
  score: number
  weightedScore: number
}

export type RankedOption = {
  optionId: string
  optionName: string
  total: number
  normalized: number
  contributions: Contribution[]
}

export type DecisionAnalysis = {
  maxTotal: number
  rankedOptions: RankedOption[]
}

export const MAX_SCORE = 5
export const MIN_OPTIONS = 2
export const MAX_OPTIONS = 4
export const MIN_CRITERIA = 2
export const MAX_CRITERIA = 6

export function scoreKey(optionId: string, criterionId: string) {
  return `${optionId}:${criterionId}`
}

export function clampWeight(weight: number) {
  return Math.max(1, Math.min(5, Math.round(weight)))
}

export function clampScore(score: number) {
  return Math.max(1, Math.min(MAX_SCORE, Math.round(score)))
}

export function defaultScoreMap(
  options: Option[],
  criteria: Criterion[],
  fallback = 3,
) {
  const scores: Record<string, number> = {}

  for (const option of options) {
    for (const criterion of criteria) {
      scores[scoreKey(option.id, criterion.id)] = fallback
    }
  }

  return scores
}

export function sanitizeDecision(input: DecisionState): DecisionState {
  const options = input.options
    .slice(0, MAX_OPTIONS)
    .filter((option) => option.name.trim())
  const criteria = input.criteria
    .slice(0, MAX_CRITERIA)
    .filter((criterion) => criterion.name.trim())
    .map((criterion) => ({ ...criterion, weight: clampWeight(criterion.weight) }))

  const safeOptions = options.length >= MIN_OPTIONS ? options : input.options.slice(0, MIN_OPTIONS)
  const safeCriteria =
    criteria.length >= MIN_CRITERIA ? criteria : input.criteria.slice(0, MIN_CRITERIA)

  const scores = defaultScoreMap(safeOptions, safeCriteria)

  for (const option of safeOptions) {
    for (const criterion of safeCriteria) {
      const key = scoreKey(option.id, criterion.id)
      const value = input.scores[key]
      scores[key] = clampScore(typeof value === 'number' ? value : 3)
    }
  }

  return {
    title: input.title.trim() || 'Untitled decision',
    options: safeOptions,
    criteria: safeCriteria,
    scores,
  }
}

export function analyzeDecision(input: DecisionState): DecisionAnalysis {
  const decision = sanitizeDecision(input)
  const maxTotal =
    decision.criteria.reduce((sum, criterion) => sum + criterion.weight, 0) * MAX_SCORE

  const rankedOptions = decision.options
    .map((option) => {
      const contributions = decision.criteria.map((criterion) => {
        const score = decision.scores[scoreKey(option.id, criterion.id)] ?? 3
        return {
          criterionId: criterion.id,
          criterionName: criterion.name,
          weight: criterion.weight,
          score,
          weightedScore: score * criterion.weight,
        }
      })

      const total = contributions.reduce(
        (sum, contribution) => sum + contribution.weightedScore,
        0,
      )

      return {
        optionId: option.id,
        optionName: option.name,
        total,
        normalized: maxTotal === 0 ? 0 : Math.round((total / maxTotal) * 100),
        contributions: contributions.sort(
          (left, right) => right.weightedScore - left.weightedScore,
        ),
      }
    })
    .sort((left, right) => right.total - left.total)

  return {
    maxTotal,
    rankedOptions,
  }
}

export function buildDecisionSummary(
  decision: DecisionState,
  analysis: DecisionAnalysis,
) {
  const winner = analysis.rankedOptions[0]
  if (!winner) {
    return 'No recommendation available yet.'
  }

  const reasons = winner.contributions
    .slice(0, 2)
    .map((contribution) => `${contribution.criterionName} (${contribution.score}/5)`)
    .join(', ')

  const ranking = analysis.rankedOptions
    .map((option, index) => `${index + 1}. ${option.optionName} - ${option.normalized}%`)
    .join('\n')

  return [
    `${decision.title}`,
    '',
    `Top recommendation: ${winner.optionName} (${winner.normalized}%)`,
    `Why it leads: ${reasons}.`,
    '',
    'Ranking:',
    ranking,
  ].join('\n')
}

export function winnerLead(analysis: DecisionAnalysis) {
  if (analysis.rankedOptions.length < 2) {
    return 0
  }

  return analysis.rankedOptions[0].total - analysis.rankedOptions[1].total
}
