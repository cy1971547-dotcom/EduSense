export function HeightDistanceDiagram({ type = 'elevation' }: { type?: 'elevation' | 'depression' }) {
  return (
    <div className="w-full flex justify-center my-4">
      <svg viewBox="0 0 460 240" className="max-w-full" style={{ maxHeight: 220 }}
        aria-label={`Angle of ${type} diagram`}>

        {/* Ground */}
        <line x1="20" y1="200" x2="440" y2="200" stroke="#4B5563" strokeWidth="2" />

        {/* Observer */}
        <circle cx="80" cy="195" r="5" fill="#B6CC9D" />
        <text x="60" y="220" fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono">Observer</text>

        {/* Tower */}
        <rect x="340" y="80" width="20" height="120" fill="#2C3038" stroke="#8C9680" strokeWidth="1.5" />
        <rect x="330" y="72" width="40" height="12" fill="#8C9680" />
        <text x="315" y="220" fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono">Object</text>

        {type === 'elevation' ? (
          <>
            {/* Horizontal line from observer */}
            <line x1="80" y1="195" x2="200" y2="195" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Line of sight */}
            <line x1="80" y1="195" x2="340" y2="82" stroke="#7EC8A4" strokeWidth="2" />
            {/* Angle arc */}
            <path d="M 140,195 A 60,60 0 0,1 116,158" fill="none" stroke="#7EC8A4" strokeWidth="1.5" />
            <text x="145" y="185" fill="#7EC8A4" fontSize="12" fontFamily="JetBrains Mono">θ (elevation)</text>
            {/* Height marker */}
            <line x1="360" y1="82" x2="360" y2="200" stroke="#E8A855" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="368" y="145" fill="#E8A855" fontSize="11" fontFamily="JetBrains Mono">h</text>
            {/* Distance marker */}
            <line x1="80" y1="210" x2="340" y2="210" stroke="#B6CC9D" strokeWidth="1.5" />
            <text x="190" y="228" fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono">d</text>
            {/* Formula */}
            <text x="20" y="35" fill="#B6CC9D" fontSize="11" fontFamily="JetBrains Mono">tan θ = h / d</text>
            <text x="20" y="52" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono">→ h = d × tan θ</text>
          </>
        ) : (
          <>
            {/* Observer on top of tower */}
            <circle cx="80" cy="80" r="5" fill="#B6CC9D" />
            <rect x="68" y="80" width="14" height="120" fill="#2C3038" stroke="#8C9680" strokeWidth="1.5" />
            {/* Horizontal from top */}
            <line x1="80" y1="80" x2="250" y2="80" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Line of sight down */}
            <line x1="80" y1="80" x2="360" y2="198" stroke="#E07070" strokeWidth="2" />
            {/* Angle arc */}
            <path d="M 180,80 A 100,100 0 0,0 148,112" fill="none" stroke="#E07070" strokeWidth="1.5" />
            <text x="185" y="100" fill="#E07070" fontSize="12" fontFamily="JetBrains Mono">θ (depression)</text>
            <text x="20" y="35" fill="#E07070" fontSize="11" fontFamily="JetBrains Mono">tan θ = h / d</text>
            <text x="20" y="52" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono">(same as elevation from boat)</text>
          </>
        )}
      </svg>
    </div>
  )
}
