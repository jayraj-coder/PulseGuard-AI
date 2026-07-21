from typing import Optional

from pydantic import BaseModel, Field


class PatientSchema(BaseModel):
    age: int = Field(..., ge=0, le=120)
    gender: Optional[str] = None
    known_conditions: list[str] = Field(default_factory=list)
    allergies: list[str] = Field(default_factory=list)
    pregnant: Optional[bool] = None