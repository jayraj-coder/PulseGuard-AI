from app.schemas.assessment import AssessmentRequest
from app.rules.severity import SeverityLevel


def evaluate_trauma(
    assessment: AssessmentRequest,
) -> SeverityLevel:
    """
    Evaluate trauma-related symptoms.
    """

    symptoms = assessment.symptoms

    if symptoms.unconscious:
        return SeverityLevel.CRITICAL

    if symptoms.severe_bleeding:
        return SeverityLevel.HIGH

    if (
        symptoms.pain_level is not None
        and symptoms.pain_level >= 8
    ):
        return SeverityLevel.MEDIUM

    return SeverityLevel.NORMAL