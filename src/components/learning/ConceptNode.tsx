import type { ConceptMastery, ConceptInfo } from '@/types'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { clsx } from 'clsx'

interface ConceptNodeProps {
  concept: ConceptInfo
  mastery: ConceptMastery
  isFocus?: boolean
  className?: string
}

export function ConceptNode({ concept, mastery, isFocus, className }: ConceptNodeProps) {
  return (
    <div
      className={clsx(
        'bg-surface-2 border rounded-2xl p-4 w-44 transition-all duration-200',
        isFocus
          ? 'border-primary shadow-glow'
          : 'border-border/40 hover:border-border/80',
        className
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
          {concept.shortLabel}
        </span>
        {isFocus && (
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-soft" />
        )}
      </div>
      <p className="font-semibold text-text-primary text-xs mb-3 leading-tight">
        {concept.label}
      </p>
      <MasteryBar score={mastery.score} status={mastery.status} className="mb-2" />
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-semibold text-text-primary">
          {mastery.score}%
        </span>
        <MasteryBadge status={mastery.status} />
      </div>
    </div>
  )
}
