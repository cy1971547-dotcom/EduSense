import { RightTriangleDiagram } from './RightTriangleDiagram'
import { TrigRatioDiagram } from './TrigRatioDiagram'
import { StandardValuesDiagram } from './StandardValuesDiagram'
import { HeightDistanceDiagram } from './HeightDistanceDiagram'
import { PythagorasInteractive } from './PythagorasInteractive'

interface DiagramRendererProps {
  diagramId: string
}

export function DiagramRenderer({ diagramId }: DiagramRendererProps) {
  switch (diagramId) {
    case 'right-triangle-labeled':
    case 'right-triangle-basic':
      return <RightTriangleDiagram variant="labeled" />

    case 'opposite-adjacent-swap':
      return <RightTriangleDiagram variant="swap-demo" />

    case 'trig-ratios-soh-cah-toa':
    case 'six-ratios-diagram':
      return <TrigRatioDiagram />

    case 'standard-values-interactive':
    case 'standard-table':
      return <StandardValuesDiagram />

    case 'pythagoras-geometric-proof':
    case 'pythagorean-triples-visual':
      return <PythagorasInteractive />

    case 'elevation-diagram':
      return <HeightDistanceDiagram type="elevation" />

    case 'depression-diagram':
      return <HeightDistanceDiagram type="depression" />

    case 'trig-history-timeline':
      return <HistoryTimeline />

    case 'similar-triangles-same-angle':
      return <SimilarTriangles />

    case 'angle-protractor':
    case 'angle-types-visual':
      return <AngleTypesVisual />

    case 'identity-proof-visual':
      return <IdentityProofVisual />

    default:
      return null
  }
}

// ─── Inline simple diagrams ───────────────────────────────────

function HistoryTimeline() {
  const events = [
    { year: '~1900 BC', label: 'Babylonians', note: 'Known Pythagorean triples' },
    { year: '499 AD', label: 'Aryabhata', note: 'Defined sine function' },
    { year: '628 AD', label: 'Brahmagupta', note: 'Sine interpolation formula' },
    { year: '~830 AD', label: 'Al-Khwarizmi', note: 'Trigonometric tables' },
    { year: '1595', label: 'Pitiscus', note: 'Coined "trigonometry"' },
  ]
  return (
    <div className="w-full my-4 relative pl-8">
      <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-primary/30" />
      {events.map((e, i) => (
        <div key={i} className="relative mb-5">
          <div className="absolute -left-5 top-1 w-3 h-3 rounded-full bg-primary border-2 border-surface" />
          <p className="font-mono text-xs text-primary">{e.year}</p>
          <p className="font-semibold text-sm text-text-primary">{e.label}</p>
          <p className="text-xs text-text-muted">{e.note}</p>
        </div>
      ))}
    </div>
  )
}

function SimilarTriangles() {
  return (
    <div className="w-full flex justify-center my-4 gap-8 items-end flex-wrap">
      {[
        { scale: 0.5, label: 'Small (30° angle)' },
        { scale: 1, label: 'Medium (30° angle)' },
        { scale: 1.6, label: 'Large (30° angle)' },
      ].map(({ scale, label }) => {
        const w = 60 * scale, h = 104 * scale
        return (
          <div key={label} className="flex flex-col items-center gap-2">
            <svg viewBox={`0 0 ${w + 20} ${h + 20}`} width={w + 20} height={h + 20}
              aria-label={label}>
              <polygon points={`10,${h + 10} ${w + 10},${h + 10} 10,10`}
                fill="rgba(182,204,157,0.12)" stroke="#B6CC9D" strokeWidth="1.5" />
              <rect x={10} y={h - 5} width={12} height={12}
                fill="none" stroke="#B6CC9D" strokeWidth="1.2" />
              <text x={w - 8} y={h + 8} fill="#A1B887" fontSize="10" fontFamily="JetBrains Mono">30°</text>
            </svg>
            <p className="font-mono text-[10px] text-text-muted text-center">{label}</p>
            <p className="font-mono text-[10px] text-primary text-center">
              sin 30° = 1/2 always
            </p>
          </div>
        )
      })}
    </div>
  )
}

function AngleTypesVisual() {
  const angles = [
    { deg: 30, label: 'Acute', color: '#7EC8A4' },
    { deg: 90, label: 'Right', color: '#B6CC9D' },
    { deg: 120, label: 'Obtuse', color: '#E8A855' },
    { deg: 180, label: 'Straight', color: '#E07070' },
  ]
  return (
    <div className="w-full flex gap-4 justify-center flex-wrap my-4">
      {angles.map(({ deg, label, color }) => {
        const rad = (deg * Math.PI) / 180
        const r = 40
        const cx = 55, cy = 55
        const x2 = cx + r, y2 = cy
        const x3 = cx + r * Math.cos(Math.PI - rad)
        const y3 = cy - r * Math.sin(Math.PI - rad)
        const largeArc = deg > 180 ? 1 : 0
        return (
          <div key={deg} className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 90" width={90} height={75}>
              <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={color} strokeWidth="2" />
              <line x1={cx} y1={cy} x2={x3} y2={y3} stroke={color} strokeWidth="2" />
              <path
                d={`M ${cx + 20},${cy} A 20,20 0 ${largeArc},1 ${cx + 20 * Math.cos(Math.PI - rad)},${cy - 20 * Math.sin(Math.PI - rad)}`}
                fill={`${color}30`} stroke={color} strokeWidth="1.2"
              />
              <text x={cx - 6} y={cy + 16} fill={color} fontSize="10" fontFamily="JetBrains Mono">{deg}°</text>
            </svg>
            <p className="font-mono text-[10px]" style={{ color }}>{label}</p>
          </div>
        )
      })}
    </div>
  )
}

function IdentityProofVisual() {
  return (
    <div className="w-full my-4 bg-surface-3 rounded-2xl p-5 border border-border/30">
      <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-4">
        Pythagorean Identity — Unit Circle Proof
      </p>
      <svg viewBox="0 0 300 300" className="w-full max-h-56 mx-auto" aria-label="Unit circle">
        {/* Axes */}
        <line x1="150" y1="20" x2="150" y2="280" stroke="#2C3038" strokeWidth="1.5" />
        <line x1="20" y1="150" x2="280" y2="150" stroke="#2C3038" strokeWidth="1.5" />
        {/* Unit circle */}
        <circle cx="150" cy="150" r="100" fill="none" stroke="#4B5563" strokeWidth="1.5" />
        {/* Radius to point */}
        <line x1="150" y1="150" x2="237" y2="87" stroke="#B6CC9D" strokeWidth="2" />
        {/* Point on circle */}
        <circle cx="237" cy="87" r="5" fill="#B6CC9D" />
        {/* cos projection */}
        <line x1="150" y1="150" x2="237" y2="150" stroke="#E8A855" strokeWidth="2" strokeDasharray="4 2" />
        {/* sin projection */}
        <line x1="237" y1="87" x2="237" y2="150" stroke="#7EC8A4" strokeWidth="2" strokeDasharray="4 2" />
        {/* Labels */}
        <text x="188" y="165" fill="#E8A855" fontSize="11" fontFamily="JetBrains Mono">cos θ</text>
        <text x="242" y="122" fill="#7EC8A4" fontSize="11" fontFamily="JetBrains Mono">sin θ</text>
        <text x="180" y="108" fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono">1</text>
        <text x="155" y="142" fill="#A1B887" fontSize="11" fontFamily="JetBrains Mono">θ</text>
        {/* Identity text */}
        <text x="30" y="270" fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono">
          sin²θ + cos²θ = 1² = 1
        </text>
      </svg>
    </div>
  )
}
