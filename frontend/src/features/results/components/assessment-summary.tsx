import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"

import type { AssessmentFormData } from "@/features/assessment/assessment-wizard"

interface AssessmentSummaryProps {
  data: AssessmentFormData | null
}

function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-xl border border-border/50 bg-white/[0.02] backdrop-blur-2xl transition-all duration-300 hover:border-medical-blue/20 hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.04)]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between p-4 text-left text-sm font-medium text-foreground transition-colors hover:text-medical-blue"
      >
        <span className="flex items-center gap-2">
          {title}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {open ? <ChevronUp className="size-4 text-muted-foreground/60" /> : <ChevronDown className="size-4 text-muted-foreground/60" />}
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/50 px-4 pb-4 pt-3">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FieldRow({ label, value }: { label: string; value: unknown }) {
  const display = value === null || value === undefined || value === ""
    ? <span className="italic text-muted-foreground/50">Not provided</span>
    : String(value)

  return (
    <div className="flex justify-between gap-4 py-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">{display}</span>
    </div>
  )
}

function BoolSummary({ items }: { items: { label: string; value: unknown }[] }) {
  const selected = items.filter((i) => i.value)
  if (selected.length === 0) {
    return <span className="text-sm italic text-muted-foreground/50">None selected</span>
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {selected.map((i) => (
        <span key={i.label} className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-foreground">
          {i.label}
        </span>
      ))}
    </div>
  )
}

export function AssessmentSummary({ data }: AssessmentSummaryProps) {
  if (!data) {
    return (
      <div className="rounded-xl border border-border bg-surface/30 p-6 text-center text-sm text-muted-foreground">
        Assessment data not available.
      </div>
    )
  }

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
    <div className="space-y-3">
      <h3 className="text-h5 font-semibold text-foreground">Assessment Data</h3>

      <CollapsibleSection title="Incident">
        <FieldRow label="Type" value={data.incident.incident_type} />
        <FieldRow label="Description" value={data.incident.description} />
        <FieldRow label="Time Since" value={data.incident.time_since_incident ? `${data.incident.time_since_incident} min` : null} />
        <FieldRow label="Location" value={data.incident.location_type} />
      </CollapsibleSection>

      <CollapsibleSection title="Patient">
        <FieldRow label="Age" value={data.patient.age} />
        <FieldRow label="Gender" value={data.patient.gender} />
        <FieldRow label="Conditions" value={data.patient.known_conditions?.join(", ")} />
        <FieldRow label="Allergies" value={data.patient.allergies?.join(", ")} />
        <FieldRow label="Pregnant" value={data.patient.pregnant === null ? "Unknown" : data.patient.pregnant === "yes" ? "Yes" : "No"} />
      </CollapsibleSection>

      <CollapsibleSection title="Symptoms">
        <BoolSummary items={symptoms} />
        <div className="mt-2">
          <FieldRow label="Pain Level" value={data.symptoms.pain_level ?? null} />
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Vitals">
        <FieldRow label="Heart Rate" value={data.vitals.heart_rate ? `${data.vitals.heart_rate} bpm` : null} />
        <FieldRow label="Systolic BP" value={data.vitals.systolic_bp ? `${data.vitals.systolic_bp} mmHg` : null} />
        <FieldRow label="Diastolic BP" value={data.vitals.diastolic_bp ? `${data.vitals.diastolic_bp} mmHg` : null} />
        <FieldRow label="SpO2" value={data.vitals.oxygen_saturation ? `${data.vitals.oxygen_saturation}%` : null} />
        <FieldRow label="Temperature" value={data.vitals.temperature ? `${data.vitals.temperature}C` : null} />
      </CollapsibleSection>

      <CollapsibleSection title="Environment">
        <BoolSummary items={hazards} />
      </CollapsibleSection>

      <CollapsibleSection title="Resources">
        <BoolSummary items={resources} />
      </CollapsibleSection>
    </div>
  )
}
