import { useRef, useMemo, useCallback, useEffect } from "react"
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion"
import {
  BrainCircuit, Shield, Timer, Activity, HeartPulse, AlertTriangle, FileText, Sparkles, ArrowRight,
} from "lucide-react"
import { SectionWrapper, SectionHeader } from "./section-wrapper"
import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"

interface FeatureCardData {
  icon: React.ElementType
  title: string
  description: string
  accent: "blue" | "emerald" | "amber" | "rose"
}

const features: FeatureCardData[] = [
  { icon: BrainCircuit, title: "AI Assessment Engine", description: "Deep learning models analyze symptoms, vitals, and incident data in real time, delivering precise severity assessments with explainable AI reasoning.", accent: "blue" },
  { icon: Shield, title: "Rule-Based Precision", description: "Clinically-inspired decision rules evaluate cardiac, stroke, and trauma indicators for consistent, reproducible triage results.", accent: "emerald" },
  { icon: Timer, title: "Sub-Second Response", description: "Critical severity assessment in under 5 seconds. When every second counts, PulseGuard delivers instant intelligence.", accent: "amber" },
  { icon: Activity, title: "Vital Signs Analysis", description: "Real-time evaluation of heart rate, blood pressure, oxygen saturation, and temperature against emergency thresholds.", accent: "blue" },
  { icon: HeartPulse, title: "Severity Detection", description: "Five-level classification from Normal to Critical with color-coded indicators and confidence scoring for immediate action.", accent: "rose" },
  { icon: AlertTriangle, title: "Environmental Risk", description: "Automatic detection of fire, gas, electrical, chemical, and structural hazards with context-aware safety recommendations.", accent: "amber" },
  { icon: FileText, title: "First Aid Guidance", description: "Actionable step-by-step first aid instructions tailored to the specific emergency, available resources, and responder skill level.", accent: "emerald" },
]

const accentColors: Record<string, { border: string; bg: string; text: string; glow: string; topBar: string }> = {
  blue: { border: "border-medical-blue/20", bg: "bg-medical-blue/[0.04]", text: "text-medical-blue", glow: "oklch(0.623 0.214 259.815)", topBar: "bg-gradient-to-r from-medical-blue/40 via-medical-blue/20 to-transparent" },
  emerald: { border: "border-emerald/20", bg: "bg-emerald/[0.04]", text: "text-emerald", glow: "oklch(0.696 0.17 162.48)", topBar: "bg-gradient-to-r from-emerald/40 via-emerald/20 to-transparent" },
  amber: { border: "border-amber-500/20", bg: "bg-amber-500/[0.04]", text: "text-amber-400", glow: "oklch(0.879 0.169 91.605)", topBar: "bg-gradient-to-r from-amber-500/40 via-amber-500/20 to-transparent" },
  rose: { border: "border-rose-500/20", bg: "bg-rose-500/[0.04]", text: "text-rose-400", glow: "oklch(0.704 0.191 22.216)", topBar: "bg-gradient-to-r from-rose-500/40 via-rose-500/20 to-transparent" },
}

const accentGlow: Record<string, string[]> = {
  blue: ["0 0 0 1px oklch(0.623 0.214 259.815 / 0.08) inset", "0 0 20px oklch(0.623 0.214 259.815 / 0.04)", "0 8px 32px oklch(0 0 0 / 0.15)"],
  emerald: ["0 0 0 1px oklch(0.696 0.17 162.48 / 0.08) inset", "0 0 20px oklch(0.696 0.17 162.48 / 0.04)", "0 8px 32px oklch(0 0 0 / 0.15)"],
  amber: ["0 0 0 1px oklch(0.879 0.169 91.605 / 0.08) inset", "0 0 20px oklch(0.879 0.169 91.605 / 0.04)", "0 8px 32px oklch(0 0 0 / 0.15)"],
  rose: ["0 0 0 1px oklch(0.704 0.191 22.216 / 0.08) inset", "0 0 20px oklch(0.704 0.191 22.216 / 0.04)", "0 8px 32px oklch(0 0 0 / 0.15)"],
}

const accentHoverGlow: Record<string, string[]> = {
  blue: ["0 0 0 1px oklch(0.623 0.214 259.815 / 0.2) inset", "0 0 30px oklch(0.623 0.214 259.815 / 0.15)", "0 0 60px oklch(0.623 0.214 259.815 / 0.08)", "0 12px 40px oklch(0 0 0 / 0.25)"],
  emerald: ["0 0 0 1px oklch(0.696 0.17 162.48 / 0.2) inset", "0 0 30px oklch(0.696 0.17 162.48 / 0.15)", "0 0 60px oklch(0.696 0.17 162.48 / 0.08)", "0 12px 40px oklch(0 0 0 / 0.25)"],
  amber: ["0 0 0 1px oklch(0.879 0.169 91.605 / 0.2) inset", "0 0 30px oklch(0.879 0.169 91.605 / 0.15)", "0 0 60px oklch(0.879 0.169 91.605 / 0.08)", "0 12px 40px oklch(0 0 0 / 0.25)"],
  rose: ["0 0 0 1px oklch(0.704 0.191 22.216 / 0.2) inset", "0 0 30px oklch(0.704 0.191 22.216 / 0.15)", "0 0 60px oklch(0.704 0.191 22.216 / 0.08)", "0 12px 40px oklch(0 0 0 / 0.25)"],
}

const entryVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97, filter: "blur(4px)" },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 80, damping: 18, mass: 1, delay },
  }),
}

const childEntryVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.95 },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 15, delay },
  }),
}

const iconBreathDuration: Record<string, number> = { blue: 3.5, emerald: 4, amber: 2.8, rose: 3.2 }
const iconRotateRange: Record<string, number[]> = { blue: [0, 0], emerald: [0, 0], amber: [0, -2, 0], rose: [0, 2, 0] }

const iconBg: Record<string, string> = {
  blue: "bg-medical-blue/[0.08]",
  emerald: "bg-emerald/[0.08]",
  amber: "bg-amber-500/[0.08]",
  rose: "bg-rose-500/[0.08]",
}

const accentGradients: Record<string, string> = {
  blue: "linear-gradient(135deg, oklch(0.623 0.214 259.815 / 0.12), transparent 80%)",
  emerald: "linear-gradient(135deg, oklch(0.696 0.17 162.48 / 0.1), transparent 80%)",
  amber: "linear-gradient(135deg, oklch(0.879 0.169 91.605 / 0.1), transparent 80%)",
  rose: "linear-gradient(135deg, oklch(0.704 0.191 22.216 / 0.1), transparent 80%)",
}

function CardHoverPhysics({ children, accent }: { children: React.ReactNode; accent: string }) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const springX = useSpring(mouseX, { stiffness: 120, damping: 22 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 22 })

  const rotateX = useTransform(springY, [0, 1], [2, -2])
  const rotateY = useTransform(springX, [0, 1], [-2, 2])
  const glowX = useTransform(springX, [0, 1], [20, 80])
  const glowY = useTransform(springY, [0, 1], [80, 20])
  const followerOpacity = useTransform(
    [springX, springY] as const,
    ([x, y]: number[]) => Math.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2) > 0.05 ? 1 : 0
  )

  const glowColor = accentColors[accent]?.glow || "oklch(0.623 0.214 259.815)"

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)))
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)))
  }, [prefersReduced, mouseX, mouseY])

  const handleMouseLeave = useCallback(() => {
    if (prefersReduced) return
    mouseX.set(0.5)
    mouseY.set(0.5)
  }, [prefersReduced, mouseX, mouseY])

  if (prefersReduced) return <>{children}</>

  return (
    <motion.div
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 800 }}
    >
      <motion.div
        className="h-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -inset-4 z-0 rounded-3xl"
        style={{
          background: `radial-gradient(500px at ${glowX}% ${glowY}%, ${glowColor} / 0.06, transparent 60%)`,
          opacity: followerOpacity,
        }}
      />
    </motion.div>
  )
}

function HeroBadge() {
  const prefersReduced = useReducedMotion()
  return (
    <motion.span
      custom={0.4}
      variants={childEntryVariants}
      className="inline-flex items-center gap-1.5 rounded-full border border-medical-blue/20 bg-medical-blue/[0.08] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-medical-blue uppercase shadow-[0_0_16px_oklch(0.623_0.214_259.815_/_0.12)]"
    >
      <motion.span
        className="flex items-center justify-center"
        animate={prefersReduced ? {} : { scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="size-2.5" />
      </motion.span>
      Featured
    </motion.span>
  )
}

function AccentTopBar({ accent }: { accent: string }) {
  const c = accentColors[accent]
  return (
    <div className={cn("pointer-events-none absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl opacity-80", c.topBar)} />
  )
}

function IconGlow({ accent }: { accent: string }) {
  const glowColor = accentColors[accent]?.glow || "oklch(0.623 0.214 259.815)"
  return (
    <div
      className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-500 group-hover:opacity-100"
      style={{
        background: `radial-gradient(circle at center, ${glowColor} / 0.18, transparent 70%)`,
        filter: "blur(6px)",
      }}
    />
  )
}

function IconContainer({ children, accent, isHero }: { children: React.ReactNode; accent: string; isHero?: boolean }) {
  const prefersReduced = useReducedMotion()
  const duration = iconBreathDuration[accent] || 3.5
  const rotateRange = iconRotateRange[accent] || [0, 0]
  const c = accentColors[accent]

  return (
    <motion.div
      animate={prefersReduced ? {} : { y: [0, -2, 0], rotate: rotateRange }}
      transition={{
        y: { duration, repeat: Infinity, ease: "easeInOut", delay: isHero ? 0 : 1.5 },
        rotate: { duration: duration * 1.2, repeat: Infinity, ease: "easeInOut", delay: isHero ? 0 : 2 },
      }}
      className={cn(
        "relative flex items-center justify-center rounded-xl border transition-all duration-500",
        isHero ? "size-14" : "size-10",
        c.border,
        iconBg[accent],
        c.text,
        isHero
          ? "shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.15)] group-hover:shadow-[0_0_40px_oklch(0.623_0.214_259.815_/_0.25)]"
          : "group-hover:scale-110 group-hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.12)]"
      )}
    >
      {!prefersReduced && <IconGlow accent={accent} />}
      {children}
    </motion.div>
  )
}

function LightSweep({ accent }: { accent?: string }) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null
  const base = (accent && accentColors[accent]?.glow) || "oklch(0.623 0.214 259.815)"
  return (
    <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100">
      <motion.div
        className="absolute inset-0"
        style={{ background: `linear-gradient(105deg, transparent 25%, ${base} / 0.04 50%, transparent 75%)` }}
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
    </div>
  )
}

function BentCard({ feature, index, layout }: { feature: FeatureCardData; index: number; layout: "hero" | "standard" | "wide" }) {
  const prefersReduced = useReducedMotion()
  const Icon = feature.icon
  const colors = accentColors[feature.accent]

  const cardDelay = layout === "hero" ? 0.05 : layout === "wide" ? 0.3 : 0.1 + index * 0.05
  const childDelay = cardDelay + 0.15
  const glowKey = feature.accent
  const glowLayers = accentGlow[glowKey]
  const hoverGlowLayers = accentHoverGlow[glowKey]

  if (layout === "hero") {
    return (
      <CardHoverPhysics accent={feature.accent}>
        <motion.div
          custom={cardDelay}
          variants={entryVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="group relative col-span-2 row-span-2 flex flex-col overflow-hidden rounded-2xl border p-7 sm:p-9"
          style={{
            borderColor: "oklch(0.623 0.214 259.815 / 0.2)",
            background: "linear-gradient(160deg, oklch(0.623 0.214 259.815 / 0.08), oklch(0.11 0 0) 70%)",
            boxShadow: [
              "0 0 0 1px oklch(0.623 0.214 259.815 / 0.1) inset",
              "0 0 50px oklch(0.623 0.214 259.815 / 0.1)",
              "0 0 100px oklch(0.623 0.214 259.815 / 0.05)",
              "0 20px 60px oklch(0 0 0 / 0.25)",
            ].join(", "),
          }}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-[0.1] blur-[120px]"
            style={{ background: "oklch(0.623 0.214 259.815)" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-40 -bottom-40 size-96 rounded-full opacity-[0.05] blur-[140px]"
            style={{ background: "oklch(0.696 0.17 162.48)" }}
            animate={prefersReduced ? {} : { rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          {!prefersReduced && (
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          )}
          <LightSweep accent={feature.accent} />

          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between">
              <IconContainer accent={feature.accent} isHero>
                <Icon className="size-7" />
              </IconContainer>
              <HeroBadge />
            </div>
            <div className="mt-6 flex-1">
              <motion.h3
                custom={childDelay}
                variants={childEntryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-2xl font-bold tracking-tight text-foreground leading-tight sm:text-3xl"
              >
                {feature.title}
              </motion.h3>
              <motion.p
                custom={childDelay + 0.08}
                variants={childEntryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-3 max-w-xl text-body-sm leading-relaxed text-muted-foreground/80 sm:text-body"
              >
                {feature.description}
              </motion.p>
            </div>
            <motion.div
              className="mt-4 flex items-center gap-1.5 text-xs font-medium tracking-wide text-medical-blue/60 transition-all duration-300 group-hover:text-medical-blue"
              animate={prefersReduced ? {} : { x: [0, 3, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span>Core intelligence</span>
              <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </motion.div>
          </div>
        </motion.div>
      </CardHoverPhysics>
    )
  }

  if (layout === "wide") {
    return (
      <CardHoverPhysics accent={feature.accent}>
        <motion.div
          custom={cardDelay}
          variants={entryVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="group relative col-span-full flex flex-col overflow-hidden rounded-2xl border p-5 sm:flex-row sm:items-center sm:p-7"
          style={{
            borderColor: "oklch(0.696 0.17 162.48 / 0.2)",
            background: "linear-gradient(135deg, oklch(0.696 0.17 162.48 / 0.06), oklch(0.11 0 0) 70%)",
            boxShadow: accentGlow["emerald"].join(", "),
          }}
        >
          <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-[0.06] blur-[100px]"
            style={{ background: "oklch(0.696 0.17 162.48)" }}
          />
          {!prefersReduced && (
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          )}
          <AccentTopBar accent={feature.accent} />
          <LightSweep accent={feature.accent} />

          <div className="relative z-10 flex items-center gap-4">
            <IconContainer accent={feature.accent}>
              <Icon className="size-5" />
            </IconContainer>
            <div className="flex-1">
              <h3 className="text-base font-semibold tracking-tight leading-snug text-foreground sm:text-lg">{feature.title}</h3>
              <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground/70">{feature.description}</p>
            </div>
          </div>
        </motion.div>
      </CardHoverPhysics>
    )
  }

  return (
    <CardHoverPhysics accent={feature.accent}>
      <motion.div
        custom={cardDelay}
        variants={entryVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="group"
      >
        <div
          className={cn(
            "relative flex flex-col rounded-2xl border p-5 transition-shadow duration-500 sm:p-6",
            "bg-white/[0.02] backdrop-blur-2xl",
            colors.border,
            colors.bg,
          )}
          style={{
            boxShadow: glowLayers.join(", "),
            transition: "box-shadow 0.5s ease",
            backgroundImage: accentGradients[feature.accent],
          }}
          onMouseEnter={(e) => { if (!prefersReduced) e.currentTarget.style.boxShadow = hoverGlowLayers.join(", ") }}
          onMouseLeave={(e) => { if (!prefersReduced) e.currentTarget.style.boxShadow = glowLayers.join(", ") }}
        >
          <AccentTopBar accent={feature.accent} />
          {!prefersReduced && (
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          )}
          <LightSweep accent={feature.accent} />

          <div className="relative z-10">
            <IconContainer accent={feature.accent}>
              <Icon className="size-4.5" />
            </IconContainer>
            <motion.h3
              custom={childDelay}
              variants={childEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-3.5 text-sm font-semibold tracking-tight leading-snug text-foreground sm:text-base"
            >
              {feature.title}
            </motion.h3>
            <motion.p
              custom={childDelay + 0.06}
              variants={childEntryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-2 text-body-sm leading-relaxed text-muted-foreground/70"
            >
              {feature.description}
            </motion.p>
          </div>
        </div>
      </motion.div>
    </CardHoverPhysics>
  )
}

function FloatingParticles() {
  const prefersReduced = useReducedMotion()
  const particles = useMemo(() => {
    const items: { id: number; x: number; y: number; size: number; duration: number; delay: number; driftX: number; driftY: number; alpha: number; color: string }[] = []
    for (let i = 0; i < 20; i++) {
      const tier = i % 3
      items.push({
        id: i, x: Math.random() * 100, y: Math.random() * 100,
        size: tier === 0 ? Math.random() * 1 + 0.4 : tier === 1 ? Math.random() * 1.5 + 1 : Math.random() * 2 + 2.5,
        duration: tier === 0 ? Math.random() * 15 + 20 : tier === 1 ? Math.random() * 18 + 28 : Math.random() * 22 + 35,
        delay: Math.random() * -35,
        driftX: (Math.random() - 0.5) * 35, driftY: (Math.random() - 0.5) * 30,
        alpha: tier === 0 ? 0.1 + Math.random() * 0.15 : tier === 1 ? 0.12 + Math.random() * 0.18 : 0.08 + Math.random() * 0.12,
        color: i % 3 === 0 ? "oklch(0.623 0.214 259.815)" : i % 3 === 1 ? "oklch(0.696 0.17 162.48)" : "oklch(0.879 0.169 91.605 / 0.7)",
      })
    }
    return items
  }, [])

  if (prefersReduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`,
            background: `radial-gradient(circle, ${p.color} / ${p.alpha}, transparent)`,
            boxShadow: `0 0 ${p.size * 4}px ${p.color} / ${p.alpha * 0.5}`,
            filter: p.size > 3 ? "blur(0.5px)" : "none",
          }}
          animate={{
            y: [0, p.driftY * 0.6, p.driftY * -0.3, p.driftY * 0.4, 0],
            x: [0, p.driftX * 0.5, p.driftX * -0.4, p.driftX * 0.3, 0],
            opacity: [p.alpha * 0.4, p.alpha, p.alpha * 0.3, p.alpha * 0.7, p.alpha * 0.4],
            scale: [1, 1.2 + (p.size > 3 ? 0.3 : 0), 0.9, 1.1, 1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        />
      ))}
    </div>
  )
}

function EnergyWave() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-0 h-full w-[800px] -translate-x-1/2 opacity-[0.018]"
        style={{
          background: "repeating-linear-gradient(90deg, transparent, oklch(0.623 0.214 259.815 / 0.3) 1px, transparent 3px)",
          mask: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
        }}
        animate={{ x: ["-200px", "200px"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-0 top-1/3 h-[200px] w-full opacity-[0.012] blur-[40px]"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.623 0.214 259.815 / 0.25), oklch(0.696 0.17 162.48 / 0.15), transparent)",
          mask: "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
        }}
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}

function FeaturesSpotlight({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(-500)
  const mouseY = useMotionValue(-500)
  const springX = useSpring(mouseX, { stiffness: 18, damping: 45 })
  const springY = useSpring(mouseY, { stiffness: 18, damping: 45 })
  const isInView = useInView(containerRef, { margin: "-100px" })

  const opacity = useTransform(
    useSpring(useMotionValue(isInView ? 1 : 0), { stiffness: 25, damping: 35 }),
    [0, 1], [0, 1]
  )

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }, [containerRef, mouseX, mouseY])

  const handleMouseLeave = useCallback(() => { mouseX.set(-500); mouseY.set(-500) }, [mouseX, mouseY])

  useEffect(() => {
    if (prefersReduced || !isInView) return
    const el = containerRef.current
    if (!el) return
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true })
    return () => { window.removeEventListener("mousemove", handleMouseMove); el.removeEventListener("mouseleave", handleMouseLeave) }
  }, [prefersReduced, isInView, containerRef, handleMouseMove, handleMouseLeave])

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ opacity }}>
      <motion.div
        className="absolute size-[700px] rounded-full blur-[200px]"
        style={{
          background: "radial-gradient(circle, oklch(0.623 0.214 259.815 / 0.06), transparent 60%)",
          x: springX, y: springY, translateX: "-50%", translateY: "-50%",
        }}
      />
      <motion.div
        className="absolute size-[350px] rounded-full blur-[140px]"
        style={{
          background: "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.05), transparent 60%)",
          x: springX, y: springY, translateX: "-50%", translateY: "-50%",
        }}
      />
    </motion.div>
  )
}

function FeaturesAmbientBackground() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          background: "radial-gradient(1000px at 25% 30%, oklch(0.623 0.214 259.815), transparent 60%), radial-gradient(800px at 75% 70%, oklch(0.696 0.17 162.48), transparent 50%), radial-gradient(600px at 50% 50%, oklch(0.623 0.214 259.815 / 0.4), transparent 50%)",
        }}
      />
      {!prefersReduced && (
        <>
          <motion.div
            className="absolute -left-[15%] -top-[15%] size-[60%] rounded-full opacity-[0.05] blur-[150px]"
            style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815), transparent)" }}
            animate={{ x: [0, 30, -22, 0], y: [0, -22, 16, 0], scale: [1, 1.05, 0.97, 1] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-[12%] -right-[12%] size-[50%] rounded-full opacity-[0.045] blur-[160px]"
            style={{ background: "radial-gradient(circle, oklch(0.696 0.17 162.48), transparent)" }}
            animate={{ x: [0, -22, 16, 0], y: [0, 16, -22, 0], scale: [1, 0.97, 1.04, 1] }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-[25%] top-[40%] size-[35%] rounded-full opacity-[0.03] blur-[120px]"
            style={{ background: "oklch(0.623 0.214 259.815)" }}
            animate={{ x: [0, 16, -14, 0], y: [0, -14, 18, 0], scale: [1, 1.04, 0.96, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: "radial-gradient(oklch(0.623 0.214 259.815 / 0.4) 0.5px, transparent 0.5px)", backgroundSize: "36px 36px" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, oklch(0 0 0 / 0.3) 100%)" }}
      />
    </div>
  )
}

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const isDesktop = useMediaQuery("(min-width: 1024px)")

  const heroFeature = features[0]
  const gridFeatures = features.slice(1, 6)
  const wideFeature = features[6]

  return (
    <SectionWrapper id="features" className="relative overflow-hidden">
      <div ref={sectionRef} className="relative">
        <FeaturesAmbientBackground />
        <EnergyWave />
        <FeaturesSpotlight containerRef={sectionRef} />
        <FloatingParticles />

        <div className="relative z-10">
          <SectionHeader
            label="Capabilities"
            title="AI-Powered Emergency Assessment"
            description="Combining medical rule engines with AI analysis for comprehensive emergency decision support."
            className="mx-auto mb-14 max-w-3xl md:mb-16"
          />

          {isDesktop && !prefersReduced ? (
            <div className="mx-auto max-w-6xl">
              <div className="grid grid-cols-3 gap-5">
                <BentCard feature={heroFeature} index={0} layout="hero" />
                <div className="col-start-3 row-start-1 flex flex-col gap-5">
                  {gridFeatures.slice(0, 2).map((f, i) => (
                    <BentCard key={f.title} feature={f} index={i + 1} layout="standard" />
                  ))}
                </div>
                {gridFeatures.slice(2).map((f, i) => (
                  <BentCard key={f.title} feature={f} index={i + 3} layout="standard" />
                ))}
                <BentCard feature={wideFeature} index={6} layout="wide" />
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-lg space-y-4">
              {features.map((feature, i) => (
                <BentCard key={feature.title} feature={feature} index={i} layout={i === 0 ? "hero" : i === features.length - 1 ? "wide" : "standard"} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
