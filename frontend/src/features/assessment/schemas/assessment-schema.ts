import { z } from "zod"

export const incidentSchema = z.object({
  incident_type: z.string().min(1, "Select an incident type"),
  description: z.string().nullable(),
  time_since_incident: z.coerce.number().min(0).nullable(),
  location_type: z.string().nullable(),
})

export const patientSchema = z.object({
  age: z.coerce.number().min(0, "Min 0").max(120, "Max 120"),
  gender: z.string().nullable(),
  known_conditions: z.array(z.string()),
  allergies: z.array(z.string()),
  pregnant: z.string().nullable(),
})

export const symptomsSchema = z.object({
  chest_pain: z.boolean(),
  breathing_difficulty: z.boolean(),
  unconscious: z.boolean(),
  severe_bleeding: z.boolean(),
  seizure: z.boolean(),
  fever: z.boolean(),
  vomiting: z.boolean(),
  dizziness: z.boolean(),
  swelling: z.boolean(),
  face_drooping: z.boolean(),
  arm_weakness: z.boolean(),
  speech_difficulty: z.boolean(),
  confusion: z.boolean(),
  vision_loss: z.boolean(),
  loss_of_balance: z.boolean(),
  pain_level: z.coerce.number().min(0).max(10).nullable(),
})

export const vitalsSchema = z.object({
  heart_rate: z.coerce.number().min(20, "Min 20").max(250, "Max 250").nullable(),
  systolic_bp: z.coerce.number().min(40, "Min 40").max(300, "Max 300").nullable(),
  diastolic_bp: z.coerce.number().min(20, "Min 20").max(200, "Max 200").nullable(),
  oxygen_saturation: z.coerce.number().min(0, "Min 0").max(100, "Max 100").nullable(),
  temperature: z.coerce.number().min(30, "Min 30").max(45, "Max 45").nullable(),
})

export const environmentSchema = z.object({
  fire_present: z.boolean(),
  gas_leak: z.boolean(),
  electrical_hazard: z.boolean(),
  water_hazard: z.boolean(),
  traffic_hazard: z.boolean(),
  chemical_exposure: z.boolean(),
  unsafe_structure: z.boolean(),
})

export const resourcesSchema = z.object({
  another_adult_present: z.boolean(),
  first_aid_kit_available: z.boolean(),
  aed_available: z.boolean(),
  cpr_trained_person_present: z.boolean(),
  vehicle_available: z.boolean(),
  phone_available: z.boolean(),
})
