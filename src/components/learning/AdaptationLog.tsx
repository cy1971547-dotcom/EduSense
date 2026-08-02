import type { AdaptationEvent } from '@/types'
import { CheckCircle2, XCircle, TrendingUp, TrendingDown, AlertTriangle, RefreshCw, Zap, Play } from 'lucide-react'
import { clsx } from 'clsx'

interface AdaptationLogProps {
  events: AdaptationEvent[]
}

const eventConfig = {
  correct: { icon: CheckCircle2, color: 'text-proficient', bg: 'bg-proficient/10' },
  incorrect: { icon: XCircle, color: 'text-weak', bg: 'bg-weak/10' },
  'difficulty-increased': { icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/10' },
  'difficulty-decreased': { icon: TrendingDown, color: 'text-developing', bg: 'bg-developing/10' },
  'remediation-triggered': { icon: AlertTriangle, color: 'text-developing', bg: 'bg-developing/10' },
  'mastery-updated': { icon: Zap, color: 'text-text-secondary', bg: 'bg-surface-3' },
  'concept-gap-detected': { icon: AlertTriangle, color: 'text-weak', bg: 'bg-weak/10' },
  'recovery-detected': { icon: RefreshCw, color: 'text-proficient', bg: 'bg-proficient/10' },
  'session-started': { icon: Play, color: 'text-primary', bg: 'bg-primary/10' },
  'session-completed': { icon: CheckCircle2, color: 'text-mastered', bg: 'bg-mastered/10' },
}

function groupEventsByQuestion(events: AdaptationEvent[]) {
  const groups: { qNum: number; events: AdaptationEvent[] }[] = []
  for (const evt of events) {
    const existing = groups.find(g => g.qNum === evt.questionNumber)
    if (existing) {
      existing.events.push(evt)
    } else {
      groups.push({ qNum: evt.questionNumber, events: [evt] })
    }
  }
  return groups
}

export function AdaptationLog({ events }: AdaptationLogProps) {
  if (events.length === 0) {
    return (
      <p className="text-text-muted text-sm text-center py-8">
        No adaptation events yet. Complete some questions to see the log.
      </p>
    )
  }

  const groups = groupEventsByQuestion(events)

  return (
    <div className="flex flex-col gap-5">
      {groups.map(({ qNum, events: groupEvents }) => {
        const primaryEvent = groupEvents.find(e => e.eventType === 'correct' || e.eventType === 'incorrect')
        const concept = groupEvents[0]?.concept
        const difficulty = groupEvents[0]?.difficulty

        const conceptLabels: Record<string, string> = {
          'basic-concepts': 'Basic Concepts',
          'trig-ratios': 'Trig Ratios',
          'standard-values': 'Standard Values',
          identities: 'Identities',
          applications: 'Applications',
        }
        const diffLabels: Record<string, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

        return (
          <div key={qNum} className="border border-border/30 rounded-2xl overflow-hidden">
            {/* Question header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-surface-3 border-b border-border/20">
              <span className="font-mono text-xs text-text-muted">QUESTION {qNum}</span>
              <span className="font-mono text-xs text-text-secondary">
                {conceptLabels[concept]} · {diffLabels[difficulty]}
              </span>
              {primaryEvent && (
                <span
                  className={clsx(
                    'ml-auto font-mono text-xs font-semibold',
                    primaryEvent.eventType === 'correct' ? 'text-proficient' : 'text-weak'
                  )}
                >
                  {primaryEvent.eventType === 'correct' ? 'Correct' : 'Incorrect'}
                </span>
              )}
            </div>

            {/* Events */}
            <div className="divide-y divide-border/10">
              {groupEvents
                .filter(e => e.eventType !== 'mastery-updated' || groupEvents.length === 1)
                .map(evt => {
                  const cfg = eventConfig[evt.eventType] ?? eventConfig.correct
                  const Icon = cfg.icon

                  return (
                    <div key={evt.id} className="flex items-start gap-3 px-4 py-3">
                      <div className={clsx('mt-0.5 p-1.5 rounded-lg flex-shrink-0', cfg.bg)}>
                        <Icon size={12} className={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {evt.description}
                        </p>
                        {evt.masteryBefore !== undefined && evt.masteryAfter !== undefined && evt.masteryBefore !== evt.masteryAfter && (
                          <p className="font-mono text-[10px] text-text-muted mt-0.5">
                            Mastery {evt.masteryBefore}% → {evt.masteryAfter}%
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
