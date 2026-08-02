import { useState } from 'react'

const ANGLES = [0, 30, 45, 60, 90]

const VALUES: Record<number, { sin: string; cos: string; tan: string }> = {
  0:  { sin: '0',     cos: '1',     tan: '0' },
  30: { sin: '1/2',  cos: '√3/2',  tan: '1/√3' },
  45: { sin: '1/√2', cos: '1/√2',  tan: '1' },
  60: { sin: '√3/2', cos: '1/2',   tan: '√3' },
  90: { sin: '1',    cos: '0',     tan: 'undef.' },
}

export function StandardValuesDiagram() {
  const [selected, setSelected] = useState<number>(30)
  const v = VALUES[selected]

  // Approximate bar heights (visual only)
  const sinHeight: Record<number, number> = { 0: 0, 30: 40, 45: 56, 60: 70, 90: 80 }
  const cosHeight: Record<number, number> = { 0: 80, 30: 70, 45: 56, 60: 40, 90: 0 }

  return (
    <div className="w-full my-4 bg-surface-3 rounded-2xl p-5 border border-border/30">
      <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-4">
        Interactive Standard Values — tap an angle
      </p>

      {/* Angle selector */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {ANGLES.map(a => (
          <button
            key={a}
            onClick={() => setSelected(a)}
            className={`px-4 py-2 rounded-pill font-mono text-sm border transition-all ${
              selected === a
                ? 'bg-primary text-surface border-primary font-semibold'
                : 'bg-surface-2 text-text-secondary border-border/40 hover:border-primary/40'
            }`}
          >
            {a}°
          </button>
        ))}
      </div>

      {/* Values display */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'sin ' + selected + '°', value: v.sin, color: 'text-proficient' },
          { label: 'cos ' + selected + '°', value: v.cos, color: 'text-primary' },
          { label: 'tan ' + selected + '°', value: v.tan, color: 'text-developing' },
        ].map(item => (
          <div key={item.label} className="bg-surface-2 rounded-xl p-3 text-center border border-border/20">
            <p className="font-mono text-[10px] text-text-muted mb-1">{item.label}</p>
            <p className={`font-mono text-lg font-semibold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Bar chart — sin vs cos */}
      <div className="flex items-end gap-3 h-24 px-4">
        {ANGLES.map(a => (
          <div key={a} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex gap-0.5 items-end" style={{ height: 80 }}>
              <div
                className="flex-1 bg-proficient/70 rounded-t transition-all duration-300"
                style={{ height: sinHeight[a], minHeight: 2 }}
                title={`sin ${a}° = ${VALUES[a].sin}`}
              />
              <div
                className="flex-1 bg-primary/70 rounded-t transition-all duration-300"
                style={{ height: cosHeight[a], minHeight: 2 }}
                title={`cos ${a}° = ${VALUES[a].cos}`}
              />
            </div>
            <span className={`font-mono text-[10px] ${selected === a ? 'text-primary' : 'text-text-muted'}`}>
              {a}°
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-2 justify-center">
        <span className="flex items-center gap-1 font-mono text-[10px] text-proficient">
          <span className="w-3 h-2 bg-proficient/70 rounded inline-block" /> sin
        </span>
        <span className="flex items-center gap-1 font-mono text-[10px] text-primary">
          <span className="w-3 h-2 bg-primary/70 rounded inline-block" /> cos
        </span>
      </div>
    </div>
  )
}
