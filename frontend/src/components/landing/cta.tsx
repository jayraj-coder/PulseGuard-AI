import { motion, useReducedMotion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Activity, Shield, Zap, BrainCircuit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "./section-wrapper"
import { config } from "@/config"

const entryVariants = {
  hidden: { opacity: 0, y: 25, filter: "blur(3px)" },
  visible: (delay: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 70, damping: 20, mass: 1, delay },
  }),
}

function EnergyField() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute left-0 top-1/3 h-[1px] w-full opacity-[0.04]"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.623 0.214 259.815 / 0.3), transparent)",
          filter: "blur(2px)",
        }}
        animate={{ y: [0, 40, 0], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-0 top-2/3 h-[1px] w-full opacity-[0.03]"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.696 0.17 162.48 / 0.3), transparent)",
          filter: "blur(2px)",
        }}
        animate={{ y: [0, -30, 0], opacity: [0.01, 0.04, 0.01] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  )
}

function Background() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Outer ambient corner glows */}
      <div
        className="absolute -left-[20%] -top-[20%] size-[60%] rounded-full opacity-[0.02] blur-[180px]"
        style={{ background: "oklch(0.623 0.214 259.815)" }}
      />
      <div
        className="absolute -bottom-[20%] -right-[20%] size-[60%] rounded-full opacity-[0.015] blur-[180px]"
        style={{ background: "oklch(0.696 0.17 162.48)" }}
      />

      {/* Central light well with breathing */}
      <motion.div
        className="absolute left-1/2 top-1/3 size-[700px] -translate-x-1/2 -translate-y-1/3 blur-[200px]"
        style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815 / 0.06), transparent 60%)" }}
        animate={prefersReduced ? {} : { scale: [1, 1.04, 1], opacity: [0.06, 0.09, 0.06] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute left-1/2 top-2/3 size-[500px] -translate-x-1/2 -translate-y-1/2 opacity-[0.04] blur-[160px]"
        style={{ background: "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.5), transparent 60%)" }}
      />
      {!prefersReduced && (
        <>
          <motion.div
            className="absolute -left-[10%] -top-[10%] size-[45%] rounded-full opacity-[0.03] blur-[120px]"
            style={{ background: "radial-gradient(circle, oklch(0.623 0.214 259.815), transparent)" }}
            animate={{ x: [0, 22, -18, 0], y: [0, -18, 12, 0], scale: [1, 1.03, 0.97, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-[10%] -right-[10%] size-[40%] rounded-full opacity-[0.025] blur-[120px]"
            style={{ background: "radial-gradient(circle, oklch(0.696 0.17 162.48), transparent)" }}
            animate={{ x: [0, -18, 12, 0], y: [0, 12, -18, 0], scale: [1, 0.98, 1.02, 1] }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: "linear-gradient(0deg, oklch(1 0 0 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Layered vignette for peripheral depth */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse at 20% 20%, oklch(0.623 0.214 259.815 / 0.015), transparent 50%)",
            "radial-gradient(ellipse at 80% 80%, oklch(0.696 0.17 162.48 / 0.01), transparent 50%)",
            "radial-gradient(ellipse at center, transparent 30%, oklch(0 0 0 / 0.2) 100%)",
          ].join(", "),
        }}
      />
    </div>
  )
}

export function CTA() {
  const prefersReduced = useReducedMotion()

  return (
    <SectionWrapper id="cta" className="relative overflow-hidden">
      <div className="relative">
        <Background />
        <EnergyField />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          {/* Icon */}
          <motion.div
            custom={0}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-6 flex justify-center"
          >
            <motion.div
              className="flex size-14 items-center justify-center rounded-2xl border border-medical-blue/20 bg-gradient-to-br from-medical-blue/[0.12] to-medical-blue/[0.04] shadow-[0_0_24px_oklch(0.623_0.214_259.815_/_0.1)] cursor-pointer"
              animate={prefersReduced ? {} : { y: [0, -3, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.06, transition: { type: "spring", stiffness: 300, damping: 15 } }}
              whileTap={{ scale: 0.95 }}
            >
              <Activity className="size-7 text-medical-blue" />
            </motion.div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            custom={0.1}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-h2 font-bold tracking-tight leading-tight text-foreground md:text-h1"
          >
            Ready to Experience{" "}
            <span className="bg-gradient-to-r from-medical-blue via-medical-blue/70 to-emerald bg-clip-text text-transparent">
              PulseGuard AI
            </span>
          </motion.h2>

          {/* System ready indicator */}
          <motion.div
            custom={0.2}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <motion.span
              className="flex size-1.5 rounded-full bg-emerald"
              animate={prefersReduced ? {} : { scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[11px] font-medium tracking-[0.08em] text-emerald/70 uppercase">System Ready</span>
          </motion.div>

          {/* Description */}
          <motion.p
            custom={0.25}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mt-4 max-w-lg text-body leading-relaxed text-muted-foreground/80"
          >
            Start an emergency assessment and experience AI-powered decision support firsthand. No sign-up required.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            custom={0.3}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 flex justify-center"
          >
            <Link to={config.routes.assessment} className="inline-block">
              <Button
                size="lg"
                className="group relative h-13 overflow-hidden rounded-xl px-8 text-base gap-2 bg-medical-blue text-white transition-all duration-500 hover:bg-medical-blue/90 shadow-lg shadow-medical-blue/25 hover:shadow-[0_0_50px_oklch(0.623_0.214_259.815_/_0.35)] active:scale-[0.97]"
              >
                <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(ellipse at center, oklch(1 0 0 / 0.12), transparent 70%)" }}
                />
                <span className="relative z-10 inline-flex items-center gap-2.5">
                  Begin Emergency Assessment
                  <ArrowRight className="size-4 transition-all duration-300 group-hover:translate-x-1 group-hover:drop-shadow-[0_0_4px_oklch(1_1_1_/_0.5)]" />
                </span>
              </Button>
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            custom={0.4}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { icon: Shield, label: "Demo Mode" },
              { icon: Zap, label: "No Real Patient Data" },
              { icon: BrainCircuit, label: "Educational Purpose" },
            ].map((item) => (
              <motion.span
                key={item.label}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[11px] font-medium text-muted-foreground/70 transition-colors duration-300 hover:border-medical-blue/20 hover:text-medical-blue/80"
                whileHover={{ scale: 1.04, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                whileTap={{ scale: 0.97 }}
              >
                <item.icon className="size-3 text-medical-blue/60" />
                {item.label}
              </motion.span>
            ))}
          </motion.div>

          {/* Bottom capability badges */}
          <motion.div
            custom={0.5}
            variants={entryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-white/[0.04] pt-8"
          >
            {[
              { label: "AI-Powered", desc: "Real-time analysis" },
              { label: "Emergency-Grade", desc: "Clinical precision" },
              { label: "Always Ready", desc: "No wait times" },
            ].map((item) => (
              <motion.div
                key={item.label}
                className="flex cursor-pointer items-center gap-2.5 text-left transition-colors duration-300 hover:text-medical-blue/80"
                whileHover={{ scale: 1.03, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              >
                <motion.div
                  className="size-1.5 rounded-full bg-medical-blue/40"
                  whileHover={{ scale: 1.8, backgroundColor: "oklch(0.623 0.214 259.815)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
                <div>
                  <span className="text-xs font-medium text-foreground/80">{item.label}</span>
                  <p className="text-[10px] text-muted-foreground/50">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
