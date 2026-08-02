import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { CheckCircle2, XCircle, ArrowRight, Trophy, TrendingUp, RotateCcw } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { getQuestions } from '@/data/questions'
import { updateMastery, getMasteryStatus } from '@/engine/masteryEngine'
import { generateLearningPath } from '@/engine/pathGenerator'
import { Button } from '@/components/ui/Button'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import type { Concept, MasteryMap } from '@/types'
import { CONCEPTS } from '@/data/concepts'
import { clsx } from 'clsx'

type Phase = 'intro' | 'quiz' | 'result'

interface RetestQ {
  id: string
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  answered: boolean
  selected?: string
  correct?: boolean
}

export function RetestPage() {
  const navigate = useNavigate()
  const { state, completeSession, setLearningPath } = useApp()

  const focusConcept = state.currentPath?.focusConcept as Concept | undefined
  const [phase, setPhase] = useState<Phase>('intro')
  const [questions, setQuestions] = useState<RetestQ[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [workingMastery, setWorkingMastery] = useState<MasteryMap>(state.masteryMap)

  if (!state.diagnosticResult || !focusConcept) {
    return <Navigate to="/map" replace />
  }

  const result = state.lastSessionResult
  const conceptInfo = CONCEPTS[focusConcept]
  const beforeScore = result?.masteryBefore[focusConcept].score ?? 0
  const currentScore = workingMastery[focusConcept].score

  function startRetest() {
    const easy = getQuestions(focusConcept!, 'easy', [])
    const medium = getQuestions(focusConcept!, 'medium', [])
    const pool = [...easy.slice(0, 2), ...medium.slice(0, 3)]
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 5)
    setQuestions(shuffled.map(q => ({
      id: q.id, question: q.question, options: q.options,
      correctAnswer: q.correctAnswer, explanation: q.explanation, answered: false,
    })))
    setCurrentIndex(0)
    setSelected(null)
    setAnswered(false)
    setPhase('quiz')
  }

  function handleCheck() {
    if (!selected || answered) return
    const correct = selected === questions[currentIndex].correctAnswer
    const updated = questions.map((q, i) =>
      i === currentIndex ? { ...q, answered: true, selected, correct } : q
    )
    setQuestions(updated)
    setAnswered(true)
    const updatedM = updateMastery(workingMastery[focusConcept!], 'medium', correct)
    setWorkingMastery(prev => ({ ...prev, [focusConcept!]: updatedM }))
  }

  function handleNext() {
    const isLast = currentIndex >= questions.length - 1
    if (isLast) {
      // Save retest result
      const correct = questions.filter(q => q.correct).length
      completeSession({
        sessionId: `retest-${Date.now()}`,
        focusConcept: focusConcept!,
        masteryBefore: state.masteryMap,
        masteryAfter: workingMastery,
        adaptationEvents: [],
        questionsAttempted: questions.length,
        correctAnswers: correct,
        score: Math.round((correct / questions.length) * 100),
        completedAt: Date.now(),
      }, workingMastery)
      setPhase('result')
    } else {
      setCurrentIndex(i => i + 1)
      setSelected(null)
      setAnswered(false)
    }
  }

  function handleContinue() {
    const newPath = generateLearningPath(workingMastery)
    setLearningPath(newPath)
    navigate('/map')
  }

  const q = questions[currentIndex]
  const finalScore = workingMastery[focusConcept].score
  const improvement = finalScore - beforeScore
  const progress = questions.length > 0 ? Math.round((currentIndex / questions.length) * 100) : 0

  // ─── INTRO ────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-10">
        <div className="max-w-lg w-full text-center animate-slide-up">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-2xl mb-5">
            <Trophy size={24} className="text-primary" />
          </div>
          <h1 className="font-display text-3xl text-text-primary mb-3">
            Lesson Complete!
          </h1>
          <p className="text-text-secondary mb-2">
            You've finished the guided lesson on <strong className="text-text-primary">{conceptInfo.label}</strong>.
          </p>
          <p className="text-text-secondary text-sm mb-8">
            Now let's take a short check to see how much your understanding has improved.
          </p>

          {/* Before score */}
          <div className="bg-surface-2 border border-border/30 rounded-2xl p-4 mb-8 text-left">
            <p className="font-mono text-xs text-text-muted mb-2 uppercase tracking-wider">
              Your mastery before the lesson
            </p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-primary">{conceptInfo.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold">{beforeScore}%</span>
                <MasteryBadge status={getMasteryStatus(beforeScore)} />
              </div>
            </div>
            <MasteryBar score={beforeScore} status={getMasteryStatus(beforeScore)} />
          </div>

          <Button size="lg" onClick={startRetest} className="w-full gap-2">
            Take the Check Test
            <ArrowRight size={16} />
          </Button>
          <p className="text-text-muted text-xs mt-3">5 questions · takes ~3 minutes</p>
        </div>
      </div>
    )
  }

  // ─── QUIZ ─────────────────────────────────────────────────
  if (phase === 'quiz' && q) {
    return (
      <div className="min-h-[calc(100vh-56px)] flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-text-muted">
                Check {currentIndex + 1} / {questions.length}
              </span>
              <span className="font-mono text-xs text-text-muted">
                Mastery: {workingMastery[focusConcept].score}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
              <div className="h-full bg-primary rounded-pill transition-all duration-500"
                style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="bg-surface-2 border border-border/20 rounded-xl px-4 py-2 mb-5 text-center">
            <span className="font-mono text-xs text-text-muted">
              📋 Check Test — <span className="text-primary">{conceptInfo.label}</span>
            </span>
          </div>

          <div className="bg-surface rounded-card border border-border/30 shadow-card p-7 animate-slide-up">
            <h2 className="font-display text-xl text-text-primary leading-snug mb-6">
              {q.question}
            </h2>

            <div className="flex flex-col gap-3">
              {q.options.map(option => {
                const isSelected = selected === option
                const isCorrect = option === q.correctAnswer
                let cls = 'option-card'
                if (answered) {
                  cls += ' disabled'
                  if (isCorrect) cls += ' correct'
                  else if (isSelected) cls += ' incorrect'
                } else if (isSelected) cls += ' selected'
                return (
                  <button key={option} className={cls}
                    onClick={() => !answered && setSelected(option)} disabled={answered}>
                    <div className="flex items-start gap-3">
                      <div className={clsx(
                        'mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                        answered && isCorrect ? 'border-proficient bg-proficient'
                        : answered && isSelected ? 'border-weak bg-weak'
                        : isSelected ? 'border-primary bg-primary'
                        : 'border-border'
                      )} />
                      <span>{option}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            {answered && (
              <div className={clsx('mt-5 p-4 rounded-2xl border animate-slide-up',
                q.correct ? 'bg-proficient/10 border-proficient/30' : 'bg-weak/10 border-weak/30')}>
                <div className="flex items-start gap-3">
                  {q.correct
                    ? <CheckCircle2 size={18} className="text-proficient mt-0.5 flex-shrink-0" />
                    : <XCircle size={18} className="text-weak mt-0.5 flex-shrink-0" />}
                  <div>
                    <p className={clsx('font-semibold text-sm mb-1',
                      q.correct ? 'text-proficient' : 'text-weak')}>
                      {q.correct ? 'Correct!' : 'Not quite.'}
                    </p>
                    <p className="text-text-secondary text-sm leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end mt-6">
              {!answered
                ? <Button onClick={handleCheck} disabled={!selected} className="gap-2">
                    Check <CheckCircle2 size={15} />
                  </Button>
                : <Button onClick={handleNext} className="gap-2">
                    {currentIndex >= questions.length - 1 ? 'See Results' : 'Next'}
                    <ArrowRight size={15} />
                  </Button>}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ─── RESULT ───────────────────────────────────────────────
  if (phase === 'result') {
    const correct = questions.filter(q => q.correct).length
    const improved = finalScore > beforeScore

    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-10">
        <div className="max-w-lg w-full animate-slide-up">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">
              {improved ? '🎉' : correct >= 3 ? '👍' : '📚'}
            </div>
            <h1 className="font-display text-3xl text-text-primary mb-2">
              {improved ? 'Great progress!' : correct >= 3 ? 'Good effort!' : 'Keep practising!'}
            </h1>
            <p className="text-text-secondary">
              You got <strong className="text-text-primary">{correct} of {questions.length}</strong> correct.
            </p>
          </div>

          {/* Before / After */}
          <div className="bg-surface-2 border border-border/30 rounded-2xl p-5 mb-6">
            <h3 className="font-display text-base text-text-primary mb-4">
              {conceptInfo.label} — Before vs After
            </h3>
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-text-muted">Before lesson</span>
                  <span className="font-mono text-xs text-text-muted">{beforeScore}%</span>
                </div>
                <MasteryBar score={beforeScore} status={getMasteryStatus(beforeScore)}
                  animated={false} className="opacity-50" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-text-primary font-semibold">After check test</span>
                  <span className="font-mono text-xs text-text-primary font-semibold">{finalScore}%</span>
                </div>
                <MasteryBar score={finalScore} status={getMasteryStatus(finalScore)} />
              </div>
            </div>
            {improvement !== 0 && (
              <div className={clsx(
                'flex items-center gap-2 mt-3 pt-3 border-t border-border/20',
                improvement > 0 ? 'text-proficient' : 'text-weak'
              )}>
                {improvement > 0 ? <TrendingUp size={14} /> : <RotateCcw size={14} />}
                <span className="font-mono text-sm font-semibold">
                  {improvement > 0 ? '+' : ''}{improvement}% change
                </span>
                <MasteryBadge status={getMasteryStatus(finalScore)} className="ml-auto" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={handleContinue} className="w-full gap-2">
              Back to Learning Map
              <ArrowRight size={15} />
            </Button>
            {!improved && (
              <Button variant="secondary" onClick={() => setPhase('intro')} className="w-full gap-2">
                <RotateCcw size={14} />
                Try the lesson again
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return null
}
