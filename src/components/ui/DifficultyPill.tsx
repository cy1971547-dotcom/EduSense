import type { Difficulty } from '@/types'
import { clsx } from 'clsx'

interface DifficultyPillProps {
  difficulty: Difficulty
  className?: string
}

const config: Record<Difficulty, { label: string; classes: string }> = {
  easy:   { label: 'Easy',   classes: 'bg-proficient/20 text-proficient border-proficient/30' },
  medium: { label: 'Medium', classes: 'bg-developing/20 text-developing border-developing/30' },
  hard:   { label: 'Hard',   classes: 'bg-weak/20 text-weak border-weak/30' },
}

export function DifficultyPill({ difficulty, className }: DifficultyPillProps) {
  const { label, classes } = config[difficulty]
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-pill border font-mono text-[10px] font-semibold tracking-wider uppercase',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
