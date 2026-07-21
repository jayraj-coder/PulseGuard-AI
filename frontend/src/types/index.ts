export interface Incident {
  incident_type: string
  description: string | null
  time_since_incident: number | null
  location_type: string | null
}

export interface Patient {
  age: number
  gender: string | null
  known_conditions: string[]
  allergies: string[]
  pregnant: boolean | null
}

export interface Symptoms {
  chest_pain: boolean
  breathing_difficulty: boolean
  unconscious: boolean
  severe_bleeding: boolean
  seizure: boolean
  fever: boolean
  vomiting: boolean
  dizziness: boolean
  swelling: boolean
  face_drooping: boolean
  arm_weakness: boolean
  speech_difficulty: boolean
  confusion: boolean
  vision_loss: boolean
  loss_of_balance: boolean
  pain_level: number | null
}

export interface Vitals {
  heart_rate: number | null
  systolic_bp: number | null
  diastolic_bp: number | null
  oxygen_saturation: number | null
  temperature: number | null
}

export interface Environment {
  fire_present: boolean
  gas_leak: boolean
  electrical_hazard: boolean
  water_hazard: boolean
  traffic_hazard: boolean
  chemical_exposure: boolean
  unsafe_structure: boolean
}

export interface Resources {
  another_adult_present: boolean
  first_aid_kit_available: boolean
  aed_available: boolean
  cpr_trained_person_present: boolean
  vehicle_available: boolean
  phone_available: boolean
}

export interface AssessmentRequest {
  incident: Incident
  patient: Patient
  symptoms: Symptoms
  vitals: Vitals
  environment: Environment
  resources: Resources
}

export interface AssessmentResponseData {
  severity: string
  overall_assessment?: string
  immediate_concerns?: string[]
  recommended_actions?: string[]
  possible_risks?: string[]
  information_needed?: string[]
  summary?: string
  recommendations?: string[]
  rule_results?: Record<string, unknown>
}

export interface APIResponse<T = unknown> {
  success: boolean
  message: string
  data: T
}

export interface HealthResponse {
  status: string
  timestamp: string
}
