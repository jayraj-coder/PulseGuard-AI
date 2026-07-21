from fastapi import APIRouter

from app.schemas.assessment import AssessmentRequest
from app.schemas.api_response import APIResponse
from app.services.assessment_service import AssessmentService

router = APIRouter()


@router.post(
    "/assessment",
    response_model=APIResponse,
)
async def assess_patient(
    assessment: AssessmentRequest,
) -> APIResponse:
    result = await AssessmentService.assess(assessment)

    response_data = {
        "severity": result.severity.name,
    }

    if result.ai_assessment:
        response_data["overall_assessment"] = result.ai_assessment.overall_assessment
        response_data["immediate_concerns"] = result.ai_assessment.immediate_concerns
        response_data["recommended_actions"] = result.ai_assessment.recommended_actions
        response_data["possible_risks"] = result.ai_assessment.possible_risks
        response_data["information_needed"] = result.ai_assessment.information_needed

    return APIResponse(
        success=True,
        message="Assessment completed successfully.",
        data=response_data,
    )
