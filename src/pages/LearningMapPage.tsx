import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { ArrowRight, HelpCircle, ChevronDown, ChevronUp, BookOpen, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { KnowledgeMap } from '@/components/learning/KnowledgeMap'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PersonalizedTutorCard } from '@/components/learning/PersonalizedTutorCard'
import { generateInsight, getOverallMastery, generateRecommendationReason } from '@/engine/masteryEngine'
import { CONCEPT_ORDER, CONCEPTS } from '@/data/concepts'
import { generateLearningPath } from '@/engine/pathGenerator'
import type { Concept } from '@/types'
import { clsx } from 'clsx'

export function LearningMapPage() {
  const { state, setLearningPath } = useApp()
  const navigate = useNavigate()
  const [showReason, setShowReason] = useState(false)
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null)

  if (!state.diagnosticResult) {
    return <Navigate to="/diagnostic" replace />
  }

  const { masteryMap } = state
  const overall = getOverallMastery(masteryMap)
  const insight = generateInsight(masteryMap)

  // Separate weak/developing concepts from proficient/mastered
  const weakConcepts = CONCEPT_ORDER.filter(
    c => masteryMap[c].status === 'weak' || masteryMap[c].status === 'developing'
  )
  const strongConcepts = CONCEPT_ORDER.filter(
    c => masteryMap[c].status === 'proficient' || masteryMap[c].status === 'mastered'
  )

  const focusConceptId = selectedConcept ?? weakConcepts[0] ?? CONCEPT_ORDER[0]
  const reason = generateRecommendationReason(masteryMap, focusConceptId)

  function handleStartLesson(concept: Concept) {
    const path = generateLearningPath({ ...masteryMap, [concept]: masteryMap[concept] })
    const customPath = { ...path, focusConcept: concept }
    setLearningPath(customPath)
    navigate('/lesson')
  }

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <span className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-3">
            Your Learning DNA
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-4">
            Here's what EduSense found.
          </h1>
          <p className="text-text-secondary max-w-xl mx-auto leading-relaxed">
            {insight}
          </p>
        </div>

        {/* AI Tutor Card — personalised intro after diagnostic */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.05s' }}>
          <PersonalizedTutorCard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left: Knowledge Map */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-lg text-text-primary">Knowledge Map</h2>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-text-muted">Overall</span>
                  <span className="font-mono text-sm font-semibold text-primary">{overall}%</span>
                </div>
              </div>
              <KnowledgeMap masteryMap={masteryMap} focusConcept={focusConceptId} />
            </Card>
          </div>

          {/* Right: Path selection */}
          <div className="flex flex-col gap-5 animate-slide-up" style={{ animationDelay: '0.15s' }}>

            {/* Weak concepts — needs work */}
            {weakConcepts.length > 0 && (
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle size={15} className="text-developing" />
                  <h2 className="font-display text-lg text-text-primary">Needs Work</h2>
                  <span className="font-mono text-xs text-text-muted ml-auto">
                    {weakConcepts.length} concept{weakConcepts.length > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {weakConcepts.map(concept => {
                    const m = masteryMap[concept]
                    const info = CONCEPTS[concept]
                    const isSelected = selectedConcept === concept || (!selectedConcept && concept === weakConcepts[0])

                    return (
                      <div
                        key={concept}
                        onClick={() => setSelectedConcept(concept)}
                        className={clsx(
                          'p-4 rounded-2xl border cursor-pointer transition-all duration-150',
                          isSelected
                            ? 'bg-primary/10 border-primary/50'
                            : 'bg-surface-3 border-border/30 hover:border-primary/30'
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm text-text-primary">{info.label}</span>
                          <MasteryBadge status={m.status} />
                        </div>
                        <MasteryBar score={m.score} status={m.status} className="mb-2" />
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-text-muted">{m.score}% mastery</span>
                          {isSelected && (
                            <Button
                              size="sm"
                              onClick={(e) => { e.stopPropagation(); handleStartLesson(concept) }}
                              className="gap-1.5 text-xs py-1.5 px-3"
                            >
                              <BookOpen size={12} />
                              Start Lesson
                            </Button>
                          )}
                        </div>

                        {/* Why recommendation */}
                        {isSelected && (
                          <div className="mt-3 pt-3 border-t border-border/20">
                            <button
                              className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors"
                              onClick={e => { e.stopPropagation(); setShowReason(r => !r) }}
                            >
                              <HelpCircle size={11} />
                              Why this?
                              {showReason ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
                            </button>
                            {showReason && (
                              <p className="text-xs text-text-muted mt-2 leading-relaxed animate-slide-up">
                                {reason}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </Card>
            )}

            {/* Strong concepts */}
            {strongConcepts.length > 0 && (
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 size={15} className="text-proficient" />
                  <h2 className="font-display text-lg text-text-primary">Looking Good</h2>
                </div>
                <div className="flex flex-col gap-3">
                  {strongConcepts.map(concept => {
                    const m = masteryMap[concept]
                    const info = CONCEPTS[concept]
                    return (
                      <div key={concept}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm text-text-secondary">{info.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-text-primary">{m.score}%</span>
                            <MasteryBadge status={m.status} />
                          </div>
                        </div>
                        <MasteryBar score={m.score} status={m.status} />
                      </div>
                    )
                  })}
                </div>
              </Card>
            )}

            {/* All mastered */}
            {weakConcepts.length === 0 && (
              <Card className="p-6 text-center">
                <div className="text-3xl mb-3">🎉</div>
                <h3 className="font-display text-lg text-text-primary mb-2">
                  All concepts looking strong!
                </h3>
                <p className="text-text-muted text-sm mb-4">
                  You're performing well across all topics. Keep practicing to maintain mastery.
                </p>
                <Button onClick={() => handleStartLesson(CONCEPT_ORDER[0])} className="w-full gap-2">
                  Practice Anyway
                  <ArrowRight size={15} />
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
