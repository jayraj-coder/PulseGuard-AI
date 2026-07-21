import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ClipboardList, GitBranch, BrainCircuit, AlertTriangle, Lightbulb, CheckCircle2 } from "lucide-react"

interface TimelineStep {
  icon: React.ElementType
  title: string
  description: string
}

const timelineSteps: TimelineStep[] = [
  { icon: ClipboardList, title: "Assessment Submitted", description: "Patient data and incident details received" },
  { icon: GitBranch, title: "Rule Engine", description: "Medical rules evaluated for cardiac, stroke, and trauma indicators" },
  { icon: BrainCircuit, title: "AI Analysis", description: "Cross-referenced symptoms and vital signs against medical patterns" },
  { icon: AlertTriangle, title: "Severity Generated", description: "Multi-factor severity level determined from all inputs" },
  { icon: Lightbulb, title: "Recommendations Ready", description: "Actionable guidance prepared based on severity assessment" },
  { icon: CheckCircle2, title: "Result Delivered", description: "Complete assessment report with findings and next steps" },
]

const stepVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
}

export function EmergencyTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = !!useInView(sectionRef, { once: true, margin: "-80px" })
  const prefersReduced = useReducedMotion()

  return (
    <div className="space-y-4">
      <h3 className="text-h5 font-semibold text-foreground">Emergency Timeline</h3>
      <div ref={sectionRef} className="relative pl-8">
        {/* Animated timeline line */}
        <div className="absolute left-[15px] top-2 h-[calc(100%-16px)] w-px overflow-hidden">
          <motion.div
            initial={{ height: 0 }}
            animate={inView && !prefersReduced ? { height: "100%" } : { height: "100%" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="h-full w-full rounded-full"
            style={{
              background: "linear-gradient(to bottom, oklch(0.623 0.214 259.815), oklch(0.623 0.214 259.815 / 0.3), oklch(0.696 0.17 162.48 / 0.1))",
            }}
          />
        </div>

        <div className="space-y-8">
          {timelineSteps.map((step, i) => (
            <motion.div
              key={step.title}
              custom={i}
              variants={prefersReduced ? undefined : stepVariants}
              initial={prefersReduced ? undefined : "hidden"}
              animate={inView ? "visible" : "hidden"}
              className="group relative"
            >
              <motion.div
                initial={prefersReduced ? undefined : { scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.15, ease: "easeOut" }}
                className="absolute -left-8 flex size-8 items-center justify-center rounded-full border border-medical-blue/20 bg-background-deep text-medical-blue transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_oklch(0.623_0.214_259.815_/_0.2)]"
              >
                <step.icon className="size-3.5" />
              </motion.div>
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] as const }}
              >
                <p className="text-sm font-medium text-foreground">{step.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
