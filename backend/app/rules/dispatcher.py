from app.schemas.assessment import AssessmentRequest

from app.rules.cardiac import evaluate_cardiac
from app.rules.stroke import evaluate_stroke
from app.rules.trauma import evaluate_trauma
from app.rules.severity import SeverityLevel


RULES = [
    evaluate_cardiac,
    evaluate_stroke,
    evaluate_trauma,
]


def dispatch(
    assessment: AssessmentRequest,
) -> list[SeverityLevel]:
    """
    Execute all registered medical rules and collect their severity results.
    """

    results = []

    for rule in RULES:
        results.append(rule(assessment))

    return results