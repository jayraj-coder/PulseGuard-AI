import { type UseFormRegister } from "react-hook-form"
import type { AssessmentFormData } from "../assessment-wizard"

interface EnvironmentStepProps {
  register: UseFormRegister<AssessmentFormData>
}

const hazards = [
  { key: "fire_present", label: "Fire", desc: "Visible flames or smoke" },
  { key: "gas_leak", label: "Gas Leak", desc: "Smell of gas or hissing sound" },
  { key: "electrical_hazard", label: "Electrical Hazard", desc: "Exposed wires or electrical danger" },
  { key: "water_hazard", label: "Water Hazard", desc: "Flooding or drowning risk" },
  { key: "traffic_hazard", label: "Traffic Hazard", desc: "Near moving vehicles or road" },
  { key: "chemical_exposure", label: "Chemical Exposure", desc: "Spills, fumes, or toxic substances" },
  { key: "unsafe_structure", label: "Unsafe Structure", desc: "Collapse risk or unstable building" },
] as const

export function EnvironmentStep({ register }: EnvironmentStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Environmental Hazards</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">Select any hazards present at the scene.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {hazards.map(({ key, label, desc }) => (
          <label
            key={key}
            className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-all duration-150 active:scale-[0.98] has-checked:border-amber-500/30 has-checked:bg-amber-500/[0.04]"
          >
            <input type="checkbox" {...register(`environment.${key}` as const)} className="peer sr-only" />
            <div className="flex size-5 shrink-0 items-center justify-center rounded-md border border-border transition-all duration-150 peer-checked:bg-amber-500 peer-checked:border-amber-500 peer-checked:shadow-[0_0_8px_oklch(0.879_0.169_91.605_/_0.2)]">
              <svg className="size-3 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-medium text-foreground">{label}</span>
              <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}
