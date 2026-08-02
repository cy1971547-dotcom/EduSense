import type { Concept, ConceptInfo } from '@/types'

export const CONCEPTS: Record<Concept, ConceptInfo> = {
  'basic-concepts': {
    id: 'basic-concepts',
    label: 'Basic Concepts',
    shortLabel: 'Basics',
    description: 'Angles, right triangles, and the foundational vocabulary of trigonometry',
    dependencies: [],
    color: '#7EC8A4',
  },
  'trig-ratios': {
    id: 'trig-ratios',
    label: 'Trigonometric Ratios',
    shortLabel: 'Trig Ratios',
    description: 'Sine, cosine, tangent and their reciprocals defined on a right triangle',
    dependencies: ['basic-concepts'],
    color: '#B6CC9D',
  },
  'standard-values': {
    id: 'standard-values',
    label: 'Standard Values',
    shortLabel: 'Std. Values',
    description: 'Exact trig values at 0°, 30°, 45°, 60°, and 90°',
    dependencies: ['trig-ratios'],
    color: '#A1B887',
  },
  identities: {
    id: 'identities',
    label: 'Trigonometric Identities',
    shortLabel: 'Identities',
    description: 'Fundamental identities: Pythagorean, reciprocal, and quotient relationships',
    dependencies: ['trig-ratios'],
    color: '#8C9680',
  },
  applications: {
    id: 'applications',
    label: 'Applications',
    shortLabel: 'Applications',
    description: 'Heights & distances, angles of elevation/depression, and real-world problems',
    dependencies: ['standard-values', 'identities'],
    color: '#6B7280',
  },
}

export const CONCEPT_ORDER: Concept[] = [
  'basic-concepts',
  'trig-ratios',
  'standard-values',
  'identities',
  'applications',
]
