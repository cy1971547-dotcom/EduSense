import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Calendar, Clock, Target, BookOpen, ArrowRight, Zap } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { CONCEPT_ORDER, CONCEPTS } from '@/data/concepts'
import { getMasteryStatus } from '@/engine/masteryEngine'
import { MasteryBadge } from '@/components/ui/MasteryBadge'
import { Button } from '@/components/ui/Button'
import { clsx } from 'clsx'

interface DayPlan {
  day: string
  label: string
  tasks: PlanTask[]
  totalMinutes: number
}

interface PlanTask {
  concept: string
  conceptId: string
  action: string
  minutes: number
  priority: 'high' | 'medium' | 'low'
  reason: string
  link: string
}

function generateStudyPlan(masteryMap: Record<string, { score: number; status: string; questionsAttempted: number }>): DayPlan[] {
  // Sort by mastery ascending — focus on weak concepts first
  const sorted = [...CONCEPT_ORDER]
    .map(c => ({ concept: c, score: masteryMap[c].score, status: getMasteryStatus(masteryMap[c].score) }))
    .sort((a, b) => a.score - b.score)

  const days: DayPlan[] = []
  const dayLabels = ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7']

  for (let d = 0; d < 7; d++) {
    const tasks: PlanTask[] = []
    let dayMinutes = 0
    const targetMinutes = 45 // 45 min per day

    // Primary focus: weakest concept
    const primary = sorted[0]
    if (primary && dayMinutes < targetMinutes) {
      const mins = primary.score < 40 ? 20 : 15
      tasks.push({
        concept: CONCEPTS[primary.concept].label,
        conceptId: primary.concept,
        action: primary.score < 40 ? 'Start lesson from beginning' : 'Practice questions',
        minutes: mins,
        priority: 'high',
        reason: `Your weakest area at ${primary.score}% — needs the most attention`,
        link: `/trigonometry/${getSubtopicId(primary.concept)}`
      })
      dayMinutes += mins
    }

    // Secondary: second weakest (if different from primary)
    const secondary = sorted[1]
    if (secondary && dayMinutes < targetMinutes) {
      const mins = 15
      tasks.push({
        concept: CONCEPTS[secondary.concept].label,
        conceptId: secondary.concept,
        action: secondary.score < 70 ? 'Review lesson content' : 'Challenge questions',
        minutes: mins,
        priority: 'medium',
        reason: `${secondary.score}% — can be improved with focused practice`,
        link: `/trigonometry/${getSubtopicId(secondary.concept)}`
      })
      dayMinutes += mins
    }

    // Quick review of a strong concept
    const strong = sorted[sorted.length - 1]
    if (strong && dayMinutes < targetMinutes && strong.score > 70) {
      tasks.push({
        concept: CONCEPTS[strong.concept].label,
        conceptId: strong.concept,
        action: 'Quick review to maintain mastery',
        minutes: 10,
        priority: 'low',
        reason: `${strong.score}% — a quick review keeps it sharp`,
        link: `/trigonometry/${getSubtopicId(strong.concept)}`
      })
      dayMinutes += 10
    }

    days.push({
      day: dayLabels[d],
      label: new Date(Date.now() + d * 86400000).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      tasks,
      totalMinutes: dayMinutes,
    })
  }

  return days
}

function getSubtopicId(concept: string): string {
  const map: Record<string, string> = {
    'basic-concepts': 'intro-right-triangles',
    'trig-ratios': 'trig-ratios',
    'standard-values': 'specific-angles',
    identities: 'trig-identities',
    applications: 'heights-distances',
  }
  return map[concept] ?? 'intro-right-triangles'
}

const PRIORITY_COLORS = {
  high: 'border-weak/40 bg-weak/8',
  medium: 'border-developing/40 bg-developing/8',
  low: 'border-primary/30 bg-primary/8',
}

const PRIORITY_LABELS = {
  high: { label: 'Focus', color: 'text-weak bg-weak/15 border-weak/30' },
  medium: { label: 'Practice', color: 'text-developing bg-developing/15 border-developing/30' },
  low: { label: 'Review', color: 'text-primary bg-primary/15 border-primary/30' },
}

export function StudyPlanPage() {
  const navigate = useNavigate()
  const { state } = useApp()

  const plan = generateStudyPlan(state.masteryMap)
  const todayPlan = plan[0]
  const totalWeekMinutes = plan.reduce((s, d) => s + d.totalMinutes, 0)

  const weakCount = CONCEPT_ORDER.filter(c => state.masteryMap[c].status === 'weak' || state.masteryMap[c].status === 'developing').length

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm mb-8">
          <ChevronLeft size={14} />
          Back
        </button>

        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={18} className="text-primary" />
            <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
              Personalised Study Plan
            </span>
          </div>
          <h1 className="font-display text-4xl text-text-primary mb-2">Your 7-Day Plan</h1>
          <p className="text-text-secondary">
            Built from your mastery scores. {weakCount > 0 ? `${weakCount} concept${weakCount > 1 ? 's' : ''} need focused work.` : 'Keep practicing to maintain mastery.'}
          </p>
        </div>

        {/* Weekly summary */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-surface-2 border border-border/30 rounded-2xl p-4 text-center">
            <p className="font-mono text-2xl font-semibold text-primary">{totalWeekMinutes}m</p>
            <p className="font-mono text-[10px] text-text-muted mt-1 uppercase tracking-wider">This Week</p>
          </div>
          <div className="bg-surface-2 border border-border/30 rounded-2xl p-4 text-center">
            <p className="font-mono text-2xl font-semibold text-developing">{weakCount}</p>
            <p className="font-mono text-[10px] text-text-muted mt-1 uppercase tracking-wider">To Improve</p>
          </div>
          <div className="bg-surface-2 border border-border/30 rounded-2xl p-4 text-center">
            <p className="font-mono text-2xl font-semibold text-proficient">
              {CONCEPT_ORDER.filter(c => state.masteryMap[c].score >= 80).length}
            </p>
            <p className="font-mono text-[10px] text-text-muted mt-1 uppercase tracking-wider">Strong Areas</p>
          </div>
        </div>

        {/* Today's plan — highlighted */}
        {todayPlan && (
          <div className="bg-primary/10 border border-primary/30 rounded-card p-6 mb-6 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-primary" />
              <h2 className="font-display text-xl text-text-primary">Today's Focus</h2>
              <span className="font-mono text-xs text-text-muted ml-auto flex items-center gap-1">
                <Clock size={11} />
                {todayPlan.totalMinutes} min
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {todayPlan.tasks.map((task, i) => (
                <div key={i} className={clsx('p-4 rounded-2xl border', PRIORITY_COLORS[task.priority])}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-text-primary">{task.concept}</span>
                        <span className={clsx('font-mono text-[9px] px-1.5 py-0.5 rounded-pill border uppercase tracking-wider', PRIORITY_LABELS[task.priority].color)}>
                          {PRIORITY_LABELS[task.priority].label}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary">{task.action}</p>
                      <p className="text-xs text-text-muted mt-0.5">{task.reason}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-mono text-sm font-semibold text-text-primary">{task.minutes}m</p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => navigate(task.link)} className="mt-2 gap-1.5 text-xs py-1.5">
                    Start Now
                    <ArrowRight size={12} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rest of the week */}
        <div className="flex flex-col gap-4">
          {plan.slice(1).map((day, i) => (
            <div key={i} className="bg-surface-2 border border-border/30 rounded-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-text-primary">{day.day}</p>
                  <p className="font-mono text-xs text-text-muted">{day.label}</p>
                </div>
                <span className="font-mono text-xs text-text-muted flex items-center gap-1">
                  <Clock size={11} />
                  {day.totalMinutes} min
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {day.tasks.map((task, j) => (
                  <div key={j} className="flex items-center gap-3 p-3 bg-surface-3 rounded-xl">
                    <div className={clsx('w-2 h-2 rounded-full flex-shrink-0',
                      task.priority === 'high' ? 'bg-weak' : task.priority === 'medium' ? 'bg-developing' : 'bg-primary')} />
                    <div className="flex-1">
                      <span className="text-sm text-text-primary">{task.concept}</span>
                      <span className="text-xs text-text-muted ml-2">— {task.action}</span>
                    </div>
                    <span className="font-mono text-xs text-text-muted">{task.minutes}m</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Concept summary */}
        <div className="mt-6 bg-surface-2 border border-border/30 rounded-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target size={15} className="text-primary" />
            <h2 className="font-display text-base text-text-primary">Current Mastery Overview</h2>
          </div>
          <div className="flex flex-col gap-3">
            {CONCEPT_ORDER.map(c => (
              <div key={c} className="flex items-center gap-3">
                <span className="text-sm text-text-secondary w-32 flex-shrink-0">{CONCEPTS[c].shortLabel}</span>
                <div className="flex-1 h-2 bg-surface-3 rounded-pill overflow-hidden">
                  <div
                    className={clsx('h-full rounded-pill transition-all duration-700',
                      state.masteryMap[c].score >= 85 ? 'bg-mastered'
                      : state.masteryMap[c].score >= 70 ? 'bg-proficient'
                      : state.masteryMap[c].score >= 40 ? 'bg-developing'
                      : 'bg-weak'
                    )}
                    style={{ width: `${state.masteryMap[c].score}%` }}
                  />
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="font-mono text-xs text-text-primary">{state.masteryMap[c].score}%</span>
                  <MasteryBadge status={state.masteryMap[c].status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
