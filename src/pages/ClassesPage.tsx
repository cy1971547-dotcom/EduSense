import { useNavigate } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { CURRICULUM } from '@/data/curriculum'
import { clsx } from 'clsx'

export function ClassesPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 rounded-2xl mb-4">
            <GraduationCap size={22} className="text-primary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-3">
            Choose Your Class
          </h1>
          <p className="text-text-secondary max-w-md mx-auto">
            Select your class to explore subjects and chapters.
          </p>
        </div>

        {/* Class cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CURRICULUM.map((classLevel, i) => {
            const isClass10 = classLevel.id === 'class-10'
            const totalChapters = classLevel.subjects.reduce(
              (acc, s) => acc + s.chapters.length, 0
            )
            const availableChapters = classLevel.subjects.reduce(
              (acc, s) => acc + s.chapters.filter(c => c.available).length, 0
            )

            return (
              <button
                key={classLevel.id}
                onClick={() => navigate(`/classes/${classLevel.id}`)}
                className={clsx(
                  'group text-left bg-surface-2 border rounded-card p-6 shadow-card transition-all duration-200',
                  'hover:shadow-card-hover hover:-translate-y-0.5',
                  isClass10
                    ? 'border-primary/40 hover:border-primary'
                    : 'border-border/40 hover:border-border/80'
                )}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Badge */}
                {isClass10 && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-primary bg-primary/15 border border-primary/30 px-2 py-0.5 rounded-pill uppercase tracking-wider mb-3">
                    ● Active
                  </span>
                )}
                {!isClass10 && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted bg-surface-3 border border-border/30 px-2 py-0.5 rounded-pill uppercase tracking-wider mb-3">
                    Coming Soon
                  </span>
                )}

                <h2 className="font-display text-2xl text-text-primary mb-1">
                  {classLevel.title}
                </h2>
                <p className="text-text-muted text-sm mb-4">
                  {classLevel.subtitle}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-text-muted">
                      {classLevel.subjects.length} subjects
                    </p>
                    <p className="font-mono text-xs text-text-muted">
                      {totalChapters} chapters
                    </p>
                    {isClass10 && (
                      <p className="font-mono text-xs text-primary mt-1">
                        {availableChapters} available now
                      </p>
                    )}
                  </div>
                  <div className={clsx(
                    'w-8 h-8 rounded-xl flex items-center justify-center transition-colors',
                    isClass10
                      ? 'bg-primary/20 group-hover:bg-primary/30'
                      : 'bg-surface-3'
                  )}>
                    <ArrowRight size={14} className={isClass10 ? 'text-primary' : 'text-text-muted'} />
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
