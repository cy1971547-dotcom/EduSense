import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react'
import { TRIG_SUBTOPICS } from '@/data/trigonometry/subtopics'
import { ALL_QUESTIONS } from '@/data/questions'
import { useApp } from '@/store/AppContext'
import { Button } from '@/components/ui/Button'
import { DifficultyPill } from '@/components/ui/DifficultyPill'
import { clsx } from 'clsx'

// Map subtopic → relevant question IDs
const SUBTOPIC_QUESTION_MAP: Record<string, string[]> = {
  'intro-right-triangles': ['bc-e-1', 'bc-e-2', 'bc-m-1', 'bc-m-2', 'bc-h-1'],
  'trig-ratios': ['tr-e-1', 'tr-e-2', 'tr-m-1', 'tr-m-2', 'tr-h-1'],
  'specific-angles': ['sv-e-1', 'sv-e-2', 'sv-m-1', 'sv-m-2', 'sv-h-3'],
  'complementary-angles': ['tr-h-2'],
  'trig-identities': ['id-e-1', 'id-e-2', 'id-m-1', 'id-m-2', 'id-h-1'],
  'heights-distances': ['ap-e-1', 'ap-e-2', 'ap-m-1', 'ap-m-2', 'ap-h-1'],
}

export function SubTopicDiagnosticPage() {
  const { subtopicId } = useParams<{ subtopicId: string }>()
  const navigate = useNavigate()
  const { saveSubTopicScore, recordAttempt } = useApp()

  const subtopic = TRIG_SUBTOPICS.find(s => s.id === subtopicId)
  const questionIds = SUBTOPIC_QUESTION_MAP[subtopicId ?? ''] ?? []
  const questions = questionIds.map(id => ALL_QUESTIONS.find(q => q.id === id)).filter(Boolean) as typeof ALL_QUESTIONS

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const [done, setDone] = useState(false)
  const [transitioning, setTransitioning] = useState(false)

  if (!subtopic || questions.length === 0) {
    navigate(`/trigonometry/${subtopicId}`)
    return null
  }

  const question = questions[currentIndex]
  const progress = Math.round((currentIndex / questions.length) * 100)
  const isLast = currentIndex === questions.length - 1

  function handleCheck() {
    if (!selectedOption || answered) return
    const correct = selectedOption === question.correctAnswer
    setAnswered(true)
    setResults(prev => [...prev, correct])

    // Record attempt for analytics
    recordAttempt({
      questionId: question.id,
      concept: question.concept,
      difficulty: question.difficulty,
      correct,
      timeSpentSeconds: 0,
      timestamp: Date.now(),
      sessionId: `diag-${subtopicId}`,
    })
  }
  function handleNext() {
    if (isLast) {
      const correct = results.filter(Boolean).length + (selectedOption === question.correctAnswer ? 1 : 0)
      const score = Math.round((correct / questions.length) * 100)
      saveSubTopicScore(subtopicId!, score, true)
      setDone(true)
      return
    }
    setTransitioning(true)
    setTimeout(() => {
      setCurrentIndex(i => i + 1)
      setSelectedOption(null)
      setAnswered(false)
      setTransitioning(false)
    }, 280)
  }

  if (done) {
    const correct = results.filter(Boolean).length
    const score = Math.round((correct / questions.length) * 100)
    const passed = score >= 80
    return (
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-10">
        <div className="max-w-md w-full text-center animate-slide-up">
          <div className="text-4xl mb-4">{passed ? '🎉' : '📚'}</div>
          <h1 className="font-display text-3xl text-text-primary mb-2">
            {passed ? 'You know this well!' : 'Let\'s strengthen this area'}
          </h1>
          <p className="text-text-secondary mb-2">
            You scored <strong className="text-text-primary">{score}%</strong> ({correct}/{questions.length} correct)
          </p>
          {passed ? (
            <p className="text-text-muted text-sm mb-8">
              Great score! You can skip straight to the final test or go through the lessons anyway.
            </p>
          ) : (
            <p className="text-text-muted text-sm mb-8">
              EduSense identified your weak areas. Work through the lessons to close these gaps.
            </p>
          )}
          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate(`/trigonometry/${subtopicId}`)} className="w-full gap-2">
              View My Learning Path
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center px-4 py-8">
      <div className={clsx('w-full max-w-2xl transition-opacity duration-300',
        transitioning ? 'opacity-0' : 'opacity-100')}>

        {/* Header */}
        <div className="mb-6">
          <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-1">
            Diagnostic — {subtopic.title}
          </p>
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-xs text-text-muted">Q{currentIndex + 1} of {questions.length}</span>
          </div>
          <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
            <div className="h-full bg-primary rounded-pill transition-all duration-500"
              style={{ width: `${progress}%` }} />
          </div>
          <div className="flex gap-1 mt-2">
            {questions.map((_, i) => (
              <div key={i} className={clsx('flex-1 h-1 rounded-pill transition-all',
                i < results.length ? (results[i] ? 'bg-proficient' : 'bg-weak')
                : i === currentIndex ? 'bg-primary' : 'bg-surface')} />
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="bg-surface rounded-card border border-border/30 shadow-card p-7 animate-slide-up">
          <div className="flex items-center gap-2 mb-5">
            <DifficultyPill difficulty={question.difficulty} />
          </div>
          <h2 className="font-display text-xl text-text-primary leading-snug mb-6">
            {question.question}
          </h2>

          <div className="flex flex-col gap-3">
            {question.options.map(option => {
              const isSelected = selectedOption === option
              const isCorrect = option === question.correctAnswer
              let cls = 'option-card'
              if (answered) {
                cls += ' disabled'
                if (isCorrect) cls += ' correct'
                else if (isSelected) cls += ' incorrect'
              } else if (isSelected) cls += ' selected'
              return (
                <button key={option} className={cls} onClick={() => !answered && setSelectedOption(option)} disabled={answered}>
                  <div className="flex items-start gap-3">
                    <div className={clsx('mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                      answered && isCorrect ? 'border-proficient bg-proficient'
                      : answered && isSelected ? 'border-weak bg-weak'
                      : isSelected ? 'border-primary bg-primary'
                      : 'border-border')} />
                    <span>{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {answered && (
            <div className={clsx('mt-5 p-4 rounded-2xl border animate-slide-up',
              selectedOption === question.correctAnswer ? 'bg-proficient/10 border-proficient/30' : 'bg-weak/10 border-weak/30')}>
              <div className="flex items-start gap-3">
                {selectedOption === question.correctAnswer
                  ? <CheckCircle2 size={18} className="text-proficient mt-0.5 flex-shrink-0" />
                  : <XCircle size={18} className="text-weak mt-0.5 flex-shrink-0" />}
                <div>
                  <p className={clsx('font-semibold text-sm mb-1',
                    selectedOption === question.correctAnswer ? 'text-proficient' : 'text-weak')}>
                    {selectedOption === question.correctAnswer ? 'Correct!' : 'Not quite.'}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed">{question.explanation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6">
            {!answered
              ? <Button onClick={handleCheck} disabled={!selectedOption} className="gap-2">
                  Check <CheckCircle2 size={15} />
                </Button>
              : <Button onClick={handleNext} className="gap-2">
                  {isLast ? 'See Results' : 'Next'}
                  <ArrowRight size={15} />
                </Button>}
          </div>
        </div>
      </div>
    </div>
  )
}
