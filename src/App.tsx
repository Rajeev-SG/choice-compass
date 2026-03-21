import { useEffect, useMemo, useState } from 'react'
import { sampleDecision } from './data/sampleDecision'
import {
  MAX_CRITERIA,
  MAX_OPTIONS,
  MIN_CRITERIA,
  MIN_OPTIONS,
  analyzeDecision,
  buildDecisionSummary,
  clampScore,
  clampWeight,
  defaultScoreMap,
  scoreKey,
  winnerLead,
  type Criterion,
  type DecisionState,
  type Option,
} from './lib/scoring'

const STORAGE_KEY = 'choice-compass-state'

function createId(prefix: string) {
  const random = Math.random().toString(36).slice(2, 8)
  return `${prefix}-${random}`
}

function createBlankDecision(): DecisionState {
  const options: Option[] = [
    { id: createId('option'), name: 'Option A' },
    { id: createId('option'), name: 'Option B' },
  ]
  const criteria: Criterion[] = [
    { id: createId('criterion'), name: 'Impact', weight: 4 },
    { id: createId('criterion'), name: 'Effort', weight: 3 },
  ]

  return {
    title: 'Compare your next move',
    options,
    criteria,
    scores: defaultScoreMap(options, criteria),
  }
}

function loadInitialDecision() {
  if (typeof window === 'undefined') {
    return sampleDecision
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return sampleDecision
    }

    return JSON.parse(raw) as DecisionState
  } catch {
    return sampleDecision
  }
}

function fallbackCopy(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  const success = document.execCommand('copy')
  document.body.removeChild(textarea)
  return success
}

export default function App() {
  const [decision, setDecision] = useState<DecisionState>(loadInitialDecision)
  const [flashMessage, setFlashMessage] = useState('Clipboard-ready on HTTPS')

  const analysis = useMemo(() => analyzeDecision(decision), [decision])
  const summary = useMemo(
    () => buildDecisionSummary(decision, analysis),
    [analysis, decision],
  )
  const winner = analysis.rankedOptions[0]
  const lead = winnerLead(analysis)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decision))
    } catch {
      // Ignore local storage failures in private contexts.
    }
  }, [decision])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFlashMessage('Clipboard-ready on HTTPS')
    }, 2500)

    return () => window.clearTimeout(timer)
  }, [flashMessage])

  const updateOptionName = (optionId: string, name: string) => {
    setDecision((current) => ({
      ...current,
      options: current.options.map((option) =>
        option.id === optionId ? { ...option, name } : option,
      ),
    }))
  }

  const addOption = () => {
    setDecision((current) => {
      if (current.options.length >= MAX_OPTIONS) {
        return current
      }

      const nextOption = {
        id: createId('option'),
        name: `Option ${String.fromCharCode(65 + current.options.length)}`,
      }
      const options = [...current.options, nextOption]
      const scores = { ...current.scores }

      for (const criterion of current.criteria) {
        scores[scoreKey(nextOption.id, criterion.id)] = 3
      }

      return {
        ...current,
        options,
        scores,
      }
    })
  }

  const removeOption = (optionId: string) => {
    setDecision((current) => {
      if (current.options.length <= MIN_OPTIONS) {
        return current
      }

      const options = current.options.filter((option) => option.id !== optionId)
      const scores = Object.fromEntries(
        Object.entries(current.scores).filter(([key]) => !key.startsWith(`${optionId}:`)),
      )

      return {
        ...current,
        options,
        scores,
      }
    })
  }

  const updateCriterion = (criterionId: string, updates: Partial<Criterion>) => {
    setDecision((current) => ({
      ...current,
      criteria: current.criteria.map((criterion) =>
        criterion.id === criterionId
          ? {
              ...criterion,
              ...updates,
              weight:
                updates.weight === undefined
                  ? criterion.weight
                  : clampWeight(updates.weight),
            }
          : criterion,
      ),
    }))
  }

  const addCriterion = () => {
    setDecision((current) => {
      if (current.criteria.length >= MAX_CRITERIA) {
        return current
      }

      const nextCriterion = {
        id: createId('criterion'),
        name: `Criterion ${current.criteria.length + 1}`,
        weight: 3,
      }
      const criteria = [...current.criteria, nextCriterion]
      const scores = { ...current.scores }

      for (const option of current.options) {
        scores[scoreKey(option.id, nextCriterion.id)] = 3
      }

      return {
        ...current,
        criteria,
        scores,
      }
    })
  }

  const removeCriterion = (criterionId: string) => {
    setDecision((current) => {
      if (current.criteria.length <= MIN_CRITERIA) {
        return current
      }

      const criteria = current.criteria.filter((criterion) => criterion.id !== criterionId)
      const scores = Object.fromEntries(
        Object.entries(current.scores).filter(([key]) => !key.endsWith(`:${criterionId}`)),
      )

      return {
        ...current,
        criteria,
        scores,
      }
    })
  }

  const updateScore = (optionId: string, criterionId: string, score: number) => {
    setDecision((current) => ({
      ...current,
      scores: {
        ...current.scores,
        [scoreKey(optionId, criterionId)]: clampScore(score),
      },
    }))
  }

  const copySummary = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary)
      } else if (!fallbackCopy(summary)) {
        throw new Error('Copy not available')
      }

      setFlashMessage('Decision summary copied')
    } catch {
      setFlashMessage('Copy failed in this browser context')
    }
  }

  const loadSample = () => {
    setDecision(sampleDecision)
    setFlashMessage('Loaded starter decision')
  }

  const clearDecision = () => {
    setDecision(createBlankDecision())
    setFlashMessage('Started a blank comparison')
  }

  return (
    <div className="page-shell">
      <div className="page-aura page-aura-left" />
      <div className="page-aura page-aura-right" />

      <main className="app-shell">
        <section className="hero fade-up">
          <div>
            <p className="eyebrow">Choice Compass</p>
            <h1>Turn a fuzzy trade-off into a recommendation you can trust.</h1>
          </div>

          <div className="hero-copy">
            <p>
              Compare a few real options, weight what matters, and get an instant
              ranking without opening a spreadsheet.
            </p>

            <div className="hero-status">
              <span>{decision.options.length} options live</span>
              <span>{decision.criteria.length} criteria weighted</span>
              <span>{flashMessage}</span>
            </div>
          </div>
        </section>

        <section className="workspace-grid">
          <aside className="control-column fade-up" style={{ animationDelay: '90ms' }}>
            <div className="section-label">Setup</div>

            <label className="field-block">
              <span>Decision title</span>
              <input
                className="text-input title-input"
                value={decision.title}
                onChange={(event) =>
                  setDecision((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
              />
            </label>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Options</h2>
                  <p>Keep it small. A short shortlist produces sharper rankings.</p>
                </div>
                <button
                  className="ghost-button"
                  onClick={addOption}
                  disabled={decision.options.length >= MAX_OPTIONS}
                >
                  Add option
                </button>
              </div>

              <div className="stack-list">
                {decision.options.map((option, index) => (
                  <div className="line-editor" key={option.id}>
                    <label>
                      <span>{`Option ${index + 1}`}</span>
                      <input
                        className="text-input"
                        value={option.name}
                        onChange={(event) =>
                          updateOptionName(option.id, event.target.value)
                        }
                      />
                    </label>
                    <button
                      className="icon-button"
                      onClick={() => removeOption(option.id)}
                      disabled={decision.options.length <= MIN_OPTIONS}
                      aria-label={`Remove ${option.name}`}
                    >
                      x
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Criteria</h2>
                  <p>Weights steer the verdict. Higher means the factor matters more.</p>
                </div>
                <button
                  className="ghost-button"
                  onClick={addCriterion}
                  disabled={decision.criteria.length >= MAX_CRITERIA}
                >
                  Add criterion
                </button>
              </div>

              <div className="stack-list">
                {decision.criteria.map((criterion) => (
                  <div className="criterion-editor" key={criterion.id}>
                    <div className="line-editor">
                      <label>
                        <span>Criterion</span>
                        <input
                          className="text-input"
                          value={criterion.name}
                          onChange={(event) =>
                            updateCriterion(criterion.id, { name: event.target.value })
                          }
                        />
                      </label>
                      <button
                        className="icon-button"
                        onClick={() => removeCriterion(criterion.id)}
                        disabled={decision.criteria.length <= MIN_CRITERIA}
                        aria-label={`Remove ${criterion.name}`}
                      >
                        x
                      </button>
                    </div>

                    <label className="weight-row">
                      <span>{`Weight ${criterion.weight}/5`}</span>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={criterion.weight}
                        onChange={(event) =>
                          updateCriterion(criterion.id, {
                            weight: Number(event.target.value),
                          })
                        }
                      />
                    </label>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel quick-actions">
              <div className="panel-heading">
                <div>
                  <h2>Actions</h2>
                  <p>Reuse the workspace without losing the small-product pace.</p>
                </div>
              </div>

              <div className="action-row">
                <button className="primary-button" onClick={copySummary}>
                  Copy summary
                </button>
                <button className="secondary-button" onClick={loadSample}>
                  Load sample
                </button>
                <button className="secondary-button" onClick={clearDecision}>
                  Blank slate
                </button>
              </div>
            </section>
          </aside>

          <section className="result-column fade-up" style={{ animationDelay: '180ms' }}>
            <div className="section-label">Recommendation</div>

            <article className="winner-panel">
              <div className="winner-head">
                <p className="winner-kicker">Best fit right now</p>
                <div className="winner-score">
                  <strong>{winner?.normalized ?? 0}%</strong>
                  <span>{`Lead: ${lead} weighted points`}</span>
                </div>
              </div>

              <h2>{winner?.optionName ?? 'Add options to compare'}</h2>

              <p className="winner-summary">
                {winner
                  ? `It wins by staying strongest on ${winner.contributions
                      .slice(0, 2)
                      .map((item) => item.criterionName.toLowerCase())
                      .join(' and ')}.`
                  : 'Add options and criteria to generate a recommendation.'}
              </p>

              <div className="contribution-grid">
                {winner?.contributions.slice(0, 3).map((contribution) => (
                  <div className="contribution-pill" key={contribution.criterionId}>
                    <span>{contribution.criterionName}</span>
                    <strong>{`${contribution.weightedScore} pts`}</strong>
                  </div>
                ))}
              </div>
            </article>

            <article className="ranking-panel">
              <div className="panel-heading compact">
                <div>
                  <h2>Ranking</h2>
                  <p>Weighted totals refresh instantly as you score each cell.</p>
                </div>
              </div>

              <div className="ranking-list">
                {analysis.rankedOptions.map((option, index) => (
                  <div
                    className={`ranking-item ${index === 0 ? 'ranking-item-active' : ''}`}
                    key={option.optionId}
                  >
                    <div>
                      <span className="ranking-position">{`0${index + 1}`}</span>
                      <h3>{option.optionName}</h3>
                    </div>
                    <div className="ranking-score">
                      <strong>{`${option.normalized}%`}</strong>
                      <span>{`${option.total} pts`}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </section>

        <section className="matrix-panel fade-up" style={{ animationDelay: '260ms' }}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow subtle">Scoreboard</p>
              <h2>Rate each option against each criterion.</h2>
            </div>
            <p className="matrix-caption">1 is weak, 5 is strong.</p>
          </div>

          <div className="matrix-scroll">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Criterion</th>
                  {decision.options.map((option) => (
                    <th key={option.id}>{option.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {decision.criteria.map((criterion) => (
                  <tr key={criterion.id}>
                    <th>
                      <div className="criterion-heading">
                        <span>{criterion.name}</span>
                        <strong>{`Weight ${criterion.weight}`}</strong>
                      </div>
                    </th>
                    {decision.options.map((option) => (
                      <td key={option.id}>
                        <div className="score-rail" role="group" aria-label={option.name}>
                          {[1, 2, 3, 4, 5].map((value) => {
                            const selected =
                              decision.scores[scoreKey(option.id, criterion.id)] === value
                            return (
                              <button
                                className={`score-chip ${selected ? 'score-chip-active' : ''}`}
                                key={value}
                                onClick={() => updateScore(option.id, criterion.id, value)}
                              >
                                {value}
                              </button>
                            )
                          })}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}
