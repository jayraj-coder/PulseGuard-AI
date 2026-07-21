from app.rules.severity import SeverityLevel
from app.schemas.assessment import AssessmentRequest


def evaluate_cardiac(
    assessment: AssessmentRequest,
) -> SeverityLevel:

    if (
        assessment.symptoms.chest_pain
        and assessment.symptoms.breathing_difficulty
    ):
        return SeverityLevel.HIGH

    return SeverityLevel.NORMAL