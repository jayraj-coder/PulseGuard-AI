import { useRef, useMemo, useCallback, useEffect } from "react"
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion"
import {
  BrainCircuit, Timer, Download, HeartPulse, Gauge, ShieldAlert, Sparkles, Flame,
} from "lucide-react"
import { SectionWrapper, SectionHeader } from "./section-wrapper"
import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"

interface HotFeatureData {
  icon: React.ElementType
  title: string
  description: string
  badge: "hot" | "new"
  motion: "adaptive" | "steady" | "downward" | "heartbeat" | "centered" | "alert"
}

const hotFeatures: HotFeatureData[] = [
  { icon: BrainCircuit, title: "AI Risk Score", description: "Advanced AI calculates risk probability based on symptom patterns and vital sign anomalies.", badge: "hot", motion: "adaptive" },
  { icon: Timer, title: "Emergency Timeline", description: "Visual timeline showing incident progression, assessment milestones, and response recommendations.", badge: "hot", motion: "steady" },
  { icon: Download, title: "Download Report", description: "Export comprehensive assessment reports for medical handover and documentation.", badge: "new", motion: "downward" },
  { icon: HeartPulse, title: "AI First Aid", description: "Context-aware first aid instructions tailored to the specific emergency scenario and available resources.", badge: "hot", motion: "heartbeat" },
  { icon: Gauge, title: "Confidence Indicator", description: "Assessment confidence level helps users understand the reliability of severity predictions.", badge: "new", motion: "centered" },
  { icon: ShieldAlert, title: "Hazard Detection", description: "Automatic environmental hazard identification with safety recommendations.", badge: "hot", motion: "alert" },
]

const emphasis: Record<string, { mult: number; label: string }> = {
  adaptive: { mult: 1.15, label: "intelligence" },
  steady: { mult: 0.9, label: "flow" },
  downward: { mult: 0.85, label: "precision" },
  heartbeat: { mult: 1.1, label: "warmth" },
  centered: { mult: 0.95, label: "balance" },
  alert: { mult: 1.2, label: "protection" },
}

function cardShadow(c: string, m: number, hover: boolean): string {
  const base = [
    `inset 0 1px 0 oklch(1 0 0 / ${hover ? "0.06" : "0.04"})`,
    `0 0 0 1px ${c} / ${hover ? "0.2" : "0.06"} inset`,
    `0 0 ${Math.round(20 * m)}px ${c} / ${hover ? (0.12 * m).toFixed(2) : (0.04 * m).toFixed(2)}`,
    `0 0 ${Math.round(60 * m)}px ${c} / ${hover ? (0.06 * m).toFixed(2) : "0.03"}`,
    `0 ${Math.round(hover ? 12 : 8)}px ${Math.round(hover ? 40 : 32)}px oklch(0 0 0 / ${hover ? "0.25" : "0.15"})`,
  ]
  return base.join(", ")
}

const cardAccents: Record<string, { border: string; glowBase: string; hoverGlowBase: string; label: string; color: string }> = {
  blue: {
    border: "border-medical-blue/20",
    glowBase: "oklch(0.623 0.214 259.815)",
    hoverGlowBase: "oklch(0.623 0.214 259.815)",
    label: "from-medical-blue/40 via-medical-blue/20 to-transparent",
    color: "oklch(0.623 0.214 259.815)",
  },
  rose: {
    border: "border-rose-500/20",
    glowBase: "oklch(0.704 0.191 22.216)",
    hoverGlowBase: "oklch(0.704 0.191 22.216)",
    label: "from-rose-500/40 via-rose-500/20 to-transparent",
    color: "oklch(0.704 0.191 22.216)",
  },
}

const entryVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96, filter: "blur(4px)" },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 70, damping: 20, mass: 1, delay },
  }),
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
  const shadowX = useTransform(springX, [0, 1], [-6, 6])
  const shadowY = useTransform(springY, [0, 1], [6, -6])
  const followerOpacity = useTransform(
    [springX, springY] as const,
    ([x, y]: number[]) => Math.sqrt((x - 0.5) ** 2 + (y - 0.5) ** 2) > 0.04 ? 1 : 0
  )
  const gColor = cardAccents[accent]?.color || "oklch(0.623 0.214 259.815)"

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)))
    mouseY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)))
  }, [prefersReduced, mouseX, mouseY])

  const handleMouseLeave = useCallback(() => {
    if (prefersReduced) return
    mouseX.set(0.5); mouseY.set(0.5)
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
        whileHover={{ scale: 1.006 }}
        transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
      >
        {children}
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -inset-4 z-0 rounded-3xl"
        style={{
          background: `radial-gradient(600px at ${glowX}% ${glowY}%, ${gColor} / 0.08, transparent 60%)`,
          opacity: followerOpacity,
        }}
      />
      <motion.div
        className="pointer-events-none absolute -inset-4 z-0 rounded-3xl opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px at ${glowX}% ${glowY}%, oklch(0 0 0 / 0.12), transparent 60%)`,
          opacity: followerOpacity,
          x: shadowX,
          y: shadowY,
        }}
      />
    </motion.div>
  )
}

const iconMotion: Record<string, { dur: number; rotate: number[]; scale: number[] }> = {
  adaptive: { dur: 3.5, rotate: [0, 0], scale: [1, 1.02, 1] },
  steady: { dur: 4, rotate: [0, 0], scale: [1, 1, 1] },
  downward: { dur: 3.8, rotate: [0, 0], scale: [1, 1.01, 1] },
  heartbeat: { dur: 2.8, rotate: [0, 0], scale: [1, 1.06, 0.98, 1] },
  centered: { dur: 3.2, rotate: [0, 0], scale: [1, 1.02, 1] },
  alert: { dur: 2.5, rotate: [0, -3, 0], scale: [1, 1.03, 1] },
}

function IconWrap({ children, accent, isHero, motionType }: { children: React.ReactNode; accent: string; isHero?: boolean; motionType: string }) {
  const prefersReduced = useReducedMotion()
  const m = iconMotion[motionType] || { dur: 3.5, rotate: [0, 0], scale: [1, 1, 1] }
  const isRose = accent === "rose"
  return (
    <div className="relative">
      {/* Icon backdrop glow */}
      {!prefersReduced && (
        <div className={cn(
          "pointer-events-none absolute -inset-3 rounded-2xl opacity-30 blur-xl transition-all duration-700 group-hover:opacity-60",
          isRose ? "bg-rose-500/10" : "bg-medical-blue/10",
        )} />
      )}
      <motion.div
        animate={prefersReduced ? {} : { y: [0, -2, 0], rotate: m.rotate, scale: m.scale }}
        transition={{
          y: { duration: m.dur, repeat: Infinity, ease: "easeInOut", delay: isHero ? 0 : 1.5 },
          rotate: { duration: m.dur * 1.3, repeat: Infinity, ease: "easeInOut", delay: isHero ? 0 : 2.2 },
          scale: { duration: m.dur, repeat: Infinity, ease: "easeInOut", delay: isHero ? 0 : 1.5 },
        }}
        className={cn(
          "relative flex items-center justify-center rounded-xl border transition-all duration-700",
          isHero ? "size-12" : "size-10",
          isRose
            ? "border-rose-500/20 bg-gradient-to-br from-rose-500/[0.12] to-rose-500/[0.04] text-rose-400 shadow-[0_0_20px_oklch(0.704_0.191_22.216_/_0.12)]"
            : "border-medical-blue/20 bg-gradient-to-br from-medical-blue/[0.12] to-medical-blue/[0.04] text-medical-blue shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.12)]",
          "group-hover:scale-110 group-hover:shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.2)] group-hover:border-opacity-40",
        )}
      >
        {children}
      </motion.div>
    </div>
  )
}

function Badge({ badge }: { badge: "hot" | "new" }) {
  const prefersReduced = useReducedMotion()
  const isHot = badge === "hot"
  const BadgeIcon = isHot ? Flame : Sparkles
  return (
    <motion.span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-shadow duration-500",
        isHot
          ? "border-rose-500/15 bg-rose-500/[0.06] text-rose-400/90 shadow-[0_0_14px_oklch(0.704_0.191_22.216_/_0.08)]"
          : "border-emerald/15 bg-emerald/[0.06] text-emerald/90 shadow-[0_0_14px_oklch(0.696_0.17_162.48_/_0.08)]",
      )}
      whileHover={{
        scale: 1.04,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
    >
      <motion.span
        className="flex items-center justify-center"
        animate={prefersReduced ? {} : { scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <BadgeIcon className="size-2.5" />
      </motion.span>
      {badge}
    </motion.span>
  )
}

function TopBar({ label }: { label: string }) {
  return (
    <div className={cn("pointer-events-none absolute left-0 right-0 top-0 h-[3px] rounded-t-2xl bg-gradient-to-r", label)} />
  )
}

function TopGlow({ color }: { color: string }) {
  return (
    <div
      className="pointer-events-none absolute left-[5%] right-[5%] top-0 h-3 rounded-t-2xl opacity-20 blur-[6px]"
      style={{ background: `linear-gradient(90deg, transparent, ${color} / 0.3, transparent)` }}
    />
  )
}

function LightSweep({ accent }: { accent: string }) {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null
  const gColor = cardAccents[accent]?.color || "oklch(0.623 0.214 259.815)"
  return (
    <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100">
      <motion.div
        className="absolute -inset-x-full inset-y-0"
        style={{ background: `linear-gradient(105deg, transparent 25%, ${gColor} / 0.04 50%, transparent 75%)` }}
        initial={{ x: "-50%" }}
        whileHover={{ x: "50%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
    </div>
  )
}

function FeatureCard({ feature, index, layout }: { feature: HotFeatureData; index: number; layout: "hero" | "standard" | "wide" }) {
  const prefersReduced = useReducedMotion()
  const Icon = feature.icon
  const accent = feature.badge === "hot" ? "rose" : "blue"
  const ca = cardAccents[accent]
  const em = emphasis[feature.motion] || { mult: 1, label: "" }
  const isHero = layout === "hero"
  const isWide = layout === "wide"
  const delay = layout === "hero" ? 0.05 : layout === "wide" ? 0.35 : 0.08 + index * 0.04
  const cardGlow = cardShadow(ca.color, em.mult, false)
  const cardHoverGlow = cardShadow(ca.color, em.mult, true)

  return (
    <CardHoverPhysics accent={accent}>
      <motion.div
        custom={delay}
        variants={entryVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className={cn(
          "group relative overflow-hidden rounded-2xl border transition-[box-shadow] duration-500 ease-out",
          isHero ? "flex flex-col p-7 sm:p-9" : isWide ? "col-span-full flex flex-col p-5 sm:flex-row sm:items-center sm:p-7" : "flex flex-col p-5 sm:p-6",
          "bg-white/[0.02] backdrop-blur-2xl",
          ca.border,
        )}
        style={{ boxShadow: cardGlow }}
        onMouseEnter={(e) => { if (!prefersReduced) e.currentTarget.style.boxShadow = cardHoverGlow }}
        onMouseLeave={(e) => { if (!prefersReduced) setTimeout(() => { e.currentTarget.style.boxShadow = cardGlow }, 50) }}
      >
        {/* Idle ambient glow pulse */}
        {!prefersReduced && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0"
            style={{ background: `radial-gradient(ellipse at center, ${ca.color} / 0.02, transparent 70%)` }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: 2 + index * 0.5 }}
          />
        )}

        <TopBar label={ca.label} />
        <TopGlow color={ca.color} />
        {!prefersReduced && (
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
        <LightSweep accent={accent} />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <IconWrap accent={accent} isHero={isHero} motionType={feature.motion}>
              <Icon className={isHero ? "size-6" : "size-[18px]"} />
            </IconWrap>
            <Badge badge={feature.badge} />
          </div>

          <div className={isHero ? "mt-6" : "mt-4"}>
            <h3 className={cn(
              "font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-white",
              isHero ? "text-xl leading-tight sm:text-2xl" : "text-sm leading-snug sm:text-base",
            )}>
              {feature.title}
            </h3>
            <p className={cn(
              "text-body-sm leading-[1.65] text-muted-foreground/70 transition-colors duration-300",
              isHero ? "mt-3" : "mt-1.5",
            )}>
              {feature.description}
            </p>
          </div>
        </div>
      </motion.div>
    </CardHoverPhysics>
  )
}

function Particles() {
  const prefersReduced = useReducedMotion()
  const items = useMemo(() => {
    const result: { id: number; x: number; y: number; size: number; dur: number; delay: number; dx: number; dy: number; alpha: number; color: string; depth: number }[] = []
    for (let i = 0; i < 20; i++) {
      const t = i % 3
      const rose = i % 3 === 1
      result.push({
        id: i, x: Math.random() * 100, y: Math.random() * 100,
        size: t === 0 ? Math.random() * 0.8 + 0.3 : t === 1 ? Math.random() * 1.5 + 1 : Math.random() * 2.5 + 2.5,
        dur: t === 0 ? Math.random() * 12 + 18 : t === 1 ? Math.random() * 16 + 24 : Math.random() * 20 + 35,
        delay: Math.random() * -35,
        dx: (Math.random() - 0.5) * (t === 0 ? 20 : t === 1 ? 30 : 40),
        dy: (Math.random() - 0.5) * (t === 0 ? 15 : t === 1 ? 25 : 30),
        alpha: t === 0 ? 0.04 + Math.random() * 0.08 : t === 1 ? 0.06 + Math.random() * 0.12 : 0.03 + Math.random() * 0.06,
        color: rose ? "oklch(0.704 0.191 22.216 / 0.6)" : "oklch(0.623 0.214 259.815 / 0.5)",
        depth: t,
      })
    }
    return result
  }, [])
  if (prefersReduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {items.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`,
            background: `radial-gradient(circle, ${p.color} / ${p.alpha}, transparent)`,
            boxShadow: `0 0 ${p.size * (p.depth === 2 ? 6 : 4)}px ${p.color} / ${p.alpha * (p.depth === 2 ? 0.2 : 0.3)}`,
            filter: p.depth === 2 ? "blur(1px)" : p.depth === 0 ? "none" : "blur(0.3px)",
          }}
          animate={{
            y: [0, p.dy * 0.6, p.dy * -0.3, p.dy * 0.4, 0],
            x: [0, p.dx * 0.5, p.dx * -0.3, p.dx * 0.3, 0],
            opacity: [p.alpha * 0.3, p.alpha * (p.depth === 2 ? 0.7 : 1), p.alpha * 0.2, p.alpha * 0.5, p.alpha * 0.3],
            scale: [1, 1.15 + (p.depth === 2 ? 0.2 : 0), 0.9, 1.05, 1],
          }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        />
      ))}
    </div>
  )
}

function EnergyFlow() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 h-full w-full opacity-[0.012]"
        style={{
          background: "repeating-linear-gradient(105deg, transparent, oklch(0.623 0.214 259.815 / 0.12) 1px, transparent 3px)",
          mask: "radial-gradient(ellipse at 30% 50%, black 15%, transparent 60%)",
        }}
        animate={{ x: ["-100px", "100px"], y: [0, -8, 4, 0] }}
        transition={{ x: { duration: 15, repeat: Infinity, ease: "easeInOut" }, y: { duration: 11, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.div
        className="absolute left-0 top-1/4 h-[120px] w-full opacity-[0.008] blur-[60px]"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.704 0.191 22.216 / 0.2), oklch(0.623 0.214 259.815 / 0.15), transparent)",
          mask: "linear-gradient(90deg, transparent, black 20%, black 80%, transparent)",
        }}
        animate={{ x: ["-100%", "100%"], y: [0, 6, -4, 0] }}
        transition={{ x: { duration: 12, repeat: Infinity, ease: "easeInOut" }, y: { duration: 9, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.div
        className="absolute left-[20%] top-[60%] h-[80px] w-[60%] opacity-[0.006] blur-[80px]"
        style={{
          background: "linear-gradient(90deg, oklch(0.696 0.17 162.48 / 0.3), transparent)",
          mask: "linear-gradient(90deg, transparent, black 40%, transparent)",
        }}
        animate={{ x: ["-200px", "200px"], y: [0, -6, 8, 0] }}
        transition={{ x: { duration: 18, repeat: Infinity, ease: "easeInOut" }, y: { duration: 13, repeat: Infinity, ease: "easeInOut" } }}
      />
    </div>
  )
}

function Spotlight({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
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
        className="absolute size-[700px] rounded-full blur-[220px]"
        style={{
          background: "radial-gradient(circle, oklch(0.623 0.214 259.815 / 0.06), transparent 60%)",
          x: springX, y: springY, translateX: "-50%", translateY: "-50%",
        }}
      />
      <motion.div
        className="absolute size-[350px] rounded-full blur-[160px]"
        style={{
          background: "radial-gradient(circle, oklch(0.704 0.191 22.216 / 0.04), transparent 60%)",
          x: springX, y: springY, translateX: "-50%", translateY: "-50%",
        }}
      />
    </motion.div>
  )
}

function SectionBackground() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Central light well behind the grid */}
      <div
        className="absolute left-1/2 top-1/3 size-[800px] -translate-x-1/2 -translate-y-1/3 opacity-[0.05] blur-[200px]"
        style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815), transparent 60%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          background: "radial-gradient(900px at 30% 20%, oklch(0.623 0.214 259.815), transparent 60%), radial-gradient(800px at 70% 80%, oklch(0.704 0.191 22.216 / 0.3), transparent 50%), radial-gradient(600px at 50% 50%, oklch(0.696 0.17 162.48 / 0.3), transparent 50%)",
        }}
      />
      {!prefersReduced && (
        <>
          <motion.div
            className="absolute -left-[15%] -top-[15%] size-[55%] rounded-full opacity-[0.04] blur-[160px]"
            style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815), transparent)" }}
            animate={{ x: [0, 28, -20, 0], y: [0, -20, 16, 0], scale: [1, 1.04, 0.97, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-[12%] -right-[12%] size-[45%] rounded-full opacity-[0.035] blur-[150px]"
            style={{ background: "radial-gradient(circle, oklch(0.704 0.191 22.216 / 0.5), transparent)" }}
            animate={{ x: [0, -20, 14, 0], y: [0, 14, -20, 0], scale: [1, 0.97, 1.03, 1] }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-[45%] top-[45%] size-[30%] rounded-full opacity-[0.02] blur-[120px]"
            style={{ background: "oklch(0.696 0.17 162.48 / 0.6)" }}
            animate={{ x: [0, 14, -12, 0], y: [0, -12, 14, 0], scale: [1, 1.03, 0.97, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: "linear-gradient(45deg, oklch(1 0 0 / 0.04) 1px, transparent 1px), linear-gradient(-45deg, oklch(1 0 0 / 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, oklch(0 0 0 / 0.25) 100%)" }}
      />
    </div>
  )
}

export function HotFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery("(min-width: 1024px)")

  return (
    <SectionWrapper id="hot-features" className="relative overflow-hidden">
      <div ref={sectionRef} className="relative">
        <SectionBackground />
        <EnergyFlow />
        <Spotlight containerRef={sectionRef} />
        <Particles />

        <div className="relative z-10">
          <SectionHeader
            label="Premium Features"
            title="Built for the Hackathon"
            description="Cutting-edge features that demonstrate the power of AI-assisted emergency assessment."
            className="mx-auto mb-14 max-w-3xl md:mb-16"
          />

          {isDesktop ? (
            <div className="mx-auto max-w-6xl">
              <div className="grid grid-cols-2 gap-6">
                <FeatureCard feature={hotFeatures[0]} index={0} layout="hero" />
                <FeatureCard feature={hotFeatures[1]} index={1} layout="standard" />
                <FeatureCard feature={hotFeatures[2]} index={2} layout="standard" />
                <FeatureCard feature={hotFeatures[3]} index={3} layout="standard" />
                <FeatureCard feature={hotFeatures[4]} index={4} layout="standard" />
                <FeatureCard feature={hotFeatures[5]} index={5} layout="wide" />
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-lg space-y-4">
              {hotFeatures.map((feature, i) => (
                <FeatureCard
                  key={feature.title}
                  feature={feature}
                  index={i}
                  layout={i === 0 ? "hero" : i === hotFeatures.length - 1 ? "wide" : "standard"}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
