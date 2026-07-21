import { motion } from "framer-motion"
import { AlertTriangle, AlertCircle, AlertOctagon } from "lucide-react"
import { staggerChildren, staggerItem } from "@/lib/animations"
import { getSeverityContent } from "../result-data"

interface ImmediateConcernsProps {
  severity: string | null
  overrideItems?: string[] | null
}

const icons = [AlertTriangle, AlertCircle, AlertOctagon]

export function ImmediateConcerns({ severity, overrideItems }: ImmediateConcernsProps) {
  const content = getSeverityContent(severity)
  const items = overrideItems ?? content.concerns
  if (items.length === 0) return null

  return (
    <div className="space-y-4">
      <h3 className="text-h5 font-semibold text-foreground">Immediate Concerns</h3>
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {items.map((concern, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
              className={`flex cursor-pointer items-start gap-4 rounded-xl border ${content.borderColor} ${content.bgColor} p-4 transition-all duration-300 hover:shadow-[0_0_25px_oklch(0.623_0.214_259.815_/_0.1)]`}
            >
              <motion.div
                whileHover={{ rotate: -8, scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer"
              >
                <Icon className={`mt-0.5 size-4 shrink-0 ${content.color}`} />
              </motion.div>
              <p className="text-sm text-foreground leading-relaxed">{concern}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
