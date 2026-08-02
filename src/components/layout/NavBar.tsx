import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { RotateCcw, BookOpen, BarChart2, Calendar } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

const BREADCRUMB_MAP: Record<string, string> = {
  '/classes': 'Classes',
  '/diagnostic': 'Diagnostic',
  '/map': 'Learning Map',
  '/lesson': 'Guided Lesson',
  '/retest': 'Check Test',
  '/results': 'Results',
  '/analytics': 'Analytics',
  '/study-plan': 'Study Plan',
  '/trigonometry': 'Trigonometry',
}

export function NavBar() {
  const { reset } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [showResetModal, setShowResetModal] = useState(false)

  const isHome = location.pathname === '/'
  const isClassNav = location.pathname.startsWith('/classes/')
  const isTrigNav = location.pathname.startsWith('/trigonometry/')

  let breadcrumb = BREADCRUMB_MAP[location.pathname] ?? ''
  if (isClassNav) breadcrumb = 'Curriculum'
  if (isTrigNav) breadcrumb = 'Trigonometry'

  function handleReset() {
    reset()
    setShowResetModal(false)
    navigate('/', { replace: true })
  }

  return (
    <>
      <nav className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-border/20">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 bg-primary rounded-xl flex items-center justify-center">
              <BookOpen size={14} className="text-surface" />
            </div>
            <span className="font-display text-lg text-text-primary group-hover:text-primary transition-colors">
              EduSense
            </span>
          </button>

          {/* Breadcrumb */}
          {breadcrumb && (
            <span className="font-mono text-xs text-text-muted hidden sm:block">{breadcrumb}</span>
          )}

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {!isHome && (
              <>
                <button
                  onClick={() => navigate('/analytics')}
                  className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors border border-border/30 hover:border-primary/40 rounded-pill px-3 py-1.5 bg-surface-2"
                >
                  <BarChart2 size={13} />
                  <span className="hidden sm:inline">Analytics</span>
                </button>
                <button
                  onClick={() => navigate('/study-plan')}
                  className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors border border-border/30 hover:border-primary/40 rounded-pill px-3 py-1.5 bg-surface-2"
                >
                  <Calendar size={13} />
                  <span className="hidden sm:inline">Study Plan</span>
                </button>
                <Button variant="ghost" size="sm" onClick={() => setShowResetModal(true)}
                  className="gap-1.5 text-xs">
                  <RotateCcw size={13} />
                  <span className="hidden sm:inline">Reset</span>
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      <Modal open={showResetModal} onClose={() => setShowResetModal(false)} title="Reset Demo" size="sm">
        <p className="text-text-secondary text-sm leading-relaxed mb-6">
          This will clear all progress, mastery scores, analytics, and session history.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" size="sm" onClick={() => setShowResetModal(false)}>Cancel</Button>
          <Button variant="danger" size="sm" onClick={handleReset}>Reset Everything</Button>
        </div>
      </Modal>
    </>
  )
}
