import { type UseFormRegister } from "react-hook-form"
import { FormField } from "./form-field"
import type { AssessmentFormData } from "../assessment-wizard"

interface IncidentStepProps {
  register: UseFormRegister<AssessmentFormData>
  errors: Record<string, { message?: string } | undefined>
}

const incidentTypes = [
  { value: "medical", label: "Medical Emergency" },
  { value: "cardiac", label: "Cardiac Event" },
  { value: "stroke", label: "Stroke Symptoms" },
  { value: "trauma", label: "Trauma / Injury" },
  { value: "respiratory", label: "Respiratory Distress" },
  { value: "unconscious", label: "Unconscious Person" },
  { value: "other", label: "Other" },
]

const locationTypes = [
  { value: "home", label: "Home" },
  { value: "workplace", label: "Workplace" },
  { value: "public", label: "Public Space" },
  { value: "outdoor", label: "Outdoor" },
  { value: "vehicle", label: "Vehicle" },
  { value: "other", label: "Other" },
]

const error = (e: Record<string, unknown> | undefined, field: string) => {
  const val = field.split('.').reduce((acc: unknown, key) => {
    if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key]
    return undefined
  }, e)
  if (val && typeof val === 'object' && 'message' in val) return (val as { message?: string }).message
  return undefined
}

export function IncidentStep({ register, errors }: IncidentStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Incident Details</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">Tell us what happened.</p>
      </div>

      <FormField label="Incident Type" error={error(errors, "incident.incident_type")} required>
        <select {...register("incident.incident_type")} className="w-full">
          <option value="">Select type...</option>
          {incidentTypes.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </FormField>

      <FormField label="Description" helperText="Briefly describe what happened">
        <textarea
          {...register("incident.description")}
          rows={3}
          placeholder="Describe the situation..."
          className="w-full resize-none"
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Time Since Incident (minutes)" helperText="How long ago did this happen?">
          <input
            type="number"
            {...register("incident.time_since_incident", { valueAsNumber: true })}
            placeholder="e.g. 15"
            className="w-full"
          />
        </FormField>

        <FormField label="Location Type">
          <select {...register("incident.location_type")} className="w-full">
            <option value="">Select location...</option>
            {locationTypes.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </FormField>
      </div>
    </div>
  )
}
