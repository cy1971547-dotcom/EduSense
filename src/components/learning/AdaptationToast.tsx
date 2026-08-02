import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, RefreshCw, X } from 'lucide-react'
import { clsx } from 'clsx'

export type AdaptationToastType =
  | 'difficulty-increased'
  | 'difficulty-decreased'
  | 'remediation-triggered'
  | 'recovery-detected'

interface AdaptationToastProps {
  type: AdaptationToastType
  detail: string
  onDismiss: () => void
}

const CONFIG: Record<AdaptationToastType, {
  icon: typeof TrendingUp
  title: string
  color: string
  bg: string
  border: string
}> = {
  'difficulty-increased': {
    icon: TrendingUp,
    title: 'EduSense increased the difficulty',
    color: 'text-primary',
    bg: 'bg-primary/15',
    border: 'border-primary/40',
  },
  'difficulty-decreased': {
    icon: TrendingDown,
    title: 'EduSense adjusted the difficulty',
    color: 'text-developing',
    bg: 'bg-developing/15',
    border: 'border-developing/40',
  },
  'remediation-triggered': {
    icon: AlertTriangle,
    title: 'EduSense detected a knowledge gap',
    color: 'text-developing',
    bg: 'bg-developing/15',
    border: 'border-developing/40',
  },
  'recovery-detected': {
    icon: RefreshCw,
    title: 'EduSense detected recovery',
    color: 'text-proficient',
    bg: 'bg-proficient/15',
    border: 'border-proficient/40',
  },
}

export function AdaptationToast({ type, detail, onDismiss }: AdaptationToastProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Slide in
    const t1 = setTimeout(() => setVisible(true), 50)
    // Auto dismiss after 5 seconds
    const t2 = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 400)
    }, 5000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDismiss])

  const cfg = CONFIG[type]
  const Icon = cfg.icon

  return (
    <div
      className={clsx(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4',
        'transition-all duration-400',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
    >
      <div className={clsx(
        'flex items-start gap-3 p-4 rounded-2xl border shadow-card-hover',
        cfg.bg, cfg.border, 'bg-surface'
      )}>
        {/* Icon */}
        <div className={clsx(
          'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
          cfg.bg, cfg.border, 'border'
        )}>
          <Icon size={16} className={cfg.color} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <p className={clsx('font-semibold text-sm', cfg.color)}>
              {cfg.title}
            </p>
            <span className="font-mono text-[9px] text-text-muted bg-surface-3 border border-border/30 px-1.5 py-0.5 rounded-pill uppercase tracking-wider">
              Adaptive Engine
            </span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {detail}
          </p>
        </div>

        {/* Dismiss */}
        <button
          onClick={() => { setVisible(false); setTimeout(onDismiss, 400) }}
          className="text-text-muted hover:text-text-primary transition-colors flex-shrink-0 mt-0.5"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
