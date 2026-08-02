import { useState, useEffect, useRef } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import {
  CheckCircle2, XCircle, ArrowRight, History, TrendingUp, TrendingDown,
  Minus
} from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { buildSessionActivities, processAnswer, selectNextQuestion } from '@/engine/adaptiveEngine'
import { updateMastery, getMasteryStatus } from '@/engine/masteryEngine'
import type {
  SessionState, SessionActivity, MasteryMap, Concept, Difficulty
} from '@/types'
import { Button } from '@/components/ui/Button'
import { DifficultyPill } from '@/components/ui/DifficultyPill'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { Modal } from '@/components/ui/Modal'
import { AdaptationToast } from '@/components/learning/AdaptationToast'
import type { AdaptationToastType } from '@/components/learning/AdaptationToast'
import { AdaptationLog } from '@/components/learning/AdaptationLog'
import { TutorPanel } from '@/components/learning/TutorPanel'
import { clsx } from 'clsx'
import { CONCEPTS } from '@/data/concepts'

const SESSION_LENGTH = 7

function createSession(focusConcept: Concept, masteryMap: MasteryMap): SessionState {
  const questions = buildSessionActivities(focusConcept, masteryMap, SESSION_LENGTH)
  const activities: SessionActivity[] = questions.map(q => ({
    question: q,
    answered: false,
    hintsUsed: 0,
  }))
  // Determine starting difficulty from mastery
  const score = masteryMap[focusConcept].score
  const startDiff: Difficulty = score >= 70 ? 'medium' : 'easy'

  return {
    sessionId: `s-${Date.now()}`,
    focusConcept,
    activities,
    currentIndex: 0,
    currentDifficulty: startDiff,
    consecutiveCorrect: 0,
    consecutiveIncorrect: 0,
    adaptationEvents: [],
    masteryBefore: masteryMap,
    startedAt: Date.now(),
    completed: false,
  }
}

export function LearnPage() {
  const navigate = useNavigate()
  const { state, completeSession, addSessionSummary, recordAttempt, addTime } = useApp()
  const [session, setSession] = useState<SessionState | null>(null)
  const [workingMastery, setWorkingMastery] = useState<MasteryMap>(state.masteryMap)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [showAdaptLog, setShowAdaptLog] = useState(false)
  const [showTutor, setShowTutor] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  // AdaptationToast state
  const [activeToast, setActiveToast] = useState<{ type: AdaptationToastType; detail: string; key: number } | null>(null)
  // Session timer
  const sessionStartRef = useRef<number>(Date.now())

  const focusConcept = state.currentPath?.focusConcept

  // Initialize session
  useEffect(() => {
    if (!focusConcept) return
    const s = createSession(focusConcept, state.masteryMap)
    setSession(s)
    setWorkingMastery({ ...state.masteryMap })
    sessionStartRef.current = Date.now()
  }, [focusConcept])  // eslint-disable-line react-hooks/exhaustive-deps

  if (!state.diagnosticResult || !focusConcept) {
    return <Navigate to="/diagnostic" replace />
  }
  if (!session) return null

  const currentActivity = session.activities[session.currentIndex]
  const question = currentActivity.question
  const totalQuestions = session.activities.length
  const progress = Math.round((session.currentIndex / totalQuestions) * 100)
  const conceptMastery = workingMastery[focusConcept]
  const conceptInfo = CONCEPTS[focusConcept]

  function handleSelect(option: string) {
    if (answered) return
    setSelectedOption(option)
  }

  function handleCheck() {
    if (!selectedOption || answered || !session || !focusConcept) return

    const correct = selectedOption === question.correctAnswer

    // Update working mastery
    const updatedConceptMastery = updateMastery(conceptMastery, question.difficulty, correct)
    const newMastery: MasteryMap = {
      ...workingMastery,
      [focusConcept as string]: updatedConceptMastery,
    }
    setWorkingMastery(newMastery)

    // Process adaptation events using pre-answer mastery
    const { updatedSession, newEvents } = processAnswer(session, selectedOption, workingMastery)
    setSession(updatedSession)
    setAnswered(true)
    setShowTutor(false)

    // Fire AdaptationToast for any visible adaptation event
    const TOAST_EVENTS: AdaptationToastType[] = [
      'difficulty-increased', 'difficulty-decreased', 'remediation-triggered', 'recovery-detected',
    ]
    const toastEvent = newEvents.find(e => TOAST_EVENTS.includes(e.eventType as AdaptationToastType))
    if (toastEvent) {
      setActiveToast({ type: toastEvent.eventType as AdaptationToastType, detail: toastEvent.description, key: Date.now() })
    }

    // Record for analytics
    recordAttempt({
      questionId: question.id,
      concept: question.concept,
      difficulty: question.difficulty,
      correct,
      timeSpentSeconds: 0,
      timestamp: Date.now(),
      sessionId: session.sessionId,
    })
  }

  function handleNext() {
    if (!session || !focusConcept) return
    const isLast = session.currentIndex >= session.activities.length - 1

    if (isLast) {
      finishSession()
      return
    }

    setTransitioning(true)
    setTimeout(() => {
      // Check if we need to add a remediation question
      const lastEvent = session.adaptationEvents[session.adaptationEvents.length - 1]
      const needsRemediation = lastEvent?.eventType === 'remediation-triggered'

      if (needsRemediation) {
        // Insert an easy question for the same concept
        const usedIds = session.activities.map(a => a.question.id)
        const remediationQ = selectNextQuestion(focusConcept, 'easy', usedIds)
        if (remediationQ) {
          const remediationActivity: SessionActivity = {
            question: remediationQ,
            answered: false,
            hintsUsed: 0,
          }
          setSession(prev => prev ? {
            ...prev,
            activities: [
              ...prev.activities,
              remediationActivity,
            ],
            currentIndex: prev.currentIndex + 1,
          } : prev)
        } else {
          setSession(prev => prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev)
        }
      } else {
        setSession(prev => prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev)
      }

      setSelectedOption(null)
      setAnswered(false)
      setShowTutor(false)
      setTransitioning(false)
    }, 300)
  }

  function finishSession() {
    if (!session || !focusConcept) return
    const correctCount = session.activities.filter(a => a.correct === true).length
    const attempted = session.activities.filter(a => a.answered).length
    const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0
    const timeSpent = Math.max(1, Math.round((Date.now() - sessionStartRef.current) / 60000))

    // Track time spent in analytics
    addTime(timeSpent)

    completeSession(
      {
        sessionId: session.sessionId,
        focusConcept,
        masteryBefore: session.masteryBefore,
        masteryAfter: workingMastery,
        adaptationEvents: session.adaptationEvents,
        questionsAttempted: attempted,
        correctAnswers: correctCount,
        score: accuracy,
        completedAt: Date.now(),
      },
      workingMastery
    )

    // Save session summary for analytics
    addSessionSummary({
      sessionId: session.sessionId,
      date: Date.now(),
      concept: focusConcept,
      questionsAttempted: attempted,
      correctAnswers: correctCount,
      accuracy,
      masteryBefore: session.masteryBefore[focusConcept].score,
      masteryAfter: workingMastery[focusConcept].score,
      timeSpentMinutes: Math.max(1, timeSpent),
    })

    navigate('/results')
  }

  const isLast = session.currentIndex >= session.activities.length - 1
  const masteryBefore = session.masteryBefore[focusConcept].score
  const masteryNow = conceptMastery.score
  const masteryDiff = masteryNow - masteryBefore

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center px-4 py-8">
      <div
        className={clsx(
          'w-full max-w-2xl transition-opacity duration-300',
          transitioning ? 'opacity-0' : 'opacity-100'
        )}
      >
        {/* Session header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
              Learning Session
            </span>
            <p className="text-sm text-text-secondary mt-0.5">
              {conceptInfo.label}
            </p>
          </div>
          <button
            onClick={() => setShowAdaptLog(true)}
            className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors border border-border/40 hover:border-primary/40 rounded-pill px-3 py-1.5 bg-surface-2"
          >
            <History size={12} />
            How EduSense Adapted
          </button>
        </div>

        {/* Progress + mastery bar */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-xs text-text-muted">
              {session.currentIndex + 1} / {session.activities.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-text-muted">Mastery</span>
              <span className="font-mono text-sm font-semibold text-text-primary">
                {conceptMastery.score}%
              </span>
              {masteryDiff !== 0 && (
                <span
                  className={clsx(
                    'flex items-center gap-0.5 font-mono text-xs',
                    masteryDiff > 0 ? 'text-proficient' : 'text-weak'
                  )}
                >
                  {masteryDiff > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {masteryDiff > 0 ? '+' : ''}{masteryDiff}
                </span>
              )}
              {masteryDiff === 0 && <Minus size={11} className="text-text-muted" />}
            </div>
          </div>
          <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
            <div
              className="h-full bg-primary rounded-pill transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Visible adaptation alert */}
        {session.adaptationEvents.length > 0 && (() => {
          const lastEvt = session.adaptationEvents[session.adaptationEvents.length - 1]
          const isAdaptive = ['difficulty-increased','difficulty-decreased','remediation-triggered','recovery-detected'].includes(lastEvt?.eventType)
          if (!isAdaptive) return null
          const msgs: Record<string, { text: string; color: string }> = {
            'difficulty-increased': { text: '🔥 EduSense increased difficulty — you\'re ready for a harder challenge', color: 'border-primary/40 bg-primary/10 text-primary' },
            'difficulty-decreased': { text: '🎯 EduSense adjusted difficulty — let\'s reinforce this concept first', color: 'border-developing/40 bg-developing/10 text-developing' },
            'remediation-triggered': { text: '💡 EduSense detected a gap — inserting targeted practice before moving on', color: 'border-developing/40 bg-developing/10 text-developing' },
            'recovery-detected': { text: '✨ EduSense detected recovery — you\'re getting back on track', color: 'border-proficient/40 bg-proficient/10 text-proficient' },
          }
          const cfg = msgs[lastEvt.eventType]
          if (!cfg) return null
          return (
            <div className={clsx('mb-4 px-4 py-3 rounded-2xl border font-mono text-xs animate-slide-up', cfg.color)}>
              {cfg.text}
            </div>
          )
        })()}

        {/* Difficulty indicator */}
        <div className="flex items-center gap-2 mb-4">
          <DifficultyPill difficulty={session.currentDifficulty} />
          <MasteryBadge status={conceptMastery.status} />
          {session.consecutiveCorrect >= 2 && !answered && (
            <span className="font-mono text-[10px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-pill animate-fade-in">
              🔥 On a streak
            </span>
          )}
          {session.consecutiveIncorrect >= 2 && !answered && (
            <span className="font-mono text-[10px] text-developing bg-developing/10 border border-developing/20 px-2 py-0.5 rounded-pill animate-fade-in">
              Taking it step by step
            </span>
          )}
        </div>

        {/* Question card */}
        <div className="bg-surface rounded-card border border-border/30 shadow-card p-8 mb-4 animate-slide-up">
          {/* Concept label */}
          <span className="font-mono text-xs text-text-muted bg-surface-2 px-2.5 py-1 rounded-pill border border-border/30 mb-5 inline-block">
            {conceptInfo.label}
          </span>

          {/* Question */}
          <h2 className="font-display text-xl text-text-primary leading-snug mb-7">
            {question.question}
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {question.options.map(option => {
              const isSelected = selectedOption === option
              const isCorrect = option === question.correctAnswer

              let cardClass = 'option-card'
              if (answered) {
                cardClass += ' disabled'
                if (isCorrect) cardClass += ' correct'
                else if (isSelected && !isCorrect) cardClass += ' incorrect'
              } else if (isSelected) {
                cardClass += ' selected'
              }

              return (
                <button
                  key={option}
                  className={cardClass}
                  onClick={() => handleSelect(option)}
                  disabled={answered}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={clsx(
                        'mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                        answered && isCorrect
                          ? 'border-proficient bg-proficient'
                          : answered && isSelected && !isCorrect
                          ? 'border-weak bg-weak'
                          : isSelected
                          ? 'border-primary bg-primary'
                          : 'border-border'
                      )}
                    />
                    <span>{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Feedback */}
          {answered && (
            <div
              className={clsx(
                'mt-5 p-4 rounded-2xl border animate-slide-up',
                selectedOption === question.correctAnswer
                  ? 'bg-proficient/10 border-proficient/30'
                  : 'bg-weak/10 border-weak/30'
              )}
            >
              <div className="flex items-start gap-3">
                {selectedOption === question.correctAnswer ? (
                  <CheckCircle2 size={18} className="text-proficient flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle size={18} className="text-weak flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={clsx(
                    'font-semibold text-sm mb-1',
                    selectedOption === question.correctAnswer ? 'text-proficient' : 'text-weak'
                  )}>
                    {selectedOption === question.correctAnswer ? 'Correct!' : 'Not quite.'}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {question.explanation}
                  </p>
                  {/* Mastery update indicator */}
                  <p className="font-mono text-xs text-text-muted mt-2">
                    Mastery: {session.masteryBefore[focusConcept].score}% → {conceptMastery.score}%
                    {' '}({masteryDiff >= 0 ? '+' : ''}{masteryDiff})
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action row */}
          <div className="flex justify-between items-center mt-6">
            <div>
              {!answered && (
                <button
                  onClick={() => setShowTutor(t => !t)}
                  className="text-xs text-text-muted hover:text-primary transition-colors flex items-center gap-1"
                >
                  Need a hint?
                </button>
              )}
            </div>
            {!answered ? (
              <Button onClick={handleCheck} disabled={!selectedOption} className="gap-2">
                Check Answer
                <CheckCircle2 size={16} />
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2">
                {isLast ? 'See Results' : 'Next'}
                <ArrowRight size={16} />
              </Button>
            )}
          </div>
        </div>

        {/* Tutor Panel */}
        {showTutor && (
          <TutorPanel
            concept={question.concept}
            difficulty={question.difficulty}
            currentMastery={conceptMastery.score}
            question={question.question}
            correctAnswer={question.correctAnswer}
            studentAnswer={selectedOption ?? undefined}
            recentEvents={session.adaptationEvents}
            onClose={() => setShowTutor(false)}
          />
        )}

        {/* Live mastery progress */}
        <div className="mt-4 bg-surface-2 border border-border/20 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-text-muted font-mono uppercase tracking-wider">
              Session Progress
            </span>
            <span className="text-xs text-text-muted font-mono">
              {session.activities.filter(a => a.answered).length} answered
            </span>
          </div>
          <MasteryBar
            score={conceptMastery.score}
            status={getMasteryStatus(conceptMastery.score)}
          />
          <div className="flex justify-between mt-1">
            <span className="font-mono text-[10px] text-text-muted">
              Started: {masteryBefore}%
            </span>
            <span className="font-mono text-[10px] text-text-muted">
              Now: {conceptMastery.score}%
            </span>
          </div>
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
            This log shows every adaptation decision EduSense made during your session — mastery changes, difficulty shifts, and remediation triggers.
          </p>
        </div>
        <AdaptationLog events={session.adaptationEvents} />
      </Modal>

      {/* AdaptationToast — bottom-of-screen pop-up when engine adapts */}
      {activeToast && (
        <AdaptationToast
          key={activeToast.key}
          type={activeToast.type}
          detail={activeToast.detail}
          onDismiss={() => setActiveToast(null)}
        />
      )}
    </div>
  )
}
