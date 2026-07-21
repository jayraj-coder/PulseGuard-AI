from pydantic import BaseModel, Field


class AIAssessmentResponse(BaseModel):
    overall_assessment: str = Field(
        description="Concise natural language summary of the assessment"
    )
    immediate_concerns: list[str] = Field(
        default_factory=list,
        description="List of immediate medical concerns identified",
    )
    recommended_actions: list[str] = Field(
        default_factory=list,
        description="Numbered list of recommended next steps",
    )
    possible_risks: list[str] = Field(
        default_factory=list,
        description="Potential risks or complications to monitor",
    )
    information_needed: list[str] = Field(
        default_factory=list,
        description="Additional information that would improve assessment accuracy",
    )
