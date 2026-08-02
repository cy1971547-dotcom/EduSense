    # EduSense — Project Handoff Document

> **Handoff generated:** August 2, 2026
> **Project status:** Active development — hackathon prototype, working end-to-end
> **Git status:** Not verified (no .git directory detected in workspace root)
> **Uncommitted changes:** Unknown — no git available to check

---

## 1. PROJECT OVERVIEW

**Product name:** EduSense
**Tagline:** "Learning that understands you."

**Problem being solved:**
Every student learns differently, has different knowledge gaps, and progresses at a different pace. Current education platforms provide substantially identical content to all learners regardless of individual understanding.

**Target users:** Secondary school students (Class 10, 11, 12) in India — NCERT curriculum.

**Core value proposition:**
EduSense diagnoses concept-level understanding, creates a personalized learning path, teaches through interactive lessons, continuously measures performance, adapts difficulty and content, and updates the student's learning path in real time.

**What makes EduSense different:**
- Concept-level mastery scoring (not just a total score)
- Deterministic adaptive engine that changes difficulty based on streaks
- Transparent adaptation — every decision is logged and shown to the student
- AI tutor that receives the student's history and mistakes — not a generic chatbot
- 80% progression gate — students cannot advance without demonstrating mastery

**CRITICAL PRINCIPLE — EduSense is NOT a chatbot:**
The primary UX is a structured guided learning journey (like Duolingo's interaction philosophy):
learn → interact → answer → receive feedback → adapt → continue
AI/Gemini appears contextually (hints, explanations, slide questions) but is NOT the main interface.
There is no permanent chat window. Do not redesign EduSense into a chat-first product.

---

## 2. HACKATHON CONTEXT

This is a time-critical hackathon prototype. It is NOT production-ready.

**Judging criteria:**
- Problem Clarity — 25%
- Evidence — 20%
- Prototype — 25%
- Feasibility — 15%
- Communication — 15%

**Submission requires:** working prototype, one-page summary, pitch materials.

**Key constraints:**
- One developer, one day originally — now extended
- Reliability and demo quality are MORE important than feature count
- Avoid unnecessary production infrastructure (no Firebase, no databases, no auth)
- localStorage is intentional for this prototype — do not introduce cloud storage
- The Gemini proxy (server/index.js) is intentionally minimal — do not expand it
- If choosing between sophisticated-but-fragile vs simple-but-reliable, always choose reliable

---

## 3. ORIGINAL PRODUCT STRATEGY — THE CORE LOOP

```
Diagnostic
  ↓
Identify knowledge gaps (concept-level, not just overall score)
  ↓
Knowledge Map / Learning DNA
  ↓
Personalized learning path (weakest concepts first)
  ↓
Guided learning session (interactive lessons + practice)
  ↓
Measure performance (correct/incorrect per question)
  ↓
Adapt difficulty/content (engine, not AI)
  ↓
Update mastery scores
  ↓
Update learning path
  ↓
Recommend next best step
  ↓
Repeat
```

This architecture was chosen because:
1. Pedagogical decisions (mastery, difficulty, path) are deterministic and auditable
2. Gemini handles only language generation — it cannot break the learning loop
3. The adaptation is transparent — judges can see exactly why each decision was made
4. The experience works completely offline/without Gemini

---

## 4. CURRENT IMPLEMENTATION — WHAT ACTUALLY EXISTS

### COMPLETE ✅

**Curriculum navigation:**
- Welcome screen → Classes (10, 11, 12) → Subjects → Chapters
- Class 10 Maths → All 13 chapters listed; only Trigonometry is active
- All other chapters show locked/Coming Soon state — they do NOT crash

**Diagnostic (two versions):**
- `/diagnostic` — Original 10-question cross-concept diagnostic → produces MasteryMap
- `/trigonometry/:subtopicId/diagnostic` — Per-subtopic diagnostic (5 questions per subtopic)
- Both record QuestionAttempts for analytics

**Learning Map (`/map`):**
- Shows Knowledge Map visualization (zigzag SVG concept hierarchy)
- Shows concept mastery scores and status badges
- PersonalizedTutorCard — opens automatically after diagnostic with personalized greeting
- Weak concepts listed as selectable path items with "Start Lesson" button
- "Why this recommendation?" explainer using actual diagnostic data

**Trigonometry Chapter (`/trigonometry`):**
- 6 sub-topics defined in `src/data/trigonometry/subtopics.ts`
- Zigzag visual path showing all 6 sub-topic nodes with lock/available/complete states
- 80% progression gate enforced: sub-topic N+1 locks until sub-topic N scores ≥ 80%

**Sub-topic flow (`/trigonometry/:subtopicId`):**
- Step 1: Diagnostic test for that sub-topic
- Step 2: Lessons (sequential — each unlocks after previous is completed)
- Step 3: Final check test (80% required to mark sub-topic complete)

**Deep Lesson Page (`/trigonometry/:subtopicId/lesson/:lessonId`):**
- Section-by-section navigation (Previous / Next)
- Renders: heading, subheading, text, formula, example, tip, warning, table, diagram, interactive, summary, common-doubts
- SlideAskPanel on EVERY slide: 2-3 preset questions (per-slide, context-specific) + free-text Ask
- Preset doubts accordion at end of lesson
- Free-text "Ask anything" box at end powered by Gemini
- Marks lesson complete in AppState on finish

**LESSON CONTENT STATUS (PARTIALLY COMPLETE ⚠️):**
- Sub-topic 1 (intro-right-triangles): 4 lessons defined with full content
  - `what-is-trig` — COMPLETE with all sections
  - `right-triangle-anatomy` — COMPLETE with all sections
  - `pythagoras-theorem` — COMPLETE with all sections
  - `angle-types` — COMPLETE with all sections
- Sub-topics 2–6: Sub-topic definitions exist but lesson IDs point to lessons NOT YET in `lessonsIndex.ts`
  - Clicking these lessons will navigate to a page that immediately redirects back
  - This is a known gap — see Section 16

**Adaptive Learning Session (`/lesson`):**
- 7-question adaptive session for a selected concept
- Live difficulty pill showing current difficulty
- Mastery bar updating after each answer
- Adaptation events logged per answer
- AdaptationToast component exists but injection into LearnPage is PARTIAL (see Section 16)
- "How EduSense Adapted" modal (AdaptationLog) accessible during and after session
- Remediation question insertion when 2 consecutive wrong answers occur

**Results Page (`/results`):**
- Before/After mastery comparison per concept
- Session stats (questions, correct, accuracy)
- Updated Knowledge Map
- "How EduSense Adapted" button opens AdaptationLog modal
- Next recommendation with reason
- "Continue Learning" regenerates path and returns to map

**Analytics Dashboard (`/analytics`):**
- Radar chart (concept mastery across all 5)
- Accuracy trend line chart (session history)
- Per-concept breakdown: attempts, accuracy %, mastery, time spent
- Detected misconceptions with frequency and description
- Personalized insight banner using actual student data
- Falls back gracefully when no session data exists yet
- Uses diagnostic answers as seed data if no QuestionAttempts recorded yet

**Study Plan (`/study-plan`):**
- 7-day auto-generated daily plan from mastery scores
- Tasks prioritized: high (weakest), medium (second weakest), low (review strong)
- Each task has minutes, reason, priority label, direct link
- Today's plan highlighted with "Start Now" buttons
- Weekly summary stats

**AI Tutor — PersonalizedTutorCard:**
- Located on `/map` page, opens automatically after diagnostic
- Generates a personalized greeting using: weakest/strongest concept, mistake patterns, overall accuracy
- Sends student's full history (mistakePatterns, sessionSummaries, accuracy) to Gemini with every message
- Conversation is persistent within session

**AI Tutor — SlideAskPanel:**
- On every lesson slide
- 2-3 preset questions specific to that exact slide (mapped in `slideQuestions.ts`)
- Free text input for custom questions
- Resets when slide changes
- Sends student context to Gemini; falls back to local answers if unavailable

**AI Tutor — TutorPanel (in LearnPage):**
- Appears when student clicks "Need a hint?" during adaptive session
- Three modes: hint, explain, example
- Falls back to `fallbackContent.ts` if Gemini unavailable

**Gemini Proxy:**
- `server/index.js` — Express server on port 3001
- Single endpoint: POST /api/tutor
- Receives student history context for personalization
- Returns Gemini-generated text
- Handles 429 rate limits with 502 response; app catches and uses fallback

**localStorage persistence:**
- All AppState persisted via `src/store/appStore.ts`
- Key: `edusense_state_v1`
- Survives page refresh

**Reset Demo:**
- NavBar has Reset button (visible on all non-home pages)
- Clears localStorage, returns to Welcome screen
- Confirmation modal before reset

**Performance tracking:**
- `recordAttempt()` — wired in main Diagnostic page and SubTopicDiagnosticPage and LearnPage
- `addSessionSummary()` — wired in LearnPage finishSession()
- `updateMistakePatterns()` — auto-runs in AppContext reducer on each incorrect attempt

---

### PARTIALLY COMPLETE ⚠️

**AdaptationToast:**
- Component exists: `src/components/learning/AdaptationToast.tsx`
- Shows when difficulty increases/decreases/remediation triggers
- NOT YET wired into LearnPage to actually display — component exists but is not rendered
- The visible adaptation banner (inline text) IS wired in LearnPage

**Lesson content for sub-topics 2–6:**
- Sub-topic definitions exist (IDs, titles, lesson IDs)
- Lesson ID definitions are referenced but the actual LessonDef objects are NOT in `lessonsIndex.ts`
- Navigating to these lessons causes immediate redirect back to the sub-topic page

**Time tracking:**
- `addTime()` action exists in AppContext
- `totalTimeSpentMinutes` field exists in AppState
- NOT YET called anywhere — time data will always show 0

---

### NOT IMPLEMENTED ❌

- Lessons for sub-topics 2–6 (content not written)
- Time-per-session recording
- Vercel deployment (still local only)
- AdaptationToast rendering in LearnPage
- framer-motion animations (installed but not used)

---

## 5. CURRENT USER FLOW

### Path A — Main Adaptive Flow (original)
```
/ (Welcome)
  → /classes (ClassesPage)
  → /classes/class-10 (SubjectsPage)
  → /classes/class-10/maths (ChaptersPage)
  → /trigonometry (TrigonometryChapterPage) [from Trigonometry chapter click]
  → /trigonometry/:subtopicId (SubTopicPage)
  → /trigonometry/:subtopicId/diagnostic (SubTopicDiagnosticPage)
  → /trigonometry/:subtopicId/lesson/:lessonId (DeepLessonPage)
  → /trigonometry/:subtopicId/retest (RetestPage)
  → back to /trigonometry

OR from /classes/class-10/maths:
  → /diagnostic (Diagnostic — cross-concept 10-question)
  → /map (LearningMapPage — shows PersonalizedTutorCard + concept mastery)
  → /lesson (LearnPage — adaptive 7-question session)
  → /results (ResultsPage — before/after mastery)
  → /map (cycle continues)
```

### Persistent Navigation
- NavBar visible on all pages (except none — it's always shown)
- NavBar links: Analytics (`/analytics`), Study Plan (`/study-plan`), Reset Demo

---

## 6. TECH STACK

| Layer | Technology |
|---|---|
| Frontend framework | React 18 |
| Build tool | Vite 6 |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS 3.4 (custom design tokens) |
| Routing | React Router DOM v7 |
| State management | React Context + useReducer + localStorage |
| Charts | Recharts 2 (RadarChart, AreaChart) |
| Icons | Lucide React |
| Animations | CSS (Tailwind keyframes) — framer-motion installed but unused |
| Backend/proxy | Express 4 (Node.js, ES modules) |
| AI | Google Gemini 2.0 Flash via REST API |
| AI client | Native fetch (not @google/generative-ai SDK) |
| Storage | localStorage only — no database |
| Environment | dotenv |
| Dev runner | concurrently (runs Vite + Express together) |
| Utility | clsx, tailwind-merge |

---

## 7. PROJECT STRUCTURE

```
EduSense/
├── server/
│   └── index.js              # Gemini proxy — single POST /api/tutor endpoint
├── src/
│   ├── App.tsx               # Root — BrowserRouter + all routes
│   ├── main.tsx              # React entry point
│   ├── index.css             # Tailwind base + component classes (option-card etc.)
│   ├── types/
│   │   └── index.ts          # ALL TypeScript interfaces — read this first
│   ├── data/
│   │   ├── concepts.ts       # ConceptInfo, CONCEPT_ORDER, CONCEPTS map
│   │   ├── questions.ts      # ALL_QUESTIONS (30 items), DIAGNOSTIC_QUESTIONS
│   │   ├── curriculum.ts     # Class 10/11/12 → Subjects → Chapters structure
│   │   ├── fallbackContent.ts # Fallback hints/explanations when Gemini unavailable
│   │   ├── lessonContent.ts  # LessonContent for original 5 concepts (simple format)
│   │   └── trigonometry/
│   │       ├── subtopics.ts  # TRIG_SUBTOPICS — 6 sub-topic definitions
│   │       ├── lessons.ts    # Deep LessonDef objects (sub-topic 1 complete)
│   │       ├── lessonsIndex.ts # ALL_LESSONS map + getLesson() function
│   │       └── slideQuestions.ts # Per-slide preset questions for Ask panel
│   ├── engine/
│   │   ├── masteryEngine.ts  # Mastery calculation, thresholds, diagnostic scoring
│   │   ├── adaptiveEngine.ts # Difficulty logic, question selection, event creation
│   │   └── pathGenerator.ts # Learning path generation from MasteryMap
│   ├── store/
│   │   ├── AppContext.tsx     # React Context, reducer, all actions
│   │   └── appStore.ts       # localStorage load/save/reset
│   ├── services/
│   │   └── aiService.ts      # getTutorResponse() — calls proxy, handles fallback
│   ├── components/
│   │   ├── layout/
│   │   │   └── NavBar.tsx    # Sticky nav with Analytics/Plan/Reset links
│   │   ├── ui/               # Button, Card, Modal, MasteryBar, MasteryBadge, DifficultyPill
│   │   ├── learning/
│   │   │   ├── AdaptationLog.tsx      # Event log display (grouped by question)
│   │   │   ├── AdaptationToast.tsx    # Toast for adaptation events (EXISTS, not wired)
│   │   │   ├── ConceptNode.tsx        # Individual node in knowledge map
│   │   │   ├── KnowledgeMap.tsx       # SVG knowledge map visualization
│   │   │   ├── PersonalizedTutorCard.tsx # AI tutor with student memory
│   │   │   ├── SlideAskPanel.tsx      # Per-slide Q&A panel in lessons
│   │   │   ├── TutorPanel.tsx         # Hint/explain/example panel in adaptive session
│   │   │   └── ZigzagPath.tsx         # Visual subtopic path with nodes
│   │   └── diagrams/
│   │       ├── DiagramRenderer.tsx    # Maps diagram IDs to components
│   │       ├── RightTriangleDiagram.tsx
│   │       ├── TrigRatioDiagram.tsx
│   │       ├── StandardValuesDiagram.tsx # Interactive angle selector + bar chart
│   │       ├── PythagorasInteractive.tsx # Slider-based Pythagoras calculator
│   │       └── HeightDistanceDiagram.tsx
│   └── pages/
│       ├── Welcome.tsx               # Landing page
│       ├── ClassesPage.tsx           # Class 10/11/12 selection
│       ├── SubjectsPage.tsx          # Subjects within a class
│       ├── ChaptersPage.tsx          # Chapter list — Trigonometry active, rest locked
│       ├── TrigonometryChapterPage.tsx # 6-subtopic zigzag path
│       ├── SubTopicPage.tsx          # 3-step subtopic: diagnostic → lessons → retest
│       ├── SubTopicDiagnosticPage.tsx # Per-subtopic 5-question diagnostic
│       ├── DeepLessonPage.tsx        # Section-by-section lesson with SlideAskPanel
│       ├── Diagnostic.tsx            # Cross-concept 10-question diagnostic
│       ├── LearningMapPage.tsx       # Mastery map + PersonalizedTutorCard + path selection
│       ├── LearnPage.tsx             # Adaptive 7-question session
│       ├── GuidedLessonPage.tsx      # Lesson + practice (original simpler flow)
│       ├── RetestPage.tsx            # Post-lesson check test with before/after display
│       ├── ResultsPage.tsx           # Session results with adaptation log
│       ├── AnalyticsDashboard.tsx    # Charts, misconceptions, concept breakdown
│       └── StudyPlanPage.tsx         # 7-day personalized study plan
├── public/
│   └── favicon.svg
├── eco-tech-dashboard-DESIGN.md  # PRIMARY design reference — read before UI changes
├── .env.example                  # Template for environment config
├── .env                          # NEVER commit — contains GEMINI_API_KEY
├── .gitignore                    # Includes .env
├── tailwind.config.js            # Design tokens
├── vite.config.ts                # Path alias @/ → ./src, proxy /api → localhost:3001
└── README.md
```

---

## 8. DATA MODEL

### Core Types (src/types/index.ts)

**Concept** — union type: `'basic-concepts' | 'trig-ratios' | 'standard-values' | 'identities' | 'applications'`

**Difficulty** — `'easy' | 'medium' | 'hard'`

**MasteryStatus** — `'weak' | 'developing' | 'proficient' | 'mastered'`

**ConceptMastery** — `{ concept, score: 0-100, status, questionsAttempted, correctAnswers }`

**MasteryMap** — `Record<Concept, ConceptMastery>` — the central state object

**Question** — `{ id, concept, difficulty, type, question, options[], correctAnswer, hint, explanation }`

**DiagnosticResult** — `{ completed, answers: DiagnosticAnswer[], masteryMap, completedAt }`

**AdaptationEvent** — `{ id, questionNumber, questionId, concept, difficulty, eventType, description, masteryBefore?, masteryAfter?, timestamp }`

**SessionState** — live session: `{ sessionId, focusConcept, activities[], currentIndex, currentDifficulty, consecutiveCorrect, consecutiveIncorrect, adaptationEvents[], masteryBefore, startedAt, completed }`

**SessionResult** — completed session snapshot for storage

**LearningPath** — `{ steps: PathStep[], focusConcept, generatedAt }`

**SubTopicProgress** — `{ subtopicId, started, completed, score?, diagnosticScore?, completedLessons[] }`

**QuestionAttempt** — `{ questionId, concept, difficulty, correct, timeSpentSeconds, timestamp, sessionId }`

**MistakePattern** — `{ concept, frequency, lastSeen, questionTypes[], likelyMisconception }`

**SessionSummary** — `{ sessionId, date, concept, questionsAttempted, correctAnswers, accuracy, masteryBefore, masteryAfter, timeSpentMinutes }`

**AppState** — top-level persisted state (see src/types/index.ts for full definition)

### Curriculum Types (src/data/trigonometry/subtopics.ts)
**SubTopic** — `{ id, number, title, subtitle, description, estimatedHours, lessonIds[], requiredScoreToUnlock, color, icon }`

### Lesson Types (src/data/trigonometry/lessons.ts)
**LessonDef** — `{ id, subtopicId, number, title, subtitle, estimatedMinutes, sections: LessonSection[], practiceQuestionIds[] }`
**LessonSection** — `{ type: SectionType, content?, label?, diagramId?, tableData?, doubts?, formula?, formulaLabel?, interactiveId? }`

---

## 9. ADAPTIVE ENGINE — CRITICAL SECTION

**Source files:** `src/engine/masteryEngine.ts`, `src/engine/adaptiveEngine.ts`

### Mastery Scoring (masteryEngine.ts)

Initial baseline: all concepts start at 50% before diagnostic.

Mastery deltas per answer:
```
easy   correct: +5   incorrect: -4
medium correct: +7   incorrect: -6
hard   correct: +10  incorrect: -7
```
Mastery is clamped 0–100 at all times.

**Mastery thresholds (getMasteryStatus):**
- 0–39: WEAK
- 40–69: DEVELOPING
- 70–84: PROFICIENT
- 85–100: MASTERED

**Diagnostic scoring (calculateDiagnosticMastery):**
Weighted scoring: easy=1, medium=1.5, hard=2. Max scores: easy=25, medium=35, hard=50.
- 0 correct → score capped at 30
- All correct → score floored at 70 (hard question bonus: +15, max 100)
- Partial → scaled 35–69

### Consecutive Answer Logic (adaptiveEngine.ts)

Constants:
- `CONSECUTIVE_CORRECT_THRESHOLD = 2` → increase difficulty after 2 correct in a row
- `CONSECUTIVE_INCORRECT_THRESHOLD = 2` → decrease difficulty + trigger remediation after 2 wrong in a row

**getNextDifficulty():**
- 2+ consecutive correct: easy→medium, medium→hard, hard stays hard
- 2+ consecutive incorrect: hard→medium, medium→easy, easy stays easy
- Streaks reset on first answer in opposite direction

### Difficulty Adjustment
Handled in `processAnswer()` which:
1. Calculates new mastery (updateMastery)
2. Creates correct/incorrect event
3. Creates mastery-updated event
4. Updates streaks
5. Calls getNextDifficulty()
6. Creates difficulty-increased or difficulty-decreased event if changed
7. Creates remediation-triggered + concept-gap-detected events if 2+ wrong
8. Creates recovery-detected event if student answers correctly after incorrect streak
9. Returns updatedSession + newEvents + remediationTriggered flag

### Remediation
When remediationTriggered=true, LearnPage inserts an additional easy-difficulty question
by calling `selectNextQuestion(concept, 'easy', usedIds)` and appending it to the session.

### Progression Gate (80%)
Enforced in `TrigonometryChapterPage.tsx` and `SubTopicPage.tsx`:
- SubTopicProgress.score must be ≥ 80 for the NEXT sub-topic to become 'available'
- The engine doesn't enforce this — the UI checks it against stored SubTopicProgress

### Path Generation (pathGenerator.ts)
`generateLearningPath(masteryMap)` — finds weakest concept via `getWeakestConcept()`, creates 4 fixed PathSteps: Refresher → Guided Practice → Adaptive Challenge → Mastery Check. All steps reference the same focusConcept.

---

## 10. AI / GEMINI ARCHITECTURE

### Where Gemini IS used
1. SlideAskPanel — preset chips + free text per lesson slide
2. PersonalizedTutorCard — full conversation tutor on LearningMapPage
3. DeepLessonPage — "Ask anything" free text at lesson end
4. TutorPanel — hint/explain/example during adaptive session (via aiService.ts)

### Where Gemini is intentionally NOT used
- Mastery calculation — always deterministic engine
- Difficulty decisions — always deterministic engine
- Correct/incorrect evaluation — always string comparison
- Question selection — always deterministic engine
- Learning path generation — always deterministic engine
- Adaptation event creation — always deterministic engine
- Diagnostic scoring — always deterministic algorithm

### What is sent to Gemini (server/index.js)
Every request includes:
- concept, currentMastery, difficulty
- question text and mode (hint/explain/example)
- studentAnswer and correctAnswer (when applicable)
- recentEvents (last 3 adaptation events)
- lessonContext (lesson title if from lesson)
- mistakePatterns (student's recurring mistakes)
- sessionSummaries (past session history)
- totalAttempts, overallAccuracy
- freeQuestion flag (true for free-text ask)

### Fallback system
- `src/services/aiService.ts` — wraps all non-lesson Gemini calls with 8s timeout + catch
- On failure: returns from `fallbackContent.ts` (getFallbackHint, getFallbackExplanation, getFallbackExample)
- SlideAskPanel has its own inline fallback in FALLBACK_ANSWERS map
- PersonalizedTutorCard has inline fallback message
- App NEVER shows raw Gemini errors to the student

### Proxy architecture
- Frontend calls `/api/tutor` (Vite proxies to localhost:3001 in dev)
- `server/index.js` reads `process.env.GEMINI_API_KEY`
- Calls `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- Model: `gemini-2.0-flash`, max 280 tokens, temperature 0.65
- **NEVER write the API key in code or this document**
- Key is stored ONLY in `.env` file (gitignored)

### Rate limit behavior
- Gemini free tier hits 429 RESOURCE_EXHAUSTED after heavy use
- Server logs the error; returns 502 to frontend
- Frontend catches 502 and uses fallback content silently
- The adaptive learning session continues uninterrupted

---

## 11. ENVIRONMENT / RUNNING THE PROJECT

### Installation
```bash
cd "C:\Users\CHANDRAKANT\Downloads\EduSense"
npm install
```

### Environment setup
```bash
copy .env.example .env
# Edit .env and set:
# GEMINI_API_KEY=your_key_here
# PORT=3001  (optional, defaults to 3001)
```
Get a key at: https://aistudio.google.com/app/apikey

### Development
```bash
npm run dev
```
This starts BOTH:
- Vite dev server on http://localhost:5173 (frontend)
- Express proxy on http://localhost:3001 (Gemini)

### Frontend only (no AI features)
```bash
npm run dev:client
```

### Build for production
```bash
npm run build
# Output in dist/
```

### Ports
- Frontend: 5173
- Gemini proxy: 3001
- Vite proxies /api/* → localhost:3001 automatically (see vite.config.ts)

### Testing Gemini
```bash
curl http://localhost:3001/api/health
# Returns: {"ok":true,"geminiConfigured":true/false}
```

### Deployment notes
- Frontend: deploy `dist/` to Vercel (or any static host)
- Backend: `server/index.js` needs to be converted to `api/tutor.js` Vercel serverless function
- Set `GEMINI_API_KEY` in Vercel environment variables
- This conversion has NOT been done yet

---

## 12. DESIGN SYSTEM

**PRIMARY DESIGN REFERENCE:** `eco-tech-dashboard-DESIGN.md` in project root.
Read this file before making ANY significant visual changes.

The design is based on the Eco-Tech Dashboard Aura template (Neuform/Sakura DesignCode).
No Aura HTML file is available — only the design.md specification.

### PERMANENT RULE
> **Do not redesign EduSense into a generic AI-generated website.**

Explicitly avoid:
- Generic purple/blue gradients
- Neon glows or glowing AI imagery
- Random floating gradient blobs
- Glassmorphism everywhere
- Excessive giant headings or empty hero sections
- Every piece of information inside identical cards
- Random sparkle icons everywhere
- Fake futuristic dashboards
- Repetitive Bento-card layouts without purpose
- Generic "AI SaaS" visual language

The product must feel: intentionally designed, human, educational, approachable, modern, calm, polished.

### Colors (defined in tailwind.config.js)
```
primary:      #B6CC9D  (sage green — main CTA, accents)
primary-dark: #A1B887
accent:       #A1B887
bg-base:      #CED1C3  (page background — warm muted gray)
surface:      #191C21  (card background — near black)
surface-2:    #22272E
surface-3:    #2C3038
text-primary: #111827
text-secondary: #4B5563
text-muted:   #6B7280
border:       #8C9680

Mastery status:
weak:       #E07070  (red)
developing: #E8A855  (amber)
proficient: #7EC8A4  (green)
mastered:   #B6CC9D  (sage — same as primary)
```

### Typography
- Display/headings: Gloock (serif) — loaded from Google Fonts
- Body: Inter (system-ui fallback)
- Labels/mono/metadata: JetBrains Mono

### Border radius
- Cards: 32px (`rounded-card`)
- Controls/buttons: 31px (`rounded-control`)
- Pills/badges: 9999px (`rounded-pill`)

### Spacing
- Base: 8px, Gap: 16px, Card padding: 24px, Section: 80px

### Component patterns
- Cards: `bg-surface-2 border border-border/40 rounded-card shadow-card`
- Buttons: `bg-primary text-surface rounded-control` (primary)
- Option cards for quiz: class `option-card` defined in index.css
- Mastery colors use text/bg/border with status-named tokens

---

## 13. IMPORTANT PRODUCT DECISIONS — DO NOT REVERSE

1. **EduSense is a guided learning product, not chat-first.** Never make a chat window the dominant interface.
2. **The adaptive engine controls all pedagogical decisions.** Gemini must never decide mastery, difficulty, or what question comes next.
3. **Gemini is the language layer only** — hints, explanations, examples, free Q&A.
4. **Core experience must survive Gemini failure.** If Gemini is down/quota-exceeded, the app must continue working with fallback content.
5. **Mastery/adaptation must be based on actual interaction.** Do not hard-code mastery scores or fake personalization.
6. **Transparent adaptation is a key differentiator.** The AdaptationLog showing exactly what changed and why is critical for judges.
7. **Demo reliability > feature count.** A polished 5-screen flow beats 15 broken screens.
8. **localStorage is intentional.** Do not introduce Firebase, Supabase, or any cloud DB for the prototype.
9. **The 80% gate is a product decision.** Students must demonstrate mastery to advance — don't remove it.
10. **The diagnostic must produce meaningfully different results** for students who answer differently. Verify this before demo.

---

## 14. DEMO FLOW — RECOMMENDED LIVE DEMO

**Setup before demo:** Run `npm run dev`, open `http://localhost:5173`, click Reset Demo.

### Step-by-step demo script

1. **Welcome screen** — show EduSense tagline, click "Explore My Classes"
2. **Classes** — show 3 classes, note 10 is Active, 11/12 are Coming Soon
3. **Subjects** — click Class 10 → show Maths, Science, English, Social Science
4. **Chapters** — click Maths → show all 13 chapters, all locked except Trigonometry
5. **Click Trigonometry** → navigate to Trigonometry Chapter page
   - **WOW 1:** Show the zigzag path with 6 sub-topics, 80% gate explanation
6. **Click Sub-topic 1** → Sub-topic page → click Start Diagnostic
7. **Diagnostic** — answer first 2 questions CORRECTLY, last 3 WRONG
   - **WOW 2:** Scores are concept-specific (not just total) — show the result screen
8. **Sub-topic page** — show that Step 2 (Lessons) is now unlocked
9. **Start Lesson 1** (What is Trigonometry) — step through 3-4 slides
   - **WOW 3:** On any slide, click a preset question chip → Gemini answers instantly
   - Show that the question chips change on every slide
10. **Complete the lesson** → go to Step 3 (Final Test)
    - Answer mostly correctly to score 80%+
    - **WOW 4:** Show the Before/After mastery comparison
11. **Navigate to /map** → show Knowledge Map + PersonalizedTutorCard
    - **WOW 5:** Tutor greeting references the student's actual weak concept
    - Ask the tutor a question — show it references student history in the response
12. **Navigate to /analytics** — show radar chart, concept breakdown, misconception detection
    - **WOW 6:** Analytics populated from just the diagnostic — data is real, not fake
13. **Navigate to /study-plan** — show 7-day personalized plan
    - **WOW 7:** Plan references specific weak concepts with time estimates
14. **Go back, start a Learn session (/lesson)** — answer 2 correct then 2 wrong
    - **WOW 8:** Watch the visible adaptation banner appear when difficulty changes
    - Open "How EduSense Adapted" to show the full event log
15. **Reset Demo** — demonstrate clean reset works

### Key adaptation demo actions
To trigger difficulty increase: answer 2 questions correctly in a row
To trigger remediation: answer 2 questions incorrectly in a row
To see recovery: answer correctly after the streak of wrong answers

---

## 15. HOW EDUSENSE ADAPTED — FEATURE EXPLANATION

**Purpose:** Make EduSense's invisible intelligence visible to judges.

**Component:** `src/components/learning/AdaptationLog.tsx`
**Displayed in:** LearnPage modal (during session) + ResultsPage modal (after session)
**Button label:** "How EduSense Adapted"

**Event structure (AdaptationEvent):**
Each event has: questionNumber, concept, difficulty, eventType, description, masteryBefore, masteryAfter, timestamp

**Where events originate:** `src/engine/adaptiveEngine.ts → processAnswer()`
Events are created for: correct answer, incorrect answer, mastery-updated, difficulty-increased, difficulty-decreased, remediation-triggered, concept-gap-detected, recovery-detected

**How displayed:** Grouped by question number. Each group shows the question metadata and all events for that question with human-readable descriptions.

**CRITICAL CLARIFICATION:**
This is NOT an LLM chain-of-thought viewer.
It shows ONLY observable, rule-based system decisions:
- mastery changed
- difficulty changed
- concept prioritized
- remediation inserted
- recovery detected

Never expose hidden Gemini reasoning here. This feature works 100% without Gemini.

---

## 16. CURRENT KNOWN ISSUES

1. **AdaptationToast not rendered** — `AdaptationToast.tsx` component is built but not mounted in `LearnPage.tsx`. The inline adaptation banner (text only) is there, but the full toast is not showing. EASY FIX: Add state for lastAdaptationEvent, render `<AdaptationToast>` conditionally.

2. **Lessons 2–6 subtopic content missing** — Sub-topics 2–6 have `lessonIds` defined (e.g. `'soh-cah-toa'`, `'six-ratios'`) but these IDs are NOT in `src/data/trigonometry/lessonsIndex.ts`. Navigating to those lessons causes immediate redirect. Lesson content needs to be written and registered in `ALL_LESSONS`.

3. **Time tracking not wired** — `addTime()` exists in AppContext but is called nowhere. `totalTimeSpentMinutes` always shows 0 in analytics.

4. **Gemini quota exhaustion** — Free tier hits rate limits during heavy testing (429 errors). App handles gracefully but AI features will silently use fallback. Fix: upgrade to paid tier or wait for daily reset.

5. **`lessonContent.ts` vs `trigonometry/lessons.ts` overlap** — Two lesson content systems exist. `lessonContent.ts` is the original simpler format (used by `GuidedLessonPage`). `trigonometry/lessons.ts` is the deep format (used by `DeepLessonPage`). They are separate and not in conflict, but a new agent should understand both exist.

6. **`sv-h-1` question ID removed** — The standard values hard question had a duplicate ID issue. It was renamed to `sv-h-3`. References in `SubTopicDiagnosticPage.tsx` use `sv-h-3` correctly.

7. **Double `conceptLabels` key in server/index.js** — `trig-ratios` key is defined twice (line ~42 and ~46). JavaScript silently uses the last definition. No functional bug but should be cleaned up.

8. **`/retest` route shared** — Both the original flow and the trigonometry sub-topic flow use `RetestPage`. The sub-topic retest navigates to `/trigonometry/:subtopicId/retest` which correctly uses `RetestPage`. The `/retest` route also uses `RetestPage`. This is intentional but could cause confusion.

9. **GuidedLessonPage is partially superseded** — `GuidedLessonPage.tsx` (at `/lesson`) is the older simpler lesson format. It's still active but the Trigonometry chapter uses `DeepLessonPage` exclusively. `GuidedLessonPage` is still reachable from the old `/map` flow.

---

## 17. CURRENT PRIORITIES

### P0 — MUST FIX BEFORE DEMO
- Wire `AdaptationToast` into `LearnPage` so adaptation is visually obvious
- Verify the end-to-end flow works: Welcome → Classes → Trigonometry → Diagnostic → Lesson → Test → Analytics
- Verify Reset Demo works cleanly
- Verify analytics show real data after completing diagnostic

### P1 — IMPORTANT
- Write lesson content for at least sub-topic 2 (Trig Ratios) — most students will want to see more than one lesson
- Fix time tracking: call `addTime()` in LearnPage and DeepLessonPage
- Clean up duplicate key in server/index.js
- Test Gemini fallback works when quota is hit — make sure student sees no error

### P2 — ONLY IF TIME
- Write lessons for sub-topics 3–6
- Deploy to Vercel (convert server to serverless function)
- Add framer-motion transitions to lesson page navigation
- Add more interactive diagrams for sub-topics 2–6

### DO NOT SPEND TIME ON
- Authentication, user accounts, login/signup
- Cloud databases
- Teacher/admin/parent dashboards
- Social features, leaderboards, streaks
- Multiple subjects (beyond Trigonometry)
- Complete Class 11/12 curriculum
- Rebuilding architecture from scratch
- Large refactors that risk breaking working flows

---

## 18. REMAINING WORK (AT HANDOFF)

**Was being worked on immediately before handoff:**
- Adding AdaptationToast to LearnPage (component built, not wired)
- Making the three core features (AI Tutor, Adaptive Engine, Analytics) more visibly impressive to judges
- Specifically: PersonalizedTutorCard was just added to LearningMapPage
- Analytics dashboard was updated to use diagnostic answers as seed data

**What should happen next (in order):**
1. Wire AdaptationToast into LearnPage (P0)
2. Verify complete end-to-end demo flow works (P0)
3. Write Trig Ratios lessons content (P1)
4. Fix time tracking (P1)
5. Deploy to Vercel (P2)

---

## 19. DEPLOYMENT

**Current state:** Local only. No live URL.

**Plan:**
- Frontend: Vite build → deploy `dist/` to Vercel
- Backend: Convert `server/index.js` to `api/tutor.js` Vercel serverless function
  - Same logic, just wrap in `export default function handler(req, res) {}`
  - Vercel auto-exposes `api/tutor.js` at `/api/tutor`
  - Frontend already calls `/api/tutor` — no frontend changes needed
- Environment: Add `GEMINI_API_KEY` in Vercel dashboard → Settings → Environment Variables
- localStorage works identically on Vercel (runs in browser)

**Blockers:**
- No Git repository set up (no .git detected)
- Serverless conversion not done
- Need to test production build: `npm run build` then `npm run preview`

---

## 20. SAFETY RULES FOR THE NEXT AGENT

- **DO NOT rebuild the project from scratch.** The architecture is solid and working.
- **DO NOT replace the adaptive engine with an LLM.** Engine decisions must remain deterministic.
- **DO NOT add Gemini to mastery scoring, difficulty selection, or answer checking.**
- **DO NOT perform large refactors immediately.** Make targeted changes.
- **DO NOT redesign the whole UI without reading `eco-tech-dashboard-DESIGN.md` first.**
- **DO NOT expose secrets.** The `.env` file must never be committed or printed.
- **DO NOT remove the AdaptationLog or "How EduSense Adapted" feature** — it's a judging differentiator.
- **DO NOT add Firebase, Supabase, or cloud databases** for this prototype.
- **DO NOT add authentication/login** — it was explicitly excluded.
- **DO NOT break the Reset Demo functionality** — it's essential for live demos.
- **Inspect files before editing them.**
- **Run `npx tsc --noEmit` after significant changes** to catch TypeScript errors early.
- **Keep the app runnable throughout development** — never leave it in a broken state.
- **Test the complete end-to-end flow after significant changes.**

---

## 21. FIRST STEPS FOR A NEW AGENT

If you are a new AI agent taking over this project:

1. Read `PROJECT_HANDOFF.md` completely (this document).
2. Read `eco-tech-dashboard-DESIGN.md` — the primary visual reference.
3. Read `README.md` — setup and demo flow.
4. Inspect the current project structure: `src/`, `server/`, `public/`.
5. Inspect `package.json` — understand all dependencies.
6. Inspect `src/engine/adaptiveEngine.ts` and `src/engine/masteryEngine.ts` — understand the adaptive engine.
7. Inspect `src/store/AppContext.tsx` — understand all state actions.
8. Inspect `server/index.js` — understand the Gemini proxy.
9. Run `npm run dev` and open `http://localhost:5173`.
10. Verify the end-to-end flow: Welcome → Classes → Trigonometry → Sub-topic 1 → Diagnostic → Lesson → Test.
11. Verify the adaptive session: `/map` → Start Learning Path → `/lesson` → complete answers to trigger adaptation.
12. Verify analytics: `/analytics` — should show data after diagnostic.
13. Check `npx tsc --noEmit` returns zero errors.
14. Compare the real codebase against this handoff document. Report any discrepancies found.
15. Only then continue development from the Current Priorities section (Section 17).

---

## 22. HANDOFF METADATA

- **Document generated:** August 2, 2026
- **Project version:** 0.1.0 (package.json)
- **Current status:** Working prototype — all major features built; some content incomplete; AdaptationToast not yet wired
- **Git repository:** Not detected in workspace
- **Latest commit:** Unknown — no git available
- **Uncommitted changes:** Cannot verify — no git available
- **Recommendation:** Initialize a Git repository and make an initial commit before continuing development. This will allow easy rollback if a change breaks something.

```bash
git init
git add .
git commit -m "feat: EduSense hackathon prototype — working end-to-end with AI tutor, adaptive engine, analytics"
```

---

*End of PROJECT_HANDOFF.md*
