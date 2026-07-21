# PulseGuard AI — Hackathon Submission

## 100-Word Summary

PulseGuard AI is an AI-powered emergency decision support platform that helps bystanders and first responders assess medical emergencies. Users complete a guided step-by-step assessment covering incident details, patient info, symptoms, vital signs, environmental hazards, and available resources. A deterministic medical rule engine evaluates cardiac, stroke, and trauma indicators to determine severity (Normal to Critical). An optional AI layer (OpenRouter GPT-4o-mini) generates natural-language explanations, concerns, and recommendations. The premium dark-theme UI features animated severity rings, scroll-reveal content, and a polished design language inspired by Apple, Stripe, and Linear. Demo mode provides instant mock AI responses with zero configuration.

## 250-Word Summary

PulseGuard AI is an AI-powered emergency decision support platform designed to help bystanders, first responders, and medical professionals assess medical emergencies quickly and confidently. The platform addresses a critical gap: in emergency situations, people often panic, forget key questions, or lack the medical knowledge to triage effectively.

The application guides users through a structured, step-by-step assessment wizard covering six dimensions: incident details, patient information, symptoms, vital signs, environmental hazards, and available resources. Each step is validated with Zod schemas and auto-saved to localStorage for draft persistence.

Behind the scenes, a deterministic medical rule engine evaluates cardiac, stroke, and trauma indicators — each with clinically-inspired logic — and aggregates results into a five-level severity score (Normal through Critical). An optional AI layer (OpenRouter GPT-4o-mini) then generates natural-language explanations, immediate concerns, recommended actions, possible risks, and information needs. The system uses a three-layer fallback: AI response → rule engine → client-side content, ensuring the application never crashes.

The frontend delivers a premium dark-theme experience with Framer Motion animations, glassmorphism cards, animated SVG severity rings, scroll-reveal content, and responsive layouts. The design language combines Apple's minimalism with medical UI clarity.

Technical highlights include React 19 + Vite 8 + TypeScript 6, FastAPI + Pydantic, 25 passing backend tests, API timeout via AbortController, structured AI request logging, and a configurable demo mode that works instantly without any API key.

## Key Innovation Points

1. **Hybrid AI + Rule Engine**: Combines deterministic medical rules with generative AI for both reliability and rich explanations
2. **Three-Layer Fallback**: AI → Rule Engine → Client content — never crashes
3. **Medical Design Language**: Premium dark theme with Apple/Stripe/Linear quality, not a dashboard template
4. **Animated Severity Visualization**: SVG ring with circumference animation shows severity intuitively
5. **Zero-Config Demo Mode**: Full AI experience without any API key or external service
6. **Draft Persistence**: Assessment progress auto-saved to localStorage — never lose work
7. **Production-Grade Error Handling**: API timeout, 422 validation recovery, structured AI logging

## Problem Statement

In medical emergencies, every second counts. Bystanders and even trained first responders can struggle to systematically assess a situation, remember critical questions, and determine the appropriate urgency. Traditional triage requires medical expertise that many people lack. Digital solutions are either too simplistic (basic checklists) or require professional medical training. PulseGuard AI bridges this gap by combining structured assessment workflows with AI-powered analysis.

## Solution Overview

PulseGuard AI provides a guided emergency assessment platform that:
- Walks users through a structured data collection process
- Applies a medical rule engine for consistent severity determination
- Augments results with AI-generated explanations and recommendations
- Presents results in a clear, actionable, professional interface
- Works reliably with or without internet AI access

## Technical Architecture Summary

**Frontend**: React 19, TypeScript 6, Vite 8, Tailwind CSS v4, ShadCN Base UI, Framer Motion, React Hook Form + Zod, TanStack Query, React Router v7, Sonner toasts

**Backend**: Python 3.13, FastAPI, Pydantic v2, OpenRouter (GPT-4o-mini), custom deterministic rule engine, httpx async client

**Key Architecture Decisions**:
- Code-split lazy loading for all pages (landing ~7kB, assessment ~36kB, results ~7kB)
- Single `useForm` instance across all 7 assessment steps
- Router state to pass assessment data → results (no API re-fetch needed)
- AbortController for API timeout (30s)
- Structured logging with request ID, latency, success/failure per AI call

## AI Explanation

The AI layer uses OpenRouter's GPT-4o-mini model. When `DEMO_MODE=false` and an API key is configured, the backend constructs a detailed prompt containing all assessment data (incident type, patient age/conditions, active symptoms, vital signs, environmental hazards, available resources). The prompt instructs the model to output structured JSON with five fields: `overall_assessment`, `immediate_concerns`, `recommended_actions`, `possible_risks`, and `information_needed`. The model is explicitly instructed not to make diagnoses. All AI responses are validated against a Pydantic schema before being returned to the frontend.

## Future Roadmap

- Supabase integration for assessment history and user accounts
- Real-time WebSocket updates for collaborative assessments
- PDF report generation with full medical handover documentation
- Multi-language support for broader accessibility
- Mobile native app (React Native) for offline-first emergency support
- Integration with emergency dispatch systems via API
- Expanded rule engine with additional medical domains
- Advanced AI fine-tuning on emergency medicine datasets
