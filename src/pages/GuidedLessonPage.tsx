import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Lightbulb } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { LESSON_CONTENT } from '@/data/lessonContent'
import { getQuestions } from '@/data/questions'
import { updateMastery } from '@/engine/masteryEngine'
import { Button } from '@/components/ui/Button'
import { TutorPanel } from '@/components/learning/TutorPanel'
import type { Concept, MasteryMap } from '@/types'
import { clsx } from 'clsx'
import { CONCEPTS } from '@/data/concepts'

type Phase = 'lesson' | 'practice'

interface PracticeQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
  answered: boolean
  selected?: string
  correct?: boolean
}

export function GuidedLessonPage() {
  const navigate = useNavigate()
  const { state, completeSession } = useApp()

  const focusConcept = state.currentPath?.focusConcept as Concept | undefined
  const [phase, setPhase] = useState<Phase>('lesson')
  const [sectionIndex, setSectionIndex] = useState(0)
  const [practiceQuestions, setPracticeQuestions] = useState<PracticeQuestion[]>([])
  const [currentPracticeIndex, setCurrentPracticeIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [practiceAnswered, setPracticeAnswered] = useState(false)
  const [showTutor, setShowTutor] = useState(false)
  const [workingMastery, setWorkingMastery] = useState<MasteryMap>(state.masteryMap)
  const [adaptationEvents] = useState<any[]>([])

  if (!state.diagnosticResult || !focusConcept) {
    return <Navigate to="/diagnostic" replace />
  }

  const lesson = LESSON_CONTENT[focusConcept]
  const conceptInfo = CONCEPTS[focusConcept]
  const totalSections = lesson.sections.length
  const isLastSection = sectionIndex === totalSections - 1

  // ─── Start practice phase ────────────────────────────────
  function startPractice() {
    const easy = getQuestions(focusConcept!, 'easy', [])
    const medium = getQuestions(focusConcept!, 'medium', [])
    const hard = getQuestions(focusConcept!, 'hard', [])
    const pool = [...easy.slice(0, 2), ...medium.slice(0, 2), ...hard.slice(0, 1)]
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 5)
    setPracticeQuestions(shuffled.map(q => ({
      id: q.id, question: q.question, options: q.options,
      correctAnswer: q.correctAnswer, explanation: q.explanation,
      answered: false,
    })))
    setCurrentPracticeIndex(0)
    setPhase('practice')
    setSelectedOption(null)
    setPracticeAnswered(false)
  }

  // ─── Practice answer handling ────────────────────────────
  function handlePracticeCheck() {
    if (!selectedOption || practiceAnswered) return
    const correct = selectedOption === practiceQuestions[currentPracticeIndex].correctAnswer

    const updated = practiceQuestions.map((q, i) =>
      i === currentPracticeIndex ? { ...q, answered: true, selected: selectedOption, correct } : q
    )
    setPracticeQuestions(updated)
    setPracticeAnswered(true)

    const updatedMastery = updateMastery(workingMastery[focusConcept!], 'medium', correct)
    setWorkingMastery(prev => ({ ...prev, [focusConcept!]: updatedMastery }))
  }

  function handlePracticeNext() {
    const isLast = currentPracticeIndex >= practiceQuestions.length - 1
    if (isLast) {
      finishLesson()
      return
    }
    setCurrentPracticeIndex(i => i + 1)
    setSelectedOption(null)
    setPracticeAnswered(false)
    setShowTutor(false)
  }

  function finishLesson() {
    const correct = practiceQuestions.filter(q => q.correct).length
    completeSession({
      sessionId: `lesson-${Date.now()}`,
      focusConcept: focusConcept!,
      masteryBefore: state.masteryMap,
      masteryAfter: workingMastery,
      adaptationEvents,
      questionsAttempted: practiceQuestions.length,
      correctAnswers: correct,
      score: Math.round((correct / practiceQuestions.length) * 100),
      completedAt: Date.now(),
    }, workingMastery)
    navigate('/retest')
  }

  const conceptMastery = workingMastery[focusConcept]
  const currentSection = lesson.sections[sectionIndex]
  const currentPractice = practiceQuestions[currentPracticeIndex]
  const practiceProgress = practiceQuestions.length > 0
    ? Math.round((currentPracticeIndex / practiceQuestions.length) * 100) : 0

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/map')}
            className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm"
          >
            <ChevronLeft size={14} />
            Back to Map
          </button>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-text-muted bg-surface-2 border border-border/30 px-2.5 py-1 rounded-pill">
              {conceptInfo.label}
            </span>
            {phase === 'lesson' && (
              <span className="font-mono text-xs text-text-muted flex items-center gap-1">
                <Clock size={11} />
                ~{lesson.estimatedMinutes} min
              </span>
            )}
          </div>
        </div>

        {/* ─── LESSON PHASE ─── */}
        {phase === 'lesson' && (
          <>
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between mb-1.5">
                <span className="font-mono text-xs text-text-muted">
                  Section {sectionIndex + 1} of {totalSections}
                </span>
                <span className="font-mono text-xs text-text-muted">
                  {Math.round(((sectionIndex + 1) / totalSections) * 100)}% read
                </span>
              </div>
              <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
                <div
                  className="h-full bg-primary rounded-pill transition-all duration-500"
                  style={{ width: `${((sectionIndex + 1) / totalSections) * 100}%` }}
                />
              </div>
            </div>

            {/* Lesson title — first section only */}
            {sectionIndex === 0 && (
              <div className="mb-6 animate-slide-up">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-xl flex items-center justify-center">
                    <BookOpen size={14} className="text-primary" />
                  </div>
                  <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                    Guided Lesson
                  </span>
                </div>
                <h1 className="font-display text-3xl text-text-primary mb-1">{lesson.title}</h1>
                <p className="text-text-secondary text-sm">{lesson.subtitle}</p>
              </div>
            )}

            {/* Section card */}
            <div className="bg-surface rounded-card border border-border/30 shadow-card p-7 mb-5 animate-fade-in" key={sectionIndex}>
              <SectionRenderer section={currentSection} />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSectionIndex(i => Math.max(0, i - 1))}
                disabled={sectionIndex === 0}
                className="gap-1.5"
              >
                <ChevronLeft size={14} />
                Previous
              </Button>

              {isLastSection ? (
                <Button onClick={startPractice} className="gap-2">
                  Practice Questions
                  <ArrowRight size={15} />
                </Button>
              ) : (
                <Button onClick={() => setSectionIndex(i => i + 1)} className="gap-1.5">
                  Next
                  <ChevronRight size={15} />
                </Button>
              )}
            </div>
          </>
        )}

        {/* ─── PRACTICE PHASE ─── */}
        {phase === 'practice' && currentPractice && (
          <>
            {/* Practice header */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs text-text-muted">
                  Practice {currentPracticeIndex + 1} / {practiceQuestions.length}
                </span>
                <span className="font-mono text-xs text-text-muted">
                  Mastery: {conceptMastery.score}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
                <div
                  className="h-full bg-primary rounded-pill transition-all duration-500"
                  style={{ width: `${practiceProgress}%` }}
                />
              </div>
            </div>

            <div className="bg-surface-2 border border-border/20 rounded-2xl px-4 py-2 mb-5 text-center">
              <span className="font-mono text-xs text-text-muted">
                Now let's test what you just learned about <span className="text-primary">{conceptInfo.label}</span>
              </span>
            </div>

            {/* Question */}
            <div className="bg-surface rounded-card border border-border/30 shadow-card p-7 mb-4 animate-slide-up">
              <h2 className="font-display text-xl text-text-primary leading-snug mb-6">
                {currentPractice.question}
              </h2>

              <div className="flex flex-col gap-3">
                {currentPractice.options.map(option => {
                  const isSelected = selectedOption === option
                  const isCorrect = option === currentPractice.correctAnswer
                  let cardClass = 'option-card'
                  if (practiceAnswered) {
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
                      onClick={() => !practiceAnswered && setSelectedOption(option)}
                      disabled={practiceAnswered}
                    >
                      <div className="flex items-start gap-3">
                        <div className={clsx(
                          'mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                          practiceAnswered && isCorrect ? 'border-proficient bg-proficient'
                          : practiceAnswered && isSelected ? 'border-weak bg-weak'
                          : isSelected ? 'border-primary bg-primary'
                          : 'border-border'
                        )} />
                        <span>{option}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Feedback */}
              {practiceAnswered && (
                <div className={clsx(
                  'mt-5 p-4 rounded-2xl border animate-slide-up',
                  currentPractice.correct ? 'bg-proficient/10 border-proficient/30' : 'bg-weak/10 border-weak/30'
                )}>
                  <div className="flex items-start gap-3">
                    {currentPractice.correct
                      ? <CheckCircle2 size={18} className="text-proficient flex-shrink-0 mt-0.5" />
                      : <XCircle size={18} className="text-weak flex-shrink-0 mt-0.5" />
                    }
                    <div>
                      <p className={clsx('font-semibold text-sm mb-1',
                        currentPractice.correct ? 'text-proficient' : 'text-weak')}>
                        {currentPractice.correct ? 'Correct!' : 'Not quite.'}
                      </p>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {currentPractice.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => setShowTutor(t => !t)}
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-primary transition-colors"
                >
                  <Lightbulb size={13} />
                  Need a hint?
                </button>
                {!practiceAnswered ? (
                  <Button onClick={handlePracticeCheck} disabled={!selectedOption} className="gap-2">
                    Check Answer
                    <CheckCircle2 size={15} />
                  </Button>
                ) : (
                  <Button onClick={handlePracticeNext} className="gap-2">
                    {currentPracticeIndex >= practiceQuestions.length - 1 ? 'Finish Lesson' : 'Next Question'}
                    <ArrowRight size={15} />
                  </Button>
                )}
              </div>
            </div>

            {showTutor && (
              <TutorPanel
                concept={focusConcept}
                difficulty="medium"
                currentMastery={conceptMastery.score}
                question={currentPractice.question}
                correctAnswer={currentPractice.correctAnswer}
                studentAnswer={selectedOption ?? undefined}
                recentEvents={adaptationEvents}
                onClose={() => setShowTutor(false)}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

// ─── Section Renderer ─────────────────────────────────────────

function SectionRenderer({ section }: { section: any }) {
  if (section.type === 'heading') {
    return (
      <h2 className="font-display text-2xl text-text-primary mb-1">
        {section.content}
      </h2>
    )
  }

  if (section.type === 'text') {
    return (
      <p className="text-text-secondary leading-relaxed text-[15px]">
        {section.content}
      </p>
    )
  }

  if (section.type === 'formula') {
    return (
      <div className="bg-surface-3 border border-border/40 rounded-2xl p-5">
        {section.label && (
          <p className="font-mono text-xs text-text-muted mb-2 uppercase tracking-wider">
            {section.label}
          </p>
        )}
        <pre className="font-mono text-primary text-base leading-relaxed whitespace-pre-wrap">
          {section.content}
        </pre>
      </div>
    )
  }

  if (section.type === 'example') {
    return (
      <div className="border-l-2 border-primary/50 pl-4">
        {section.label && (
          <p className="font-mono text-xs text-primary mb-2 uppercase tracking-wider">
            {section.label}
          </p>
        )}
        <pre className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap font-body">
          {section.content}
        </pre>
      </div>
    )
  }

  if (section.type === 'tip') {
    return (
      <div className="bg-primary/10 border border-primary/25 rounded-2xl p-4">
        {section.label && (
          <p className="font-semibold text-primary text-xs mb-2 uppercase tracking-wide">
            💡 {section.label}
          </p>
        )}
        <pre className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap font-body">
          {section.content}
        </pre>
      </div>
    )
  }

  if (section.type === 'visual-table') {
    return (
      <div>
        {section.content && (
          <p className="font-semibold text-text-primary text-sm mb-3">{section.content}</p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-surface-3">
                {section.headers?.map((h: string) => (
                  <th key={h} className="px-4 py-2 text-left font-mono text-xs text-text-muted border border-border/20 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows?.map((row: string[], i: number) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-surface-2' : 'bg-surface-3/50'}>
                  {row.map((cell: string, j: number) => (
                    <td key={j} className="px-4 py-2.5 font-mono text-sm text-text-primary border border-border/15">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return null
}
