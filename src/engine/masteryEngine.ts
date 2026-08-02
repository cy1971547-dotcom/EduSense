import type {
  Concept,
  ConceptMastery,
  Difficulty,
  DiagnosticAnswer,
  MasteryMap,
  MasteryStatus,
} from '@/types'
import { CONCEPT_ORDER } from '@/data/concepts'

// ============================================================
// Mastery scoring constants
// ============================================================

const MASTERY_DELTA: Record<Difficulty, { correct: number; incorrect: number }> = {
  easy:   { correct: +5,  incorrect: -4 },
  medium: { correct: +7,  incorrect: -6 },
  hard:   { correct: +10, incorrect: -7 },
}

// Diagnostic starting mastery per concept (all unknown = 50 baseline pre-diagnostic)
export const DIAGNOSTIC_BASELINE = 50

// ─── Status from score ────────────────────────────────────────

export function getMasteryStatus(score: number): MasteryStatus {
  if (score >= 85) return 'mastered'
  if (score >= 70) return 'proficient'
  if (score >= 40) return 'developing'
  return 'weak'
}

export function getMasteryLabel(status: MasteryStatus): string {
  const labels: Record<MasteryStatus, string> = {
    weak: 'WEAK',
    developing: 'DEVELOPING',
    proficient: 'PROFICIENT',
    mastered: 'MASTERED',
  }
  return labels[status]
}

// ─── Initial mastery map ──────────────────────────────────────

export function createInitialMasteryMap(): MasteryMap {
  const map = {} as MasteryMap
  for (const concept of CONCEPT_ORDER) {
    map[concept] = {
      concept,
      score: DIAGNOSTIC_BASELINE,
      status: getMasteryStatus(DIAGNOSTIC_BASELINE),
      questionsAttempted: 0,
      correctAnswers: 0,
    }
  }
  return map
}

// ─── Update mastery from a single answer ─────────────────────

export function updateMastery(
  current: ConceptMastery,
  difficulty: Difficulty,
  correct: boolean
): ConceptMastery {
  const delta = correct
    ? MASTERY_DELTA[difficulty].correct
    : MASTERY_DELTA[difficulty].incorrect

  const newScore = Math.max(0, Math.min(100, current.score + delta))
  return {
    ...current,
    score: newScore,
    status: getMasteryStatus(newScore),
    questionsAttempted: current.questionsAttempted + 1,
    correctAnswers: correct ? current.correctAnswers + 1 : current.correctAnswers,
  }
}

// ─── Calculate mastery from diagnostic answers ────────────────

export function calculateDiagnosticMastery(answers: DiagnosticAnswer[]): MasteryMap {
  // Group answers by concept
  const byConcetp: Record<string, DiagnosticAnswer[]> = {}
  for (const a of answers) {
    if (!byConcetp[a.concept]) byConcetp[a.concept] = []
    byConcetp[a.concept].push(a)
  }

  const map = createInitialMasteryMap()

  for (const concept of CONCEPT_ORDER) {
    const conceptAnswers = byConcetp[concept] ?? []
    if (conceptAnswers.length === 0) continue

    // Start with a neutral base for diagnostic scoring
    let score = 0
    let totalWeight = 0

    for (const answer of conceptAnswers) {
      const weights: Record<Difficulty, number> = { easy: 1, medium: 1.5, hard: 2 }
      const weight = weights[answer.difficulty]
      totalWeight += weight

      if (answer.correct) {
        // Max partial score per difficulty
        const maxScores: Record<Difficulty, number> = { easy: 25, medium: 35, hard: 50 }
        score += maxScores[answer.difficulty] * weight
      }
    }

    // Normalize to 0–100
    const maxPossible = totalWeight * 50 // rough max
    const rawScore = Math.min(100, Math.round((score / maxPossible) * 100))

    // Map: 0 correct → 0-25, 1 of 2 correct → 40-60, all correct → 70-100
    const correctCount = conceptAnswers.filter(a => a.correct).length
    const total = conceptAnswers.length

    let finalScore: number
    if (correctCount === 0) {
      finalScore = Math.min(rawScore, 30)
    } else if (correctCount === total) {
      finalScore = Math.max(70, rawScore)
      // Hard questions push mastery higher
      if (conceptAnswers.some(a => a.difficulty === 'hard' && a.correct)) {
        finalScore = Math.min(100, finalScore + 15)
      }
    } else {
      // Partial: scale between 35 and 69
      finalScore = 35 + Math.round((rawScore / 100) * 34)
    }

    finalScore = Math.max(0, Math.min(100, finalScore))

    map[concept as Concept] = {
      concept: concept as Concept,
      score: finalScore,
      status: getMasteryStatus(finalScore),
      questionsAttempted: total,
      correctAnswers: correctCount,
    }
  }

  return map
}

// ─── Overall mastery (weighted average) ───────────────────────

export function getOverallMastery(masteryMap: MasteryMap): number {
  const scores = CONCEPT_ORDER.map(c => masteryMap[c].score)
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
}

// ─── Find weakest concept ─────────────────────────────────────

export function getWeakestConcept(masteryMap: MasteryMap): Concept {
  return CONCEPT_ORDER.reduce((weakest, concept) => {
    return masteryMap[concept].score < masteryMap[weakest].score ? concept : weakest
  }, CONCEPT_ORDER[0])
}

// ─── Find strongest concept ───────────────────────────────────

export function getStrongestConcept(masteryMap: MasteryMap): Concept {
  return CONCEPT_ORDER.reduce((strongest, concept) => {
    return masteryMap[concept].score > masteryMap[strongest].score ? concept : strongest
  }, CONCEPT_ORDER[0])
}

// ─── Generate human-readable insight ─────────────────────────

export function generateInsight(masteryMap: MasteryMap): string {
  const weakest = getWeakestConcept(masteryMap)
  const strongest = getStrongestConcept(masteryMap)
  const weakInfo = masteryMap[weakest]
  const strongInfo = masteryMap[strongest]

  const conceptLabels: Record<Concept, string> = {
    'basic-concepts': 'basic concepts',
    'trig-ratios': 'trigonometric ratios',
    'standard-values': 'standard values',
    identities: 'trigonometric identities',
    applications: 'applications',
  }

  if (weakest === strongest) {
    return `Your understanding across all concepts is relatively balanced. Focus on ${conceptLabels[weakest]} to advance further.`
  }

  const weakLabel = conceptLabels[weakest]
  const strongLabel = conceptLabels[strongest]

  if (weakInfo.score < 40) {
    return `EduSense detected that you understand ${strongLabel} well but need more support with ${weakLabel}.`
  } else if (weakInfo.score < 70) {
    return `You have a solid foundation in ${strongLabel}. Strengthening your ${weakLabel} skills will complete the picture.`
  } else {
    return `You're performing well overall. A little more practice on ${weakLabel} will get you to mastery.`
  }
}

// ─── Generate recommendation reason ──────────────────────────

export function generateRecommendationReason(
  masteryMap: MasteryMap,
  focusConcept: Concept
): string {
  const m = masteryMap[focusConcept]
  const correct = m.correctAnswers
  const total = m.questionsAttempted

  if (total === 0) return `EduSense has not yet measured your ${focusConcept} understanding and wants to establish a baseline.`

  const labels: Record<Concept, string> = {
    'basic-concepts': 'basic concept',
    'trig-ratios': 'trigonometric ratio',
    'standard-values': 'standard value',
    identities: 'identity',
    applications: 'application',
  }

  const label = labels[focusConcept]

  return `You answered ${correct} of ${total} ${label} question${total !== 1 ? 's' : ''} correctly (${m.score}% mastery). EduSense is prioritizing this area because it has the most room to grow.`
}
