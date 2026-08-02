import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { DIAGNOSTIC_QUESTIONS } from '@/data/questions'
import { calculateDiagnosticMastery } from '@/engine/masteryEngine'
import { generateLearningPath } from '@/engine/pathGenerator'
import { useApp } from '@/store/AppContext'
import type { DiagnosticAnswer } from '@/types'
import { Button } from '@/components/ui/Button'
import { DifficultyPill } from '@/components/ui/DifficultyPill'
import { clsx } from 'clsx'

type AnswerState = 'unanswered' | 'answered'
type FeedbackState = 'none' | 'correct' | 'incorrect'

export function Diagnostic() {
  const navigate = useNavigate()
  const { setDiagnosticResult, setLearningPath, recordAttempt } = useApp()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered')
  const [feedback, setFeedback] = useState<FeedbackState>('none')
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([])
  const [transitioning, setTransitioning] = useState(false)

  const question = DIAGNOSTIC_QUESTIONS[currentIndex]
  const total = DIAGNOSTIC_QUESTIONS.length
  const progress = Math.round(((currentIndex) / total) * 100)
  const isLast = currentIndex === total - 1

  function handleSelect(option: string) {
    if (answerState === 'answered') return
    setSelectedOption(option)
  }

  function handleCheck() {
    if (!selectedOption || answerState === 'answered') return

    const correct = selectedOption === question.correctAnswer
    setFeedback(correct ? 'correct' : 'incorrect')
    setAnswerState('answered')

    const newAnswer: DiagnosticAnswer = {
      questionId: question.id,
      concept: question.concept,
      difficulty: question.difficulty,
      correct,
    }
    setAnswers(prev => [...prev, newAnswer])

    // Record for analytics
    recordAttempt({
      questionId: question.id,
      concept: question.concept,
      difficulty: question.difficulty,
      correct,
      timeSpentSeconds: 0,
      timestamp: Date.now(),
      sessionId: 'main-diagnostic',
    })
  }

  function handleNext() {
    setTransitioning(true)
    setTimeout(() => {
      if (isLast) {
        // Complete diagnostic
        const allAnswers = answers
        const masteryMap = calculateDiagnosticMastery(allAnswers)
        const path = generateLearningPath(masteryMap)

        setDiagnosticResult({
          completed: true,
          answers: allAnswers,
          masteryMap,
          completedAt: Date.now(),
        })
        setLearningPath(path)
        navigate('/map')
      } else {
        setCurrentIndex(i => i + 1)
        setSelectedOption(null)
        setAnswerState('unanswered')
        setFeedback('none')
        setTransitioning(false)
      }
    }, 300)
  }

  const conceptLabels: Record<string, string> = {
    'basic-concepts': 'Basic Concepts',
    'trig-ratios': 'Trig Ratios',
    'standard-values': 'Standard Values',
    identities: 'Identities',
    applications: 'Applications',
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center px-4 py-10">
      <div
        className={clsx(
          'w-full max-w-2xl transition-opacity duration-300',
          transitioning ? 'opacity-0' : 'opacity-100'
        )}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
              Diagnostic Assessment
            </span>
            <span className="font-mono text-xs text-text-secondary">
              {currentIndex + 1} / {total}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
            <div
              className="h-full bg-primary rounded-pill transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {/* Step dots */}
          <div className="flex gap-1.5 mt-3">
            {DIAGNOSTIC_QUESTIONS.map((q, i) => (
              <div
                key={q.id}
                className={clsx(
                  'flex-1 h-1 rounded-pill transition-all duration-300',
                  i < currentIndex
                    ? answers[i]?.correct
                      ? 'bg-proficient'
                      : 'bg-weak'
                    : i === currentIndex
                    ? 'bg-primary'
                    : 'bg-surface'
                )}
              />
            ))}
          </div>
        </div>

        {/* Question card */}
        <div className="bg-surface rounded-card border border-border/30 shadow-card p-8 animate-slide-up">
          {/* Meta */}
          <div className="flex items-center gap-2 mb-5">
            <span className="font-mono text-xs text-text-muted bg-surface-2 px-2.5 py-1 rounded-pill border border-border/30">
              {conceptLabels[question.concept]}
            </span>
            <DifficultyPill difficulty={question.difficulty} />
          </div>

          {/* Question */}
          <h2 className="font-display text-xl text-text-primary leading-snug mb-7">
            {question.question}
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {question.options.map(option => {
              const isSelected = selectedOption === option
              const isCorrect = option === question.correctAnswer
              const isAnswered = answerState === 'answered'

              let cardClass = 'option-card'
              if (isAnswered) {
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
                  disabled={isAnswered}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={clsx(
                        'mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                        isAnswered && isCorrect
                          ? 'border-proficient bg-proficient'
                          : isAnswered && isSelected && !isCorrect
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
          {answerState === 'answered' && (
            <div
              className={clsx(
                'mt-5 p-4 rounded-2xl border animate-slide-up',
                feedback === 'correct'
                  ? 'bg-proficient/10 border-proficient/30'
                  : 'bg-weak/10 border-weak/30'
              )}
            >
              <div className="flex items-start gap-3">
                {feedback === 'correct' ? (
                  <CheckCircle2 size={18} className="text-proficient flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle size={18} className="text-weak flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={clsx(
                      'font-semibold text-sm mb-1',
                      feedback === 'correct' ? 'text-proficient' : 'text-weak'
                    )}
                  >
                    {feedback === 'correct' ? 'Correct!' : 'Not quite.'}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center mt-6">
            <div />
            {answerState === 'unanswered' ? (
              <Button
                onClick={handleCheck}
                disabled={!selectedOption}
                className="gap-2"
              >
                Check Answer
                <CheckCircle2 size={16} />
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2">
                {isLast ? 'See My Results' : 'Next Question'}
                <ArrowRight size={16} />
              </Button>
            )}
          </div>
        </div>

        {/* Progress summary */}
        <p className="text-center text-text-muted text-xs mt-4 font-mono">
          Let's find what you already know.
        </p>
      </div>
    </div>
  )
}
