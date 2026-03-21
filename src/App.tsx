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
  const runnerUp = analysis.rankedOptions[1]
  const topContributions = winner?.contributions.slice(0, 3) ?? []
  const scoringCells = decision.options.length * decision.criteria.length
  const confidenceLabel =
    lead >= 8 ? 'Clear lead' : lead >= 4 ? 'Narrow lead' : 'Tight call'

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

  const resultPanels = (
    <>
      <article className="winner-panel sticky-panel">
        <div className="winner-toolbar">
          <div>
            <p className="winner-kicker">Live recommendation</p>
            <p className="winner-caption">
              The verdict updates the moment you change a weight or score.
            </p>
          </div>
          <button className="secondary-button compact-button" onClick={copySummary}>
            Copy summary
          </button>
        </div>

        <div className="winner-headline">
          <div className="winner-copy">
            <span className="confidence-chip">{confidenceLabel}</span>
            <h2>{winner?.optionName ?? 'Add options to compare'}</h2>
            <p className="winner-summary">
              {winner
                ? `It leads because ${winner.contributions
                    .slice(0, 2)
                    .map((item) => item.criterionName.toLowerCase())
                    .join(' and ')} are carrying the most weight right now.`
                : 'Add options and criteria to generate a recommendation.'}
            </p>
          </div>

          <div className="winner-score">
            <strong>{winner?.normalized ?? 0}%</strong>
            <span>{`Lead: ${lead} weighted points`}</span>
          </div>
        </div>

        <div className="winner-meta">
          <div className="metric-card">
            <span>Runner-up</span>
            <strong>{runnerUp?.optionName ?? 'Waiting for a shortlist'}</strong>
          </div>
          <div className="metric-card">
            <span>Comparisons live</span>
            <strong>{scoringCells}</strong>
          </div>
        </div>

        <div className="contribution-grid">
          {topContributions.map((contribution) => (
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
            <p className="eyebrow subtle">Rank order</p>
            <h2>See the trade-off, not just the winner.</h2>
            <p>Use this to spot whether the top pick is obvious or a close call.</p>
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
    </>
  )

  return (
    <div className="page-shell">
      <div className="page-aura page-aura-left" />
      <div className="page-aura page-aura-right" />

      <main className="app-shell">
        <section className="hero fade-up">
          <div className="hero-copy-block">
            <p className="eyebrow">Choice Compass</p>
            <h1>Turn a fuzzy trade-off into a recommendation you can trust.</h1>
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

          <div className="hero-playbook">
            <p className="playbook-label">How to use it</p>
            <ol className="playbook-list">
              <li>Name the decision and trim the shortlist.</li>
              <li>Weight the criteria that really matter.</li>
              <li>Tap scores and watch the verdict change instantly.</li>
            </ol>
            <p className="playbook-note">
              Start with the sample decision, then tune it until the winner feels
              earned rather than accidental.
            </p>
          </div>
        </section>

        <section className="workspace-grid">
          <section
            className="result-column desktop-result fade-up"
            style={{ animationDelay: '180ms' }}
          >
            {resultPanels}
          </section>

          <aside className="control-column fade-up" style={{ animationDelay: '90ms' }}>
            <section className="panel intro-panel">
              <div className="section-label">Step 1</div>
              <div className="panel-heading compact">
                <div>
                  <h2>Frame the decision</h2>
                  <p>Keep the title crisp so the verdict stays honest.</p>
                </div>
              </div>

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

              <div className="action-row">
                <button className="secondary-button" onClick={loadSample}>
                  Load sample
                </button>
                <button className="ghost-button" onClick={clearDecision}>
                  Blank slate
                </button>
              </div>
            </section>

            <section className="panel panel-step">
              <div className="panel-heading">
                <div>
                  <div className="section-label">Step 2</div>
                  <h2>Shape the shortlist</h2>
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

            <section className="panel panel-step">
              <div className="panel-heading">
                <div>
                  <div className="section-label">Step 3</div>
                  <h2>Weight what matters</h2>
                  <p>Higher weights tell the app which trade-offs should dominate.</p>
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
          </aside>
        </section>

        <section className="matrix-panel fade-up" style={{ animationDelay: '260ms' }}>
          <div className="panel-heading">
            <div>
              <div className="section-label">Step 4</div>
              <h2>Score each option against each criterion.</h2>
              <p>Tap fast. Every score updates the verdict instantly.</p>
            </div>
            <p className="matrix-caption">1 is weak, 5 is strong.</p>
          </div>

          <div className="matrix-scroll desktop-matrix">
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
                                aria-label={`${option.name} scored ${value} out of 5 for ${criterion.name}`}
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

          <div className="mobile-matrix">
            {decision.criteria.map((criterion) => (
              <article className="mobile-criterion-card" key={criterion.id}>
                <div className="criterion-heading">
                  <span>{criterion.name}</span>
                  <strong>{`Weight ${criterion.weight}`}</strong>
                </div>

                <div className="mobile-score-stack">
                  {decision.options.map((option) => (
                    <div className="mobile-option-row" key={option.id}>
                      <div className="mobile-option-head">
                        <span>{option.name}</span>
                        <strong>
                          {decision.scores[scoreKey(option.id, criterion.id)]}/5
                        </strong>
                      </div>

                      <div className="score-rail" role="group" aria-label={option.name}>
                        {[1, 2, 3, 4, 5].map((value) => {
                          const selected =
                            decision.scores[scoreKey(option.id, criterion.id)] === value
                          return (
                            <button
                              className={`score-chip ${selected ? 'score-chip-active' : ''}`}
                              key={value}
                              aria-label={`${option.name} scored ${value} out of 5 for ${criterion.name}`}
                              onClick={() => updateScore(option.id, criterion.id, value)}
                            >
                              {value}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="result-column mobile-result fade-up" style={{ animationDelay: '320ms' }}>
          {resultPanels}
        </section>
      </main>
    </div>
  )
}
