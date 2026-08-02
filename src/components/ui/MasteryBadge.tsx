import type { MasteryStatus } from '@/types'
import { clsx } from 'clsx'

interface MasteryBadgeProps {
  status: MasteryStatus
  className?: string
}

const config: Record<MasteryStatus, { label: string; classes: string }> = {
  weak:       { label: 'WEAK',       classes: 'bg-weak/20 text-weak border-weak/40' },
  developing: { label: 'DEVELOPING', classes: 'bg-developing/20 text-developing border-developing/40' },
  proficient: { label: 'PROFICIENT', classes: 'bg-proficient/20 text-proficient border-proficient/40' },
  mastered:   { label: 'MASTERED',   classes: 'bg-mastered/20 text-mastered border-mastered/40' },
}

export function MasteryBadge({ status, className }: MasteryBadgeProps) {
  const { label, classes } = config[status]
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded-pill border font-mono text-[10px] font-semibold tracking-widest',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
