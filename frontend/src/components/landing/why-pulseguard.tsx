import { useCallback } from "react"
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Zap, Clock, BarChart3, Users, ShieldCheck, RefreshCw, ArrowRight } from "lucide-react"
import { SectionWrapper, SectionHeader } from "./section-wrapper"
import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"

interface AdvantageData {
  icon: React.ElementType
  title: string
  description: string
  tag: string
  mood: "energetic" | "stable" | "calm" | "warm" | "reassuring" | "adaptive"
}

const advantages: AdvantageData[] = [
  { icon: Zap, title: "Speed", description: "Assessment in seconds, not minutes. Critical when every moment matters in emergency situations.", tag: "40x faster", mood: "energetic" },
  { icon: BarChart3, title: "Accuracy", description: "Rule engine ensures consistent, reproducible assessments based on clinically-inspired logic.", tag: "Precision", mood: "stable" },
  { icon: Clock, title: "24/7 Availability", description: "Always ready. No wait times, no fatigue. Instant assessment whenever you need it.", tag: "Always on", mood: "calm" },
  { icon: Users, title: "No Expertise Required", description: "Designed for first responders, bystanders, and medical professionals alike.", tag: "Universal", mood: "warm" },
  { icon: ShieldCheck, title: "Decision Confidence", description: "Clear severity levels with actionable recommendations reduce uncertainty in high-pressure moments.", tag: "Trusted", mood: "reassuring" },
  { icon: RefreshCw, title: "Continuous Improvement", description: "Rule engine can be updated with new medical guidelines without disrupting the platform.", tag: "Evolving", mood: "adaptive" },
]

const cardAccents: Record<string, { border: string; bg: string; text: string; color: string; tagBorder: string; tagBg: string }> = {
  blue: { border: "border-medical-blue/20", bg: "bg-medical-blue/[0.04]", text: "text-medical-blue", color: "oklch(0.623 0.214 259.815)", tagBorder: "border-medical-blue/15", tagBg: "bg-medical-blue/[0.06]" },
  emerald: { border: "border-emerald/20", bg: "bg-emerald/[0.04]", text: "text-emerald", color: "oklch(0.696 0.17 162.48)", tagBorder: "border-emerald/15", tagBg: "bg-emerald/[0.06]" },
  amber: { border: "border-amber-500/20", bg: "bg-amber-500/[0.04]", text: "text-amber-400", color: "oklch(0.879 0.169 91.605)", tagBorder: "border-amber-500/15", tagBg: "bg-amber-500/[0.06]" },
  slate: { border: "border-white/[0.06]", bg: "bg-white/[0.02]", text: "text-muted-foreground", color: "oklch(0.708 0 0)", tagBorder: "border-white/[0.06]", tagBg: "bg-white/[0.03]" },
}

const cardAllocations: { accent: string }[] = [
  { accent: "blue" }, { accent: "emerald" }, { accent: "amber" },
  { accent: "slate" }, { accent: "emerald" }, { accent: "blue" },
]

const moodTempo: Record<string, { pulse: number }> = {
  energetic: { pulse: 2.5 },
  stable: { pulse: 4 },
  calm: { pulse: 5 },
  warm: { pulse: 3.5 },
  reassuring: { pulse: 3.8 },
  adaptive: { pulse: 4.5 },
}

const entryVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97, filter: "blur(3px)" },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 70, damping: 20, mass: 1, delay },
  }),
}

function CardTilt({ children, accent }: { children: React.ReactNode; accent: string }) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const springX = useSpring(mouseX, { stiffness: 120, damping: 22 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 22 })

  const rotateX = useTransform(springY, [0, 1], [1.5, -1.5])
  const rotateY = useTransform(springX, [0, 1], [-1.5, 1.5])
  const glowX = useTransform(springX, [0, 1], [20, 80])
  const glowY = useTransform(springY, [0, 1], [80, 20])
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
        whileHover={{ scale: 1.005 }}
        transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
      >
        {children}
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -inset-4 z-0 rounded-3xl"
        style={{
          background: `radial-gradient(500px at ${glowX}% ${glowY}%, ${gColor} / 0.06, transparent 60%)`,
          opacity: followerOpacity,
        }}
      />
    </motion.div>
  )
}

function EdgeLight({ accent, position }: { accent: string; position: "top" | "bottom" }) {
  const color = accent === "blue" ? "oklch(0.623 0.214 259.815)"
    : accent === "emerald" ? "oklch(0.696 0.17 162.48)"
    : accent === "amber" ? "oklch(0.879 0.169 91.605)"
    : "oklch(1 0 0 / 0.05)"
  return (
    <div
      className={cn(
        "pointer-events-none absolute left-[5%] right-[5%] h-2 rounded-t-2xl opacity-[0.1] blur-[4px]",
        position === "top" ? "top-0" : "bottom-0 rounded-b-2xl",
      )}
      style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
    />
  )
}

function AmbientPulse({ mood, color, index }: { mood: string; color: string; index: number }) {
  const prefersReduced = useReducedMotion()
  const t = moodTempo[mood]?.pulse || 4
  if (prefersReduced) return null
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 rounded-2xl"
      style={{ background: `radial-gradient(ellipse at center, ${color} / 0.015, transparent 65%)` }}
      animate={{ opacity: [0, 0.5, 0] }}
      transition={{ duration: t, repeat: Infinity, ease: "easeInOut", delay: 1.5 + index * 0.4 }}
    />
  )
}

function WhyBackground() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          background: "radial-gradient(800px at 30% 30%, oklch(0.623 0.214 259.815), transparent 60%), radial-gradient(600px at 70% 70%, oklch(0.696 0.17 162.48 / 0.3), transparent 50%)",
        }}
      />
      {!prefersReduced && (
        <>
          <motion.div
            className="absolute -left-[12%] -top-[12%] size-[50%] rounded-full opacity-[0.03] blur-[130px]"
            style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815), transparent)" }}
            animate={{ x: [0, 22, -18, 0], y: [0, -18, 12, 0], scale: [1, 1.03, 0.98, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-[10%] -right-[10%] size-[40%] rounded-full opacity-[0.025] blur-[130px]"
            style={{ background: "radial-gradient(circle, oklch(0.696 0.17 162.48), transparent)" }}
            animate={{ x: [0, -18, 12, 0], y: [0, 12, -18, 0], scale: [1, 0.98, 1.02, 1] }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(0deg, oklch(0.623 0.214 259.815 / 0.04) 1px, transparent 1px), linear-gradient(0deg, oklch(1 0 0 / 0.02) 1px, transparent 1px)",
          backgroundSize: "100% 48px, 100% 12px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, oklch(0 0 0 / 0.2) 100%)" }}
      />
    </div>
  )
}

function AdvantageCard({
  data, accent, isHero, index,
}: {
  data: AdvantageData; accent: string; isHero?: boolean; index: number
}) {
  const prefersReduced = useReducedMotion()
  const Icon = data.icon
  const c = cardAccents[accent] || cardAccents.slate
  const delay = isHero ? 0.05 : 0.1 + index * 0.06
  const tempo = moodTempo[data.mood] || { pulse: 4 }

  const baseGlow = "inset 0 1px 0 oklch(1 0 0 / 0.03), 0 0 0 1px oklch(0.623 0.214 259.815 / 0.04) inset, 0 0 20px oklch(0.623 0.214 259.815 / 0.02), 0 8px 32px oklch(0 0 0 / 0.12)"
  const hoverGlow = `inset 0 1px 0 oklch(1 0 0 / 0.05), 0 0 0 1px ${c.color} / 0.15 inset, 0 0 30px ${c.color} / 0.1, 0 12px 40px oklch(0 0 0 / 0.2)`

  if (isHero) {
    return (
      <motion.div
        custom={delay}
        variants={entryVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="group relative col-span-full"
      >
        {/* Hero breathing ambient glow */}
        {!prefersReduced && (
          <motion.div
            className="pointer-events-none absolute -inset-20 rounded-[40px] opacity-0"
            style={{ background: `radial-gradient(ellipse at center, oklch(0.623 0.214 259.815 / 0.03), transparent 60%)` }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: tempo.pulse, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        )}
        <CardTilt accent="blue">
          <div
            className="relative overflow-hidden rounded-2xl border p-6 sm:p-8 transition-[box-shadow] duration-500 ease-out"
            style={{
              borderColor: "oklch(0.623 0.214 259.815 / 0.15)",
              background: "linear-gradient(135deg, oklch(0.623 0.214 259.815 / 0.06), oklch(0.11 0 0) 70%)",
              boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.04), 0 0 0 1px oklch(0.623 0.214 259.815 / 0.08) inset, 0 0 40px oklch(0.623 0.214 259.815 / 0.06), 0 16px 48px oklch(0 0 0 / 0.2)",
            }}
            onMouseEnter={(e) => { if (!prefersReduced) e.currentTarget.style.boxShadow = `inset 0 1px 0 oklch(1 0 0 / 0.06), 0 0 0 1px oklch(0.623 0.214 259.815 / 0.2) inset, 0 0 50px oklch(0.623 0.214 259.815 / 0.12), 0 20px 56px oklch(0 0 0 / 0.25)` }}
            onMouseLeave={(e) => { if (!prefersReduced) setTimeout(() => { e.currentTarget.style.boxShadow = "inset 0 1px 0 oklch(1 0 0 / 0.04), 0 0 0 1px oklch(0.623 0.214 259.815 / 0.08) inset, 0 0 40px oklch(0.623 0.214 259.815 / 0.06), 0 16px 48px oklch(0 0 0 / 0.2)" }, 50) }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-[0.06] blur-[100px]"
              style={{ background: "oklch(0.623 0.214 259.815)" }}
            />
            <EdgeLight accent="blue" position="top" />
            <EdgeLight accent="blue" position="bottom" />
            {!prefersReduced && (
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            )}

            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-medical-blue/20 bg-gradient-to-br from-medical-blue/[0.12] to-medical-blue/[0.04] text-medical-blue shadow-[0_0_24px_oklch(0.623_0.214_259.815_/_0.1)] transition-all duration-500 group-hover:shadow-[0_0_32px_oklch(0.623_0.214_259.815_/_0.2)]">
                <Icon className="size-7" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{data.title}</h3>
                  <span className="inline-flex items-center rounded-full border border-medical-blue/15 bg-medical-blue/[0.06] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-medical-blue shadow-[0_0_12px_oklch(0.623_0.214_259.815_/_0.06)]">
                    {data.tag}
                  </span>
                </div>
                <div className="mt-2 h-px w-12 bg-gradient-to-r from-medical-blue/30 to-transparent" />
                <p className="mt-3 max-w-2xl text-body leading-relaxed text-pretty text-muted-foreground/80">{data.description}</p>
              </div>
              <div className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-medical-blue/60 transition-all duration-300 group-hover:text-medical-blue sm:flex">
                <span>Why this matters</span>
                <ArrowRight className="size-3 transition-all duration-300 group-hover:translate-x-0.5 group-hover:drop-shadow-[0_0_4px_oklch(0.623_0.214_259.815_/_0.3)]" />
              </div>
            </div>
          </div>
        </CardTilt>
      </motion.div>
    )
  }

  return (
    <motion.div
      custom={delay}
      variants={entryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="group"
    >
      <CardTilt accent={accent}>
        <div
          className={cn(
            "relative flex flex-col rounded-2xl border p-5 sm:p-6 transition-[box-shadow] duration-500 ease-out",
            "bg-white/[0.02] backdrop-blur-2xl",
            c.border, c.bg,
          )}
          style={{ boxShadow: baseGlow }}
          onMouseEnter={(e) => { if (!prefersReduced) e.currentTarget.style.boxShadow = hoverGlow }}
          onMouseLeave={(e) => { if (!prefersReduced) setTimeout(() => { e.currentTarget.style.boxShadow = baseGlow }, 50) }}
        >
          {/* Mood-based idle pulse */}
          <AmbientPulse mood={data.mood} color={c.color} index={index} />

          <EdgeLight accent={accent} position="top" />
          <EdgeLight accent={accent} position="bottom" />
          {!prefersReduced && (
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          )}

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className={cn(
                "flex size-10 items-center justify-center rounded-xl border transition-all duration-500",
                c.border, c.bg, c.text,
                "group-hover:scale-110 group-hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.12)]",
              )}>
                <Icon className="size-5" />
              </div>
              <span className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all duration-300",
                c.tagBorder, c.tagBg, c.text,
              )}>
                {data.tag}
              </span>
            </div>
            <h3 className="mt-4 text-sm font-semibold tracking-tight text-foreground sm:text-base">{data.title}</h3>
            <p className="mt-1.5 text-body-sm leading-relaxed text-muted-foreground/70">{data.description}</p>
          </div>
        </div>
      </CardTilt>
    </motion.div>
  )
}

export function WhyPulseGuard() {
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const heroData = advantages[0]
  const gridData = advantages.slice(1)

  return (
    <SectionWrapper id="why-pulseguard" className="relative overflow-hidden">
      <div className="relative">
        <WhyBackground />
        <div className="relative z-10">
          <SectionHeader
            label="Why PulseGuard AI"
            title="Built for Emergency Decisions"
            description="Traditional assessment vs. AI-assisted decision support — the difference is clear."
            className="mx-auto mb-14 max-w-3xl md:mb-16"
          />
          {isDesktop ? (
            <div className="mx-auto max-w-6xl">
              <div className="grid grid-cols-3 gap-5">
                <AdvantageCard data={heroData} accent="blue" isHero index={0} />
                {gridData.map((data, i) => (
                  <AdvantageCard key={data.title} data={data} accent={cardAllocations[i + 1].accent} index={i + 1} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-lg space-y-4">
              {advantages.map((data, i) => (
                <AdvantageCard key={data.title} data={data} accent={cardAllocations[i]?.accent || "slate"} isHero={i === 0} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
