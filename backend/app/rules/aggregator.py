from app.rules.severity import SeverityLevel


def aggregate(severities: list[SeverityLevel]) -> SeverityLevel:
    """
    Return the highest severity from all evaluated rules.
    If no severities are provided, return NORMAL.
    """

    if not severities:
        return SeverityLevel.NORMAL

    return max(severities)