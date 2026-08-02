/**
 * EduSense — Minimal Gemini Proxy Server
 * Single endpoint that keeps the API key server-side only.
 *
 * Setup: copy .env.example → .env, add GEMINI_API_KEY
 * Run:   npm run dev
 */

import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT ?? 3001

// Simple in-memory cache — avoids duplicate Gemini calls for same question
const responseCache = new Map()
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

function getCacheKey(body) {
  return `${body.concept}__${body.mode}__${body.question?.slice(0, 60)}`
}

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, geminiConfigured: !!process.env.GEMINI_API_KEY })
})

app.post('/api/tutor', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'Gemini API key not configured' })

  // Check cache first
  const cacheKey = getCacheKey(req.body)
  const cached = responseCache.get(cacheKey)
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return res.json({ text: cached.text, cached: true })
  }

  const {
    concept,
    currentMastery,
    difficulty,
    question,
    studentAnswer,
    correctAnswer,
    recentEvents,
    mode,
    freeQuestion,
    lessonContext,
    // New: student history for personalization
    mistakePatterns,
    sessionSummaries,
    totalAttempts,
    overallAccuracy,
  } = req.body

  const conceptLabels = {
    'basic-concepts': 'Basic Concepts of Trigonometry',
    'trig-ratios': 'Trigonometric Ratios (sin, cos, tan)',
    'standard-values': 'Standard Trigonometric Values',
    identities: 'Trigonometric Identities',
    applications: 'Applications — Heights & Distances',
    'intro-right-triangles': 'Introduction to Trigonometry',
    'trig-ratios': 'Trigonometric Ratios',
    'specific-angles': 'Ratios of Specific Angles',
    'complementary-angles': 'Complementary Angle Ratios',
    'trig-identities': 'Trigonometric Identities',
    'heights-distances': 'Heights and Distances',
  }

  const modeInstructions = {
    hint: 'Give a helpful hint that guides without giving away the answer. Scaffold the thinking process step by step.',
    explain: freeQuestion
      ? 'Answer this student\'s specific question clearly and concisely at Class 10 level.'
      : 'Re-explain this concept using a completely different approach, analogy, or perspective.',
    example: 'Provide one clear, fully worked example at the appropriate difficulty level. Show each step.',
  }

  // Build student profile context from history
  let studentProfile = ''

  if (mistakePatterns && mistakePatterns.length > 0) {
    const topMistakes = mistakePatterns
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 2)
      .map(p => `${p.concept} (${p.frequency} mistakes: ${p.likelyMisconception})`)
      .join('; ')
    studentProfile += `\nKnown weak areas: ${topMistakes}`
  }

  if (totalAttempts > 0 && overallAccuracy !== undefined) {
    studentProfile += `\nOverall: ${totalAttempts} questions attempted, ${overallAccuracy}% accuracy`
  }

  if (sessionSummaries && sessionSummaries.length > 0) {
    const recent = sessionSummaries[sessionSummaries.length - 1]
    if (recent) {
      studentProfile += `\nLast session: ${recent.accuracy}% accuracy on ${recent.concept}`
    }
  }

  const prompt = `You are EduSense, a personalised AI tutor for a Class 10 student learning trigonometry in India (NCERT curriculum).

Topic: ${conceptLabels[concept] ?? concept}
${lessonContext ? `Current lesson: "${lessonContext}"` : ''}
Student mastery: ${currentMastery}%
${studentProfile ? `\nStudent profile:${studentProfile}` : ''}
${question && !freeQuestion ? `\nQuestion: "${question}"` : ''}
${freeQuestion ? `\nStudent's question: "${question}"` : ''}
${studentAnswer ? `Student answered: "${studentAnswer}"` : ''}
${correctAnswer && !freeQuestion ? `Correct answer: "${correctAnswer}"` : ''}
${recentEvents?.length ? `\nRecent learning events:\n${recentEvents.slice(-3).map(e => `- ${e.description}`).join('\n')}` : ''}

Your task: ${modeInstructions[mode] ?? modeInstructions.explain}

Guidelines:
- Be warm, encouraging and concise (3-5 sentences max for hints, 4-6 for explanations)
- Speak like a real teacher, not a textbook
- Age-appropriate for a 15-16 year old Indian student
- If the student has a known weakness in this area, acknowledge it gently: "This is tricky — let's look at it differently"
- Never reveal the final answer when giving a hint
- If this is a free question, answer it directly and clearly
- Use simple notation (write "sin theta" not complex LaTeX)
- Reference Indian curriculum context where helpful (NCERT examples)
${studentProfile ? '- Personalise your response based on what you know about this student\'s patterns' : ''}`

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 280, temperature: 0.65 },
        }),
      }
    )

    if (!geminiRes.ok) {
      const err = await geminiRes.json()
      console.error('Gemini error:', err)
      return res.status(502).json({ error: 'Gemini request failed' })
    }

    const data = await geminiRes.json()
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''

    // Cache the response
    responseCache.set(cacheKey, { text: text.trim(), ts: Date.now() })

    return res.json({ text: text.trim() })
  } catch (err) {
    console.error('Proxy error:', err)
    return res.status(500).json({ error: 'Internal server error' })
  }
})

app.listen(PORT, () => {
  console.log(`\n🎓 EduSense Gemini proxy running on http://localhost:${PORT}`)
  console.log(`   Gemini API: ${process.env.GEMINI_API_KEY ? '✓ configured' : '✗ not configured (fallback mode)'}`)
})
