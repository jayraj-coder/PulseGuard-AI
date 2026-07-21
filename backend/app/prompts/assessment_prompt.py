from app.schemas.assessment import AssessmentRequest


def build_assessment_prompt(assessment: AssessmentRequest, severity_name: str = "NORMAL") -> str:
    symptoms_active = []
    for field_name in [
        "chest_pain", "breathing_difficulty", "unconscious",
        "severe_bleeding", "seizure", "fever", "vomiting",
        "dizziness", "swelling", "face_drooping", "arm_weakness",
        "speech_difficulty", "confusion", "vision_loss", "loss_of_balance",
    ]:
        if getattr(assessment.symptoms, field_name, False):
            symptoms_active.append(field_name.replace("_", " ").title())

    vitals_lines = []
    if assessment.vitals.heart_rate is not None:
        vitals_lines.append(f"  - Heart Rate: {assessment.vitals.heart_rate} bpm")
    if assessment.vitals.systolic_bp is not None:
        vitals_lines.append(f"  - Blood Pressure: {assessment.vitals.systolic_bp}/{assessment.vitals.diastolic_bp} mmHg")
    if assessment.vitals.oxygen_saturation is not None:
        vitals_lines.append(f"  - SpO2: {assessment.vitals.oxygen_saturation}%")
    if assessment.vitals.temperature is not None:
        vitals_lines.append(f"  - Temperature: {assessment.vitals.temperature} C")

    conditions = ", ".join(assessment.patient.known_conditions) if assessment.patient.known_conditions else "None reported"
    allergies = ", ".join(assessment.patient.allergies) if assessment.patient.allergies else "None reported"

    hazards_active = []
    for field_name in [
        "fire_present", "gas_leak", "electrical_hazard",
        "water_hazard", "traffic_hazard", "chemical_exposure", "unsafe_structure",
    ]:
        if getattr(assessment.environment, field_name, False):
            hazards_active.append(field_name.replace("_", " ").title())

    resources_active = []
    for field_name in [
        "another_adult_present", "first_aid_kit_available", "aed_available",
        "cpr_trained_person_present", "vehicle_available", "phone_available",
    ]:
        if getattr(assessment.resources, field_name, False):
            resources_active.append(
                field_name.replace("_", " ").title()
            )

    return f"""You are an AI emergency assessment assistant for PulseGuard AI, a platform that provides decision support during medical emergencies.

You must follow these rules:
- Never make a diagnosis. This is an assessment decision support tool, not a medical diagnosis system.
- Use professional, calm, clear language.
- Be concise and actionable.
- If data is missing or limited, acknowledge the limitation.
- Output ONLY valid JSON. No markdown, no code fences, no extra text.

Analyze the following emergency assessment data and output a JSON object with these exact fields:
- "overall_assessment": A 2-3 sentence summary of the situation and recommended urgency.
- "immediate_concerns": Array of strings listing specific concerns based on the data.
- "recommended_actions": Array of strings with actionable next steps in priority order.
- "possible_risks": Array of strings listing potential complications or risks.
- "information_needed": Array of strings listing additional data that would improve the assessment.

EMERGENCY ASSESSMENT DATA:
---
Incident Type: {assessment.incident.incident_type}
Description: {assessment.incident.description or "Not specified"}
Time Since Incident: {f"{assessment.incident.time_since_incident} minutes" if assessment.incident.time_since_incident is not None else "Unknown"}
Location: {assessment.incident.location_type or "Not specified"}

Rule Engine Severity: {severity_name}
  Note: This severity level was determined by clinical decision rules. Your assessment must be consistent with this severity level. If severity is HIGH or CRITICAL, your overall_assessment must reflect an urgent, potentially life-threatening situation and explicitly recommend immediate emergency care.

Patient:
  Age: {assessment.patient.age}
  Gender: {assessment.patient.gender or "Not specified"}
  Known Conditions: {conditions}
  Allergies: {allergies}
  Pregnant: {"Yes" if assessment.patient.pregnant else "No" if assessment.patient.pregnant is False else "Unknown"}

Active Symptoms:
{chr(10).join(f"  - {s}" for s in symptoms_active) if symptoms_active else "  None reported"}
  Pain Level: {assessment.symptoms.pain_level if assessment.symptoms.pain_level is not None else "Not reported"} / 10

Vitals:
{chr(10).join(vitals_lines) if vitals_lines else "  No vitals reported"}

Environmental Hazards:
{chr(10).join(f"  - {h}" for h in hazards_active) if hazards_active else "  None reported"}

Available Resources:
{chr(10).join(f"  - {r}" for r in resources_active) if resources_active else "  None reported"}
---

Output ONLY valid JSON with the five fields listed above. Do not include any text outside the JSON object."""
