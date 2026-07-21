from typing import Optional

from pydantic import BaseModel


class SymptomsSchema(BaseModel):
    chest_pain: bool = False
    breathing_difficulty: bool = False
    unconscious: bool = False
    severe_bleeding: bool = False
    seizure: bool = False
    fever: bool = False
    vomiting: bool = False
    dizziness: bool = False
    swelling: bool = False

    # Stroke-related symptoms
    face_drooping: bool = False
    arm_weakness: bool = False
    speech_difficulty: bool = False
    confusion: bool = False
    vision_loss: bool = False
    loss_of_balance: bool = False

    pain_level: Optional[int] = None