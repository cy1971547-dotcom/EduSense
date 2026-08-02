import { useState } from 'react'

export function PythagorasInteractive() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const c = Math.sqrt(a * a + b * b)
  const isInteger = Math.abs(c - Math.round(c)) < 0.001

  const scale = 18
  const Ax = 50, Ay = 200
  const Bx = Ax + b * scale, By = 200
  const Cx = Ax, Cy = 200 - a * scale

  return (
    <div className="w-full my-4 bg-surface-3 rounded-2xl p-5 border border-border/30">
      <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-4">
        Pythagoras Calculator — drag the sliders
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex justify-between mb-1">
              <label className="font-mono text-xs text-text-secondary">Side a (vertical leg)</label>
              <span className="font-mono text-sm text-primary font-semibold">{a}</span>
            </div>
            <input type="range" min={1} max={12} value={a}
              onChange={e => setA(Number(e.target.value))}
              className="w-full accent-primary" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <label className="font-mono text-xs text-text-secondary">Side b (horizontal leg)</label>
              <span className="font-mono text-sm text-primary font-semibold">{b}</span>
            </div>
            <input type="range" min={1} max={12} value={b}
              onChange={e => setB(Number(e.target.value))}
              className="w-full accent-primary" />
          </div>

          {/* Result */}
          <div className="bg-surface-2 rounded-xl p-4 border border-border/20">
            <p className="font-mono text-xs text-text-muted mb-2">a² + b² = c²</p>
            <p className="font-mono text-sm text-text-secondary">
              {a}² + {b}² = {a*a} + {b*b} = <span className="text-primary font-semibold">{a*a + b*b}</span>
            </p>
            <p className="font-mono text-sm text-text-secondary mt-1">
              c = √{a*a + b*b} = <span className={`font-semibold ${isInteger ? 'text-proficient' : 'text-developing'}`}>
                {isInteger ? Math.round(c) : c.toFixed(3)}
              </span>
            </p>
            {isInteger && (
              <p className="font-mono text-xs text-proficient mt-2">
                ✓ Pythagorean triple: ({a}, {b}, {Math.round(c)})
              </p>
            )}
          </div>
        </div>

        {/* Triangle SVG */}
        <div>
          <svg viewBox="0 0 280 240" className="w-full" aria-label="Right triangle">
            <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
              fill="rgba(182,204,157,0.10)" stroke="#B6CC9D" strokeWidth="2" />
            <rect x={Ax} y={Ay - 16} width={16} height={16}
              fill="none" stroke="#B6CC9D" strokeWidth="1.5" />
            <text x={(Ax + Cx) / 2 - 22} y={(Ay + Cy) / 2} fill="#7EC8A4"
              fontSize="12" fontFamily="JetBrains Mono">{a}</text>
            <text x={(Ax + Bx) / 2 - 6} y={Ay + 16} fill="#B6CC9D"
              fontSize="12" fontFamily="JetBrains Mono">{b}</text>
            <text x={(Bx + Cx) / 2 + 6} y={(By + Cy) / 2 - 4} fill="#E8A855"
              fontSize="12" fontFamily="JetBrains Mono">{isInteger ? Math.round(c) : c.toFixed(1)}</text>
          </svg>
        </div>
      </div>
    </div>
  )
}
