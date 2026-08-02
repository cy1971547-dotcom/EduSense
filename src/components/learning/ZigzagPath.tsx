import { CheckCircle2, Lock, BookOpen, Star, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import type { SubTopic } from '@/data/trigonometry/subtopics'

export interface PathNodeStatus {
  subtopicId: string
  status: 'locked' | 'available' | 'in-progress' | 'completed'
  score?: number
}

interface ZigzagPathProps {
  subtopics: SubTopic[]
  nodeStatuses: PathNodeStatus[]
  onNodeClick: (subtopicId: string) => void
  currentSubtopicId?: string
}

export function ZigzagPath({ subtopics, nodeStatuses, onNodeClick, currentSubtopicId }: ZigzagPathProps) {
  const getStatus = (id: string) =>
    nodeStatuses.find(n => n.subtopicId === id) ?? { subtopicId: id, status: 'locked' as const }

  return (
    <div className="relative w-full max-w-lg mx-auto py-6">
      {subtopics.map((topic, i) => {
        const ns = getStatus(topic.id)
        const isLeft = i % 2 === 0
        const isCurrent = currentSubtopicId === topic.id
        const isLast = i === subtopics.length - 1

        return (
          <div key={topic.id} className="relative">
            {/* Connector line down to next node */}
            {!isLast && (
              <div
                className={clsx(
                  'absolute w-0.5 h-16',
                  ns.status === 'completed' ? 'bg-primary' : 'bg-border/40',
                  isLeft ? 'left-[calc(20%+20px)]' : 'right-[calc(20%+20px)]'
                )}
                style={{ top: '72px' }}
              />
            )}

            {/* Curved connector path for zigzag feel */}
            {!isLast && (
              <svg
                className="absolute"
                style={{
                  top: 72,
                  left: isLeft ? '20%' : '20%',
                  width: '60%',
                  height: 64,
                  overflow: 'visible',
                }}
                aria-hidden="true"
              >
                <path
                  d={isLeft
                    ? 'M 20 0 C 20 32, 180 32, 180 64'
                    : 'M 180 0 C 180 32, 20 32, 20 64'
                  }
                  fill="none"
                  stroke={ns.status === 'completed' ? '#B6CC9D' : '#2C3038'}
                  strokeWidth="2"
                  strokeDasharray={ns.status === 'locked' ? '5 4' : 'none'}
                />
              </svg>
            )}

            {/* Node row */}
            <div className={clsx(
              'flex items-center gap-4 mb-16',
              isLeft ? 'flex-row' : 'flex-row-reverse',
            )}>
              {/* Node button */}
              <button
                onClick={() => ns.status !== 'locked' && onNodeClick(topic.id)}
                disabled={ns.status === 'locked'}
                className={clsx(
                  'relative flex-shrink-0 w-16 h-16 rounded-full border-2 flex items-center justify-center',
                  'transition-all duration-200 shadow-card',
                  ns.status === 'completed' && 'bg-primary border-primary hover:shadow-glow',
                  ns.status === 'available' && 'bg-surface-2 border-primary/60 hover:border-primary hover:shadow-glow cursor-pointer',
                  ns.status === 'in-progress' && 'bg-surface-2 border-developing/60 cursor-pointer animate-pulse-soft',
                  ns.status === 'locked' && 'bg-surface-3 border-border/30 cursor-not-allowed opacity-60',
                  isCurrent && 'ring-4 ring-primary/30',
                )}
              >
                {ns.status === 'completed' && <CheckCircle2 size={24} className="text-surface" />}
                {ns.status === 'locked' && <Lock size={20} className="text-text-muted" />}
                {ns.status === 'available' && <span className="font-mono text-lg font-bold text-primary">{topic.number}</span>}
                {ns.status === 'in-progress' && <BookOpen size={22} className="text-developing" />}

                {/* Score badge */}
                {ns.score !== undefined && ns.status === 'completed' && (
                  <div className="absolute -top-2 -right-2 bg-primary text-surface rounded-full w-6 h-6 flex items-center justify-center">
                    <Star size={12} />
                  </div>
                )}
              </button>

              {/* Card info */}
              <div
                className={clsx(
                  'flex-1 p-4 rounded-2xl border transition-all duration-200',
                  ns.status === 'completed' && 'bg-primary/10 border-primary/30',
                  ns.status === 'available' && 'bg-surface-2 border-primary/30 hover:border-primary/60 cursor-pointer',
                  ns.status === 'in-progress' && 'bg-developing/10 border-developing/30 cursor-pointer',
                  ns.status === 'locked' && 'bg-surface-2/60 border-border/20 opacity-60',
                )}
                onClick={() => ns.status !== 'locked' && onNodeClick(topic.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{topic.icon}</span>
                      <span className={clsx(
                        'font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-pill border',
                        ns.status === 'completed' && 'text-primary bg-primary/15 border-primary/30',
                        ns.status === 'available' && 'text-primary bg-primary/10 border-primary/20',
                        ns.status === 'in-progress' && 'text-developing bg-developing/10 border-developing/20',
                        ns.status === 'locked' && 'text-text-muted bg-surface-3 border-border/20',
                      )}>
                        {ns.status === 'completed' ? `✓ ${ns.score ?? 0}%` :
                         ns.status === 'in-progress' ? 'In Progress' :
                         ns.status === 'available' ? 'Start' : '🔒 Locked'}
                      </span>
                    </div>
                    <p className={clsx('font-semibold text-sm', ns.status === 'locked' ? 'text-text-muted' : 'text-text-primary')}>
                      {topic.title}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">{topic.subtitle}</p>
                  </div>
                  {ns.status !== 'locked' && (
                    <ChevronRight size={16} className="text-text-muted flex-shrink-0 mt-1" />
                  )}
                </div>

                {/* Lock reason */}
                {ns.status === 'locked' && topic.requiredScoreToUnlock > 0 && (
                  <p className="font-mono text-[10px] text-text-muted mt-2">
                    Requires {topic.requiredScoreToUnlock}% in previous topic
                  </p>
                )}

                {/* Progress for in-progress */}
                {ns.status === 'in-progress' && (
                  <div className="mt-2 h-1 bg-surface-3 rounded-pill overflow-hidden">
                    <div className="h-full bg-developing rounded-pill" style={{ width: '40%' }} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}

      {/* Finish star */}
      <div className="flex justify-center mt-2">
        <div className="flex flex-col items-center gap-2 opacity-50">
          <div className="w-12 h-12 rounded-full bg-surface-3 border-2 border-border/30 flex items-center justify-center">
            <Star size={20} className="text-text-muted" />
          </div>
          <p className="font-mono text-xs text-text-muted">Chapter Complete</p>
        </div>
      </div>
    </div>
  )
}
