import { useState, useEffect } from 'react'
import { Sparkles, Send, Loader2, ChevronDown, ChevronUp, X } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { clsx } from 'clsx'

interface SlideAskPanelProps {
  lessonId: string
  sectionIndex: number
  lessonTitle: string
  subtopicId: string
  presetQuestions: string[]
}

interface QAItem {
  question: string
  answer: string
  source: 'gemini' | 'fallback'
  loading?: boolean
}

const FALLBACK_ANSWERS: Record<string, string> = {
  'Explain this concept more simply.':
    'Think of it step by step. Break the concept into smaller pieces and relate each piece to something familiar you already know.',
  'Give me a real-life example of this.':
    'This concept appears in real-world situations like construction, navigation, and engineering where precise measurements are needed.',
  'What is the most important thing on this slide?':
    'Focus on the core definition or formula introduced here — understanding it deeply will make everything else easier.',
  'Summarize this lesson for me.':
    'Review the key terms, formulas, and examples from this lesson. The summary at the end of the lesson covers the essentials.',
  'What should I memorize from this lesson?':
    'Focus on key formulas and the worked examples. Understanding the method matters more than memorizing steps.',
}

async function askGemini(
  question: string,
  lessonTitle: string,
  subtopicId: string,
  studentContext: { mistakePatterns: any[]; sessionSummaries: any[]; totalAttempts: number; overallAccuracy: number }
): Promise<{ text: string; source: 'gemini' | 'fallback' }> {
  try {
    const res = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        concept: subtopicId,
        currentMastery: 50,
        difficulty: 'medium',
        question,
        correctAnswer: '',
        recentEvents: [],
        mode: 'explain',
        freeQuestion: true,
        lessonContext: lessonTitle,
        ...studentContext,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error('API error')
    const data = await res.json() as { text: string }
    return { text: data.text?.trim() || 'I couldn\'t find an answer right now.', source: 'gemini' }
  } catch {
    const fallback = FALLBACK_ANSWERS[question]
      ?? 'EduSense tutor is unavailable right now. Try again in a moment.'
    return { text: fallback, source: 'fallback' }
  }
}

export function SlideAskPanel({
  lessonId,
  sectionIndex,
  lessonTitle,
  subtopicId,
  presetQuestions,
}: SlideAskPanelProps) {
  const { state } = useApp()
  const [qaItems, setQaItems] = useState<QAItem[]>([])
  const [customQ, setCustomQ] = useState('')
  const [showCustom, setShowCustom] = useState(false)
  const [expanded, setExpanded] = useState(false)

  // Build student context for personalized AI responses
  const studentContext = {
    mistakePatterns: state.mistakePatterns ?? [],
    sessionSummaries: state.sessionSummaries ?? [],
    totalAttempts: state.questionAttempts?.length ?? 0,
    overallAccuracy: (() => {
      const a = state.questionAttempts ?? []
      return a.length > 0 ? Math.round((a.filter(x => x.correct).length / a.length) * 100) : 0
    })(),
  }

  // Reset when slide changes
  useEffect(() => {
    setQaItems([])
    setCustomQ('')
    setShowCustom(false)
    setExpanded(false)
  }, [lessonId, sectionIndex])

  async function handlePresetClick(question: string) {
    if (qaItems.some(q => q.question === question)) { setExpanded(true); return }
    setExpanded(true)
    setQaItems(prev => [...prev, { question, answer: '', source: 'gemini', loading: true }])
    const result = await askGemini(question, lessonTitle, subtopicId, studentContext)
    setQaItems(prev =>
      prev.map(q => q.question === question ? { ...q, answer: result.text, source: result.source, loading: false } : q)
    )
  }

  async function handleCustomAsk() {
    const q = customQ.trim()
    if (!q) return
    setCustomQ('')
    setExpanded(true)
    setQaItems(prev => [...prev, { question: q, answer: '', source: 'gemini', loading: true }])
    const result = await askGemini(q, lessonTitle, subtopicId, studentContext)
    setQaItems(prev =>
      prev.map(item => item.question === q && item.loading
        ? { ...item, answer: result.text, source: result.source, loading: false }
        : item
      )
    )
  }

  return (
    <div className="mt-6 border border-primary/20 rounded-2xl overflow-hidden bg-surface-2">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-surface-3 border-b border-border/20">
        <div className="w-5 h-5 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <Sparkles size={11} className="text-primary" />
        </div>
        <span className="font-semibold text-sm text-text-primary">Ask about this slide</span>
        <span className="font-mono text-[9px] text-primary bg-primary/15 border border-primary/25 px-1.5 py-0.5 rounded-pill ml-1 uppercase tracking-wider">
          AI
        </span>
      </div>

      <div className="p-4">
        {/* Preset question chips */}
        <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-2">
          Quick questions
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {presetQuestions.map(q => (
            <button
              key={q}
              onClick={() => handlePresetClick(q)}
              className={clsx(
                'text-xs px-3 py-1.5 rounded-pill border transition-all duration-150',
                qaItems.some(item => item.question === q)
                  ? 'bg-primary/20 border-primary/50 text-primary'
                  : 'bg-surface-3 border-border/40 text-text-secondary hover:border-primary/40 hover:text-primary hover:bg-primary/10'
              )}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Custom question input */}
        <div className="flex gap-2 mb-1">
          <input
            type="text"
            value={customQ}
            onChange={e => setCustomQ(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCustomAsk()}
            placeholder="Ask something different about this slide..."
            className="flex-1 bg-surface-3 border border-border/40 rounded-xl px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/60 font-body"
          />
          <button
            onClick={handleCustomAsk}
            disabled={!customQ.trim()}
            className={clsx(
              'w-9 h-9 rounded-xl flex items-center justify-center border transition-all flex-shrink-0',
              customQ.trim()
                ? 'bg-primary border-primary text-surface hover:bg-primary-dark'
                : 'bg-surface-3 border-border/30 text-text-muted cursor-not-allowed'
            )}
          >
            <Send size={14} />
          </button>
        </div>
        <p className="font-mono text-[9px] text-text-muted">
          Press Enter or click send — powered by EduSense AI
        </p>
      </div>

      {/* Answers */}
      {qaItems.length > 0 && (
        <div className="border-t border-border/20">
          {/* Toggle */}
          <button
            onClick={() => setExpanded(e => !e)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-3/40 transition-colors"
          >
            <span className="font-mono text-xs text-text-muted">
              {qaItems.length} answer{qaItems.length > 1 ? 's' : ''}
            </span>
            {expanded
              ? <ChevronUp size={14} className="text-text-muted" />
              : <ChevronDown size={14} className="text-text-muted" />}
          </button>

          {expanded && (
            <div className="divide-y divide-border/15 animate-slide-up">
              {qaItems.map((item, i) => (
                <div key={i} className="px-4 py-4">
                  {/* Question */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-semibold text-sm text-text-primary">
                      {item.question}
                    </p>
                    <button
                      onClick={() => setQaItems(prev => prev.filter((_, idx) => idx !== i))}
                      className="text-text-muted hover:text-text-primary transition-colors flex-shrink-0"
                    >
                      <X size={13} />
                    </button>
                  </div>

                  {/* Answer */}
                  {item.loading ? (
                    <div className="flex items-center gap-2 text-text-muted text-xs">
                      <Loader2 size={12} className="animate-spin" />
                      Thinking...
                    </div>
                  ) : (
                    <div className="bg-primary/8 border border-primary/15 rounded-xl p-3 animate-fade-in">
                      <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
                        {item.answer}
                      </p>
                      {item.source === 'fallback' && (
                        <p className="font-mono text-[9px] text-text-muted mt-2">
                          Local answer — AI tutor busy
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
