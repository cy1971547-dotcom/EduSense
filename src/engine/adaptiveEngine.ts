import type {
  AdaptationEvent,
  AdaptationEventType,
  Concept,
  Difficulty,
  MasteryMap,
  Question,
  SessionState,
} from '@/types'
import { ALL_QUESTIONS } from '@/data/questions'
import { updateMastery } from './masteryEngine'

// ============================================================
// Adaptive Engine — determines difficulty, selects questions,
// tracks consecutive streaks, triggers remediation
// ============================================================

const CONSECUTIVE_CORRECT_THRESHOLD = 2   // → increase difficulty
const CONSECUTIVE_INCORRECT_THRESHOLD = 2  // → decrease difficulty + remediation

export function createAdaptationEvent(
  questionNumber: number,
  question: Question,
  eventType: AdaptationEventType,
  description: string,
  masteryBefore?: number,
  masteryAfter?: number
): AdaptationEvent {
  return {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    questionNumber,
    questionId: question.id,
    concept: question.concept,
    difficulty: question.difficulty,
    eventType,
    description,
    masteryBefore,
    masteryAfter,
    timestamp: Date.now(),
  }
}

// ─── Next difficulty decision ─────────────────────────────────

export function getNextDifficulty(
  currentDifficulty: Difficulty,
  consecutiveCorrect: number,
  consecutiveIncorrect: number
): { difficulty: Difficulty; changed: boolean; direction: 'up' | 'down' | 'same' } {
  if (consecutiveCorrect >= CONSECUTIVE_CORRECT_THRESHOLD) {
    if (currentDifficulty === 'easy') return { difficulty: 'medium', changed: true, direction: 'up' }
    if (currentDifficulty === 'medium') return { difficulty: 'hard', changed: true, direction: 'up' }
    return { difficulty: 'hard', changed: false, direction: 'same' }
  }
  if (consecutiveIncorrect >= CONSECUTIVE_INCORRECT_THRESHOLD) {
    if (currentDifficulty === 'hard') return { difficulty: 'medium', changed: true, direction: 'down' }
    if (currentDifficulty === 'medium') return { difficulty: 'easy', changed: true, direction: 'down' }
    return { difficulty: 'easy', changed: false, direction: 'same' }
  }
  return { difficulty: currentDifficulty, changed: false, direction: 'same' }
}

// ─── Select next question ─────────────────────────────────────

export function selectNextQuestion(
  concept: Concept,
  difficulty: Difficulty,
  usedIds: string[]
): Question | null {
  // Try the exact concept + difficulty first
  const candidates = ALL_QUESTIONS.filter(
    q => q.concept === concept && q.difficulty === difficulty && !usedIds.includes(q.id)
  )
  if (candidates.length > 0) {
    return candidates[Math.floor(Math.random() * candidates.length)]
  }

  // Fallback: same concept, any difficulty
  const fallback = ALL_QUESTIONS.filter(
    q => q.concept === concept && !usedIds.includes(q.id)
  )
  if (fallback.length > 0) {
    return fallback[Math.floor(Math.random() * fallback.length)]
  }

  // Last resort: repeat an earlier question in same concept
  const anyForConcept = ALL_QUESTIONS.filter(q => q.concept === concept)
  if (anyForConcept.length > 0) {
    return anyForConcept[Math.floor(Math.random() * anyForConcept.length)]
  }

  return null
}

// ─── Process an answer ────────────────────────────────────────

export interface AnswerProcessResult {
  updatedSession: SessionState
  newEvents: AdaptationEvent[]
  remediationTriggered: boolean
}

export function processAnswer(
  session: SessionState,
  selectedAnswer: string,
  masteryMap: MasteryMap
): AnswerProcessResult {
  const current = session.activities[session.currentIndex]
  const question = current.question
  const correct = selectedAnswer === question.correctAnswer
  const questionNumber = session.currentIndex + 1

  const masteryBefore = masteryMap[question.concept].score
  const updatedConceptMastery = updateMastery(
    masteryMap[question.concept],
    question.difficulty,
    correct
  )
  const masteryAfter = updatedConceptMastery.score

  const newEvents: AdaptationEvent[] = []

  // 1. Record the answer event
  newEvents.push(createAdaptationEvent(
    questionNumber,
    question,
    correct ? 'correct' : 'incorrect',
    correct
      ? `Answered correctly — mastery increased from ${masteryBefore} to ${masteryAfter}`
      : `Incorrect answer — mastery adjusted from ${masteryBefore} to ${masteryAfter}`,
    masteryBefore,
    masteryAfter
  ))

  // 2. Mastery update event
  if (masteryBefore !== masteryAfter) {
    newEvents.push(createAdaptationEvent(
      questionNumber,
      question,
      'mastery-updated',
      `Mastery updated: ${masteryBefore}% → ${masteryAfter}%`,
      masteryBefore,
      masteryAfter
    ))
  }

  // 3. Update streaks
  const newConsecutiveCorrect = correct ? session.consecutiveCorrect + 1 : 0
  const newConsecutiveIncorrect = correct ? 0 : session.consecutiveIncorrect + 1

  // 4. Difficulty adaptation
  const { difficulty: nextDifficulty, changed: difficultyChanged, direction } = getNextDifficulty(
    session.currentDifficulty,
    newConsecutiveCorrect,
    newConsecutiveIncorrect
  )

  let remediationTriggered = false

  if (difficultyChanged) {
    if (direction === 'up') {
      newEvents.push(createAdaptationEvent(
        questionNumber,
        question,
        'difficulty-increased',
        `${newConsecutiveCorrect} consecutive correct answers — difficulty increased to ${nextDifficulty}`,
        masteryBefore,
        masteryAfter
      ))
    } else if (direction === 'down') {
      newEvents.push(createAdaptationEvent(
        questionNumber,
        question,
        'difficulty-decreased',
        `${newConsecutiveIncorrect} consecutive incorrect answers — difficulty adjusted to ${nextDifficulty}`,
        masteryBefore,
        masteryAfter
      ))

      if (newConsecutiveIncorrect >= CONSECUTIVE_INCORRECT_THRESHOLD) {
        remediationTriggered = true
        newEvents.push(createAdaptationEvent(
          questionNumber,
          question,
          'remediation-triggered',
          'Knowledge gap detected — inserting targeted reinforcement questions',
          masteryBefore,
          masteryAfter
        ))
        newEvents.push(createAdaptationEvent(
          questionNumber,
          question,
          'concept-gap-detected',
          `Concept gap detected in ${question.concept} — EduSense will focus on foundational questions`,
          masteryBefore,
          masteryAfter
        ))
      }
    }
  }

  // 5. Recovery detection
  if (correct && session.consecutiveIncorrect > 0 && newConsecutiveCorrect === 1) {
    newEvents.push(createAdaptationEvent(
      questionNumber,
      question,
      'recovery-detected',
      'Concept recovery detected — student is responding to targeted practice',
      masteryBefore,
      masteryAfter
    ))
  }

  // 6. Update activity as answered
  const updatedActivities = session.activities.map((act, i) =>
    i === session.currentIndex
      ? { ...act, answered: true, selectedAnswer, correct }
      : act
  )

  const updatedSession: SessionState = {
    ...session,
    activities: updatedActivities,
    consecutiveCorrect: newConsecutiveCorrect,
    consecutiveIncorrect: newConsecutiveIncorrect,
    currentDifficulty: nextDifficulty,
    adaptationEvents: [...session.adaptationEvents, ...newEvents],
  }

  return { updatedSession, newEvents, remediationTriggered }
}

// ─── Compute initial difficulty for session (based on mastery) ──

export function getStartingDifficulty(masteryScore: number): Difficulty {
  if (masteryScore >= 70) return 'medium'
  if (masteryScore >= 50) return 'easy'
  return 'easy'
}

// ─── Build initial session activity queue ─────────────────────

export function buildSessionActivities(
  concept: Concept,
  masteryMap: MasteryMap,
  targetCount = 7
): Question[] {
  const startDifficulty = getStartingDifficulty(masteryMap[concept].score)
  const used: string[] = []
  const questions: Question[] = []
  let currentDifficulty: Difficulty = startDifficulty
  let consecutive = 0

  while (questions.length < targetCount) {
    const q = selectNextQuestion(concept, currentDifficulty, used)
    if (!q) break

    questions.push(q)
    used.push(q.id)
    consecutive++

    // Simulate approximate difficulty progression for pre-building queue
    // (real adaptation happens during the session)
    if (consecutive >= 2 && currentDifficulty === 'easy') {
      currentDifficulty = 'medium'
      consecutive = 0
    } else if (consecutive >= 2 && currentDifficulty === 'medium') {
      // Keep medium for variety
      consecutive = 0
    }
  }

  return questions
}
