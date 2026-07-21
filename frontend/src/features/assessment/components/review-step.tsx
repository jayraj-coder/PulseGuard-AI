import { motion } from "framer-motion"
import { staggerChildren, staggerItem } from "@/lib/animations"
import type { AssessmentFormData } from "../assessment-wizard"

interface ReviewStepProps {
  data: AssessmentFormData
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div variants={staggerItem} className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="rounded-xl border border-border/50 bg-surface/50 p-4 text-sm text-muted-foreground">
        {children}
      </div>
    </motion.div>
  )
}

function Field({ label, value }: { label: string; value: unknown }) {
  const display = value === null || value === undefined || value === ""
    ? <span className="italic text-muted-foreground/50">Not provided</span>
    : String(value)

  return (
    <div className="flex justify-between gap-4 py-1.5">
      <span className="shrink-0">{label}</span>
      <span className="text-right font-medium text-foreground">{display}</span>
    </div>
  )
}

function BoolList({ items }: { items: { label: string; value: unknown }[] }) {
  const selected = items.filter((i) => i.value)
  if (selected.length === 0) {
    return <span className="italic text-muted-foreground/50">None selected</span>
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {selected.map((i) => (
        <span key={i.label} className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs">
          {i.label}
        </span>
      ))}
    </div>
  )
}

export function ReviewStep({ data }: ReviewStepProps) {
  const symptoms = [
    { label: "Chest Pain", value: data.symptoms.chest_pain },
    { label: "Breathing Difficulty", value: data.symptoms.breathing_difficulty },
    { label: "Unconscious", value: data.symptoms.unconscious },
    { label: "Severe Bleeding", value: data.symptoms.severe_bleeding },
    { label: "Seizure", value: data.symptoms.seizure },
    { label: "Fever", value: data.symptoms.fever },
    { label: "Face Drooping", value: data.symptoms.face_drooping },
    { label: "Arm Weakness", value: data.symptoms.arm_weakness },
    { label: "Speech Difficulty", value: data.symptoms.speech_difficulty },
    { label: "Confusion", value: data.symptoms.confusion },
    { label: "Vision Loss", value: data.symptoms.vision_loss },
    { label: "Loss of Balance", value: data.symptoms.loss_of_balance },
  ]

  const hazards = [
    { label: "Fire", value: data.environment.fire_present },
    { label: "Gas Leak", value: data.environment.gas_leak },
    { label: "Electrical", value: data.environment.electrical_hazard },
    { label: "Water", value: data.environment.water_hazard },
    { label: "Traffic", value: data.environment.traffic_hazard },
    { label: "Chemical", value: data.environment.chemical_exposure },
    { label: "Unsafe Structure", value: data.environment.unsafe_structure },
  ]

  const resources = [
    { label: "Another Adult", value: data.resources.another_adult_present },
    { label: "First Aid Kit", value: data.resources.first_aid_kit_available },
    { label: "AED", value: data.resources.aed_available },
    { label: "CPR Trained", value: data.resources.cpr_trained_person_present },
    { label: "Vehicle", value: data.resources.vehicle_available },
    { label: "Phone", value: data.resources.phone_available },
  ]

  return (
    <motion.div
      variants={staggerChildren}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Review Assessment</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">Confirm all information before submitting.</p>
      </div>

      <Section title="Incident">
        <Field label="Type" value={data.incident.incident_type} />
        <Field label="Description" value={data.incident.description} />
        <Field label="Time Since" value={data.incident.time_since_incident ? `${data.incident.time_since_incident} min` : null} />
        <Field label="Location" value={data.incident.location_type} />
      </Section>

      <Section title="Patient">
        <Field label="Age" value={data.patient.age} />
        <Field label="Gender" value={data.patient.gender} />
        <Field label="Conditions" value={data.patient.known_conditions?.length ? data.patient.known_conditions.join(", ") : null} />
        <Field label="Allergies" value={data.patient.allergies?.length ? data.patient.allergies.join(", ") : null} />
        <Field label="Pregnant" value={data.patient.pregnant === null ? null : data.patient.pregnant ? "Yes" : "No"} />
      </Section>

      <Section title="Symptoms">
        <BoolList items={symptoms} />
        <Field label="Pain Level" value={data.symptoms.pain_level ?? null} />
      </Section>

      <Section title="Vitals">
        <Field label="Heart Rate" value={data.vitals.heart_rate ? `${data.vitals.heart_rate} bpm` : null} />
        <Field label="Systolic BP" value={data.vitals.systolic_bp ? `${data.vitals.systolic_bp} mmHg` : null} />
        <Field label="Diastolic BP" value={data.vitals.diastolic_bp ? `${data.vitals.diastolic_bp} mmHg` : null} />
        <Field label="SpO2" value={data.vitals.oxygen_saturation ? `${data.vitals.oxygen_saturation}%` : null} />
        <Field label="Temperature" value={data.vitals.temperature ? `${data.vitals.temperature}°C` : null} />
      </Section>

      <Section title="Hazards">
        <BoolList items={hazards} />
      </Section>

      <Section title="Resources">
        <BoolList items={resources} />
      </Section>
    </motion.div>
  )
}