import { useState } from 'react'
import { Lightbulb, BookOpen, FlaskConical, X, Loader2 } from 'lucide-react'
import { getTutorResponse } from '@/services/aiService'
import type { TutorRequest, AdaptationEvent, Concept, Difficulty } from '@/types'
import { clsx } from 'clsx'

interface TutorPanelProps {
  concept: Concept
  difficulty: Difficulty
  currentMastery: number
  question: string
  correctAnswer: string
  studentAnswer?: string
  recentEvents: AdaptationEvent[]
  onClose: () => void
}

type Mode = 'hint' | 'explain' | 'example'

export function TutorPanel({
  concept,
  difficulty,
  currentMastery,
  question,
  correctAnswer,
  studentAnswer,
  recentEvents,
  onClose,
}: TutorPanelProps) {
  const [activeMode, setActiveMode] = useState<Mode | null>(null)
  const [response, setResponse] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [source, setSource] = useState<'gemini' | 'fallback' | null>(null)

  async function handleMode(mode: Mode) {
    if (loading) return
    setActiveMode(mode)
    setLoading(true)
    setResponse(null)

    const req: TutorRequest = {
      concept,
      difficulty,
      currentMastery,
      question,
      correctAnswer,
      studentAnswer,
      recentEvents: recentEvents.slice(-4),
      mode,
    }

    const result = await getTutorResponse(req)
    setResponse(result.text)
    setSource(result.source)
    setLoading(false)
  }

  const buttons: { mode: Mode; label: string; icon: typeof Lightbulb }[] = [
    { mode: 'hint', label: 'Give me a hint', icon: Lightbulb },
    { mode: 'explain', label: 'Explain differently', icon: BookOpen },
    { mode: 'example', label: 'Show an example', icon: FlaskConical },
  ]

  return (
    <div className="bg-surface-2 border border-border/40 rounded-2xl p-4 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-primary/20 rounded-lg flex items-center justify-center">
            <Lightbulb size={11} className="text-primary" />
          </div>
          <span className="text-xs font-semibold text-text-primary">EduSense Tutor</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-text-muted hover:text-text-primary transition-colors"
          aria-label="Close tutor"
        >
          <X size={14} />
        </button>
      </div>

      {/* Mode buttons */}
      <div className="flex gap-2 mb-3 flex-wrap">
        {buttons.map(({ mode, label, icon: Icon }) => (
          <button
            key={mode}
            onClick={() => handleMode(mode)}
            disabled={loading}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs border transition-all',
              activeMode === mode
                ? 'bg-primary/20 border-primary/50 text-primary'
                : 'bg-surface-3 border-border/30 text-text-secondary hover:border-border/60 hover:text-text-primary',
              loading && 'opacity-50 cursor-not-allowed'
            )}
          >
            <Icon size={11} />
            {label}
          </button>
        ))}
      </div>

      {/* Response area */}
      {loading && (
        <div className="flex items-center gap-2 py-3 text-text-muted text-xs">
          <Loader2 size={13} className="animate-spin" />
          Preparing an explanation...
        </div>
      )}
      {response && !loading && (
        <div className="bg-surface-3 rounded-xl p-4 animate-fade-in">
          <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap">
            {response}
          </p>
          {source === 'fallback' && (
            <p className="text-text-muted text-[10px] mt-2 font-mono">
              Local content — AI tutor unavailable
            </p>
          )}
        </div>
      )}

      {!loading && !response && (
        <p className="text-text-muted text-xs">
          Select an option above to get personalised support.
        </p>
      )}
    </div>
  )
}
