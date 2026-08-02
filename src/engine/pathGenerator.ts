import type { Concept, LearningPath, MasteryMap, PathStep } from '@/types'
import { getWeakestConcept, getMasteryStatus } from './masteryEngine'
import { CONCEPT_ORDER } from '@/data/concepts'

// ============================================================
// Path Generator — creates a personalized learning path
// from mastery map data
// ============================================================

export function generateLearningPath(masteryMap: MasteryMap): LearningPath {
  const focusConcept = getWeakestConcept(masteryMap)
  const focusMastery = masteryMap[focusConcept]

  const steps: PathStep[] = []

  // Step 1: Named after the weak concept
  const conceptLabels: Record<Concept, string> = {
    'basic-concepts': 'Foundations Refresher',
    'trig-ratios': 'Ratio Refresher',
    'standard-values': 'Values Refresher',
    identities: 'Identity Refresher',
    applications: 'Application Refresher',
  }

  const conceptDescriptions: Record<Concept, string> = {
    'basic-concepts': 'Revisit right triangles, angle sums, and the Pythagorean theorem',
    'trig-ratios': 'Reinforce sin, cos, and tan definitions with guided examples',
    'standard-values': 'Practice exact values at standard angles',
    identities: 'Revisit Pythagorean, reciprocal, and quotient identities',
    applications: 'Revisit height-and-distance setup strategies',
  }

  steps.push({
    id: 'step-1',
    label: conceptLabels[focusConcept],
    description: conceptDescriptions[focusConcept],
    concept: focusConcept,
    targetDifficulty: focusMastery.score < 40 ? 'easy' : 'medium',
    completed: false,
  })

  // Step 2: Guided Practice
  steps.push({
    id: 'step-2',
    label: 'Guided Practice',
    description: 'Work through progressively harder problems with EduSense\'s adaptive support',
    concept: focusConcept,
    targetDifficulty: 'medium',
    completed: false,
  })

  // Step 3: Adaptive Challenge
  steps.push({
    id: 'step-3',
    label: 'Adaptive Challenge',
    description: 'EduSense increases difficulty based on your performance — push your mastery forward',
    concept: focusConcept,
    targetDifficulty: 'hard',
    completed: false,
  })

  // Step 4: Mastery Check
  steps.push({
    id: 'step-4',
    label: 'Mastery Check',
    description: 'A final check to confirm your understanding before moving on',
    concept: focusConcept,
    targetDifficulty: 'medium',
    completed: false,
  })

  return {
    steps,
    focusConcept,
    generatedAt: Date.now(),
  }
}

// ─── Determine next recommended concept ──────────────────────

export function getNextRecommendation(masteryMap: MasteryMap): {
  concept: Concept
  reason: string
} {
  // Sort by mastery score ascending
  const sorted = CONCEPT_ORDER
    .map(c => ({ concept: c, score: masteryMap[c].score, status: getMasteryStatus(masteryMap[c].score) }))
    .sort((a, b) => a.score - b.score)

  const weakest = sorted[0]
  const conceptLabels: Record<Concept, string> = {
    'basic-concepts': 'Basic Concepts',
    'trig-ratios': 'Trigonometric Ratios',
    'standard-values': 'Standard Values',
    identities: 'Trigonometric Identities',
    applications: 'Applications',
  }

  const label = conceptLabels[weakest.concept]

  if (weakest.status === 'mastered') {
    return {
      concept: weakest.concept,
      reason: 'All concepts are mastered! Continue with advanced practice to maintain sharpness.',
    }
  }

  return {
    concept: weakest.concept,
    reason: `Your understanding of ${label} is at ${weakest.score}% (${weakest.status.toUpperCase()}). EduSense recommends focusing here next.`,
  }
}
