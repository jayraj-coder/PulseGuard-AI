import { motion } from "framer-motion"
import { Shield, Timer } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WelcomeStepProps {
  onStart: () => void
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="mx-auto max-w-lg text-center"
    >
      <div className="mb-6 flex justify-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-medical-blue/20 bg-gradient-to-br from-medical-blue/[0.12] to-medical-blue/[0.04] shadow-[0_0_24px_oklch(0.623_0.214_259.815_/_0.1)]">
          <Shield className="size-8 text-medical-blue" />
        </div>
      </div>

      <h1 className="text-h2 font-semibold text-foreground">
        Emergency Assessment
      </h1>
      <p className="mt-3 text-body text-muted-foreground">
        Answer a few structured questions about the situation. Our AI-powered rule engine will analyze the data and provide a severity assessment with recommendations.
      </p>

      <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 rounded-xl border border-border/50 bg-surface/50 p-4 text-left text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <Timer className="size-4 shrink-0 text-medical-blue" />
          <span>Estimated time: 3-5 minutes</span>
        </div>
        <div className="flex items-start gap-3">
          <Shield className="size-4 shrink-0 text-medical-blue" />
          <span>Your data stays on this device. Nothing is stored permanently.</span>
        </div>
      </div>

      <Button
        size="lg"
        onClick={onStart}
        className="mt-8 h-12 px-10 text-base bg-medical-blue text-white hover:bg-medical-blue/90 shadow-lg shadow-medical-blue/25"
      >
        Start Assessment
      </Button>
    </motion.div>
  )
}
