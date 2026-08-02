import { useNavigate } from 'react-router-dom'
import { ArrowRight, Brain, TrendingUp, Route, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const features = [
  {
    icon: Brain,
    title: 'Concept-Level Diagnosis',
    description: 'Understands exactly where your knowledge is strong and where it needs support.',
  },
  {
    icon: Route,
    title: 'Personalised Learning Path',
    description: 'Your path is built from your results, not a generic curriculum.',
  },
  {
    icon: TrendingUp,
    title: 'Adaptive Difficulty',
    description: 'Questions get harder when you\'re ready and easier when you need support.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Guidance',
    description: 'A contextual tutor that explains differently when you\'re stuck.',
  },
]

export function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-3xl w-full mx-auto text-center animate-slide-up">

          {/* Pill label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-surface border border-border/40 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-soft" />
            <span className="font-mono text-xs text-text-secondary tracking-widest uppercase">
              Class 10 · 11 · 12 &nbsp;|&nbsp; CBSE / State Board
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-6xl md:text-7xl text-text-primary leading-[1.04] mb-6">
            Learning that{' '}
            <span className="text-primary">understands</span>
            {' '}you.
          </h1>

          <p className="text-text-secondary text-lg leading-relaxed max-w-xl mx-auto mb-10">
            EduSense finds your weak concepts, builds a personalised lesson around them,
            and checks if you've actually improved — not just completed something.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button size="lg" onClick={() => navigate('/classes')} className="gap-2">
              Explore My Classes
              <ArrowRight size={18} />
            </Button>
          </div>

          <p className="mt-4 text-text-muted text-sm">
            No login. No signup. Just learning.
          </p>
        </div>
      </section>

      {/* Feature strip */}
      <section className="bg-surface/60 border-t border-border/20 px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col gap-3">
                <div className="w-9 h-9 bg-primary/20 rounded-2xl flex items-center justify-center">
                  <Icon size={16} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-text-primary text-sm mb-1">{title}</p>
                  <p className="text-text-secondary text-xs leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom tagline */}
      <div className="bg-surface px-6 py-6 text-center border-t border-border/10">
        <p className="font-mono text-xs text-text-muted tracking-wider">
          EDUSENSE — ADAPTIVE LEARNING ENGINE
        </p>
      </div>
    </div>
  )
}
