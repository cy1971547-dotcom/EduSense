# EduSense — Learning that understands you.

A one-day hackathon prototype demonstrating adaptive personalized learning for Class 10 Mathematics (Trigonometry).

---

## What it is

EduSense is an adaptive learning platform that diagnoses a student's concept-level understanding, builds a personalized learning path, and continuously adapts difficulty and content based on real performance. Every student gets a different experience because every student's understanding is different.

**Prototype scope:** Class 10 Mathematics — Trigonometry (5 concepts, ~30 curated questions)

---

## Core Features

| Feature | Description |
|---|---|
| Diagnostic Assessment | 10-question diagnostic across all 5 concepts |
| Knowledge Map | Visual concept map with real mastery scores |
| Personalized Path | Path built from diagnostic results, not a generic curriculum |
| Adaptive Learning Session | 7-question session with live difficulty adjustment |
| How EduSense Adapted | Full event log of every adaptation decision made |
| AI Tutor (Gemini) | Contextual hints and explanations, graceful fallback |
| Reset Demo | One-click full reset for repeated demos |

---

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript
- **Styling:** Tailwind CSS (custom design system from Eco-Tech Dashboard reference)
- **Routing:** React Router v7
- **Storage:** localStorage (no database required)
- **AI:** Google Gemini 2.0 Flash via minimal Express proxy
- **Icons:** Lucide React

---

## Adaptive Engine

The engine is deterministic and does not depend on Gemini:

**Mastery scoring:**
- Easy correct: +5 | incorrect: −4
- Medium correct: +7 | incorrect: −6
- Hard correct: +10 | incorrect: −7
- Mastery clamped 0–100

**Difficulty adaptation:**
- 2 consecutive correct answers → increase difficulty
- 2 consecutive incorrect answers → decrease difficulty + trigger remediation
- Remediation inserts an easy-level question before continuing

**Mastery states:**
- 0–39%: WEAK
- 40–69%: DEVELOPING
- 70–84%: PROFICIENT
- 85–100%: MASTERED

**"How EduSense Adapted"** records every mastery update, difficulty shift, remediation trigger, and recovery event in a human-readable log.

---

## Gemini Integration

Gemini operates as the language layer for:
- Contextual hints ("Give me a hint")
- Alternative explanations ("Explain differently")
- Worked examples ("Show an example")

Gemini **never** controls mastery, difficulty, or pedagogical decisions — those belong to the deterministic engine.

**If Gemini is unavailable** (no key, timeout, quota), the app silently uses curated local fallback content. The learning experience continues without interruption.

---

## Setup

**1. Install dependencies**
```bash
npm install
```

**2. Configure Gemini API key (optional — app works without it)**
```bash
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
# Get a key at: https://aistudio.google.com/app/apikey
```

**3. Run the full app (Vite + Gemini proxy)**
```bash
npm run dev
```

Or run just the frontend (no AI features):
```bash
npm run dev:client
```

The app opens at **http://localhost:5173**

---

## Demo Flow

1. Open EduSense → polished welcome screen
2. Click **Start Diagnostic** → answer 10 questions
3. View **Knowledge Map** → concept mastery scores derived from your answers
4. Click **Start My Learning Path** → adaptive session begins
5. Answer questions — watch difficulty adapt in real time
6. Click **How EduSense Adapted** during or after the session
7. Complete session → **Before vs After** mastery comparison
8. Use **Reset Demo** (navbar) to start fresh

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | No | Gemini API key for AI tutor features |
| `PORT` | No | Proxy server port (default: 3001) |
