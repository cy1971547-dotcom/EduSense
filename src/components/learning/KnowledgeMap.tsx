import type { MasteryMap, Concept } from '@/types'
import { CONCEPTS } from '@/data/concepts'
import { ConceptNode } from './ConceptNode'

interface KnowledgeMapProps {
  masteryMap: MasteryMap
  focusConcept?: Concept
}

export function KnowledgeMap({ masteryMap, focusConcept }: KnowledgeMapProps) {
  // SVG connector arrows between nodes
  // Layout:
  //   [basic-concepts] (top, center)
  //         ↓
  //   [trig-ratios] (row 2, center)
  //    ↙         ↘
  // [std-values]  [identities]
  //        ↘    ↙
  //      [applications]

  return (
    <div className="relative w-full overflow-x-auto">
      <div className="min-w-[460px] relative px-4">
        {/* SVG connector lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
          aria-hidden="true"
        >
          {/* basic-concepts → trig-ratios */}
          <line x1="50%" y1="90px" x2="50%" y2="140px" stroke="#8C9680" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* trig-ratios → std-values */}
          <line x1="50%" y1="232px" x2="25%" y2="280px" stroke="#8C9680" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* trig-ratios → identities */}
          <line x1="50%" y1="232px" x2="75%" y2="280px" stroke="#8C9680" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* std-values → applications */}
          <line x1="25%" y1="372px" x2="50%" y2="420px" stroke="#8C9680" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* identities → applications */}
          <line x1="75%" y1="372px" x2="50%" y2="420px" stroke="#8C9680" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>

        {/* Row 1: Basic Concepts */}
        <div className="flex justify-center mb-14" style={{ position: 'relative', zIndex: 1 }}>
          <ConceptNode
            concept={CONCEPTS['basic-concepts']}
            mastery={masteryMap['basic-concepts']}
            isFocus={focusConcept === 'basic-concepts'}
          />
        </div>

        {/* Row 2: Trig Ratios */}
        <div className="flex justify-center mb-14" style={{ position: 'relative', zIndex: 1 }}>
          <ConceptNode
            concept={CONCEPTS['trig-ratios']}
            mastery={masteryMap['trig-ratios']}
            isFocus={focusConcept === 'trig-ratios'}
          />
        </div>

        {/* Row 3: Standard Values + Identities */}
        <div className="flex justify-between mb-14 px-8" style={{ position: 'relative', zIndex: 1 }}>
          <ConceptNode
            concept={CONCEPTS['standard-values']}
            mastery={masteryMap['standard-values']}
            isFocus={focusConcept === 'standard-values'}
          />
          <ConceptNode
            concept={CONCEPTS.identities}
            mastery={masteryMap.identities}
            isFocus={focusConcept === 'identities'}
          />
        </div>

        {/* Row 4: Applications */}
        <div className="flex justify-center" style={{ position: 'relative', zIndex: 1 }}>
          <ConceptNode
            concept={CONCEPTS.applications}
            mastery={masteryMap.applications}
            isFocus={focusConcept === 'applications'}
          />
        </div>
      </div>
    </div>
  )
}
