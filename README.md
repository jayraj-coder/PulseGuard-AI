# PulseGuard AI

**AI-powered Emergency Decision Support Platform**

An AI-assisted emergency assessment platform that combines rule-based decision support with AI-generated explanations. Built for the hackathon — not a medical diagnosis tool.

---

## Architecture

```
frontend/          React 19 + Vite 8 + TypeScript 6 + Tailwind v4
backend/           Python 3.13 + FastAPI + Pydantic + Rule Engine
```

### Frontend Stack
- **Framework**: React 19, TypeScript 6, Vite 8
- **Styling**: Tailwind CSS v4, ShadCN Base UI
- **Animation**: Framer Motion
- **Forms**: React Hook Form + Zod
- **API**: TanStack Query
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Font**: Geist Variable

### Backend Stack
- **Framework**: FastAPI (Python 3.13)
- **Validation**: Pydantic v2
- **AI**: OpenRouter (GPT-4o-mini) with demo mode
- **Rule Engine**: Custom deterministic medical rules (cardiac, stroke, trauma)
- **Testing**: Pytest (25 tests)

---

## Quick Start

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate    # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
# → http://127.0.0.1:8000
# → Swagger: http://127.0.0.1:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `OPENROUTER_API_KEY` | — | API key for AI-powered assessment (optional in demo mode) |
| `DEMO_MODE` | `true` | Use instant mock AI responses (no API key needed) |
| `DEBUG` | `true` | FastAPI debug mode |
| `ENVIRONMENT` | `development` | Runtime environment |

---

## Demo Mode

The application ships with **Demo Mode enabled by default**. No API key required.

`DEMO_MODE=true` in `.env` returns realistic mock AI responses instantly, so you can demonstrate the full flow without any external dependencies.

To use real AI: set `DEMO_MODE=false` and add your `OPENROUTER_API_KEY`.

---

## User Flow

1. **Landing** — Premium hero with AI emergency visual
2. **Assessment** — Step-by-step wizard (8 steps) with localStorage draft persistence
3. **Processing** — Animated AI analysis with pulse visualization
4. **Results** — Severity hero ring + AI summary + concerns + actions + risks + timeline

---

## Key Features

- **Rule Engine**: Deterministic medical assessment (cardiac, stroke, trauma)
- **AI Assessment**: Natural language explanations via OpenRouter (GPT-4o-mini)
- **Three-Layer Fallback**: AI → Rule Engine → Client-side content
- **Dark Medical Theme**: Premium design inspired by Apple, Stripe, Linear
- **Animated Results**: SVG severity ring, scroll-reveal cards, staggered animations
- **Draft Persistence**: Assessment progress saved to localStorage
- **Responsive**: Desktop, tablet, mobile

---

## Project Structure

```
PulseGuard-AI/
├── backend/
│   ├── app/
│   │   ├── api/v1/endpoints/    # FastAPI routes
│   │   ├── core/                # Config, exceptions, logging
│   │   ├── prompts/             # AI prompt templates
│   │   ├── rules/               # Medical rule engine
│   │   ├── schemas/             # Pydantic models
│   │   ├── services/            # Business logic + AI service
│   │   └── utils/               # Response builder
│   ├── tests/                   # 25 pytest tests
│   └── .env                     # Environment config
├── frontend/
│   └── src/
│       ├── api/                 # HTTP client + endpoints
│       ├── components/          # UI primitives + landing sections
│       ├── config/              # App configuration
│       ├── constants/           # Severity colors, breakpoints
│       ├── features/            # Feature modules
│       │   ├── assessment/      # Wizard + step components
│       │   └── results/         # Results page + components
│       ├── hooks/               # Custom hooks
│       ├── layouts/             # Navbar, Footer, RootLayout
│       ├── lib/                 # Utilities, animations
│       ├── pages/               # Route pages (lazy loaded)
│       ├── providers/           # Theme, Query providers
│       └── types/               # TypeScript interfaces
```

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Health check |
| `POST` | `/api/v1/assessment` | Submit assessment → severity + AI analysis |

### Assessment Response
```json
{
  "success": true,
  "message": "Assessment completed successfully.",
  "data": {
    "severity": "HIGH",
    "overall_assessment": "...",
    "immediate_concerns": ["..."],
    "recommended_actions": ["..."],
    "possible_risks": ["..."],
    "information_needed": ["..."]
  }
}
```

---

## License

Hackathon project. Not for medical use.

**Disclaimer**: PulseGuard AI is an educational demonstration platform. It does not provide medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals in emergency situations.
