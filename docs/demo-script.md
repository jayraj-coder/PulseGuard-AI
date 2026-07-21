# PulseGuard AI — Judge Demo Script

---

## 60-Second Elevator Pitch

> "PulseGuard AI is an emergency decision support platform. In a medical emergency, people panic. They forget key questions and don't know how urgent the situation is. PulseGuard AI guides them through a structured assessment — symptoms, vitals, environment — then uses a medical rule engine combined with AI to determine severity and recommend actions. The entire experience is premium, dark-themed, and works instantly in demo mode. Backend: FastAPI with 3 medical rule engines and optional GPT-4o-mini via OpenRouter. Frontend: React 19, TypeScript 6, Framer Motion animations. 25 backend tests pass. The application never crashes — it has a three-layer fallback from AI to rules to hardcoded content."

---

## 3-Minute Demo Walkthrough

### Opening (30s)
"Welcome to PulseGuard AI — an AI-powered emergency decision support platform. I'll walk through the complete flow from landing to results."

### Landing Page (20s)
[Point to screen]
- "Premium hero section with animated medical visualization — pulse rings and floating network nodes, all CSS and Framer Motion, no WebGL needed"
- "Trust indicators: HIPAA-inspired privacy, real-time assessment, AI-powered analysis"
- "Clean navigation with smooth scroll to features, how it works, and why us sections"

### Assessment Wizard (60s)
[Click "Start Assessment" on landing, or navigate to /assessment]
- "8-step wizard with animated progress indicator"
- "Step 1 — Welcome: estimated time, privacy note, start button"
- "Step 2 — Incident: select type, describe what happened"
- "Step 3 — Patient: age, gender, conditions, allergies as toggle chips"
- "Step 4 — Symptoms: 15 symptom toggles with custom checkboxes + pain slider"
- "Step 5 — Vitals: heart rate, blood pressure, SpO2, temperature with unit indicators"
- "Step 6 — Environment: 7 hazard toggles with descriptions"
- "Step 7 — Resources: 6 resource availability toggles with green accent"
- "Step 8 — Review: complete data summary with collapsible sections"

Key points:
- "Auto-saves to localStorage — you can refresh without losing progress"
- "Zod validation on every step — clear error messages"
- "Back and Continue navigation with animated transitions"

### Processing (20s)
[Click "Submit Assessment"]
- "Animated processing screen with 5 phases: analyzing, rule engine evaluating, checking thresholds, calculating risk, preparing recommendations"
- "Pulse animation and gradient progress bar"
- "Demo mode returns instant AI response — no waiting"

### Results Page (40s)
[Results appear]
- "Severity hero — animated SVG ring with circumference animation, severity number and label"
- "AI Assessment Summary — premium gradient card with AI-generated analysis"
- "Hot feature badges: AI Risk Score, Emergency Timeline, AI Recommendations, Severity Analysis"
- "Immediate Concerns — severity-colored alert cards with staggered animation"
- "Recommended Actions — numbered checklist with green checkmarks"
- "Possible Risks — amber warning cards"
- "Information Needed — neutral info cards"
- "Emergency Timeline — 6-step vertical animated timeline"
- "Assessment Summary — collapsible review of all submitted data"
- "Download Report — placeholder with 'Soon' badge"
- "New Assessment button to start again"

### Technical Highlights (10s)
"25 backend tests pass. API timeout via AbortController. Three-layer fallback: AI → rule engine → client-side content. The application never shows a blank screen or crashes."

---

## 5-Minute Deep Dive (with Architecture)

### Introduction (30s)
"PulseGuard AI — emergency decision support. We'll cover: problem, solution, architecture, live demo, and technical highlights."

### Problem (30s)
"Medical emergencies are stressful. People forget key assessment questions. They don't know how to triage. They need guidance. Traditional solutions require medical expertise. PulseGuard AI bridges this gap."

### Architecture Overview (1min)
"Let me show you how this works under the hood:"
- "React 19 frontend with TypeScript 6, Vite 8, Tailwind v4"
- "FastAPI backend with Pydantic validation"
- "Three medical rule engines: cardiac, stroke, trauma — each with clinically-inspired logic"
- "Optional AI layer: OpenRouter GPT-4o-mini for natural language explanations"
- "Three-layer fallback: AI → Rule Engine → Client-side content"
- "25 pytest tests covering all rule combinations"

### Live Demo (2min)
[Run through the same 3-minute demo flow above]

### Key Technical Decisions (1min)
1. **Single useForm instance**: All 7 steps share one React Hook Form — prevents stale state
2. **Router state passing**: Assessment data flows from wizard to results via React Router state — no extra API calls
3. **Code splitting**: Landing ~7kB, Assessment ~36kB, Results ~7kB gzipped — only loads what's needed
4. **AbortController timeout**: 30s API timeout prevents hung requests
5. **Structured AI logging**: Every AI call logs request ID, latency, success/failure — no patient data
6. **Dark medical theme**: Apple/Stripe/Linear inspired — not a Bootstrap dashboard

### Conclusion (30s)
"PulseGuard AI combines deterministic reliability with AI-powered intelligence. It's premium, robust, and ready to demonstrate. Thank you."

---

## Demo Checklist

### Before Demo
- [ ] Backend running: `uvicorn app.main:app --reload`
- [ ] Frontend running: `npm run dev`
- [ ] `DEMO_MODE=true` in `.env` (default)
- [ ] No API key needed
- [ ] Browser open to `http://localhost:5173`

### During Demo
- [ ] Start at landing page — let the animation play
- [ ] Navigate to Features section via smooth scroll
- [ ] Click "Start Assessment" — show welcome step
- [ ] Fill each step with realistic data (chest pain + breathing difficulty for HIGH severity)
- [ ] Show review page — expand sections
- [ ] Submit — show processing animation
- [ ] Results — point to severity ring, AI summary, actions
- [ ] Click "New Assessment" — show the loop

### Fallback Plan
- If backend is down: Frontend shows error toast, stays on processing
- If AI fails: Rule engine still returns severity, frontend generates content
- If network fails: Toast with retry option, wizard resets to step 1
- If browser refresh: Assessment draft restored from localStorage
