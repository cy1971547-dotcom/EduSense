import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { ArrowRight, TrendingUp, History, Trophy } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { KnowledgeMap } from '@/components/learning/KnowledgeMap'
import { AdaptationLog } from '@/components/learning/AdaptationLog'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { CONCEPT_ORDER, CONCEPTS } from '@/data/concepts'
import { getOverallMastery } from '@/engine/masteryEngine'
import { getNextRecommendation, generateLearningPath } from '@/engine/pathGenerator'
import { clsx } from 'clsx'

export function ResultsPage() {
  const navigate = useNavigate()
  const { state, setLearningPath } = useApp()
  const [showAdaptLog, setShowAdaptLog] = useState(false)

  const result = state.lastSessionResult
  if (!result || !state.diagnosticResult) {
    return <Navigate to="/map" replace />
  }

  const { masteryBefore, masteryAfter, focusConcept, adaptationEvents } = result
  const conceptInfo = CONCEPTS[focusConcept]
  const beforeScore = masteryBefore[focusConcept].score
  const afterScore = masteryAfter[focusConcept].score
  const delta = afterScore - beforeScore
  const overallAfter = getOverallMastery(masteryAfter)
  const { concept: nextConcept, reason: nextReason } = getNextRecommendation(masteryAfter)

  const sessionAccuracy = result.questionsAttempted > 0
    ? Math.round((result.correctAnswers / result.questionsAttempted) * 100)
    : 0

  function handleContinue() {
    // Generate a new path based on updated mastery
    const newPath = generateLearningPath(masteryAfter)
    setLearningPath(newPath)
    navigate('/map')
  }

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 rounded-2xl mb-4">
            <Trophy size={22} className="text-primary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-3">
            Session Complete
          </h1>
          <p className="text-text-secondary max-w-md mx-auto">
            {delta > 0
              ? `Your understanding of ${conceptInfo.label.toLowerCase()} improved. Here's what changed.`
              : delta === 0
              ? `You maintained your understanding of ${conceptInfo.label.toLowerCase()}.`
              : `EduSense adjusted your path based on what needs more work.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Before/After + stats */}
          <div className="flex flex-col gap-5">
            {/* Main mastery change */}
            <Card className="p-6 animate-slide-up" style={{ animationDelay: '0.1s' } as React.CSSProperties}>
              <h2 className="font-display text-lg text-text-primary mb-5">
                Mastery Change
              </h2>
              {/* Focus concept */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">{conceptInfo.label}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={clsx(
                        'flex items-center gap-1 font-mono text-sm font-semibold',
                        delta > 0 ? 'text-proficient' : delta < 0 ? 'text-weak' : 'text-text-muted'
                      )}
                    >
                      {delta > 0 && <TrendingUp size={14} />}
                      {delta >= 0 ? '+' : ''}{delta}%
                    </span>
                    <MasteryBadge status={masteryAfter[focusConcept].status} />
                  </div>
                </div>
                {/* Before → After bars */}
                <div className="flex flex-col gap-2">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-[10px] text-text-muted">Before</span>
                      <span className="font-mono text-[10px] text-text-muted">{beforeScore}%</span>
                    </div>
                    <MasteryBar
                      score={beforeScore}
                      status={masteryBefore[focusConcept].status}
                      animated={false}
                      className="opacity-50"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-[10px] text-text-primary font-semibold">After</span>
                      <span className="font-mono text-[10px] text-text-primary font-semibold">{afterScore}%</span>
                    </div>
                    <MasteryBar
                      score={afterScore}
                      status={masteryAfter[focusConcept].status}
                    />
                  </div>
                </div>
              </div>

              {/* All concepts */}
              <div className="border-t border-border/20 pt-4">
                <h3 className="text-xs font-semibold text-text-secondary mb-3 uppercase tracking-wide font-mono">
                  All Concepts
                </h3>
                <div className="flex flex-col gap-3">
                  {CONCEPT_ORDER.map(concept => {
                    const before = masteryBefore[concept].score
                    const after = masteryAfter[concept].score
                    const diff = after - before
                    return (
                      <div key={concept}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-text-secondary">{CONCEPTS[concept].shortLabel}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-text-muted">{before}%</span>
                            <span className="text-text-muted text-xs">→</span>
                            <span className="font-mono text-xs text-text-primary font-semibold">{after}%</span>
                            {diff !== 0 && (
                              <span className={clsx(
                                'font-mono text-[10px]',
                                diff > 0 ? 'text-proficient' : 'text-weak'
                              )}>
                                {diff > 0 ? '+' : ''}{diff}
                              </span>
                            )}
                          </div>
                        </div>
                        <MasteryBar score={after} status={masteryAfter[concept].status} />
                      </div>
                    )
                  })}
                </div>
              </div>
            </Card>

            {/* Session stats */}
            <Card className="p-6 animate-slide-up" style={{ animationDelay: '0.15s' } as React.CSSProperties}>
              <h2 className="font-display text-lg text-text-primary mb-4">Session Stats</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="font-mono text-2xl font-semibold text-primary">{result.questionsAttempted}</p>
                  <p className="text-xs text-text-muted mt-1">Questions</p>
                </div>
                <div className="text-center">
                  <p className="font-mono text-2xl font-semibold text-proficient">{result.correctAnswers}</p>
                  <p className="text-xs text-text-muted mt-1">Correct</p>
                </div>
                <div className="text-center">
                  <p className="font-mono text-2xl font-semibold text-text-primary">{sessionAccuracy}%</p>
                  <p className="text-xs text-text-muted mt-1">Accuracy</p>
                </div>
              </div>
              <div className="mt-4 border-t border-border/20 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-muted">Overall Mastery</span>
                  <span className="font-mono text-sm font-semibold text-text-primary">{overallAfter}%</span>
                </div>
              </div>
            </Card>

            {/* Adaptation log trigger */}
            <button
              onClick={() => setShowAdaptLog(true)}
              className="flex items-center gap-2 p-4 bg-surface-2 border border-border/30 rounded-2xl hover:border-primary/40 hover:bg-surface-3 transition-all text-left animate-slide-up"
              style={{ animationDelay: '0.2s' } as React.CSSProperties}
            >
              <div className="w-8 h-8 bg-primary/15 rounded-xl flex items-center justify-center flex-shrink-0">
                <History size={14} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">How EduSense Adapted</p>
                <p className="text-xs text-text-muted">{adaptationEvents.length} adaptation events recorded</p>
              </div>
              <ArrowRight size={14} className="text-text-muted ml-auto" />
            </button>
          </div>

          {/* Right: Updated map + next step */}
          <div className="flex flex-col gap-5">
            {/* Updated Knowledge Map */}
            <Card className="p-6 animate-slide-up" style={{ animationDelay: '0.12s' } as React.CSSProperties}>
              <h2 className="font-display text-lg text-text-primary mb-5">Updated Knowledge Map</h2>
              <KnowledgeMap masteryMap={masteryAfter} focusConcept={focusConcept} />
            </Card>

            {/* Next recommendation */}
            <Card className="p-6 animate-slide-up" style={{ animationDelay: '0.22s' } as React.CSSProperties}>
              <h2 className="font-display text-lg text-text-primary mb-2">What's Next</h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-5">{nextReason}</p>
              <div className="flex flex-col gap-3">
                <Button onClick={handleContinue} className="w-full gap-2">
                  Continue Learning
                  <ArrowRight size={16} />
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate('/map')}
                  className="w-full"
                >
                  View Learning Map
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Adaptation Log Modal */}
        <Modal
          open={showAdaptLog}
          onClose={() => setShowAdaptLog(false)}
          title="How EduSense Adapted"
          size="lg"
        >
          <div className="mb-4">
            <p className="text-text-secondary text-sm leading-relaxed">
              Every decision EduSense made during your session — mastery changes, difficulty shifts, and remediation triggers.
            </p>
          </div>
          <AdaptationLog events={adaptationEvents} />
        </Modal>
      </div>
    </div>
  )
}
