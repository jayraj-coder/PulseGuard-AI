from app.rules.severity import SeverityLevel
from app.rules.cardiac import evaluate_cardiac

def test_cardiac_high(assessment_factory):
    """
    Chest pain + Breathing difficulty
    should return HIGH severity.
    """

    assessment = assessment_factory(
        chest_pain=True,
        breathing_difficulty=True,
    )

    severity = evaluate_cardiac(assessment)

    assert severity == SeverityLevel.HIGH


def test_cardiac_normal_when_only_chest_pain(assessment_factory):
    """
    Only chest pain
    should return NORMAL severity.
    """

    assessment = assessment_factory(
        chest_pain=True,
    )

    severity = evaluate_cardiac(assessment)

    assert severity == SeverityLevel.NORMAL


def test_cardiac_normal_when_only_breathing_difficulty(assessment_factory):
    """
    Only breathing difficulty
    should return NORMAL severity.
    """

    assessment = assessment_factory(
        breathing_difficulty=True,
    )

    severity = evaluate_cardiac(assessment)

    assert severity == SeverityLevel.NORMAL


def test_cardiac_normal_when_no_symptoms(assessment_factory):
    """
    No cardiac symptoms
    should return NORMAL severity.
    """

    assessment = assessment_factory()

    severity = evaluate_cardiac(assessment)

    assert severity == SeverityLevel.NORMAL