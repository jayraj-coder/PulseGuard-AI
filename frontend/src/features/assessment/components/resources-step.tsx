import { type UseFormRegister } from "react-hook-form"
import type { AssessmentFormData } from "../assessment-wizard"

interface ResourcesStepProps {
  register: UseFormRegister<AssessmentFormData>
}

const resourceItems = [
  { key: "another_adult_present", label: "Another Adult Present" },
  { key: "first_aid_kit_available", label: "First Aid Kit Available" },
  { key: "aed_available", label: "AED Available" },
  { key: "cpr_trained_person_present", label: "CPR-Trained Person Present" },
  { key: "vehicle_available", label: "Vehicle Available" },
  { key: "phone_available", label: "Phone Available" },
] as const

export function ResourcesStep({ register }: ResourcesStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Available Resources</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">What resources are currently available?</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {resourceItems.map(({ key, label }) => (
          <label
            key={key}
            className="group flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-all duration-150 active:scale-[0.98] has-checked:border-emerald/30 has-checked:bg-emerald/[0.04]"
          >
            <input type="checkbox" {...register(`resources.${key}` as const)} className="peer sr-only" />
            <div className="flex size-5 shrink-0 items-center justify-center rounded-md border border-border transition-all duration-150 peer-checked:bg-emerald peer-checked:border-emerald peer-checked:shadow-[0_0_8px_oklch(0.696_0.17_162.48_/_0.2)]">
              <svg className="size-3 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-sm text-foreground">{label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
