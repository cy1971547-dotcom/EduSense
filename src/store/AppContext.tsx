import React, { createContext, useContext, useReducer, useEffect } from 'react'
import type {
  AppState,
  DiagnosticResult,
  LearningPath,
  MasteryMap,
  SessionResult,
  SubTopicProgress,
  QuestionAttempt,
  SessionSummary,
  MistakePattern,
  Concept,
} from '@/types'
import { loadState, saveState, resetAppState } from './appStore'

type AppAction =
  | { type: 'SET_DIAGNOSTIC_RESULT'; payload: DiagnosticResult }
  | { type: 'SET_LEARNING_PATH'; payload: LearningPath }
  | { type: 'COMPLETE_SESSION'; payload: { result: SessionResult; masteryMap: MasteryMap } }
  | { type: 'MARK_LESSON_COMPLETE'; payload: { subtopicId: string; lessonId: string } }
  | { type: 'SAVE_SUBTOPIC_SCORE'; payload: { subtopicId: string; score: number; isDiagnostic?: boolean } }
  | { type: 'RECORD_ATTEMPT'; payload: QuestionAttempt }
  | { type: 'ADD_SESSION_SUMMARY'; payload: SessionSummary }
  | { type: 'ADD_TIME'; payload: number }
  | { type: 'RESET' }

// ─── Misconception detection ──────────────────────────────────

const MISCONCEPTION_MAP: Partial<Record<Concept, string>> = {
  'basic-concepts': 'Confusing which side is opposite vs adjacent',
  'trig-ratios': 'Mixing up sin and cos, or forgetting to identify the reference angle first',
  'standard-values': 'Mixing up sin/cos values at 30° and 60°',
  identities: 'Not recognizing when to apply the Pythagorean identity',
  applications: 'Incorrect setup of the right triangle from the word problem',
}

function updateMistakePatterns(
  patterns: MistakePattern[],
  attempt: QuestionAttempt
): MistakePattern[] {
  if (attempt.correct) return patterns
  const existing = patterns.find(p => p.concept === attempt.concept)
  if (existing) {
    return patterns.map(p =>
      p.concept === attempt.concept
        ? {
            ...p,
            frequency: p.frequency + 1,
            lastSeen: attempt.timestamp,
            questionTypes: [...new Set([...p.questionTypes, attempt.difficulty])],
          }
        : p
    )
  }
  return [
    ...patterns,
    {
      concept: attempt.concept,
      frequency: 1,
      lastSeen: attempt.timestamp,
      questionTypes: [attempt.difficulty],
      likelyMisconception: MISCONCEPTION_MAP[attempt.concept] ?? 'Review the fundamentals of this concept',
    },
  ]
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_DIAGNOSTIC_RESULT':
      return { ...state, diagnosticResult: action.payload, masteryMap: action.payload.masteryMap }
    case 'SET_LEARNING_PATH':
      return { ...state, currentPath: action.payload }
    case 'COMPLETE_SESSION': {
      const { result, masteryMap } = action.payload
      return { ...state, masteryMap, lastSessionResult: result, sessionHistory: [...state.sessionHistory, result] }
    }
    case 'MARK_LESSON_COMPLETE': {
      const { subtopicId, lessonId } = action.payload
      const existing = state.subtopicProgress?.[subtopicId] ?? {
        subtopicId, started: true, completed: false, completedLessons: []
      }
      const updated: SubTopicProgress = {
        ...existing,
        started: true,
        completedLessons: existing.completedLessons.includes(lessonId)
          ? existing.completedLessons
          : [...existing.completedLessons, lessonId],
      }
      return { ...state, subtopicProgress: { ...state.subtopicProgress, [subtopicId]: updated } }
    }
    case 'SAVE_SUBTOPIC_SCORE': {
      const { subtopicId, score, isDiagnostic } = action.payload
      const existing = state.subtopicProgress?.[subtopicId] ?? {
        subtopicId, started: true, completed: false, completedLessons: []
      }
      const updated: SubTopicProgress = {
        ...existing,
        started: true,
        ...(isDiagnostic ? { diagnosticScore: score } : { score, completed: score >= 80 }),
      }
      return { ...state, subtopicProgress: { ...state.subtopicProgress, [subtopicId]: updated } }
    }
    case 'RECORD_ATTEMPT':
      return {
        ...state,
        questionAttempts: [...(state.questionAttempts ?? []), action.payload],
        mistakePatterns: updateMistakePatterns(state.mistakePatterns ?? [], action.payload),
      }
    case 'ADD_SESSION_SUMMARY':
      return {
        ...state,
        sessionSummaries: [...(state.sessionSummaries ?? []), action.payload],
      }
    case 'ADD_TIME':
      return {
        ...state,
        totalTimeSpentMinutes: (state.totalTimeSpentMinutes ?? 0) + action.payload,
      }
    case 'RESET':
      return resetAppState()
    default:
      return state
  }
}

interface AppContextValue {
  state: AppState
  dispatch: React.Dispatch<AppAction>
  setDiagnosticResult: (result: DiagnosticResult) => void
  setLearningPath: (path: LearningPath) => void
  completeSession: (result: SessionResult, masteryMap: MasteryMap) => void
  markLessonComplete: (subtopicId: string, lessonId: string) => void
  saveSubTopicScore: (subtopicId: string, score: number, isDiagnostic?: boolean) => void
  recordAttempt: (attempt: QuestionAttempt) => void
  addSessionSummary: (summary: SessionSummary) => void
  addTime: (minutes: number) => void
  reset: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)
  useEffect(() => { saveState(state) }, [state])

  return (
    <AppContext.Provider value={{
      state, dispatch,
      setDiagnosticResult: r => dispatch({ type: 'SET_DIAGNOSTIC_RESULT', payload: r }),
      setLearningPath: p => dispatch({ type: 'SET_LEARNING_PATH', payload: p }),
      completeSession: (r, m) => dispatch({ type: 'COMPLETE_SESSION', payload: { result: r, masteryMap: m } }),
      markLessonComplete: (s, l) => dispatch({ type: 'MARK_LESSON_COMPLETE', payload: { subtopicId: s, lessonId: l } }),
      saveSubTopicScore: (s, score, isDiag) => dispatch({ type: 'SAVE_SUBTOPIC_SCORE', payload: { subtopicId: s, score, isDiagnostic: isDiag } }),
      recordAttempt: a => dispatch({ type: 'RECORD_ATTEMPT', payload: a }),
      addSessionSummary: s => dispatch({ type: 'ADD_SESSION_SUMMARY', payload: s }),
      addTime: m => dispatch({ type: 'ADD_TIME', payload: m }),
      reset: () => dispatch({ type: 'RESET' }),
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
