import { type UseFormRegister } from "react-hook-form"
import { FormField } from "./form-field"
import type { AssessmentFormData } from "../assessment-wizard"

interface PatientStepProps {
  register: UseFormRegister<AssessmentFormData>
  errors: Record<string, unknown>
}

const error = (e: Record<string, unknown> | undefined, field: string) => {
  const val = field.split('.').reduce((acc: unknown, key) => {
    if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key]
    return undefined
  }, e)
  if (val && typeof val === 'object' && 'message' in val) return (val as { message?: string }).message
  return undefined
}

const conditions = [
  "Heart Disease", "Diabetes", "Asthma", "Epilepsy",
  "Hypertension", "Stroke History", "Allergies",
  "None", "Other",
]

const allergyItems = [
  "Medication", "Latex", "Food", "Insect Stings", "None", "Unknown",
]

export function PatientStep({ register, errors }: PatientStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Patient Information</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">Basic details about the person in need.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Age" required error={error(errors, "patient.age")}>
          <input
            type="number"
            {...register("patient.age", { valueAsNumber: true })}
            placeholder="e.g. 45"
            className="w-full"
            min={0}
            max={120}
          />
        </FormField>

        <FormField label="Gender">
          <select {...register("patient.gender")} className="w-full">
            <option value="">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </FormField>
      </div>

      <FormField label="Known Medical Conditions">
        <div className="flex flex-wrap gap-2">
          {conditions.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-sm text-muted-foreground transition-all duration-150 active:scale-[0.97] has-checked:border-medical-blue/30 has-checked:bg-medical-blue/10 has-checked:text-medical-blue has-checked:shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.06)]">
              <input type="checkbox" value={c} {...register("patient.known_conditions")} className="sr-only" />
              {c}
            </label>
          ))}
        </div>
      </FormField>

      <FormField label="Known Allergies">
        <div className="flex flex-wrap gap-2">
          {allergyItems.map((a) => (
            <label key={a} className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-sm text-muted-foreground transition-all duration-150 active:scale-[0.97] has-checked:border-medical-blue/30 has-checked:bg-medical-blue/10 has-checked:text-medical-blue has-checked:shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.06)]">
              <input type="checkbox" value={a} {...register("patient.allergies")} className="sr-only" />
              {a}
            </label>
          ))}
        </div>
      </FormField>

      <FormField label="Pregnant?">
        <div className="flex gap-3">
          {[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
            { value: "unknown", label: "Unknown" },
          ].map((o) => (
            <label key={o.value} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm text-muted-foreground transition-all duration-150 active:scale-[0.97] has-checked:border-medical-blue/30 has-checked:bg-medical-blue/10 has-checked:text-medical-blue has-checked:shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.06)]">
              <input
                type="radio"
                value={o.value}
                {...register("patient.pregnant")}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </div>
      </FormField>
    </div>
  )
}
