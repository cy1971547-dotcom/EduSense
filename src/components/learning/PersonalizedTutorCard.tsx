import { useState, useEffect } from 'react'
import { Sparkles, ChevronDown, ChevronUp, Send, Loader2, Brain } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { CONCEPTS, CONCEPT_ORDER } from '@/data/concepts'
import { getMasteryStatus } from '@/engine/masteryEngine'
import type { Concept } from '@/types'
import { clsx } from 'clsx'

// ─── Build a personalized greeting from the student's actual data ─────────────

function buildPersonalizedGreeting(
  masteryMap: Record<Concept, { score: number; status: string }>,
  mistakePatterns: { concept: Concept; frequency: number; likelyMisconception: string }[],
  questionAttempts: { correct: boolean }[]
): string {
  const sorted = [...CONCEPT_ORDER].sort((a, b) => masteryMap[a].score - masteryMap[b].score)
  const weakest = sorted[0]
  const strongest = sorted[sorted.length - 1]
  const weakScore = masteryMap[weakest].score
  const strongScore = masteryMap[strongest].score
  const totalAttempts = questionAttempts.length
  const accuracy = totalAttempts > 0
    ? Math.round((questionAttempts.filter(a => a.correct).length / totalAttempts) * 100)
    : 0

  const weakLabel = CONCEPTS[weakest].label
  const strongLabel = CONCEPTS[strongest].label

  const topMistake = [...mistakePatterns].sort((a, b) => b.frequency - a.frequency)[0]

  if (totalAttempts === 0) {
    return `Hi! I'm your EduSense tutor. I'll be with you throughout this chapter — ask me anything, anytime. Once you take the diagnostic, I'll personalise my guidance to your specific gaps.`
  }

  if (topMistake && topMistake.frequency >= 2) {
    return `I've been watching your progress. You're doing well on ${strongLabel} (${strongScore}%), but I've noticed you keep running into trouble with ${weakLabel} — specifically: ${topMistake.likelyMisconception}. I'll make sure to address this directly as you learn. Ask me anything.`
  }

  if (weakScore < 40) {
    return `I looked at your diagnostic results. You're strong in ${strongLabel} (${strongScore}%) — that's your foundation. ${weakLabel} needs the most attention right now at ${weakScore}%. I've tailored my explanations to bridge from what you know to what you need. Ask me anything.`
  }

  if (accuracy > 0) {
    return `Based on your ${totalAttempts} answers so far (${accuracy}% accuracy), your understanding of ${strongLabel} is solid. I'll focus my support on ${weakLabel} where there's the most room to grow. Ask me anything about any concept.`
  }

  return `Your diagnostic shows strength in ${strongLabel} and room to grow in ${weakLabel}. I'll use this to personalise every explanation I give you. Ask me anything.`
}

// ─── Component ────────────────────────────────────────────────────────────────

export function PersonalizedTutorCard() {
  const { state } = useApp()
  const [expanded, setExpanded] = useState(false)
  const [question, setQuestion] = useState('')
  const [conversation, setConversation] = useState<{ role: 'tutor' | 'student'; text: string; personalized?: boolean }[]>([])
  const [loading, setLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)

  const { masteryMap, mistakePatterns = [], questionAttempts = [], sessionSummaries = [] } = state

  const greeting = buildPersonalizedGreeting(
    masteryMap as any,
    mistakePatterns as any,
    questionAttempts
  )

  // Auto-open and show greeting when diagnostic is done
  useEffect(() => {
    if (state.diagnosticResult && !initialized) {
      setInitialized(true)
      setConversation([{ role: 'tutor', text: greeting, personalized: true }])
      setExpanded(true)
    }
  }, [state.diagnosticResult, initialized, greeting])

  async function handleAsk() {
    const q = question.trim()
    if (!q || loading) return
    setQuestion('')
    setConversation(prev => [...prev, { role: 'student', text: q }])
    setLoading(true)

    // Build rich context
    const weakestConcept = [...CONCEPT_ORDER].sort(
      (a, b) => masteryMap[a].score - masteryMap[b].score
    )[0]

    const totalAttempts = questionAttempts.length
    const accuracy = totalAttempts > 0
      ? Math.round((questionAttempts.filter(a => a.correct).length / totalAttempts) * 100)
      : 0

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: weakestConcept,
          currentMastery: masteryMap[weakestConcept].score,
          difficulty: 'medium',
          question: q,
          correctAnswer: '',
          recentEvents: [],
          mode: 'explain',
          freeQuestion: true,
          lessonContext: 'General tutoring session',
          mistakePatterns,
          sessionSummaries,
          totalAttempts,
          overallAccuracy: accuracy,
          personalizedTutor: true,
        }),
        signal: AbortSignal.timeout(10000),
      })
      const data = await res.json() as { text: string }
      setConversation(prev => [...prev, {
        role: 'tutor',
        text: data.text || 'Let me think about that differently...',
        personalized: true
      }])
    } catch {
      setConversation(prev => [...prev, {
        role: 'tutor',
        text: 'I\'m having trouble connecting right now. Try again in a moment — or check the lesson content for this topic.',
      }])
    } finally {
      setLoading(false)
    }
  }

  // Mastery snapshot for the header
  const weakest = [...CONCEPT_ORDER].sort((a, b) => masteryMap[a].score - masteryMap[b].score)[0]
  const strongest = [...CONCEPT_ORDER].sort((a, b) => masteryMap[b].score - masteryMap[a].score)[0]

  return (
    <div className={clsx(
      'border rounded-card transition-all duration-300',
      expanded
        ? 'bg-surface border-primary/30 shadow-glow'
        : 'bg-surface-2 border-border/30 hover:border-primary/30'
    )}>
      {/* Header */}
      <button
        className="w-full flex items-center gap-3 p-4 text-left"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 bg-primary/20 rounded-2xl flex items-center justify-center">
            <Brain size={18} className="text-primary" />
          </div>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-surface animate-pulse-soft" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-text-primary">EduSense AI Tutor</span>
            <span className="font-mono text-[9px] text-primary bg-primary/15 border border-primary/25 px-1.5 py-0.5 rounded-pill uppercase tracking-wider">
              Personalised
            </span>
          </div>
          <p className="text-xs text-text-muted truncate">
            {state.diagnosticResult
              ? `Knows your gaps · ${CONCEPTS[weakest].shortLabel} needs work`
              : 'Take the diagnostic to personalise your tutor'}
          </p>
        </div>

        {state.diagnosticResult && (
          <div className="flex items-center gap-2 mr-2 flex-shrink-0">
            <div className="text-right">
              <p className="font-mono text-[10px] text-proficient">{CONCEPTS[strongest].shortLabel} {masteryMap[strongest].score}%</p>
              <p className="font-mono text-[10px] text-weak">{CONCEPTS[weakest].shortLabel} {masteryMap[weakest].score}%</p>
            </div>
          </div>
        )}

        {expanded
          ? <ChevronUp size={16} className="text-text-muted flex-shrink-0" />
          : <ChevronDown size={16} className="text-text-muted flex-shrink-0" />}
      </button>

      {/* Conversation */}
      {expanded && (
        <div className="border-t border-border/20 animate-slide-up">
          {/* Messages */}
          <div className="p-4 flex flex-col gap-3 max-h-72 overflow-y-auto">
            {conversation.map((msg, i) => (
              <div
                key={i}
                className={clsx(
                  'flex gap-2',
                  msg.role === 'student' ? 'flex-row-reverse' : 'flex-row'
                )}
              >
                {msg.role === 'tutor' && (
                  <div className="w-6 h-6 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles size={12} className="text-primary" />
                  </div>
                )}
                <div className={clsx(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'tutor'
                    ? 'bg-primary/10 border border-primary/20 text-text-secondary'
                    : 'bg-surface-3 border border-border/30 text-text-primary'
                )}>
                  {msg.personalized && msg.role === 'tutor' && (
                    <p className="font-mono text-[9px] text-primary uppercase tracking-wider mb-1.5">
                      ✦ personalised for you
                    </p>
                  )}
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-text-muted text-xs pl-8">
                <Loader2 size={12} className="animate-spin" />
                Thinking about your specific situation...
              </div>
            )}

            {conversation.length === 0 && !loading && (
              <p className="text-text-muted text-sm text-center py-4">
                {state.diagnosticResult
                  ? 'Ask your tutor anything about trigonometry.'
                  : 'Complete the diagnostic test first to personalise your tutor.'}
              </p>
            )}
          </div>

          {/* Input */}
          {state.diagnosticResult && (
            <div className="p-4 border-t border-border/15">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={question}
                  onChange={e => setQuestion(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAsk()}
                  placeholder="Ask your tutor anything..."
                  className="flex-1 bg-surface-3 border border-border/40 rounded-xl px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/60 font-body"
                />
                <button
                  onClick={handleAsk}
                  disabled={!question.trim() || loading}
                  className={clsx(
                    'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all border',
                    question.trim() && !loading
                      ? 'bg-primary border-primary text-surface hover:bg-primary-dark'
                      : 'bg-surface-3 border-border/30 text-text-muted cursor-not-allowed'
                  )}
                >
                  {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                </button>
              </div>
              <p className="font-mono text-[9px] text-text-muted mt-1.5">
                Your tutor knows your diagnostic results and learning history
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
