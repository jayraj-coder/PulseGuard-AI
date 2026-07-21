import { useState } from "react"
import { type UseFormRegister } from "react-hook-form"
import { FormField } from "./form-field"
import type { AssessmentFormData } from "../assessment-wizard"

interface SymptomsStepProps {
  register: UseFormRegister<AssessmentFormData>
}

const symptomList = [
  { key: "chest_pain", label: "Chest Pain" },
  { key: "breathing_difficulty", label: "Breathing Difficulty" },
  { key: "unconscious", label: "Unconscious" },
  { key: "severe_bleeding", label: "Severe Bleeding" },
  { key: "seizure", label: "Seizure" },
  { key: "fever", label: "Fever" },
  { key: "vomiting", label: "Vomiting" },
  { key: "dizziness", label: "Dizziness" },
  { key: "swelling", label: "Swelling" },
  { key: "face_drooping", label: "Face Drooping" },
  { key: "arm_weakness", label: "Arm Weakness" },
  { key: "speech_difficulty", label: "Speech Difficulty" },
  { key: "confusion", label: "Confusion" },
  { key: "vision_loss", label: "Vision Loss" },
  { key: "loss_of_balance", label: "Loss of Balance" },
] as const

export function SymptomsStep({ register }: SymptomsStepProps) {
  const [painValue, setPainValue] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h4 font-semibold text-foreground">Symptoms</h2>
        <p className="mt-1 text-body-sm text-muted-foreground">Select all symptoms present.</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {symptomList.map(({ key, label }) => (
          <label
            key={key}
            className="group flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface p-3 transition-all duration-150 active:scale-[0.98] has-checked:border-medical-blue/30 has-checked:bg-medical-blue/[0.04] has-checked:shadow-[0_0_16px_oklch(0.623_0.214_259.815_/_0.06)]"
          >
            <input
              type="checkbox"
              {...register(`symptoms.${key}` as const)}
              className="peer sr-only"
            />
            <div className="flex size-5 items-center justify-center rounded-md border border-border transition-all duration-150 peer-checked:bg-medical-blue peer-checked:border-medical-blue peer-checked:shadow-[0_0_8px_oklch(0.623_0.214_259.815_/_0.2)]">
              <svg className="size-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-sm text-foreground">{label}</span>
          </label>
        ))}
      </div>

      <FormField label="Pain Level (0-10)" helperText="0 = no pain, 10 = worst possible">
        <div className="space-y-2">
          <div className="relative pt-1">
            <input
              type="range"
              min={0}
              max={10}
              {...register("symptoms.pain_level", {
                valueAsNumber: true,
                onChange: (e) => setPainValue(Number(e.target.value)),
              })}
              className="w-full accent-medical-blue"
            />
            {/* Value indicator */}
            {painValue !== null && (
              <div
                className="pointer-events-none absolute -top-1 flex items-center justify-center transition-all duration-100"
                style={{
                  left: `${(painValue / 10) * 100}%`,
                  transform: "translateX(-50%)",
                }}
              >
                <span className="inline-flex items-center justify-center rounded-md bg-medical-blue px-2 py-0.5 text-[10px] font-semibold text-white shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.2)]">
                  {painValue}
                </span>
              </div>
            )}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 — None</span>
            <span>5 — Moderate</span>
            <span>10 — Worst</span>
          </div>
        </div>
      </FormField>
    </div>
  )
}
