from app.schemas.assessment import AssessmentRequest
from app.rules.severity import SeverityLevel


def evaluate_stroke(
    assessment: AssessmentRequest,
) -> SeverityLevel:

    symptoms = assessment.symptoms

    if (
        symptoms.face_drooping
        and symptoms.speech_difficulty
    ):
        return SeverityLevel.CRITICAL

    if (
        symptoms.arm_weakness
        and symptoms.confusion
    ):
        return SeverityLevel.HIGH

    return SeverityLevel.NORMAL