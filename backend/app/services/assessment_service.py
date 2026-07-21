from app.core.logging import logger
from app.rules.engine import RuleEngine
from app.rules.severity import SeverityLevel
from app.schemas.ai_response import AIAssessmentResponse
from app.schemas.assessment import AssessmentRequest
from app.services.ai_service import call_ai_assessment


class AssessmentResult:
    def __init__(
        self,
        severity: SeverityLevel,
        ai_assessment: AIAssessmentResponse | None,
        ai_available: bool,
    ):
        self.severity = severity
        self.ai_assessment = ai_assessment
        self.ai_available = ai_available


class AssessmentService:
    @staticmethod
    async def assess(
        assessment: AssessmentRequest,
    ) -> AssessmentResult:
        severity = RuleEngine.evaluate(assessment)

        ai_assessment: AIAssessmentResponse | None = None
        ai_available = False

        try:
            ai_assessment = await call_ai_assessment(assessment, severity.name)
            ai_available = True
            logger.info("AI assessment completed successfully")
        except Exception as e:
            logger.warning("AI assessment unavailable, using fallback: %s", e)

        return AssessmentResult(
            severity=severity,
            ai_assessment=ai_assessment,
            ai_available=ai_available,
        )
