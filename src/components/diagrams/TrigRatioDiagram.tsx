export function TrigRatioDiagram() {
  const A = { x: 80, y: 220 }
  const B = { x: 320, y: 220 }
  const C = { x: 80, y: 60 }

  return (
    <div className="w-full flex justify-center my-4">
      <svg viewBox="0 0 420 290" className="max-w-full" style={{ maxHeight: 270 }}
        aria-label="Trigonometric ratios diagram">
        {/* Grid lines faint */}
        <line x1="0" y1="220" x2="420" y2="220" stroke="#2C3038" strokeWidth="1" />
        <line x1="80" y1="0" x2="80" y2="290" stroke="#2C3038" strokeWidth="1" />

        {/* Triangle */}
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(182,204,157,0.10)" stroke="#B6CC9D" strokeWidth="2" />

        {/* Right angle */}
        <rect x={A.x} y={A.y - 18} width={18} height={18}
          fill="none" stroke="#B6CC9D" strokeWidth="1.5" />

        {/* θ arc at B */}
        <path d={`M ${B.x - 48},${B.y} A 48,48 0 0,1 ${B.x - 37},${B.y - 30}`}
          fill="none" stroke="#A1B887" strokeWidth="1.8" />
        <text x={B.x - 40} y={B.y - 10} fill="#A1B887" fontSize="15" fontFamily="JetBrains Mono">θ</text>

        {/* Hypotenuse — highlighted */}
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#E8A855" strokeWidth="2.5" />
        <text x={200} y={130} fill="#E8A855" fontSize="11" fontFamily="JetBrains Mono"
          transform="rotate(-50,200,130)">Hypotenuse (H)</text>

        {/* Opposite side */}
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#7EC8A4" strokeWidth="2.5" />
        <text x={A.x - 95} y={(A.y + C.y) / 2 + 5} fill="#7EC8A4" fontSize="11" fontFamily="JetBrains Mono">
          Opposite (O)
        </text>

        {/* Adjacent side */}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#B6CC9D" strokeWidth="2.5" />
        <text x={(A.x + B.x) / 2 - 35} y={A.y + 18} fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono">
          Adjacent (A)
        </text>

        {/* Ratio box */}
        <rect x="230" y="20" width="170" height="110" rx="12"
          fill="#22272E" stroke="#8C9680" strokeWidth="1" />
        <text x="250" y="42" fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">SOH–CAH–TOA</text>
        <text x="245" y="62" fill="#7EC8A4" fontSize="11" fontFamily="JetBrains Mono">sin θ = O / H</text>
        <text x="245" y="80" fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono">cos θ = A / H</text>
        <text x="245" y="98" fill="#E8A855" fontSize="11" fontFamily="JetBrains Mono">tan θ = O / A</text>
        <text x="245" y="118" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono">= sin θ / cos θ</text>
      </svg>
    </div>
  )
}
