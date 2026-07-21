import { motion } from "framer-motion"
import { HelpCircle } from "lucide-react"
import { staggerChildren, staggerItem } from "@/lib/animations"
import { getSeverityContent } from "../result-data"

interface InfoNeededProps {
  severity: string | null
  overrideItems?: string[] | null
}

export function InfoNeeded({ severity, overrideItems }: InfoNeededProps) {
  const content = getSeverityContent(severity)
  const items = overrideItems ?? content.infoNeeded
  if (items.length === 0) return null

  return (
    <div className="space-y-4">
      <h3 className="text-h5 font-semibold text-foreground">Information Needed</h3>
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {items.map((info, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            whileHover={{ x: 4, transition: { duration: 0.2 } }}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-shadow duration-300 hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.06)]"
          >
            <HelpCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">{info}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
