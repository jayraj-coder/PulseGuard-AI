import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useAnimatedCounter } from "@/hooks/use-animated-counter"
import { SectionWrapper } from "./section-wrapper"
import { staggerChildren, staggerItem, easePremium } from "@/lib/animations"

interface StatItemProps {
  value: number
  suffix: string
  label: string
  prefix?: string
}

function StatItem({ value, suffix, label, prefix }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const count = useAnimatedCounter(value, 2000, inView)

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      className="group flex flex-col items-center"
    >
      <span className="text-h2 md:text-h1 font-bold text-foreground transition-all duration-500 group-hover:text-medical-blue">
        {prefix}{count}{suffix}
      </span>
      <span className="mt-2 text-body-sm text-muted-foreground transition-all duration-500 group-hover:text-foreground/80">
        {label}
      </span>
    </motion.div>
  )
}

const stats = [
  { value: 50, suffix: "+", label: "Assessment Scenarios" },
  { value: 99, suffix: "%", label: "Rule Engine Accuracy" },
  { value: 5, suffix: "s", label: "Avg. Response Time", prefix: "<" },
  { value: 3, suffix: "x", label: "Faster Decision Making" },
]

export function Stats() {
  return (
    <SectionWrapper className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: easePremium }}
        className="mb-8 text-center"
      >
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-medical-blue/60">
          Measured Impact
        </span>
      </motion.div>
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 gap-12 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
