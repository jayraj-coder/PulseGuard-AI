from app.rules.severity import SeverityLevel
from app.rules.stroke import evaluate_stroke


def test_stroke_critical(assessment_factory):
    assessment = assessment_factory(
        face_drooping=True,
        speech_difficulty=True,
    )

    severity = evaluate_stroke(assessment)

    assert severity == SeverityLevel.CRITICAL


def test_stroke_high(assessment_factory):
    assessment = assessment_factory(
        arm_weakness=True,
        confusion=True,
    )

    severity = evaluate_stroke(assessment)

    assert severity == SeverityLevel.HIGH


def test_stroke_normal_partial_symptoms(assessment_factory):
    assessment = assessment_factory(
        face_drooping=True,
    )

    severity = evaluate_stroke(assessment)

    assert severity == SeverityLevel.NORMAL


def test_stroke_normal_no_symptoms(assessment_factory):
    assessment = assessment_factory()

    severity = evaluate_stroke(assessment)

    assert severity == SeverityLevel.NORMAL