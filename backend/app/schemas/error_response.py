from typing import Any

from pydantic import BaseModel, Field


class ErrorDetails(BaseModel):
    code: str = Field(..., examples=["ASSESSMENT_ERROR"])
    details: Any | None = None


class ErrorResponse(BaseModel):
    success: bool = False
    message: str
    error: ErrorDetails