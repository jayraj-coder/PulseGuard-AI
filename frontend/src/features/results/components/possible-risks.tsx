import { motion } from "framer-motion"
import { AlertTriangle } from "lucide-react"
import { staggerChildren, staggerItem } from "@/lib/animations"
import { getSeverityContent } from "../result-data"

interface PossibleRisksProps {
  severity: string | null
  overrideItems?: string[] | null
}

export function PossibleRisks({ severity, overrideItems }: PossibleRisksProps) {
  const content = getSeverityContent(severity)
  const items = overrideItems ?? content.risks
  if (items.length === 0) return null

  return (
    <div className="space-y-4">
      <h3 className="text-h5 font-semibold text-foreground">Possible Risks</h3>
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {items.map((risk, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            whileHover={{ x: 4, transition: { duration: 0.2 } }}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 transition-shadow duration-300 hover:shadow-[0_0_20px_oklch(0.879_0.169_91.605_/_0.08)]"
          >
            <motion.div
              whileHover={{ rotate: -10 }}
              className="cursor-pointer"
            >
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-400" />
            </motion.div>
            <p className="text-sm text-foreground">{risk}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
