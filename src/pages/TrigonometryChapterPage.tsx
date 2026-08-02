import { useNavigate } from 'react-router-dom'
import { ChevronLeft, BookOpen, Clock, Target } from 'lucide-react'
import { TRIG_SUBTOPICS } from '@/data/trigonometry/subtopics'
import { ZigzagPath } from '@/components/learning/ZigzagPath'
import { useApp } from '@/store/AppContext'
import type { PathNodeStatus } from '@/components/learning/ZigzagPath'
import { generateLearningPath } from '@/engine/pathGenerator'

export function TrigonometryChapterPage() {
  const navigate = useNavigate()
  const { state, setLearningPath } = useApp()

  // Build node statuses from stored progress
  const subtopicProgress = state.subtopicProgress ?? {}

  const nodeStatuses: PathNodeStatus[] = TRIG_SUBTOPICS.map((topic, i) => {
    const progress = subtopicProgress[topic.id]

    if (progress?.completed && (progress.score ?? 0) >= 80) {
      return { subtopicId: topic.id, status: 'completed', score: progress.score }
    }
    if (progress?.started) {
      return { subtopicId: topic.id, status: 'in-progress' }
    }

    // Check if previous subtopic is completed with 80%+
    if (i === 0) {
      return { subtopicId: topic.id, status: 'available' }
    }
    const prev = TRIG_SUBTOPICS[i - 1]
    const prevProgress = subtopicProgress[prev.id]
    if (prevProgress?.completed && (prevProgress.score ?? 0) >= 80) {
      return { subtopicId: topic.id, status: 'available' }
    }

    return { subtopicId: topic.id, status: 'locked' }
  })

  const completedCount = nodeStatuses.filter(n => n.status === 'completed').length
  const totalHours = TRIG_SUBTOPICS.reduce((s, t) => s + t.estimatedHours, 0)

  function handleNodeClick(subtopicId: string) {
    navigate(`/trigonometry/${subtopicId}`)
  }

  return (
    <div className="min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Breadcrumb */}
        <button
          onClick={() => navigate('/classes/class-10/maths')}
          className="flex items-center gap-1.5 text-text-muted hover:text-primary transition-colors text-sm mb-8"
        >
          <ChevronLeft size={14} />
          Class 10 · Mathematics
        </button>

        {/* Chapter header */}
        <div className="bg-surface-2 border border-primary/20 rounded-card p-6 mb-8 animate-slide-up">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">📐</span>
            </div>
            <div className="flex-1">
              <span className="font-mono text-xs text-primary uppercase tracking-wider">Chapter 8</span>
              <h1 className="font-display text-3xl text-text-primary mt-0.5 mb-1">
                Introduction to Trigonometry
              </h1>
              <p className="text-text-secondary text-sm leading-relaxed">
                NCERT Class 10 Mathematics — Complete chapter with 6 sub-topics, interactive lessons, diagrams, and adaptive practice.
              </p>

              {/* Stats */}
              <div className="flex gap-4 mt-4 flex-wrap">
                <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <BookOpen size={12} />
                  {TRIG_SUBTOPICS.length} sub-topics
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <Clock size={12} />
                  ~{totalHours}h estimated
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <Target size={12} />
                  80% required to progress
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-primary">
                  {completedCount}/{TRIG_SUBTOPICS.length} completed
                </span>
              </div>
            </div>
          </div>

          {/* Overall progress bar */}
          <div className="mt-5">
            <div className="flex justify-between mb-1.5">
              <span className="font-mono text-xs text-text-muted">Chapter Progress</span>
              <span className="font-mono text-xs text-primary">
                {Math.round((completedCount / TRIG_SUBTOPICS.length) * 100)}%
              </span>
            </div>
            <div className="h-2 bg-surface-3 rounded-pill overflow-hidden">
              <div
                className="h-full bg-primary rounded-pill transition-all duration-700"
                style={{ width: `${(completedCount / TRIG_SUBTOPICS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* 80% rule info */}
        <div className="flex items-start gap-3 p-4 bg-developing/10 border border-developing/25 rounded-2xl mb-8">
          <Target size={16} className="text-developing flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-developing">Progress Gate Active</p>
            <p className="text-xs text-text-muted mt-0.5 leading-relaxed">
              You must score 80% or more on each sub-topic's diagnostic test before the next sub-topic unlocks.
              Complete the lessons and retry until you reach 80%.
            </p>
          </div>
        </div>

        {/* Zigzag path */}
        <ZigzagPath
          subtopics={TRIG_SUBTOPICS}
          nodeStatuses={nodeStatuses}
          onNodeClick={handleNodeClick}
          currentSubtopicId={
            nodeStatuses.find(n => n.status === 'in-progress' || n.status === 'available')?.subtopicId
          }
        />
      </div>
    </div>
  )
}
