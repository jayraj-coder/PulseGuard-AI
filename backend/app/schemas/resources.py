from pydantic import BaseModel


class ResourcesSchema(BaseModel):
    another_adult_present: bool = False
    first_aid_kit_available: bool = False
    aed_available: bool = False
    cpr_trained_person_present: bool = False
    vehicle_available: bool = False
    phone_available: bool = True