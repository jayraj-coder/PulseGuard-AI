import json
import time
import uuid
from typing import Optional

import httpx

from app.core.config import settings
from app.core.logging import logger
from app.prompts.assessment_prompt import build_assessment_prompt
from app.schemas.ai_response import AIAssessmentResponse
from app.schemas.assessment import AssessmentRequest

def _build_demo_response(severity_name: str) -> AIAssessmentResponse:
    base = {
        "immediate_concerns": [
            "Reported symptoms should be evaluated by a healthcare professional",
        ],
        "recommended_actions": [
            "Consult a healthcare provider for further evaluation",
            "Monitor vital signs every 2-4 hours",
            "Document any changes in symptoms",
        ],
        "possible_risks": [
            "Symptoms may progress without medical intervention",
        ],
        "information_needed": [
            "Complete medication history",
            "Recent medical history details",
        ],
    }

    if severity_name in ("CRITICAL", "HIGH"):
        return AIAssessmentResponse(
            overall_assessment=(
                "The assessment data indicates a potentially serious situation requiring immediate medical attention. "
                "Multiple clinical indicators suggest the patient may be at significant risk. "
                "Urgent evaluation by emergency medical services is strongly recommended."
            ),
            immediate_concerns=[
                "Patient shows indicators consistent with a potentially life-threatening condition",
                "Vital signs and symptom pattern suggest high clinical acuity",
            ],
            recommended_actions=[
                "Call emergency services (911) immediately",
                "Monitor airway, breathing, and circulation until help arrives",
                "Keep the patient calm and still — do not move unless necessary",
                "Prepare to provide CPR if trained and if patient becomes unresponsive",
            ],
            possible_risks=[
                "Rapid deterioration without immediate intervention",
                "Respiratory or cardiac complications may develop",
            ],
            information_needed=[
                "Time of symptom onset and progression rate",
                "Current medications and dosages",
            ],
        )

    if severity_name == "MEDIUM":
        return AIAssessmentResponse(
            overall_assessment=(
                "The assessment data shows several indicators that warrant medical attention. "
                "While the situation does not appear immediately life-threatening, prompt evaluation is recommended. "
                "Monitoring for changes in condition is advised."
            ),
            immediate_concerns=[
                "Multiple symptoms or vital sign abnormalities detected",
                "Condition may worsen without timely intervention",
            ],
            recommended_actions=[
                "Seek medical evaluation within the next few hours",
                "Monitor vital signs and symptom changes closely",
                "Keep the patient comfortable and hydrated",
            ],
            possible_risks=[
                "Symptoms could progress without medical intervention",
                "Underlying conditions may complicate the situation",
            ],
            information_needed=[
                "Recent medical history details",
                "Primary care provider contact information",
            ],
        )

    # NORMAL or LOW
    return AIAssessmentResponse(
        overall_assessment=(
            "Based on the assessment data, the patient's condition appears stable. "
            "No immediate life-threatening indicators are detected. "
            "Routine monitoring and standard precautions are recommended."
        ),
        immediate_concerns=[
            "Reported symptoms should be monitored for changes",
            "Routine evaluation by a healthcare professional is advisable",
        ],
        recommended_actions=[
            "Schedule a routine check-up with a healthcare provider",
            "Continue monitoring vital signs periodically",
            "Keep the patient comfortable and hydrated",
            "Document any changes in symptoms",
        ],
        possible_risks=[
            "Symptoms may progress without medical intervention",
            "Underlying conditions could complicate the situation",
        ],
        information_needed=[
            "Complete medication history",
            "Recent medical history details",
            "Primary care provider contact information",
        ],
    )


def _log_ai_request(
    request_id: str,
    latency_ms: float,
    success: bool,
    fallback_used: bool,
    error: Optional[str] = None,
) -> None:
    log_data = (
        f"AI Request | id={request_id} | "
        f"latency_ms={latency_ms:.0f} | "
        f"success={success} | "
        f"fallback={fallback_used}"
    )
    if error:
        log_data += f" | error={error}"
    logger.info(log_data)


async def call_ai_assessment(assessment: AssessmentRequest, severity_name: str = "NORMAL") -> AIAssessmentResponse:
    request_id = uuid.uuid4().hex[:8]
    start_time = time.monotonic()

    # Demo mode returns severity-appropriate response
    if settings.DEMO_MODE:
        logger.info("DEMO MODE: Returning mock AI response. id=%s severity=%s", request_id, severity_name)
        _log_ai_request(request_id, 0, True, False)
        return _build_demo_response(severity_name)

    # Real mode: call OpenRouter
    api_key = settings.OPENROUTER_API_KEY
    if not api_key:
        logger.warning("No OPENROUTER_API_KEY configured. id=%s", request_id)
        _log_ai_request(request_id, 0, False, True, "No API key configured")
        raise RuntimeError("OpenRouter API key not configured")

    prompt = build_assessment_prompt(assessment, severity_name)

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                    "HTTP-Referer": "https://pulseguard-ai.app",
                    "X-Title": "PulseGuard AI",
                },
                json={
                    "model": settings.OPENROUTER_MODEL,
                    "messages": [{"role": "user", "content": prompt}],
                    "temperature": 0.3,
                    "max_tokens": 1024,
                },
            )

            latency_ms = (time.monotonic() - start_time) * 1000

            if response.status_code == 429:
                _log_ai_request(request_id, latency_ms, False, True, "Rate limited")
                raise RuntimeError("AI rate limit exceeded")

            response.raise_for_status()
            data = response.json()
            content = data["choices"][0]["message"]["content"]

            parsed = json.loads(content)
            ai_response = AIAssessmentResponse(**parsed)

            _log_ai_request(request_id, latency_ms, True, False)
            return ai_response

    except httpx.TimeoutException:
        latency_ms = (time.monotonic() - start_time) * 1000
        _log_ai_request(request_id, latency_ms, False, True, "Timeout")
        raise RuntimeError("AI request timed out")

    except (json.JSONDecodeError, KeyError, TypeError) as e:
        latency_ms = (time.monotonic() - start_time) * 1000
        _log_ai_request(request_id, latency_ms, False, True, f"Parse error: {e}")
        raise RuntimeError(f"Failed to parse AI response: {e}")

    except Exception as e:
        latency_ms = (time.monotonic() - start_time) * 1000
        _log_ai_request(request_id, latency_ms, False, True, str(e))
        raise
