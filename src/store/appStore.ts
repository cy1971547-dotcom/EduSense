import type {
  AppState,
  DiagnosticResult,
  LearningPath,
  MasteryMap,
  SessionResult,
} from '@/types'
import { createInitialMasteryMap } from '@/engine/masteryEngine'

// ============================================================
// EduSense App State — localStorage persistence
// ============================================================

const STORAGE_KEY = 'edusense_state_v1'

export function createInitialAppState(): AppState {
  return {
    masteryMap: createInitialMasteryMap(),
    diagnosticResult: undefined,
    currentPath: undefined,
    sessionHistory: [],
    lastSessionResult: undefined,
    resetCount: 0,
    subtopicProgress: {},
    questionAttempts: [],
    sessionSummaries: [],
    mistakePatterns: [],
    studyPlanLastGenerated: undefined,
    totalTimeSpentMinutes: 0,
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialAppState()
    const parsed = JSON.parse(raw) as AppState
    // Ensure all fields are present (for version compatibility)
    return {
      ...createInitialAppState(),
      ...parsed,
    }
  } catch {
    return createInitialAppState()
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage unavailable — silent failure, app continues
  }
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY)
}

// ─── Convenience updaters ─────────────────────────────────────

export function persistDiagnosticResult(
  state: AppState,
  result: DiagnosticResult
): AppState {
  const next: AppState = {
    ...state,
    diagnosticResult: result,
    masteryMap: result.masteryMap,
  }
  saveState(next)
  return next
}

export function persistLearningPath(
  state: AppState,
  path: LearningPath
): AppState {
  const next: AppState = { ...state, currentPath: path }
  saveState(next)
  return next
}

export function persistSessionResult(
  state: AppState,
  result: SessionResult,
  updatedMastery: MasteryMap
): AppState {
  const next: AppState = {
    ...state,
    masteryMap: updatedMastery,
    lastSessionResult: result,
    sessionHistory: [...state.sessionHistory, result],
  }
  saveState(next)
  return next
}

export function resetAppState(): AppState {
  clearState()
  const fresh = createInitialAppState()
  fresh.resetCount = 0
  return fresh
}
