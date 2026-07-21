import { type UseFormRegister } from "react-hook-form"
import { FormField } from "./form-field"
import type { AssessmentFormData } from "../assessment-wizard"

interface VitalsStepProps {
  register: UseFormRegister<AssessmentFormData>
  errors: Record<string, { message?: string } | undefined>
}

function error(e: Record<string, unknown> | undefined, field: string) {
  const val = field.split('.').reduce((acc: unknown, key) => {
    if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key]
    return undefined
  }, e)
  if (val && typeof val === 'object' && 'message' in val) return (val as { message?: string }).message
  return undefined
}

const vitalsFields = [
  { key: "heart_rate", label: "Heart Rate", unit: "bpm", placeholder: "72" },
  { key: "systolic_bp", label: "Systolic BP", unit: "mmHg", placeholder: "120" },
  { key: "diastolic_bp", label: "Diastolic BP", unit: "mmHg", placeholder: "80" },
  { key: "oxygen_saturation", label: "Oxygen Saturation", unit: "%", placeholder: "98" },
  { key: "temperature", label: "Temperature", unit: "C", placeholder: "36.6" },
] as const

export function VitalsStep({ register, errors }: VitalsStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Vital Signs</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">
          Enter the patient&apos;s current vital signs. Leave fields blank if unknown.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {vitalsFields.map(({ key, label, unit, placeholder }) => (
          <FormField key={key} label={label} error={error(errors, `vitals.${key}`)}>
            <div className="relative">
              <input
                type="number"
                step={key === "temperature" ? "0.1" : "1"}
                placeholder={placeholder}
                {...register(`vitals.${key}` as const, { valueAsNumber: true })}
                className="w-full pr-10"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                {unit}
              </span>
            </div>
          </FormField>
        ))}
      </div>
    </div>
  )
}
