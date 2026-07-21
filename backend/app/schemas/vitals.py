from typing import Optional

from pydantic import BaseModel, Field


class VitalsSchema(BaseModel):
    heart_rate: Optional[int] = Field(default=None, ge=20, le=250)

    systolic_bp: Optional[int] = Field(default=None, ge=40, le=300)

    diastolic_bp: Optional[int] = Field(default=None, ge=20, le=200)

    oxygen_saturation: Optional[int] = Field(
        default=None,
        ge=0,
        le=100,
    )

    temperature: Optional[float] = Field(
        default=None,
        ge=30.0,
        le=45.0,
    )