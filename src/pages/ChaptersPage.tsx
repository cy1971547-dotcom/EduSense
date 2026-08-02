import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Lock, ArrowRight, CheckCircle2 } from 'lucide-react'
import { CURRICULUM } from '@/data/curriculum'
import { useApp } from '@/store/AppContext'
import { clsx } from 'clsx'

export function ChaptersPage() {
  const { classId, subjectId } = useParams<{ classId: string; subjectId: string }>()
  const navigate = useNavigate()
  const { state } = useApp()

  const classLevel = CURRICULUM.find(c => c.id === classId)
  const subject = classLevel?.subjects.find(s => s.id === subjectId)

  if (!classLevel || !subject) {
    navigate('/classes')
    return null
  }

  const hasDiagnostic = !!state.diagnosticResult

  function handleChapterClick(chapterId: string, available: boolean) {
    if (!available) return
    if (chapterId === 'trigonometry') {
      navigate('/trigonometry')
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-text-muted mb-8">
          <button onClick={() => navigate('/classes')} className="hover:text-primary transition-colors">
            Classes
          </button>
          <span>/</span>
          <button onClick={() => navigate(`/classes/${classId}`)} className="hover:text-primary transition-colors">
            {classLevel.title}
          </button>
          <span>/</span>
          <span className="text-text-secondary">{subject.title}</span>
        </div>

        {/* Header */}
        <div className="mb-10 animate-slide-up">
          <div className="text-3xl mb-2">{subject.icon}</div>
          <h1 className="font-display text-4xl text-text-primary mb-2">{subject.title}</h1>
          <p className="text-text-secondary">
            {subject.chapters.length} chapters · {classLevel.title}
          </p>
        </div>

        {/* Chapters list */}
        <div className="flex flex-col gap-3">
          {subject.chapters.map((chapter, i) => {
            const isAvailable = chapter.available
            const isDone = isAvailable && hasDiagnostic && chapter.id === 'trigonometry'

            return (
              <div
                key={chapter.id}
                onClick={() => handleChapterClick(chapter.id, isAvailable)}
                className={clsx(
                  'flex items-center gap-4 p-4 rounded-2xl border transition-all duration-150',
                  isAvailable
                    ? 'bg-surface-2 border-primary/30 hover:border-primary hover:bg-surface-3 cursor-pointer group'
                    : 'bg-surface-2/60 border-border/20 cursor-default opacity-70'
                )}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                {/* Chapter number */}
                <div className={clsx(
                  'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-mono text-xs font-semibold',
                  isAvailable ? 'bg-primary/20 text-primary' : 'bg-surface-3 text-text-muted'
                )}>
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className={clsx(
                      'font-medium text-sm',
                      isAvailable ? 'text-text-primary' : 'text-text-secondary'
                    )}>
                      {chapter.title}
                    </p>
                    {isAvailable && (
                      <span className="font-mono text-[9px] text-primary bg-primary/15 border border-primary/30 px-1.5 py-0.5 rounded-pill uppercase tracking-wider">
                        Available
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-muted truncate">{chapter.description}</p>
                </div>

                {/* Right icon */}
                <div className="flex-shrink-0">
                  {isAvailable ? (
                    isDone ? (
                      <CheckCircle2 size={16} className="text-proficient" />
                    ) : (
                      <ArrowRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    )
                  ) : (
                    <Lock size={14} className="text-text-muted/50" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Coming soon note */}
        <div className="mt-8 p-4 bg-surface-2 border border-border/20 rounded-2xl">
          <p className="text-xs text-text-muted text-center font-mono">
            🚧 More chapters coming soon — we're building them one by one.
          </p>
        </div>
      </div>
    </div>
  )
}
