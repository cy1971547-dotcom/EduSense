import { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, BookOpen, MessageCircle,
  HelpCircle, ChevronDown, ChevronUp, Send, Loader2, CheckCircle2
} from 'lucide-react'
import { getLesson } from '@/data/trigonometry/lessonsIndex'
import { DiagramRenderer } from '@/components/diagrams/DiagramRenderer'
import { PythagorasInteractive } from '@/components/diagrams/PythagorasInteractive'
import { StandardValuesDiagram } from '@/components/diagrams/StandardValuesDiagram'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/store/AppContext'
import { SlideAskPanel } from '@/components/learning/SlideAskPanel'
import { getSlideQuestions } from '@/data/trigonometry/slideQuestions'
import { clsx } from 'clsx'

const COMMON_DOUBTS_PRESET: Record<string, { question: string; answer: string }[]> = {
  'what-is-trig': [
    { question: 'Do I need calculus for trigonometry?', answer: 'No. Class 10 trigonometry uses only ratios and geometry — no calculus needed.' },
    { question: 'Why only right triangles?', answer: 'Right triangles have a precise side relationship via Pythagoras. Any triangle can be split into right triangles.' },
    { question: 'Is this useful in real life?', answer: 'Yes — architects, pilots, game developers, and engineers use it constantly.' },
  ],
  'right-triangle-anatomy': [
    { question: 'Can I have two hypotenuses?', answer: 'No. A triangle has exactly one hypotenuse — the side opposite the 90° angle.' },
    { question: 'Do opposite and adjacent swap?', answer: 'Yes! When you change the reference angle, opposite and adjacent swap. The hypotenuse never changes.' },
    { question: 'What if the triangle has no right angle?', answer: 'Then none of the "hypotenuse/opposite/adjacent" terminology applies. Trig ratios in Class 10 only work on right triangles.' },
  ],
  'pythagoras-theorem': [
    { question: 'Does Pythagoras work in 3D?', answer: 'Yes — the 3D version is a² + b² + c² = d² where d is the space diagonal.' },
    { question: 'How do I spot Pythagorean triples quickly?', answer: 'Memorize 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.' },
  ],
  'angle-types': [
    { question: 'What is a radian?', answer: 'An alternative unit for angles. 180° = π radians. In Class 10 you only use degrees.' },
    { question: 'What does "complementary" mean?', answer: 'Two angles that add to 90°. In a right triangle, the two acute angles are always complementary.' },
  ],
}

export function DeepLessonPage() {
  const { subtopicId, lessonId } = useParams<{ subtopicId: string; lessonId: string }>()
  const navigate = useNavigate()
  const { state, markLessonComplete } = useApp()

  const lesson = getLesson(lessonId ?? '')
  const [sectionIndex, setSectionIndex] = useState(0)
  const [openDoubt, setOpenDoubt] = useState<number | null>(null)
  const [askQuestion, setAskQuestion] = useState('')
  const [askAnswer, setAskAnswer] = useState('')
  const [askLoading, setAskLoading] = useState(false)
  const [showAskBox, setShowAskBox] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)

  const presetDoubts = COMMON_DOUBTS_PRESET[lessonId ?? ''] ?? []
  const isLastSection = lesson ? sectionIndex === lesson.sections.length - 1 : false
  const isAlreadyDone = (state.subtopicProgress?.[subtopicId ?? '']?.completedLessons ?? []).includes(lessonId ?? '')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [sectionIndex])

  if (!lesson) {
    navigate(`/trigonometry/${subtopicId}`)
    return null
  }

  async function handleAsk() {
    if (!askQuestion.trim() || askLoading) return
    setAskLoading(true)
    setAskAnswer('')
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: subtopicId,
          currentMastery: 50,
          difficulty: 'medium',
          question: askQuestion,
          correctAnswer: '',
          recentEvents: [],
          mode: 'explain',
          freeQuestion: true,
          lessonContext: lesson!.title,
        }),
      })
      const data = await res.json()
      setAskAnswer(data.text ?? 'I could not find an answer right now. Try rephrasing your question.')
    } catch {
      setAskAnswer('EduSense tutor is unavailable right now. Please check your connection.')
    } finally {
      setAskLoading(false)
    }
  }

  function handleComplete() {
    markLessonComplete(subtopicId ?? '', lessonId ?? '')
    navigate(`/trigonometry/${subtopicId}`)
  }

  const section = lesson.sections[sectionIndex]
  const progress = Math.round(((sectionIndex + 1) / lesson.sections.length) * 100)

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(`/trigonometry/${subtopicId}`)}
            className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm">
            <ChevronLeft size={14} />
            Back
          </button>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-text-muted">{lesson.estimatedMinutes} min read</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between mb-1.5">
            <span className="font-mono text-xs text-text-muted">
              {sectionIndex + 1} / {lesson.sections.length}
            </span>
            <span className="font-mono text-xs text-primary">{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-surface rounded-pill overflow-hidden">
            <div className="h-full bg-primary rounded-pill transition-all duration-500"
              style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Lesson title on first section */}
        {sectionIndex === 0 && (
          <div className="mb-6 animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={16} className="text-primary" />
              <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                Lesson {lesson.number}
              </span>
            </div>
            <h1 className="font-display text-3xl text-text-primary mb-1">{lesson.title}</h1>
            <p className="text-text-secondary text-sm">{lesson.subtitle}</p>
          </div>
        )}

        {/* Section content */}
        <div key={sectionIndex} className="animate-fade-in">
          <SectionBlock section={section} />
        </div>

        {/* Per-slide Ask Panel — on every slide */}
        <SlideAskPanel
          key={`ask-${sectionIndex}`}
          lessonId={lessonId ?? ''}
          sectionIndex={sectionIndex}
          lessonTitle={lesson.title}
          subtopicId={subtopicId ?? ''}
          presetQuestions={getSlideQuestions(lessonId ?? '', sectionIndex)}
        />

        {/* Preset common doubts — shown on last section */}
        {isLastSection && presetDoubts.length > 0 && (
          <div className="mt-8 border border-border/30 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 bg-surface-3 border-b border-border/20">
              <HelpCircle size={15} className="text-primary" />
              <p className="font-semibold text-sm text-text-primary">Common Doubts</p>
              <span className="font-mono text-xs text-text-muted ml-auto">{presetDoubts.length} questions</span>
            </div>
            <div className="divide-y divide-border/15">
              {presetDoubts.map((d, i) => (
                <div key={i}>
                  <button
                    className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-surface-3/50 transition-colors"
                    onClick={() => setOpenDoubt(openDoubt === i ? null : i)}
                  >
                    <span className="text-sm text-text-primary font-medium pr-4">{d.question}</span>
                    {openDoubt === i ? <ChevronUp size={14} className="text-primary flex-shrink-0" />
                      : <ChevronDown size={14} className="text-text-muted flex-shrink-0" />}
                  </button>
                  {openDoubt === i && (
                    <div className="px-5 pb-4 animate-slide-up">
                      <p className="text-sm text-text-secondary leading-relaxed bg-primary/8 border border-primary/20 rounded-xl p-3">
                        {d.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ask Gemini box — shown on last section */}
        {isLastSection && (
          <div className="mt-5 border border-border/30 rounded-2xl overflow-hidden">
            <button
              className="w-full flex items-center gap-2 px-5 py-4 bg-surface-3 border-b border-border/20 hover:bg-surface-2 transition-colors text-left"
              onClick={() => setShowAskBox(b => !b)}
            >
              <MessageCircle size={15} className="text-primary" />
              <p className="font-semibold text-sm text-text-primary">Ask anything about this lesson</p>
              <span className="font-mono text-[10px] text-primary bg-primary/15 border border-primary/25 px-2 py-0.5 rounded-pill ml-2">
                AI Tutor
              </span>
              {showAskBox ? <ChevronUp size={14} className="text-text-muted ml-auto" />
                : <ChevronDown size={14} className="text-text-muted ml-auto" />}
            </button>

            {showAskBox && (
              <div className="p-5 animate-slide-up" ref={chatRef}>
                <p className="text-xs text-text-muted mb-3">
                  Ask any question about <span className="text-primary">{lesson.title}</span>.
                  The AI tutor will answer based on Class 10 level.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={askQuestion}
                    onChange={e => setAskQuestion(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAsk()}
                    placeholder="e.g. Why is tan 90° undefined?"
                    className="flex-1 bg-surface-3 border border-border/40 rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/60 font-body"
                  />
                  <Button size="sm" onClick={handleAsk} disabled={!askQuestion.trim() || askLoading} className="gap-1.5 px-4">
                    {askLoading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  </Button>
                </div>

                {askLoading && (
                  <div className="flex items-center gap-2 mt-4 text-text-muted text-xs">
                    <Loader2 size={13} className="animate-spin" />
                    Thinking...
                  </div>
                )}

                {askAnswer && !askLoading && (
                  <div className="mt-4 p-4 bg-primary/8 border border-primary/20 rounded-xl animate-slide-up">
                    <p className="font-mono text-[10px] text-primary uppercase tracking-wider mb-2">
                      EduSense Tutor
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
                      {askAnswer}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button variant="secondary" size="sm" onClick={() => setSectionIndex(i => Math.max(0, i - 1))}
            disabled={sectionIndex === 0} className="gap-1.5">
            <ChevronLeft size={14} />
            Previous
          </Button>

          {isLastSection ? (
            <Button onClick={handleComplete} className="gap-2">
              <CheckCircle2 size={15} />
              {isAlreadyDone ? 'Done — Back to Sub-Topic' : 'Complete Lesson'}
            </Button>
          ) : (
            <Button onClick={() => setSectionIndex(i => i + 1)} className="gap-1.5">
              Next
              <ChevronRight size={15} />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Section Block Renderer ───────────────────────────────────

function SectionBlock({ section }: { section: any }) {
  const type = section.type

  if (type === 'heading') return (
    <h2 className="font-display text-2xl text-text-primary mt-6 mb-3">{section.content}</h2>
  )

  if (type === 'subheading') return (
    <h3 className="font-semibold text-lg text-text-primary mt-4 mb-2">{section.content}</h3>
  )

  if (type === 'text') return (
    <p className="text-text-secondary leading-[1.8] text-[15px] mt-3 whitespace-pre-line">{section.content}</p>
  )

  if (type === 'formula') return (
    <div className="my-4 bg-surface-3 border border-primary/30 rounded-2xl p-5">
      {section.formulaLabel && (
        <p className="font-mono text-[10px] text-primary uppercase tracking-wider mb-2">{section.formulaLabel}</p>
      )}
      {section.label && (
        <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-2">{section.label}</p>
      )}
      <pre className="font-mono text-primary text-base leading-relaxed whitespace-pre-wrap">
        {section.formula ?? section.content}
      </pre>
    </div>
  )

  if (type === 'example') return (
    <div className="my-4 border-l-[3px] border-primary/50 pl-5 py-1">
      <p className="font-mono text-[10px] text-primary uppercase tracking-wider mb-2">
        {section.label ?? 'Example'}
      </p>
      <pre className="text-text-secondary text-sm leading-[1.8] whitespace-pre-wrap font-body">
        {section.content}
      </pre>
    </div>
  )

  if (type === 'tip') return (
    <div className="my-4 bg-primary/10 border border-primary/25 rounded-2xl p-4">
      <p className="font-semibold text-primary text-xs mb-2 uppercase tracking-wide">
        💡 {section.label ?? 'Tip'}
      </p>
      <pre className="text-text-secondary text-sm leading-[1.8] whitespace-pre-wrap font-body">
        {section.content}
      </pre>
    </div>
  )

  if (type === 'warning') return (
    <div className="my-4 bg-weak/10 border border-weak/25 rounded-2xl p-4">
      <p className="font-semibold text-weak text-xs mb-2 uppercase tracking-wide">
        ⚠️ {section.label ?? 'Watch Out'}
      </p>
      <pre className="text-text-secondary text-sm leading-[1.8] whitespace-pre-wrap font-body">
        {section.content}
      </pre>
    </div>
  )

  if (type === 'table') return (
    <div className="my-4 overflow-x-auto rounded-2xl border border-border/30">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-surface-3">
            {section.tableData?.headers?.map((h: string) => (
              <th key={h} className="px-4 py-3 text-left font-mono text-xs text-text-muted border-b border-border/20 uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.tableData?.rows?.map((row: string[], i: number) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-surface-2' : 'bg-surface-3/40'}>
              {row.map((cell: string, j: number) => (
                <td key={j} className="px-4 py-3 text-text-secondary text-sm border-b border-border/10">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  if (type === 'diagram') return (
    <div className="my-4">
      <DiagramRenderer diagramId={section.diagramId ?? ''} />
    </div>
  )

  if (type === 'interactive') {
    if (section.interactiveId === 'pythagoras-calculator') return <PythagorasInteractive />
    if (section.interactiveId === 'standard-values-explorer') return <StandardValuesDiagram />
    return null
  }

  if (type === 'common-doubts') return (
    <div className="my-4">
      <CommonDoubtsBlock doubts={section.doubts ?? []} />
    </div>
  )

  if (type === 'summary') return (
    <div className="my-4 bg-surface-3 border border-border/30 rounded-2xl p-4">
      <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-2">📌 Summary</p>
      <p className="text-text-secondary text-sm leading-relaxed">{section.content}</p>
    </div>
  )

  return null
}

function CommonDoubtsBlock({ doubts }: { doubts: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="border border-border/30 rounded-2xl overflow-hidden">
      <div className="px-5 py-3 bg-surface-3 border-b border-border/20">
        <p className="font-semibold text-sm text-text-primary flex items-center gap-2">
          <HelpCircle size={14} className="text-primary" />
          Common Doubts
        </p>
      </div>
      <div className="divide-y divide-border/15">
        {doubts.map((d, i) => (
          <div key={i}>
            <button
              className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-surface-3/40 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="text-sm text-text-primary pr-4">{d.question}</span>
              {open === i ? <ChevronUp size={13} className="text-primary flex-shrink-0" />
                : <ChevronDown size={13} className="text-text-muted flex-shrink-0" />}
            </button>
            {open === i && (
              <div className="px-5 pb-4 animate-slide-up">
                <p className="text-sm text-text-secondary leading-relaxed">{d.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
