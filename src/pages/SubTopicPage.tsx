import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, BookOpen, ClipboardList, CheckCircle2, Lock, ArrowRight } from 'lucide-react'
import { TRIG_SUBTOPICS } from '@/data/trigonometry/subtopics'
import { ALL_LESSONS } from '@/data/trigonometry/lessonsIndex'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/store/AppContext'
import { clsx } from 'clsx'

export function SubTopicPage() {
  const { subtopicId } = useParams<{ subtopicId: string }>()
  const navigate = useNavigate()
  const { state } = useApp()

  const subtopic = TRIG_SUBTOPICS.find(s => s.id === subtopicId)
  if (!subtopic) { navigate('/trigonometry'); return null }

  const progress = state.subtopicProgress?.[subtopicId!]
  const diagnosticDone = !!(progress?.diagnosticScore !== undefined)
  const diagnosticScore = progress?.diagnosticScore ?? 0
  const completedLessons = progress?.completedLessons ?? []

  const lessons = subtopic.lessonIds
    .map(id => ALL_LESSONS[id])
    .filter(Boolean)

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Breadcrumb */}
        <button
          onClick={() => navigate('/trigonometry')}
          className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm mb-8"
        >
          <ChevronLeft size={14} />
          Trigonometry Chapter
        </button>

        {/* Sub-topic header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
              style={{ background: `${subtopic.color}20`, border: `1px solid ${subtopic.color}40` }}>
              {subtopic.icon}
            </div>
            <div>
              <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                Sub-Topic {subtopic.number}
              </span>
              <h1 className="font-display text-3xl text-text-primary">{subtopic.title}</h1>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">{subtopic.description}</p>
        </div>

        {/* Step 1: Diagnostic */}
        <div className={clsx(
          'rounded-2xl border p-5 mb-4 transition-all',
          diagnosticDone
            ? 'bg-surface-2 border-border/30'
            : 'bg-primary/8 border-primary/30'
        )}>
          <div className="flex items-start gap-3">
            <div className={clsx(
              'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
              diagnosticDone ? 'bg-proficient/20' : 'bg-primary/20'
            )}>
              {diagnosticDone
                ? <CheckCircle2 size={16} className="text-proficient" />
                : <ClipboardList size={16} className="text-primary" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-text-primary text-sm">Step 1 — Diagnostic Test</p>
                {diagnosticDone && (
                  <span className={clsx(
                    'font-mono text-xs px-2 py-0.5 rounded-pill',
                    diagnosticScore >= 80
                      ? 'bg-proficient/20 text-proficient'
                      : 'bg-developing/20 text-developing'
                  )}>
                    {diagnosticScore}%
                  </span>
                )}
              </div>
              <p className="text-xs text-text-muted mt-0.5 mb-3">
                {diagnosticDone
                  ? diagnosticScore >= 80
                    ? 'You already understand this topic well!'
                    : 'Your weak areas have been identified. Work through the lessons below.'
                  : 'Find out what you already know about this sub-topic.'}
              </p>
              {!diagnosticDone ? (
                <Button size="sm" onClick={() => navigate(`/trigonometry/${subtopicId}/diagnostic`)}
                  className="gap-2">
                  Start Diagnostic
                  <ArrowRight size={13} />
                </Button>
              ) : (
                <Button variant="secondary" size="sm"
                  onClick={() => navigate(`/trigonometry/${subtopicId}/diagnostic`)}>
                  Retake Diagnostic
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Step 2: Lessons */}
        <div className={clsx(
          'rounded-2xl border p-5 mb-4',
          !diagnosticDone ? 'opacity-60' : 'bg-surface-2 border-border/30'
        )}>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={16} className="text-primary" />
            <p className="font-semibold text-text-primary text-sm">Step 2 — Interactive Lessons</p>
            {!diagnosticDone && <Lock size={13} className="text-text-muted ml-auto" />}
          </div>

          <div className="flex flex-col gap-2">
            {lessons.map((lesson, i) => {
              const isDone = completedLessons.includes(lesson.id)
              const isAvailable = diagnosticDone && (i === 0 || completedLessons.includes(lessons[i - 1]?.id))

              return (
                <button
                  key={lesson.id}
                  disabled={!isAvailable}
                  onClick={() => isAvailable && navigate(`/trigonometry/${subtopicId}/lesson/${lesson.id}`)}
                  className={clsx(
                    'w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all',
                    isDone && 'bg-primary/10 border-primary/30',
                    !isDone && isAvailable && 'bg-surface-3 border-border/30 hover:border-primary/40 cursor-pointer',
                    !isAvailable && 'bg-surface-3/50 border-border/20 opacity-50 cursor-not-allowed',
                  )}
                >
                  <div className={clsx(
                    'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                    isDone ? 'bg-primary/20' : 'bg-surface-2'
                  )}>
                    {isDone
                      ? <CheckCircle2 size={14} className="text-primary" />
                      : <span className="font-mono text-xs text-text-muted">{i + 1}</span>
                    }
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm text-text-primary">{lesson.title}</p>
                    <p className="text-xs text-text-muted">{lesson.subtitle} · ~{lesson.estimatedMinutes} min</p>
                  </div>
                  {isAvailable && !isDone && (
                    <ArrowRight size={14} className="text-text-muted" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Step 3: Final Test */}
        <div className={clsx(
          'rounded-2xl border p-5',
          completedLessons.length < lessons.length
            ? 'opacity-60 bg-surface-2/50 border-border/20'
            : 'bg-surface-2 border-primary/30'
        )}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-developing/20 flex items-center justify-center flex-shrink-0">
              {completedLessons.length >= lessons.length
                ? <CheckCircle2 size={16} className="text-developing" />
                : <Lock size={16} className="text-text-muted" />}
            </div>
            <p className="font-semibold text-text-primary text-sm">Step 3 — Final Check Test</p>
          </div>
          <p className="text-xs text-text-muted mb-3">
            Complete all lessons first. Score 80%+ to unlock the next sub-topic.
          </p>
          <Button
            size="sm"
            disabled={completedLessons.length < lessons.length}
            onClick={() => navigate(`/trigonometry/${subtopicId}/retest`)}
            className="gap-2"
          >
            Take Final Test
            <ArrowRight size={13} />
          </Button>
        </div>
      </div>
    </div>
  )
}
