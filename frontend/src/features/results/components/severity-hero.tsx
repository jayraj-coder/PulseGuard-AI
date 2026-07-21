import { motion } from "framer-motion"
import { getSeverityContent, getSeverityNumber } from "../result-data"

interface SeverityHeroProps {
  severity: string | null
}

const ringColors = [
  { stroke: "oklch(0.696 0.17 162.48)", track: "oklch(0.696 0.17 162.48 / 0.1)" },
  { stroke: "oklch(0.879 0.169 91.605)", track: "oklch(0.879 0.169 91.605 / 0.1)" },
  { stroke: "oklch(0.75 0.15 55)", track: "oklch(0.75 0.15 55 / 0.1)" },
  { stroke: "oklch(0.704 0.191 22.216)", track: "oklch(0.704 0.191 22.216 / 0.1)" },
  { stroke: "oklch(0.65 0.25 10)", track: "oklch(0.65 0.25 10 / 0.1)" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export function SeverityHero({ severity }: SeverityHeroProps) {
  const content = getSeverityContent(severity)
  const sevNum = getSeverityNumber(severity)
  const ringColor = ringColors[sevNum] ?? ringColors[0]
  const radius = 72
  const circumference = 2 * Math.PI * radius
  const fraction = (sevNum + 1) / 5
  const severityLabel = `${content.label} Severity`

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative flex flex-col items-center py-8 text-center"
    >
      {/* Top edge light */}
      <div className="pointer-events-none absolute left-[10%] right-[10%] top-0 h-px bg-gradient-to-r from-transparent via-medical-blue/20 to-transparent" />

      <motion.div variants={itemVariants} className="relative mb-6 flex items-center justify-center">
        {/* Outer breathing glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              `0 0 40px ${ringColor.stroke.replace(")", " / 0)")}`,
              `0 0 70px ${ringColor.stroke.replace(")", " / 0.08)")}`,
              `0 0 40px ${ringColor.stroke.replace(")", " / 0)")}`,
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Ring background glow */}
        <motion.div
          className="absolute inset-[-8px] rounded-full opacity-20 blur-2xl"
          style={{ background: ringColor.stroke }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <svg width="180" height="180" className="-rotate-90 relative z-10" aria-label={severityLabel}>
          <circle cx="90" cy="90" r={radius} fill="none" stroke={ringColor.track} strokeWidth="8" />
          <motion.circle
            cx="90" cy="90" r={radius}
            fill="none" stroke={ringColor.stroke} strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - fraction) }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
          />
        </svg>
        <div className="absolute z-10 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className={`text-h1 font-bold leading-none tracking-tight ${content.color}`}
          >
            {sevNum + 1}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-1 text-[10px] font-medium tracking-wider text-muted-foreground/60 uppercase"
          >
            of 5
          </motion.span>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <span className={`inline-block rounded-full border px-4 py-1.5 text-sm font-semibold ${content.borderColor} ${content.bgColor} ${content.color} shadow-sm`}>
          {severityLabel}
        </span>
      </motion.div>

      <motion.p
        variants={itemVariants}
        className="mt-3 max-w-lg text-body leading-relaxed text-muted-foreground/80"
      >
        {content.description}
      </motion.p>
    </motion.div>
  )
}
