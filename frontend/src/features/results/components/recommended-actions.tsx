import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { staggerChildren, staggerItem } from "@/lib/animations"
import { getSeverityContent } from "../result-data"

interface RecommendedActionsProps {
  severity: string | null
  overrideItems?: string[] | null
}

export function RecommendedActions({ severity, overrideItems }: RecommendedActionsProps) {
  const content = getSeverityContent(severity)
  const items = overrideItems ?? content.actions
  if (items.length === 0) return null

  return (
    <div className="space-y-4">
      <h3 className="text-h5 font-semibold text-foreground">Recommended Actions</h3>
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {items.map((action, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            whileHover={{ x: 5, transition: { duration: 0.2 } }}
            className="flex cursor-pointer items-start gap-4 rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:shadow-[0_0_25px_oklch(0.696_0.17_162.48_/_0.1)] hover:border-emerald/20"
          >
            <motion.div
              whileHover={{ rotate: -10, scale: 1.15 }}
              transition={{ duration: 0.2 }}
              className="flex cursor-pointer size-6 shrink-0 items-center justify-center rounded-full bg-emerald/10 text-emerald"
            >
              <CheckCircle2 className="size-4" />
            </motion.div>
            <p className="text-sm text-foreground leading-relaxed">{action}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
