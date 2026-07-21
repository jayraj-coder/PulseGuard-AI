from app.schemas.assessment import AssessmentRequest

from app.rules.dispatcher import dispatch
from app.rules.aggregator import aggregate
from app.rules.severity import SeverityLevel


class RuleEngine:

    @staticmethod
    def evaluate(
        assessment: AssessmentRequest,
    ) -> SeverityLevel:

        results = dispatch(assessment)

        final_severity = aggregate(results)

        return final_severity