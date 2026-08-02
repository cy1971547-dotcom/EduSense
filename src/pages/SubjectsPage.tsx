import { useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import { CURRICULUM } from '@/data/curriculum'
import { clsx } from 'clsx'

export function SubjectsPage() {
  const { classId } = useParams<{ classId: string }>()
  const navigate = useNavigate()

  const classLevel = CURRICULUM.find(c => c.id === classId)
  if (!classLevel) {
    navigate('/classes')
    return null
  }

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate('/classes')}
          className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm mb-8"
        >
          <ChevronLeft size={14} />
          All Classes
        </button>

        {/* Header */}
        <div className="mb-10 animate-slide-up">
          <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
            {classLevel.subtitle}
          </span>
          <h1 className="font-display text-4xl text-text-primary mt-1 mb-2">
            {classLevel.title}
          </h1>
          <p className="text-text-secondary">Select a subject to explore chapters.</p>
        </div>

        {/* Subject grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {classLevel.subjects.map((subject, i) => {
            const availableCount = subject.chapters.filter(c => c.available).length
            const hasAvailable = availableCount > 0

            return (
              <button
                key={subject.id}
                onClick={() => navigate(`/classes/${classId}/${subject.id}`)}
                className={clsx(
                  'group text-left bg-surface-2 border rounded-card p-5 shadow-card transition-all duration-200',
                  'hover:shadow-card-hover hover:-translate-y-0.5',
                  hasAvailable
                    ? 'border-primary/30 hover:border-primary/60'
                    : 'border-border/40 hover:border-border/70'
                )}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-2xl mb-2">{subject.icon}</div>
                    <h2 className="font-semibold text-text-primary text-base mb-1">
                      {subject.title}
                    </h2>
                    <p className="font-mono text-xs text-text-muted">
                      {subject.chapters.length} chapters
                    </p>
                    {hasAvailable && (
                      <p className="font-mono text-xs text-primary mt-0.5">
                        {availableCount} available
                      </p>
                    )}
                  </div>
                  <div className={clsx(
                    'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors mt-1',
                    hasAvailable
                      ? 'bg-primary/20 group-hover:bg-primary/30'
                      : 'bg-surface-3'
                  )}>
                    <ArrowRight size={14} className={hasAvailable ? 'text-primary' : 'text-text-muted'} />
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
