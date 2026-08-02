import { clsx } from 'clsx'
import type { MasteryStatus } from '@/types'

interface MasteryBarProps {
  score: number
  status: MasteryStatus
  animated?: boolean
  className?: string
}

const barColors: Record<MasteryStatus, string> = {
  weak: 'bg-weak',
  developing: 'bg-developing',
  proficient: 'bg-proficient',
  mastered: 'bg-mastered',
}

export function MasteryBar({ score, status, animated = true, className }: MasteryBarProps) {
  return (
    <div className={clsx('h-2 w-full rounded-pill bg-surface-3 overflow-hidden', className)}>
      <div
        className={clsx(
          'h-full rounded-pill',
          barColors[status],
          animated && 'transition-all duration-700 ease-out'
        )}
        style={{ width: `${score}%` }}
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  )
}
