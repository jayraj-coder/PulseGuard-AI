from pydantic import BaseModel


class EnvironmentSchema(BaseModel):
    fire_present: bool = False
    gas_leak: bool = False
    electrical_hazard: bool = False
    water_hazard: bool = False
    traffic_hazard: bool = False
    chemical_exposure: bool = False
    unsafe_structure: bool = False