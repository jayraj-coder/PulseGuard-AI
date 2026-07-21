import { motion } from "framer-motion"
import { BrainCircuit } from "lucide-react"
import { getSeverityContent } from "../result-data"

interface AISummaryProps {
  severity: string | null
  overrideText?: string | null
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export function AISummary({ severity, overrideText }: AISummaryProps) {
  const content = getSeverityContent(severity)
  const text = overrideText ?? content.summary

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl border border-medical-blue/20 bg-gradient-to-br from-medical-blue/[0.04] to-emerald/[0.04] p-6 md:p-8 transition-all duration-500 hover:shadow-[0_0_60px_oklch(0.623_0.214_259.815_/_0.1)] hover:border-medical-blue/30"
    >
      <motion.div
        className="pointer-events-none absolute -right-24 -top-24 size-48 rounded-full bg-medical-blue/5 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-80"
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-48 rounded-full bg-emerald/5 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-80" />

      <div className="relative flex items-start gap-5">
        <motion.div
          variants={itemVariants}
          whileHover={{ rotate: -5, scale: 1.12 }}
          className="flex cursor-pointer size-11 shrink-0 items-center justify-center rounded-xl border border-medical-blue/20 bg-medical-blue/10 text-medical-blue transition-all duration-300 group-hover:shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.25)]"
        >
          <BrainCircuit className="size-5" />
        </motion.div>
        <div className="flex-1">
          <motion.h3
            variants={itemVariants}
            className="text-h5 font-semibold text-foreground"
          >
            AI Assessment Summary
          </motion.h3>
          <motion.p
            variants={itemVariants}
            className="mt-3 text-body-sm leading-relaxed text-muted-foreground"
          >
            {text}
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}
