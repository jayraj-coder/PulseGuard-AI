from app.rules.dispatcher import dispatch
from app.rules.severity import SeverityLevel


def test_dispatcher_returns_all_normal(assessment_factory):
    assessment = assessment_factory()

    result = dispatch(assessment)

    assert result == [
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
    ]


def test_dispatcher_cardiac_high(assessment_factory):
    assessment = assessment_factory(
        chest_pain=True,
        breathing_difficulty=True,
    )

    result = dispatch(assessment)

    assert result == [
        SeverityLevel.HIGH,
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
    ]


def test_dispatcher_stroke_critical(assessment_factory):
    assessment = assessment_factory(
        face_drooping=True,
        speech_difficulty=True,
    )

    result = dispatch(assessment)

    assert result == [
        SeverityLevel.NORMAL,
        SeverityLevel.CRITICAL,
        SeverityLevel.NORMAL,
    ]


def test_dispatcher_trauma_critical(assessment_factory):
    assessment = assessment_factory(
        unconscious=True,
    )

    result = dispatch(assessment)

    assert result == [
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
        SeverityLevel.CRITICAL,
    ]