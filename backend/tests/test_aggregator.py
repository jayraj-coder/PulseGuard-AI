from app.rules.aggregator import aggregate
from app.rules.severity import SeverityLevel


def test_aggregate_empty_returns_normal():
    result = aggregate([])

    assert result == SeverityLevel.NORMAL


def test_aggregate_returns_highest_severity():
    result = aggregate([
        SeverityLevel.NORMAL,
        SeverityLevel.MEDIUM,
        SeverityLevel.CRITICAL,
        SeverityLevel.HIGH,
    ])

    assert result == SeverityLevel.CRITICAL


def test_aggregate_all_normal():
    result = aggregate([
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
        SeverityLevel.NORMAL,
    ])

    assert result == SeverityLevel.NORMAL


def test_aggregate_single_value():
    result = aggregate([
        SeverityLevel.HIGH,
    ])

    assert result == SeverityLevel.HIGH