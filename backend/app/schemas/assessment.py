from pydantic import BaseModel

from app.schemas.environment import EnvironmentSchema
from app.schemas.incident import IncidentSchema
from app.schemas.patient import PatientSchema
from app.schemas.resources import ResourcesSchema
from app.schemas.symptoms import SymptomsSchema
from app.schemas.vitals import VitalsSchema


class AssessmentRequest(BaseModel):
    incident: IncidentSchema
    patient: PatientSchema
    symptoms: SymptomsSchema
    vitals: VitalsSchema
    environment: EnvironmentSchema
    resources: ResourcesSchema