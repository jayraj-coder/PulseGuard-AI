# 🚑 PulseGuard AI

## AI-Powered Emergency Decision Support Platform

AI-assisted emergency assessment platform combining deterministic medical rules with optional AI explanations.

Built for **NxtWave Idea2Impact Hackathon 2026**.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/OpenRouter-8B5CF6?style=for-the-badge&logo=openai&logoColor=white" alt="OpenRouter" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" alt="Render" />
  <img src="https://img.shields.io/badge/Hackathon-FF6B35?style=for-the-badge&logo=hackthebox&logoColor=white" alt="Hackathon" />
</p>

---

### 🔗 Live Demo

| Service | URL |
|---|---|
| 🌐 Frontend | [https://pulse-guard-ai-two.vercel.app/](https://pulse-guard-ai-two.vercel.app/) |
| ⚙️ Backend API | [https://pulseguard-ai-731r.onrender.com](https://pulseguard-ai-731r.onrender.com) |
| 📦 GitHub | [https://github.com/jayraj-coder/PulseGuard-AI](https://github.com/jayraj-coder/PulseGuard-AI) |

---

### 📊 Project Status

| Status | Area |
|---|---|
| ✅ | Frontend deployed on Vercel |
| ✅ | Backend deployed on Render |
| ✅ | OpenRouter AI integration |
| ✅ | Deterministic rule engine |
| ✅ | PDF report generation |
| ✅ | Mobile-responsive UI |
| ✅ | Dark theme with premium animations |

> **Disclaimer**: Not a medical diagnosis tool. Built for a hackathon — not for real medical decisions.

---

## Overview

PulseGuard AI is a web application that guides someone through a structured emergency assessment. You answer questions about the incident, the patient, symptoms, vital signs, environmental hazards, and available resources. The platform then evaluates the situation and presents a severity level along with recommended actions.

The core evaluation comes from a deterministic rule engine that checks for cardiac, stroke, and trauma indicators using clinically-inspired logic. On top of that, an optional AI layer (OpenRouter / GPT-4o-mini) generates plain-language explanations, concerns, and recommendations. The idea was to combine the predictability of rules with the readability of AI-generated text — the rules decide the severity, and the AI explains what that severity means in practical terms. What differentiates this from a typical symptom checker is the combination of a deterministic rule engine as the source of truth for severity, with AI used only for explanatory text — the severity score is never influenced by the AI.

A demo mode is enabled by default, so the entire flow works without any API keys or external services. The frontend is built with React 19, TypeScript 6, and Tailwind CSS v4. The backend uses FastAPI with Python 3.12.

---

## Highlights

- **Guided multi-step assessment** — 7-step wizard covering incident, patient, symptoms, vitals, hazards, and resources.
- **Deterministic rule engine** — Cardiac, stroke, and trauma evaluation produces a five-level severity score (Normal through Critical).
- **Optional AI explanations** — OpenRouter integration generates plain-language summaries and recommendations. Never influences the severity score.
- **PDF report generation** — Exports a complete assessment report suitable for medical handover.
- **Demo mode** — Works out of the box with zero configuration. No API keys required.
- **Graceful fallback** — Three-layer fallback (AI → rule engine → hardcoded content) ensures the application never crashes.

---

## Screenshots

![Landing Page](docs/screenshots/landing-page.png)
The landing page hero with animated medical visualization, navigation, and call-to-action.

![Assessment Wizard](docs/screenshots/assessment-wizard.png)
The guided step-by-step assessment form with progress indicator and severity-coded navigation.

![Processing Screen](docs/screenshots/processing-screen.png)
Animated processing screen shown while the rule engine and AI evaluate the assessment data.

![Results Page](docs/screenshots/results-page.png)
The severity results page showing the severity ring, AI summary, concerns, actions, and timeline.

![PDF Report](docs/screenshots/pdf-report.png)
A generated PDF report with severity header, assessment summary, and detailed findings.

---

## Features

**Guided multi-step assessment.**
A 7-step wizard asks structured questions across six dimensions: incident type, patient information, symptoms, vital signs, environmental hazards, and available resources. Each step validates input before allowing progression.

**Rule-based severity engine.**
A deterministic rule engine evaluates the collected data against cardiac, stroke, and trauma indicators. It produces a five-level severity score (Normal through Critical) that serves as the foundation for all downstream recommendations.

**AI-assisted explanations.**
When enabled, an OpenRouter integration (GPT-4o-mini) generates plain-language summaries, immediate concerns, recommended actions, possible risks, and information needs. The AI response is validated against a Pydantic schema before being returned to the frontend.

**Professional PDF report generation.**
Results can be exported as a downloadable PDF with severity-colored header, assessment summary, structured findings, and a medical disclaimer. The PDF handles multi-page content with automatic page breaks and footers.

**Demo mode.**
The application ships with demo mode enabled by default. In this mode, the AI layer returns realistic mock responses instantly. No API keys, no external services, and no configuration are needed to run the full flow.

**Responsive UI.**
The interface works on mobile, tablet, and desktop screen sizes. The assessment wizard collapses to single-column on smaller screens, and the landing page sections reflow to maintain readability.

**Offline-safe fallback behaviour.**
The results layer uses a three-step fallback chain: AI response → rule engine → hardcoded content. If the AI service is unreachable or returns invalid data, the application degrades gracefully instead of crashing.

**Structured validation.**
Assessment data is validated on both the frontend (Zod) and backend (Pydantic v2). Zod schemas run against each step's data before the user can proceed, and the backend re-validates on submission.

**Accessible interface.**
The application respects `prefers-reduced-motion`, uses semantic HTML, and provides visible focus indicators for keyboard navigation. The severity gauge includes an `aria-label`, and all interactive elements are keyboard-accessible.

---

## Architecture

The application follows a straightforward frontend-backend split. The React frontend handles data collection and display. The FastAPI backend processes assessments, runs the rule engine, and optionally calls the AI service. The frontend communicates with the backend through a single REST endpoint.

```
User
  │
  ▼
React Frontend (Vite 8 + TypeScript 6)
  │
  │  POST /api/v1/assessment
  │
  ▼
FastAPI Backend (Python 3.12)
  │
  ├── Rule Engine (cardiac, stroke, trauma)
  │       │
  │       └── Severity Score (Normal → Critical)
  │
  └── AI Service (optional, OpenRouter)
          │
          └── Structured JSON (summary, concerns, actions, risks, info)
```

The **frontend** owns the user experience: the landing page, assessment wizard, processing screen, and results page. It manages form state across all 7 steps using a single React Hook Form instance, auto-saves drafts to localStorage, and passes assessment data to the results page via React Router state to avoid an extra API call.

The **backend** exposes two endpoints: a health check (`GET /api/v1/health`) and the assessment endpoint (`POST /api/v1/assessment`). The assessment endpoint runs the rule engine, optionally calls the AI service, and returns a combined response. Backend validation uses Pydantic v2, and the API client uses an AbortController for a 30-second timeout on AI requests.

The **rule engine** is the source of truth for severity. It dispatches the assessment data to three specialized modules — cardiac, stroke, and trauma — each containing clinically-inspired decision logic. An aggregator combines the module results into a final five-level severity score. This score is always returned regardless of whether the AI layer succeeds or fails.

The **AI layer** is optional. When enabled, it receives the same assessment data and generates natural-language output. The AI response is validated against a Pydantic schema before being accepted. If the AI call fails, times out, or returns invalid data, the results page falls back to content derived from the rule engine severity level — so the core severity information is never lost.

---

## Tech Stack

### Frontend

| Library | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| TypeScript | 6 |
| Tailwind CSS | 4 |
| React Hook Form | 7 |
| TanStack Query | 5 |
| Framer Motion | 12 |
| React Router | 7 |
| Zod | 4 |
| Sonner | 2 |

### Backend

| Library | Version |
|---|---|
| Python | 3.12 |
| FastAPI | 0.115 |
| Pydantic | 2.10 |
| HTTPX | 0.28 |
| Uvicorn | 0.34 |

---

## Quick Start

### Prerequisites

- Python 3.12+
- Node 20+
- npm

### Backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
# source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

The backend starts at `http://127.0.0.1:8000`. API documentation is available at `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend starts at `http://localhost:5173`.

### Open in browser

Navigate to `http://localhost:5173`. The application runs in demo mode by default — no API keys or additional configuration needed. Click "Start Assessment" on the landing page to begin.

---

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `OPENROUTER_API_KEY` | Optional | — | API key for GPT-4o-mini via OpenRouter. Not needed in demo mode. |
| `DEMO_MODE` | Optional | `true` | When `true`, AI calls return instant mock responses. Set to `false` and add an API key for real AI. |
| `DEBUG` | Optional | `true` | Enables FastAPI debug mode. |
| `ENVIRONMENT` | Optional | `development` | Runtime environment identifier for logging. |

All variables are set in `backend/.env`. The frontend uses `VITE_API_URL` (defaults to `http://127.0.0.1:8000`) to reach the backend, configured in `frontend/src/config/index.ts`.

---

## Project Structure

```
PulseGuard-AI/
├── backend/
│   ├── app/
│   │   ├── api/              # FastAPI route definitions
│   │   ├── core/             # Config, logging, error handling
│   │   ├── prompts/          # AI prompt templates
│   │   ├── rules/            # Medical rule engine modules
│   │   ├── schemas/          # Pydantic request/response models
│   │   ├── services/         # Assessment + AI service logic
│   │   └── main.py           # Application entry point
│   ├── tests/                # Pytest test suite (25 tests)
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── api/              # HTTP client and API endpoints
│       ├── components/       # Shared UI components and landing sections
│       ├── config/           # App and route configuration
│       ├── constants/        # Severity colors, breakpoints
│       ├── features/         # Feature modules (assessment, results)
│       ├── hooks/            # Custom React hooks
│       ├── layouts/          # Navbar, footer, root layout
│       ├── lib/              # Utility functions and animation presets
│       ├── pages/            # Route page components (lazy-loaded)
│       ├── providers/        # Theme, React Query providers
│       └── types/            # TypeScript interfaces
├── docs/                     # Demo script and submission notes
└── README.md

---

## API Overview

The backend exposes two endpoints.

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/assessment` | POST | Submit assessment data, receive severity and AI analysis |
| `/api/v1/health` | GET | Health check |

### POST /api/v1/assessment

**Request body:**

```json
{
  "incident": {
    "incident_type": "medical",
    "description": "Patient fell and hit their head",
    "time_since_incident": 15,
    "location_type": "home"
  },
  "patient": {
    "age": 65,
    "gender": "male",
    "known_conditions": ["Hypertension", "Diabetes"],
    "allergies": [],
    "pregnant": null
  },
  "symptoms": {
    "chest_pain": false,
    "breathing_difficulty": true,
    "unconscious": false,
    "severe_bleeding": false,
    "seizure": false,
    "fever": false,
    "confusion": true,
    "pain_level": 6
  },
  "vitals": {
    "heart_rate": 92,
    "systolic_bp": 160,
    "diastolic_bp": 95,
    "oxygen_saturation": 94,
    "temperature": 37.2
  },
  "environment": {
    "fire_present": false,
    "gas_leak": false,
    "electrical_hazard": false,
    "water_hazard": false,
    "traffic_hazard": false,
    "chemical_exposure": false,
    "unsafe_structure": false
  },
  "resources": {
    "another_adult_present": true,
    "first_aid_kit_available": true,
    "aed_available": false,
    "cpr_trained_person_present": false,
    "vehicle_available": true,
    "phone_available": true
  }
}
```

**Response (success):**

```json
{
  "success": true,
  "message": "Assessment completed successfully.",
  "data": {
    "severity": "HIGH",
    "overall_assessment": "The assessment data indicates a potentially serious situation...",
    "immediate_concerns": ["Multiple severe symptoms detected", "Vital signs indicate serious abnormalities"],
    "recommended_actions": ["Call emergency services immediately", "Do not leave the patient unattended"],
    "possible_risks": ["Rapid deterioration expected without intervention"],
    "information_needed": ["Patient's current level of consciousness"]
  }
}
```

**Response (validation error):**

A 422 response is returned when required fields are missing or invalid. The frontend handles this by returning the user to the relevant assessment step with error messages.

### GET /api/v1/health

**Response:**

```json
{
  "success": true,
  "message": "PulseGuard AI API is healthy"
}
```

---

## Design Decisions

**Deterministic rule engine as the source of truth.**
The rule engine runs the same logic every time with the same inputs. This makes severity determinations reproducible and predictable. AI is useful for generating readable explanations, but rules provide a consistent baseline that doesn't change between calls.

**AI used only for explanations, not decisions.**
The AI receives the assessment data after the rule engine has already determined severity. It generates natural-language text — summaries, concerns, actions, risks — but never influences the severity score. This keeps the decision-making path auditable and predictable.

**Multi-step assessment flow instead of a single long form.**
A single scrollable form with dozens of fields would be overwhelming, especially for someone in a stressful situation. Splitting into 7 focused steps reduces cognitive load and makes the progress visible. Each step validates independently, so the user never has to hunt for which field failed.

**Demo mode.**
The application needs to be demonstrable without requiring API keys, internet access, or backend configuration. Demo mode returns realistic mock AI responses instantly, so someone evaluating the project can see the complete flow from landing to PDF download in under a minute.

**Graceful fallback behaviour.**
The AI service can fail for many reasons — network issues, rate limits, malformed responses. The results layer has a three-step fallback chain: try AI, fall back to rule-engine-derived content, fall back to hardcoded content. The severity score from the rule engine is always preserved; only the explanatory text degrades.

**Structured validation on both ends.**
Assessment data passes through validation twice: Zod schemas on the frontend (per-step) and Pydantic models on the backend (on submission). Duplicate validation adds redundancy and catches edge cases early.

---

## Running Tests

### Backend

```bash
cd backend
pytest
```

The test suite covers the rule engine modules — cardiac, stroke, and trauma evaluation, the dispatcher, and the aggregator. There are 25 tests in total.

### Frontend

The frontend uses TypeScript's build step for type checking:

```bash
cd frontend
npm run build
```

This runs the TypeScript compiler (`tsc -b`) followed by the Vite production build. Any type errors are caught at build time.

---

## Known Limitations

- **Not a clinically validated medical device.** The rule engine uses clinically-inspired logic, but it has not been reviewed or certified by any medical authority. It should not be used for actual clinical decisions.
- **AI responses depend on the configured provider.** When using the optional OpenRouter integration, response quality, latency, and availability depend on the upstream model. Demo mode avoids this dependency by returning mock responses.
- **Assessment history is not persisted.** Once the browser tab is closed, assessment results are only available if the user downloaded the PDF report. Draft data is saved to localStorage during assessment, but this is cleared on successful submission.
- **Authentication is not implemented.** There are no user accounts, roles, or access controls. Anyone with access to the application can submit assessments and view results.
- **Internet connection is required when AI is enabled.** The frontend and API server communicate over HTTP. AI calls require internet access to reach OpenRouter. Demo mode is fully offline-capable.

---

## Future Improvements

- **User accounts and assessment history** — Persistent storage via Supabase or similar, allowing users to review past assessments and track changes over time.
- **Additional emergency rule modules** — Extending the rule engine to cover more medical domains such as allergic reactions, overdose, and paediatric emergencies.
- **Multi-language support** — Localising the assessment wizard and results page for broader accessibility.
- **Offline-first enhancements** — Service worker caching and indexed storage to allow the assessment wizard to function without internet access.
- **Mobile native application** — Wrapping the core assessment logic in a React Native app for offline-first emergency support.
- **API integration for emergency dispatch** — Exposing assessment results in a format compatible with emergency dispatch systems.

---

## License

This repository currently does not include an open-source license.

---

## Medical Disclaimer

PulseGuard AI is an educational demonstration project. It is **not** a medical device, diagnostic tool, or substitute for professional medical judgement.

The application provides AI-assisted emergency guidance based on user-provided information. It has not been reviewed, validated, or certified by any medical authority, regulatory body, or healthcare institution.

**In a real emergency, call your local emergency services immediately. Do not delay medical treatment based on information provided by this application.**

The developers assume no liability for any damages resulting from the use or misuse of this software. Use at your own risk.

---

## Acknowledgements

- **OpenRouter** for providing API access to language models
- The **FastAPI** and **Pydantic** teams for the backend tooling
- The **React**, **Vite**, **TypeScript**, and **Tailwind CSS** ecosystems
