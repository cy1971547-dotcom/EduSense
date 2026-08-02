import { useNavigate } from 'react-router-dom'
import { ChevronLeft, TrendingUp, Target, Clock, AlertTriangle, CheckCircle2, Brain, BarChart2 } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { CONCEPT_ORDER, CONCEPTS } from '@/data/concepts'
import { MasteryBar } from '@/components/ui/MasteryBar'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'
import { clsx } from 'clsx'

export function AnalyticsDashboard() {
  const navigate = useNavigate()
  const { state } = useApp()

  const { masteryMap, questionAttempts = [], sessionSummaries = [], mistakePatterns = [], totalTimeSpentMinutes = 0, diagnosticResult } = state

  // ─── Compute stats ────────────────────────────────────────
  // Merge diagnostic answers into attempts if questionAttempts is sparse
  const allAttempts = questionAttempts.length > 0
    ? questionAttempts
    : (diagnosticResult?.answers ?? []).map(a => ({
        questionId: a.questionId,
        concept: a.concept,
        difficulty: a.difficulty,
        correct: a.correct,
        timeSpentSeconds: 0,
        timestamp: diagnosticResult?.completedAt ?? Date.now(),
        sessionId: 'main-diagnostic',
      }))

  const totalAttempts = allAttempts.length
  const totalCorrect = allAttempts.filter(a => a.correct).length
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0

  // Accuracy trend over last 10 sessions
  const trendData = sessionSummaries.slice(-10).map((s, i) => ({
    session: `S${i + 1}`,
    accuracy: s.accuracy,
    mastery: s.masteryAfter,
  }))

  // Radar data per concept
  const radarData = CONCEPT_ORDER.map(c => ({
    concept: CONCEPTS[c].shortLabel,
    mastery: masteryMap[c].score,
    fullMark: 100,
  }))

  // Accuracy per concept — use allAttempts (includes diagnostic)
  const conceptAccuracy = CONCEPT_ORDER.map(concept => {
    const attempts = allAttempts.filter(a => a.concept === concept)
    const correct = attempts.filter(a => a.correct).length
    const acc = attempts.length > 0 ? Math.round((correct / attempts.length) * 100) : 0
    return { concept, attempts: attempts.length, correct, accuracy: acc }
  })

  const hasData = totalAttempts > 0 || sessionSummaries.length > 0 || !!diagnosticResult

  // Strongest and weakest
  const sorted = [...CONCEPT_ORDER].sort((a, b) => masteryMap[b].score - masteryMap[a].score)
  const strongest = sorted[0]
  const weakest = sorted[sorted.length - 1]

  // Hours per concept
  const timePerConcept = CONCEPT_ORDER.map(concept => {
    const sessions = sessionSummaries.filter(s => s.concept === concept)
    const minutes = sessions.reduce((sum, s) => sum + s.timeSpentMinutes, 0)
    return { concept, minutes }
  })

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button onClick={() => navigate(-1)}
              className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm mb-3">
              <ChevronLeft size={14} />
              Back
            </button>
            <h1 className="font-display text-3xl text-text-primary">Performance Analytics</h1>
            <p className="text-text-secondary text-sm mt-1">Your learning data, made visible.</p>
          </div>
          {totalTimeSpentMinutes > 0 && (
            <div className="text-right">
              <p className="font-mono text-2xl font-semibold text-primary">
                {totalTimeSpentMinutes < 60
                  ? `${totalTimeSpentMinutes}m`
                  : `${Math.floor(totalTimeSpentMinutes / 60)}h ${totalTimeSpentMinutes % 60}m`}
              </p>
              <p className="font-mono text-xs text-text-muted">Total study time</p>
            </div>
          )}
        </div>

        {!hasData && (
          <div className="text-center py-20 text-text-muted">
            <BarChart2 size={40} className="mx-auto mb-4 opacity-30" />
            <p className="font-display text-xl text-text-secondary mb-2">No data yet</p>
            <p className="text-sm">Complete a diagnostic test or lesson to see your analytics here.</p>
          </div>
        )}

        {hasData && (
          <>
            {/* Personalized insight banner */}
            {diagnosticResult && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/25 rounded-2xl animate-slide-up">
                <div className="flex items-start gap-3">
                  <Brain size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-primary mb-1">EduSense Analysis — Personalised for You</p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {mistakePatterns.length > 0
                        ? `You have answered ${totalAttempts} question${totalAttempts !== 1 ? 's' : ''} with ${overallAccuracy}% accuracy. EduSense detected ${mistakePatterns.length} recurring mistake pattern${mistakePatterns.length !== 1 ? 's' : ''}. Your strongest concept is ${CONCEPTS[sorted[sorted.length - 1]].label} (${masteryMap[sorted[sorted.length - 1]].score}%) and your weakest is ${CONCEPTS[sorted[0]].label} (${masteryMap[sorted[0]].score}%). Your personalised study plan has been updated.`
                        : `You have answered ${totalAttempts} question${totalAttempts !== 1 ? 's' : ''} with ${overallAccuracy}% accuracy. Your strongest area is ${CONCEPTS[sorted[sorted.length - 1]].label} (${masteryMap[sorted[sorted.length - 1]].score}%). Focus on ${CONCEPTS[sorted[0]].label} (${masteryMap[sorted[0]].score}%) to make the most progress.`
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Questions Answered', value: totalAttempts, icon: Target, color: 'text-primary' },
                { label: 'Overall Accuracy', value: `${overallAccuracy}%`, icon: CheckCircle2, color: 'text-proficient' },
                { label: 'Sessions Completed', value: sessionSummaries.length, icon: TrendingUp, color: 'text-developing' },
                { label: 'Study Time', value: `${totalTimeSpentMinutes}m`, icon: Clock, color: 'text-primary' },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-surface-2 border border-border/30 rounded-2xl p-4">
                  <Icon size={16} className={clsx(color, 'mb-2')} />
                  <p className={clsx('font-mono text-2xl font-semibold', color)}>{value}</p>
                  <p className="font-mono text-[10px] text-text-muted mt-1 uppercase tracking-wider">{label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

              {/* Concept Mastery Radar */}
              <div className="bg-surface-2 border border-border/30 rounded-card p-5">
                <h2 className="font-display text-base text-text-primary mb-4">Knowledge Map Radar</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#2C3038" />
                    <PolarAngleAxis dataKey="concept" tick={{ fill: '#9CA3AF', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                    <Radar name="Mastery" dataKey="mastery" stroke="#B6CC9D" fill="#B6CC9D" fillOpacity={0.25} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Accuracy trend */}
              <div className="bg-surface-2 border border-border/30 rounded-card p-5">
                <h2 className="font-display text-base text-text-primary mb-1">Accuracy Trend</h2>
                <p className="text-xs text-text-muted mb-4">Last {trendData.length} sessions</p>
                {trendData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#B6CC9D" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#B6CC9D" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="session" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: '#22272E', border: '1px solid #4B5563', borderRadius: 12, fontSize: 12 }}
                        labelStyle={{ color: '#9CA3AF' }}
                      />
                      <Area type="monotone" dataKey="accuracy" stroke="#B6CC9D" fill="url(#accGrad)" strokeWidth={2} name="Accuracy %" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-48 flex items-center justify-center">
                    <p className="text-text-muted text-sm">Complete more sessions to see trends.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Concept breakdown */}
            <div className="bg-surface-2 border border-border/30 rounded-card p-5 mb-6">
              <h2 className="font-display text-base text-text-primary mb-5">Concept Breakdown</h2>
              <div className="flex flex-col gap-4">
                {CONCEPT_ORDER.map(concept => {
                  const m = masteryMap[concept]
                  const acc = conceptAccuracy.find(c => c.concept === concept)!
                  const time = timePerConcept.find(c => c.concept === concept)!
                  const isWeakest = concept === weakest
                  const isStrongest = concept === strongest
                  return (
                    <div key={concept} className={clsx(
                      'p-4 rounded-2xl border',
                      isWeakest && 'border-weak/30 bg-weak/5',
                      isStrongest && 'border-proficient/30 bg-proficient/5',
                      !isWeakest && !isStrongest && 'border-border/20',
                    )}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-text-primary">{CONCEPTS[concept].label}</span>
                          {isWeakest && <span className="font-mono text-[9px] text-weak bg-weak/15 border border-weak/25 px-1.5 py-0.5 rounded-pill uppercase">Needs Work</span>}
                          {isStrongest && <span className="font-mono text-[9px] text-proficient bg-proficient/15 border border-proficient/25 px-1.5 py-0.5 rounded-pill uppercase">Strongest</span>}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-text-muted">{acc.attempts} attempts</span>
                          {acc.attempts > 0 && (
                            <span className={clsx('font-mono text-xs font-semibold',
                              acc.accuracy >= 80 ? 'text-proficient' : acc.accuracy >= 60 ? 'text-developing' : 'text-weak')}>
                              {acc.accuracy}% acc
                            </span>
                          )}
                          <MasteryBadge status={m.status} />
                        </div>
                      </div>
                      <MasteryBar score={m.score} status={m.status} />
                      <div className="flex justify-between mt-1.5">
                        <span className="font-mono text-[10px] text-text-muted">{m.score}% mastery</span>
                        {time.minutes > 0 && (
                          <span className="font-mono text-[10px] text-text-muted">{time.minutes}m studied</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Mistake patterns */}
            {mistakePatterns.length > 0 && (
              <div className="bg-surface-2 border border-border/30 rounded-card p-5 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle size={15} className="text-developing" />
                  <h2 className="font-display text-base text-text-primary">Detected Misconceptions</h2>
                </div>
                <p className="text-xs text-text-muted mb-4">
                  EduSense identified these recurring mistake patterns based on your answers.
                </p>
                <div className="flex flex-col gap-3">
                  {[...mistakePatterns].sort((a, b) => b.frequency - a.frequency).map(pattern => (
                    <div key={pattern.concept} className="flex items-start gap-3 p-3 bg-developing/8 border border-developing/20 rounded-xl">
                      <div className="w-8 h-8 bg-developing/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Brain size={14} className="text-developing" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-sm text-text-primary">{CONCEPTS[pattern.concept].label}</span>
                          <span className="font-mono text-xs text-developing">{pattern.frequency}× wrong</span>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">{pattern.likelyMisconception}</p>
                        <p className="font-mono text-[10px] text-text-muted mt-1">
                          Last seen: {new Date(pattern.lastSeen).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Strong areas */}
            <div className="bg-surface-2 border border-border/30 rounded-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={15} className="text-proficient" />
                <h2 className="font-display text-base text-text-primary">Strengths</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {CONCEPT_ORDER
                  .filter(c => masteryMap[c].score >= 70)
                  .map(c => (
                    <span key={c} className="px-3 py-1.5 bg-proficient/15 border border-proficient/30 rounded-pill font-mono text-xs text-proficient">
                      ✓ {CONCEPTS[c].shortLabel} · {masteryMap[c].score}%
                    </span>
                  ))}
                {CONCEPT_ORDER.filter(c => masteryMap[c].score >= 70).length === 0 && (
                  <p className="text-text-muted text-sm">Complete some lessons to build your strengths.</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
