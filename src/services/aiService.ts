import type { TutorRequest, TutorResponse } from '@/types'
import {
  getFallbackHint,
  getFallbackExplanation,
  getFallbackExample,
} from '@/data/fallbackContent'

// ============================================================
// AI Service — Gemini proxy integration with fallback
// ============================================================

const PROXY_URL = '/api/tutor'
const TIMEOUT_MS = 8000

async function callGeminiProxy(request: TutorRequest): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const res = await fetch(PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: controller.signal,
    })
    clearTimeout(timer)

    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json() as { text: string }
    return data.text
  } finally {
    clearTimeout(timer)
  }
}

export async function getTutorResponse(
  request: TutorRequest
): Promise<TutorResponse> {
  try {
    const text = await callGeminiProxy(request)
    return { text, source: 'gemini' }
  } catch {
    // Gemini unavailable — use local fallback content
    const text = buildFallbackResponse(request)
    return { text, source: 'fallback' }
  }
}

function buildFallbackResponse(request: TutorRequest): string {
  switch (request.mode) {
    case 'hint':
      return getFallbackHint(request.concept, request.difficulty)
    case 'explain':
      return getFallbackExplanation(request.concept)
    case 'example':
      return getFallbackExample(request.concept)
    default:
      return getFallbackHint(request.concept, request.difficulty)
  }
}
