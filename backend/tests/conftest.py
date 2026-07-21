import pytest

from app.schemas.assessment import AssessmentRequest
from app.schemas.environment import EnvironmentSchema
from app.schemas.incident import IncidentSchema
from app.schemas.patient import PatientSchema
from app.schemas.resources import ResourcesSchema
from app.schemas.symptoms import SymptomsSchema
from app.schemas.vitals import VitalsSchema


@pytest.fixture
def assessment_factory():
    """
    Factory fixture for creating AssessmentRequest objects.

    Allows individual tests to override only the fields they care about.
    """

    def factory(**symptom_overrides):
        return AssessmentRequest(
            incident=IncidentSchema(
                incident_type="medical"
            ),
            patient=PatientSchema(
                age=25
            ),
            symptoms=SymptomsSchema(
                **symptom_overrides
            ),
            vitals=VitalsSchema(),
            environment=EnvironmentSchema(),
            resources=ResourcesSchema(),
        )

    return factory