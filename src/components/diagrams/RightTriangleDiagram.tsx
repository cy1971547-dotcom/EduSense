interface RightTriangleDiagramProps {
  variant?: 'basic' | 'labeled' | 'swap-demo'
  width?: number
  height?: number
}

export function RightTriangleDiagram({
  variant = 'labeled',
  width = 400,
  height = 280,
}: RightTriangleDiagramProps) {
  // Triangle vertices
  const A = { x: 60, y: 220 }   // bottom-left (right angle)
  const B = { x: 300, y: 220 }  // bottom-right
  const C = { x: 60, y: 60 }    // top-left

  return (
    <div className="w-full flex justify-center my-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="max-w-full"
        style={{ maxHeight: 260 }}
        aria-label="Right triangle diagram"
      >
        {/* Triangle fill */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="rgba(182,204,157,0.08)"
          stroke="#B6CC9D"
          strokeWidth="2"
        />

        {/* Right angle marker */}
        <rect x={A.x} y={A.y - 20} width={20} height={20}
          fill="none" stroke="#B6CC9D" strokeWidth="1.5" />

        {/* Angle theta arc at B */}
        <path
          d={`M ${B.x - 45},${B.y} A 45,45 0 0,1 ${B.x - 35},${B.y - 28}`}
          fill="none" stroke="#A1B887" strokeWidth="1.5"
        />
        <text x={B.x - 38} y={B.y - 8} fill="#A1B887" fontSize="14" fontFamily="JetBrains Mono">θ</text>

        {/* Labels */}
        {variant === 'labeled' && (
          <>
            {/* Hypotenuse label */}
            <text
              x={(A.x + B.x) / 2 + (C.x - B.x) / 2 + 10}
              y={(A.y + C.y) / 2 - 5}
              fill="#E0E0E0"
              fontSize="12"
              fontFamily="JetBrains Mono"
              transform={`rotate(-50, ${(A.x + C.x) / 2}, ${(A.y + C.y) / 2})`}
            >
              Hypotenuse
            </text>

            {/* Opposite label */}
            <text x={C.x - 90} y={(A.y + C.y) / 2} fill="#7EC8A4"
              fontSize="12" fontFamily="JetBrains Mono">Opposite</text>

            {/* Adjacent label */}
            <text x={(A.x + B.x) / 2 - 28} y={A.y + 18} fill="#B6CC9D"
              fontSize="12" fontFamily="JetBrains Mono">Adjacent</text>

            {/* Vertex labels */}
            <text x={A.x - 18} y={A.y + 5} fill="#9CA3AF" fontSize="13" fontFamily="JetBrains Mono">A</text>
            <text x={B.x + 8} y={B.y + 5} fill="#9CA3AF" fontSize="13" fontFamily="JetBrains Mono">B</text>
            <text x={C.x - 18} y={C.y} fill="#9CA3AF" fontSize="13" fontFamily="JetBrains Mono">C</text>

            {/* Right angle label */}
            <text x={A.x + 4} y={A.y - 22} fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono">90°</text>
          </>
        )}

        {/* Angle labels */}
        <text x={C.x + 5} y={C.y + 22} fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono">angle C</text>

        {/* Side length indicators */}
        {variant === 'labeled' && (
          <>
            <text x={A.x - 12} y={A.y - 90} fill="#6B7280" fontSize="11" fontFamily="JetBrains Mono"
              fontStyle="italic">a</text>
            <text x={(A.x + B.x) / 2 - 4} y={A.y + 28} fill="#6B7280" fontSize="11"
              fontFamily="JetBrains Mono" fontStyle="italic">b</text>
            <text x={(A.x + C.x) / 2 + 80} y={(A.y + C.y) / 2 - 20} fill="#6B7280" fontSize="11"
              fontFamily="JetBrains Mono" fontStyle="italic">c</text>
          </>
        )}
      </svg>
    </div>
  )
}
