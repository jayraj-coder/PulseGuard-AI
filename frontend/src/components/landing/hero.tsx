import { useState, useEffect, useRef, useMemo } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Shield, Activity, BrainCircuit, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { config } from "@/config"
import { HeroVisual } from "./hero-visual"
import { useTouchGlow } from "./use-touch-glow"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

const trustItems = [
  { icon: Shield, text: "HIPAA-Inspired Privacy" },
  { icon: Activity, text: "Real-time Assessment" },
  { icon: BrainCircuit, text: "AI-Powered Analysis" },
]

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)").matches : false
  )
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)")
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])
  return isTouch
}

function useMousePosition(throttle = true, enabled = true) {
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 })
  const raf = useRef<number>(0)

  useEffect(() => {
    if (!enabled) return
    const handler = (e: MouseEvent) => {
      if (raf.current && throttle) return
      raf.current = requestAnimationFrame(() => {
        setPos({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        })
        raf.current = 0
      })
    }
    window.addEventListener("mousemove", handler, { passive: true })
    return () => {
      window.removeEventListener("mousemove", handler)
      cancelAnimationFrame(raf.current)
    }
  }, [throttle, enabled])

  return pos
}

function useScrollY() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])
  return scrollY
}

const PARTICLES = Array.from({ length: 25 }, (_, i) => {
  const seed = ((i * 137.5 + 42) % 100) / 100
  const seed2 = ((i * 73.1 + 17) % 100) / 100
  const seed3 = ((i * 251.3 + 89) % 100) / 100
  return {
    id: i,
    x: seed * 100,
    y: seed2 * 100,
    size: seed3 * 3 + 1.5,
    delay: ((i * 47.7) % 1) * 5,
    duration: seed2 * 8 + 6,
    drift: seed * 20 - 10,
    driftX: seed3 * 15 - 7.5,
    opacityBase: seed2 * 0.25 + 0.15,
  }
})

export function Hero() {
  const isTouch = useIsTouchDevice()
  const mouse = useMousePosition(true, !isTouch)
  const touchGlow = useTouchGlow()
  const scrollY = useScrollY()
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)

  const glowX = isTouch ? touchGlow.x : mouse.x * 100
  const glowY = isTouch ? touchGlow.y : mouse.y * 100
  const glowActive = isTouch ? touchGlow.active : true

  const parallaxX = isTouch || prefersReduced ? 0 : (mouse.x - 0.5) * 8
  const parallaxY = isTouch || prefersReduced ? 0 : (mouse.y - 0.5) * 8

  const heroScale = Math.max(0.92, 1 - scrollY * 0.0004)

  const particleAnimations = useMemo(() =>
    PARTICLES.map((p) => ({
      ...p,
      animate: {
        y: [0, p.drift, 0],
        x: [0, p.driftX, 0],
        opacity: [p.opacityBase, p.opacityBase + 0.25, p.opacityBase],
        scale: [1, 1.15, 1],
      },
      transition: {
        duration: p.duration,
        repeat: Infinity,
        delay: p.delay,
        ease: "easeInOut" as const,
      },
    })),
  [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pt-16"
    >
      {/* Slow animated background gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-[20%] -top-[20%] size-[60%] rounded-full opacity-[0.04] blur-[120px]"
          style={{ background: "oklch(0.623 0.214 259.815)" }}
          animate={prefersReduced ? {} : {
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-[20%] -right-[20%] size-[60%] rounded-full opacity-[0.03] blur-[120px]"
          style={{ background: "oklch(0.696 0.17 162.48)" }}
          animate={prefersReduced ? {} : {
            x: [0, -30, 20, 0],
            y: [0, 30, -20, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[40%] top-[30%] size-[40%] rounded-full opacity-[0.02] blur-[160px]"
          style={{ background: "oklch(0.623 0.214 259.815)" }}
          animate={prefersReduced ? {} : {
            scale: [1, 1.1, 0.95, 1],
            opacity: [0.02, 0.04, 0.02],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Fixed glow gradients (existing) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.623_0.214_259.815_/_0.08),transparent_50%),radial-gradient(ellipse_at_bottom_left,_oklch(0.696_0.17_162.48_/_0.05),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_oklch(0.623_0.214_259.815_/_0.03),transparent_70%)]" />

      {/* Cursor-follow glow (desktop) / Touch glow (mobile) */}
      {!prefersReduced && glowActive && (
        <div
          className="pointer-events-none absolute inset-0 transition-[background] duration-1000 ease-out"
          style={{
            background: `radial-gradient(600px at ${glowX}% ${glowY}%, oklch(0.623 0.214 259.815 / ${isTouch ? "0.08" : "0.06"}), transparent 60%)`,
          }}
        />
      )}

      {/* Floating particles */}
      {!prefersReduced && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {particleAnimations.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-medical-blue"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
              }}
              animate={p.animate}
              transition={p.transition}
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          scale: heroScale,
        }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-12 lg:flex-row lg:pt-0"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          <motion.div variants={itemVariants}>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-medical-blue/20 bg-medical-blue/5 px-4 py-1.5 text-xs font-medium text-medical-blue">
              <span className="size-1.5 rounded-full bg-medical-blue animate-pulse" />
              Hackathon 2026
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-hero md:text-[5rem] lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight text-foreground"
          >
            {"Emergency\nDecision".split("\n").map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}{" "}
                <span className="bg-gradient-to-r from-medical-blue via-medical-blue to-emerald bg-clip-text text-transparent">
                  {i === 0 ? "AI" : "Support"}
                </span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-xl text-body-lg text-muted-foreground lg:mx-0"
          >
            {config.app.tagline}. Combine rule-based decision support with AI-generated explanations for faster, smarter emergency responses.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <Link to={config.routes.assessment} className="group block touch-callout-none">
              <Button
                size="lg"
                className="relative h-12 overflow-hidden px-8 text-base gap-2 bg-medical-blue text-white transition-all duration-300 hover:bg-medical-blue/90 hover:shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.4)] active:scale-[0.97] active:shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.4)]"
              >
                <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(ellipse at center, oklch(0.623 0.214 259.815 / 0.2), transparent 70%)",
                  }}
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  Start Assessment
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="group relative h-12 overflow-hidden px-8 text-base transition-all duration-300 hover:border-medical-blue/40 hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.15)] active:scale-[0.97] active:border-medical-blue/40 active:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.15)]"
            >
              <BrainCircuit className="size-4" />
              How It Works
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
          >
            {trustItems.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <item.icon className="size-3.5 text-medical-blue" />
                {item.text}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="mt-12 flex-1 lg:mt-0"
        >
          <HeroVisual />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {!prefersReduced && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="text-[10px] text-muted-foreground/40 font-medium uppercase tracking-widest">
              Scroll
            </span>
            <ChevronDown className="size-3.5 text-muted-foreground/30" />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
