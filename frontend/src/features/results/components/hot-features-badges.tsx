import { motion } from "framer-motion"
import { Flame, Sparkles } from "lucide-react"
import { staggerChildren, staggerItem } from "@/lib/animations"

const features = [
  { label: "AI Risk Score", icon: Flame, variant: "hot" as const },
  { label: "Emergency Timeline", icon: Sparkles, variant: "new" as const },
  { label: "AI Recommendations", icon: Sparkles, variant: "new" as const },
  { label: "Severity Analysis", icon: Flame, variant: "hot" as const },
]

export function HotFeaturesBadges() {
  return (
    <motion.div
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-wrap gap-2"
    >
      {features.map((f) => {
        const Icon = f.icon
        return (
          <motion.span
            key={f.label}
            variants={staggerItem}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              f.variant === "hot"
                ? "border-rose-500/20 bg-rose-500/10 text-rose-400"
                : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
            }`}
          >
            <Icon className="size-3" />
            {f.label}
          </motion.span>
        )
      })}
    </motion.div>
  )
}
