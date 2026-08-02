// ============================================================
// EduSense — Core Type Definitions
// ============================================================

export type Concept =
  | 'basic-concepts'
  | 'trig-ratios'
  | 'standard-values'
  | 'identities'
  | 'applications'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type MasteryStatus = 'weak' | 'developing' | 'proficient' | 'mastered'

export type ActivityType =
  | 'multiple-choice'
  | 'mini-lesson'
  | 'guided-example'

// ─── Question / Activity ─────────────────────────────────────

export interface Question {
  id: string
  concept: Concept
  difficulty: Difficulty
  type: ActivityType
  question: string
  /** For mini-lesson, this is the lesson body (markdown-lite) */
  lessonContent?: string
  options: string[]
  correctAnswer: string
  hint: string
  explanation: string
}

// ─── Mastery ─────────────────────────────────────────────────

export interface ConceptMastery {
  concept: Concept
  score: number          // 0–100
  status: MasteryStatus
  questionsAttempted: number
  correctAnswers: number
}

export type MasteryMap = Record<Concept, ConceptMastery>

// ─── Diagnostic ──────────────────────────────────────────────

export interface DiagnosticAnswer {
  questionId: string
  concept: Concept
  difficulty: Difficulty
  correct: boolean
}

export interface DiagnosticResult {
  completed: boolean
  answers: DiagnosticAnswer[]
  masteryMap: MasteryMap
  completedAt: number
}

// ─── Adaptation ──────────────────────────────────────────────

export type AdaptationEventType =
  | 'correct'
  | 'incorrect'
  | 'difficulty-increased'
  | 'difficulty-decreased'
  | 'remediation-triggered'
  | 'mastery-updated'
  | 'concept-gap-detected'
  | 'recovery-detected'
  | 'session-started'
  | 'session-completed'

export interface AdaptationEvent {
  id: string
  questionNumber: number
  questionId: string
  concept: Concept
  difficulty: Difficulty
  eventType: AdaptationEventType
  description: string
  masteryBefore?: number
  masteryAfter?: number
  timestamp: number
}

// ─── Session ─────────────────────────────────────────────────

export interface SessionActivity {
  question: Question
  answered: boolean
  selectedAnswer?: string
  correct?: boolean
  hintsUsed: number
}

export interface SessionState {
  sessionId: string
  focusConcept: Concept
  activities: SessionActivity[]
  currentIndex: number
  currentDifficulty: Difficulty
  consecutiveCorrect: number
  consecutiveIncorrect: number
  adaptationEvents: AdaptationEvent[]
  masteryBefore: MasteryMap
  startedAt: number
  completed: boolean
}

export interface SessionResult {
  sessionId: string
  focusConcept: Concept
  masteryBefore: MasteryMap
  masteryAfter: MasteryMap
  adaptationEvents: AdaptationEvent[]
  questionsAttempted: number
  correctAnswers: number
  score: number              // 0–100
  completedAt: number
}

// ─── Learning Path ────────────────────────────────────────────

export interface PathStep {
  id: string
  label: string
  description: string
  concept: Concept
  targetDifficulty: Difficulty
  completed: boolean
}

export interface LearningPath {
  steps: PathStep[]
  focusConcept: Concept
  generatedAt: number
}

// ─── Sub-topic progress ───────────────────────────────────────

export interface SubTopicProgress {
  subtopicId: string
  started: boolean
  completed: boolean
  score?: number
  diagnosticScore?: number
  completedLessons: string[]
}

// ─── Student performance tracking ────────────────────────────

export interface QuestionAttempt {
  questionId: string
  concept: Concept
  difficulty: Difficulty
  correct: boolean
  timeSpentSeconds: number
  timestamp: number
  sessionId: string
}

export interface MistakePattern {
  concept: Concept
  frequency: number          // how many times wrong
  lastSeen: number           // timestamp
  questionTypes: string[]    // which kinds of questions keep going wrong
  likelyMisconception: string
}

export interface SessionSummary {
  sessionId: string
  date: number
  concept: Concept
  questionsAttempted: number
  correctAnswers: number
  accuracy: number           // 0-100
  masteryBefore: number
  masteryAfter: number
  timeSpentMinutes: number
}

// ─── App State (persisted to localStorage) ────────────────────

export interface AppState {
  masteryMap: MasteryMap
  diagnosticResult?: DiagnosticResult
  currentPath?: LearningPath
  sessionHistory: SessionResult[]
  lastSessionResult?: SessionResult
  resetCount: number
  subtopicProgress?: Record<string, SubTopicProgress>
  // New: rich tracking
  questionAttempts: QuestionAttempt[]
  sessionSummaries: SessionSummary[]
  mistakePatterns: MistakePattern[]
  studyPlanLastGenerated?: number
  totalTimeSpentMinutes: number
}

// ─── AI / Tutor ───────────────────────────────────────────────

export interface TutorRequest {
  concept: Concept
  currentMastery: number
  difficulty: Difficulty
  question: string
  studentAnswer?: string
  correctAnswer: string
  recentEvents: AdaptationEvent[]
  mode: 'hint' | 'explain' | 'example'
}

export interface TutorResponse {
  text: string
  source: 'gemini' | 'fallback'
}

// ─── Concept Metadata ────────────────────────────────────────

export interface ConceptInfo {
  id: Concept
  label: string
  shortLabel: string
  description: string
  dependencies: Concept[]
  color: string
}
