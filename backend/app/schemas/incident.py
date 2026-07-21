from typing import Optional

from pydantic import BaseModel


class IncidentSchema(BaseModel):
    incident_type: str
    description: Optional[str] = None
    time_since_incident: Optional[int] = None
    location_type: Optional[str] = None