from app.rules.engine import RuleEngine
from app.rules.severity import SeverityLevel


def test_engine_returns_normal(assessment_factory):
    assessment = assessment_factory()

    severity = RuleEngine.evaluate(assessment)

    assert severity == SeverityLevel.NORMAL


def test_engine_returns_high_for_cardiac(assessment_factory):
    assessment = assessment_factory(
        chest_pain=True,
        breathing_difficulty=True,
    )

    severity = RuleEngine.evaluate(assessment)

    assert severity == SeverityLevel.HIGH


def test_engine_returns_critical_for_stroke(assessment_factory):
    assessment = assessment_factory(
        face_drooping=True,
        speech_difficulty=True,
    )

    severity = RuleEngine.evaluate(assessment)

    assert severity == SeverityLevel.CRITICAL


def test_engine_returns_critical_for_trauma(assessment_factory):
    assessment = assessment_factory(
        unconscious=True,
    )

    severity = RuleEngine.evaluate(assessment)

    assert severity == SeverityLevel.CRITICAL


def test_engine_returns_highest_severity_when_multiple_rules_match(assessment_factory):
    assessment = assessment_factory(
        chest_pain=True,
        breathing_difficulty=True,
        unconscious=True,
    )

    severity = RuleEngine.evaluate(assessment)

    assert severity == SeverityLevel.CRITICAL