from app.rules.severity import SeverityLevel
from app.rules.trauma import evaluate_trauma


def test_trauma_critical(assessment_factory):
    assessment = assessment_factory(
        unconscious=True,
    )

    severity = evaluate_trauma(assessment)

    assert severity == SeverityLevel.CRITICAL


def test_trauma_high(assessment_factory):
    assessment = assessment_factory(
        severe_bleeding=True,
    )

    severity = evaluate_trauma(assessment)

    assert severity == SeverityLevel.HIGH


def test_trauma_medium(assessment_factory):
    assessment = assessment_factory(
        pain_level=8,
    )

    severity = evaluate_trauma(assessment)

    assert severity == SeverityLevel.MEDIUM


def test_trauma_normal(assessment_factory):
    assessment = assessment_factory()

    severity = evaluate_trauma(assessment)

    assert severity == SeverityLevel.NORMAL