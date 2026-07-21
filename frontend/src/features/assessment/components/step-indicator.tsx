import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Step {
  id: string
  label: string
}

interface StepIndicatorProps {
  steps: Step[]
  currentStep: number
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Assessment progress" className="w-full">
      <ol className="flex items-center justify-between">
        {steps.map((step, i) => {
          const state = i < currentStep ? "completed" : i === currentStep ? "current" : "upcoming"
          return (
            <li key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  initial={false}
                  animate={
                    state === "completed"
                      ? { scale: 1, backgroundColor: "oklch(0.623 0.214 259.815)", borderColor: "oklch(0.623 0.214 259.815)" }
                      : state === "current"
                      ? { scale: [1, 1.12, 1], borderColor: "oklch(0.623 0.214 259.815)" }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-shadow duration-300",
                    state === "completed" && "border-medical-blue bg-medical-blue text-white shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.3)]",
                    state === "current" && "border-medical-blue text-medical-blue shadow-[0_0_16px_oklch(0.623_0.214_259.815_/_0.2)]",
                    state === "upcoming" && "border-border text-muted-foreground/40"
                  )}
                >
                  {state === "completed" ? (
                    <motion.svg
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="size-3.5"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <motion.path
                        d="M2 6l3 3 5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      />
                    </motion.svg>
                  ) : (
                    i + 1
                  )}
                </motion.div>
                <span
                  className={cn(
                    "hidden text-xs font-medium transition-all duration-300 sm:block",
                    state === "completed" && "text-medical-blue",
                    state === "current" && "text-foreground",
                    state === "upcoming" && "text-muted-foreground/40"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="mx-3 flex-1">
                  <div className="relative h-px overflow-hidden rounded-full bg-border">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: i < currentStep ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                      className="h-full bg-gradient-to-r from-medical-blue to-emerald"
                    />
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
