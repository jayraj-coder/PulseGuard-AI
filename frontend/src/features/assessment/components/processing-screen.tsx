import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

const phases = [
  { text: "AI is analyzing assessment data...", duration: 800 },
  { text: "Rule Engine evaluating clinical indicators...", duration: 700 },
  { text: "Checking emergency severity thresholds...", duration: 600 },
  { text: "Calculating risk score...", duration: 500 },
  { text: "Preparing recommendations...", duration: 400 },
]

interface ProcessingScreenProps {
  onComplete: () => void
  minDuration?: number
  showTimeout?: boolean
  onRetry?: () => void
  onCancel?: () => void
}

export function ProcessingScreen({ onComplete, minDuration = 3000, showTimeout, onRetry, onCancel }: ProcessingScreenProps) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const totalDuration = phases.reduce((sum, p) => sum + p.duration, 0)
    const actualDuration = Math.max(totalDuration, minDuration)

    const startTime = Date.now()
    let raf: number

    const tick = () => {
      const elapsed = Date.now() - startTime
      const pct = Math.min(elapsed / actualDuration, 1)
      setProgress(pct)

      let cumulative = 0
      for (let i = 0; i < phases.length; i++) {
        cumulative += phases[i].duration
        if ((elapsed / actualDuration) * actualDuration < cumulative) {
          setPhaseIndex(i)
          break
        }
        if (i === phases.length - 1) setPhaseIndex(i)
      }

      if (pct < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setPhaseIndex(phases.length - 1)
        setDone(true)
        setTimeout(() => onCompleteRef.current(), 400)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [minDuration])

  if (showTimeout) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto flex max-w-md flex-col items-center justify-center py-16 text-center"
      >
        <div className="relative mb-8 flex size-24 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border border-amber-500/20"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.05, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="flex size-16 items-center justify-center rounded-full bg-amber-500/10">
            <Clock className="size-8 text-amber-500" />
          </div>
        </div>

        <p className="mb-2 text-lg font-semibold text-foreground">
          Assessment taking longer than expected
        </p>
        <p className="mb-8 text-sm text-muted-foreground">
          Your assessment is taking longer than expected.<br />
          Please continue waiting or retry.
        </p>

        <div className="flex gap-3">
          <Button onClick={onRetry} variant="default">
            Retry Assessment
          </Button>
          <Button onClick={onCancel} variant="ghost">
            Cancel
          </Button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-md flex-col items-center justify-center py-16 text-center"
    >
      {/* Premium pulse animation */}
      <div className="relative mb-10 flex size-28 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-medical-blue/10"
          animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.05, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border border-medical-blue/15"
          animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-medical-blue/20"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.div
          className="size-4 rounded-full bg-medical-blue"
          animate={{ scale: [1, 1.5, 1], boxShadow: [
            "0 0 20px oklch(0.623 0.214 259.815 / 0.4)",
            "0 0 40px oklch(0.623 0.214 259.815 / 0.2)",
            "0 0 20px oklch(0.623 0.214 259.815 / 0.4)",
          ]}}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Phase messages */}
      <div className="mb-8 h-12">
        <AnimatePresence mode="wait">
          <motion.p
            key={phaseIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-body text-muted-foreground"
          >
            {phases[phaseIndex].text}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Premium progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/50">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-medical-blue via-medical-blue to-emerald"
          style={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>

      <AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 text-sm text-emerald"
          >
            Analysis complete
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
