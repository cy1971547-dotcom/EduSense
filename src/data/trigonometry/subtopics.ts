// ============================================================
// EduSense — Trigonometry Sub-Topics
// Class 10 NCERT + extended curriculum
// ============================================================

export interface SubTopic {
  id: string
  number: number
  title: string
  subtitle: string
  description: string
  estimatedHours: number
  lessonIds: string[]
  requiredScoreToUnlock: number // % score needed in previous subtopic
  color: string
  icon: string
}

export const TRIG_SUBTOPICS: SubTopic[] = [
  {
    id: 'intro-right-triangles',
    number: 1,
    title: 'Introduction to Trigonometry',
    subtitle: 'Right triangles, angles & Pythagoras',
    description: 'Understand what trigonometry is, master right triangle terminology, and apply the Pythagorean theorem with confidence.',
    estimatedHours: 1.5,
    lessonIds: ['what-is-trig', 'right-triangle-anatomy', 'pythagoras-theorem', 'angle-types'],
    requiredScoreToUnlock: 0,
    color: '#7EC8A4',
    icon: '📐',
  },
  {
    id: 'trig-ratios',
    number: 2,
    title: 'Trigonometric Ratios',
    subtitle: 'sin, cos, tan and their reciprocals',
    description: 'Define and apply the six trigonometric ratios. Use SOH-CAH-TOA and derive all ratios from a single one.',
    estimatedHours: 2,
    lessonIds: ['soh-cah-toa', 'six-ratios', 'reciprocal-ratios', 'finding-ratios-from-one', 'complementary-basics'],
    requiredScoreToUnlock: 80,
    color: '#B6CC9D',
    icon: '📊',
  },
  {
    id: 'specific-angles',
    number: 3,
    title: 'Ratios of Specific Angles',
    subtitle: '0°, 30°, 45°, 60°, 90° — exact values',
    description: 'Derive and memorize exact trigonometric values for the five standard angles. Solve problems using the standard values table.',
    estimatedHours: 1.5,
    lessonIds: ['why-standard-angles', 'deriving-45', 'deriving-30-60', 'standard-table', 'applying-standard'],
    requiredScoreToUnlock: 80,
    color: '#A1B887',
    icon: '🔢',
  },
  {
    id: 'complementary-angles',
    number: 4,
    title: 'Complementary Angle Ratios',
    subtitle: 'sin/cos, tan/cot, sec/cosec swaps',
    description: 'Understand how trigonometric ratios of complementary angles relate. Simplify complex expressions using these identities.',
    estimatedHours: 1,
    lessonIds: ['complementary-concept', 'co-ratios', 'simplifying-expressions'],
    requiredScoreToUnlock: 80,
    color: '#8C9680',
    icon: '🔄',
  },
  {
    id: 'trig-identities',
    number: 5,
    title: 'Trigonometric Identities',
    subtitle: 'Pythagorean identities & proofs',
    description: 'Master the three Pythagorean identities, reciprocal identities, and quotient identities. Prove complex trigonometric expressions.',
    estimatedHours: 2.5,
    lessonIds: ['why-identities', 'fundamental-identity', 'derived-identities', 'proving-strategy', 'hard-proofs'],
    requiredScoreToUnlock: 80,
    color: '#6B7280',
    icon: '⚖️',
  },
  {
    id: 'heights-distances',
    number: 6,
    title: 'Heights & Distances',
    subtitle: 'Real-world applications',
    description: 'Apply trigonometry to solve real-world problems involving heights of buildings, distances, and angles of elevation and depression.',
    estimatedHours: 2,
    lessonIds: ['elevation-depression', 'single-observation', 'two-observations', 'complex-problems'],
    requiredScoreToUnlock: 80,
    color: '#4B5563',
    icon: '🏗️',
  },
]

export function getSubTopic(id: string): SubTopic | undefined {
  return TRIG_SUBTOPICS.find(s => s.id === id)
}
